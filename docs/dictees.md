# Les dictées

Vingt dictées originales : un parcours de dix, du niveau 3e au brevet blanc, puis dix brevets blancs. L'élève les trouve toutes dans l'écran
_Dictées_ ; l'admin les lance en classe depuis le même écran de son espace.

## Modifier ou ajouter une dictée

Les textes sont dans `server/dictations/content.ts`. Ils font partie du code du serveur : un élève
ne reçoit un texte qu'au moment de se corriger.

- `text` : une barre `/` sépare les groupes de mots dictés (9 mots au plus chacun).
- `notes` : un extrait **exact** du texte, puis la règle. Au moins six par dictée.
- `focus`, `checks`, `teaser` : lus avant d'écrire. Ils ne doivent rien révéler du texte.
- `given` : les mots écrits au tableau.
- `id` : il figure dans les adresses et dans les résultats enregistrés. Il ne change plus.

En ajouter une demande d'ajuster `DICTATIONS_COUNT` et les étoiles du dernier rang, dans
`shared/rules/dictations.ts`. Les dictées à partir du numéro 11 vont dans « L'arène des boss ».

## Refaire les audios

Les audios sont des MP3 enregistrés dans le dépôt (`public/dictees/`, environ 16 Mo). Aucun service
extérieur n'est appelé quand un élève écoute. Un test échoue si un texte a changé sans son audio.

Il faut `ffmpeg`, puis :

```bash
python3 -m venv voix && voix/bin/pip install piper-tts sherpa-onnx numpy
```

Télécharger et décompresser, depuis les versions publiées sur GitHub par `k2-fsa/sherpa-onnx` :
`tts-models/vits-piper-fr_FR-siwis-medium.tar.bz2` (la voix) et
`asr-models/sherpa-onnx-whisper-small.tar.bz2` (la transcription, facultative). Puis :

```bash
PYTHON=voix/bin/python VOIX=<dossier>/fr_FR-siwis-medium.onnx \
  ECOUTE=<dossier>/sherpa-onnx-whisper-small node scripts/dictees-audio.mjs [id…]
```

Sans identifiant, tout est refait.

Avec `ECOUTE`, chaque groupe est enregistré jusqu'à huit fois ; la transcription automatique
choisit la prise la plus nette et signale celles à réécouter.

## Voix

Voix de synthèse Piper « siwis », apprise sur le corpus SIWIS (Université d'Édimbourg), licence
[CC-BY 4.0](https://creativecommons.org/licenses/by/4.0/), <https://datashare.ed.ac.uk/handle/10283/2353>.
