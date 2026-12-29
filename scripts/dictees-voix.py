"""Synthétise les enregistrements d'une liste JSON. Appelé par scripts/dictees-audio.mjs.

Avec ECOUTE=<dossier d'un modèle Whisper pour sherpa-onnx>, chaque groupe de mots est
enregistré plusieurs fois, réécouté par la transcription automatique, et seule la prise
la plus fidèle, à l'oreille, est gardée.
"""
import difflib, glob, json, os, pathlib, re, subprocess, sys
from concurrent.futures import ProcessPoolExecutor
import numpy as np

try:
    from piper_tts import PiperVoice, SynthesisConfig
except ImportError:  # versions plus anciennes
    from piper import PiperVoice, SynthesisConfig

SENTENCE_PAUSE = 0.7
GOOD_ENOUGH = 0.96
# Débit, variation du timbre, variation du rythme : les prises essayées, dans l'ordre.
TAKES = [(1, 0.667, 0.8), (1.05, 0.4, 0.6), (1, 0.333, 0.5), (1.12, 0.5, 0.6),
         (1, 0.667, 0.8), (1.05, 0.6, 0.8), (1.15, 0.333, 0.4), (0.95, 0.5, 0.6)]
# La ponctuation dictée ne compte pas : la transcription l'écrit tantôt en mots, tantôt en signes.
SPOKEN = re.compile(r"\b(point virgule|deux points|2 points|point d.(?:interrogation|exclamation)|virgule|points?|poing|foin"
                    r"|(ouvre[zr]|ferme[zr]) les guillemets)\b", re.I)
model, jobs, out = sys.argv[1:4]
voice = listener = None


def prepare():
    global voice, listener
    voice = PiperVoice.load(model)
    folder = os.environ.get('ECOUTE')
    if folder:
        import sherpa_onnx
        find = lambda name: glob.glob(f'{folder}/*{name}')[0]
        listener = sherpa_onnx.OfflineRecognizer.from_whisper(
            encoder=find('encoder.int8.onnx'), decoder=find('decoder.int8.onnx'),
            tokens=find('tokens.txt'), language='fr', task='transcribe', num_threads=1)


def record(text, speed, noise, rhythm):
    config = SynthesisConfig(length_scale=1 / speed, noise_scale=noise, noise_w_scale=rhythm,
                             normalize_audio=False)
    parts, rate = [], voice.config.sample_rate
    for sentence in re.split(r'(?<=[.?!])\s+', text):
        for chunk in voice.synthesize(sentence, config):
            parts += [chunk.audio_float_array, np.zeros(int(rate * SENTENCE_PAUSE), np.float32)]
    audio = np.concatenate([np.zeros(int(rate * 0.15), np.float32), *parts[:-1],
                            np.zeros(int(rate * 0.25), np.float32)])
    return audio * (0.89 / max(np.abs(audio).max(), 1e-6))


def sounds(text):
    words = re.sub(r'[^\w’\']+', ' ', SPOKEN.sub(' ', text)).strip()
    phonemes = ''.join(sum(voice.phonemize(words or ' '), []))
    return re.sub(r'[^\w̃]', '', phonemes)


def fidelity(audio, text):
    stream = listener.create_stream()
    stream.accept_waveform(voice.config.sample_rate, audio)
    listener.decode_stream(stream)
    heard = stream.result.text
    return difflib.SequenceMatcher(None, sounds(text), sounds(heard)).ratio(), heard


def make(job):
    best = (0, None, '')
    takes = TAKES if listener and 'groupe' in job['path'] else TAKES[:1]
    for pace, noise, rhythm in takes:
        audio = record(job['text'], job['speed'] * pace, noise, rhythm)
        score, heard = fidelity(audio, job['text']) if len(takes) > 1 else (1, '')
        if score > best[0] or best[1] is None:
            best = (score, audio, heard)
        if score >= GOOD_ENOUGH:
            break
    target = pathlib.Path(out + job['path'])
    target.parent.mkdir(parents=True, exist_ok=True)
    subprocess.run(
        ['ffmpeg', '-y', '-loglevel', 'error', '-f', 's16le', '-ar', str(voice.config.sample_rate),
         '-ac', '1', '-i', '-', '-codec:a', 'libmp3lame', '-b:a', '48k', '-map_metadata', '-1',
         str(target)],
        input=(best[1] * 32767).astype('<i2').tobytes(), check=True)
    return best[0], job['path'], job['text'], best[2]


if __name__ == '__main__':
    todo = json.loads(pathlib.Path(jobs).read_text(encoding='utf8'))
    with ProcessPoolExecutor(os.cpu_count(), initializer=prepare) as pool:
        done = sorted(pool.map(make, todo), key=lambda result: result[0])
    for score, path, text, heard in done:
        if score < 0.9:
            print(f'à réécouter ({score:.2f}) {path} : {text} -> {heard}')
