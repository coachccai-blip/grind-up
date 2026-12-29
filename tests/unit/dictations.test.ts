import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs'
import { createHash } from 'node:crypto'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'
import { DICTATIONS } from '../../server/dictations/index.js'
import { recordings, spokenSegment } from '../../server/dictations/speech.js'
import {
  bareWord,
  byChapter,
  correctionTokens,
  DICTATIONS_COUNT,
  MAX_STARS,
  rankFor,
  starsFor,
  tokenize,
  wordsOf,
} from '../../shared/rules/dictations.js'

const root = fileURLToPath(new URL('../..', import.meta.url))

describe('règles des dictées', () => {
  it('numérote les mots, sans compter la ponctuation isolée', () => {
    const tokens = tokenize('«\u00A0Tu viens\u00A0?\u00A0» dit-il, l’air las.')
    expect(tokens.map(({ text, word }) => [text, word])).toEqual([
      ['«', null],
      ['Tu', 0],
      ['viens', 1],
      ['?', null],
      ['»', null],
      ['dit-il,', 2],
      ['l’air', 3],
      ['las.', 4],
    ])
    expect(wordsOf('Soudain, il partit.')).toEqual(['Soudain', 'il', 'partit'])
  })

  it('donne trois, deux ou une étoile selon les fautes', () => {
    expect([0, 3, 4, 8, 9, 60].map(starsFor)).toEqual([3, 3, 2, 2, 1, 1])
  })

  it('fait monter en rang avec les étoiles', () => {
    expect(rankFor(0).current.label).toBe('Plume en herbe')
    expect(rankFor(4).next).toMatchObject({ stars: 5 })
    expect(rankFor(DICTATIONS_COUNT * MAX_STARS)).toMatchObject({
      current: { label: 'Plume immortelle' },
      next: null,
    })
  })
})

describe('contenu des dictées', () => {
  it('compte vingt dictées : un parcours de plus en plus difficile, puis dix brevets blancs', () => {
    expect(DICTATIONS).toHaveLength(DICTATIONS_COUNT)
    expect(new Set(DICTATIONS.map(({ id }) => id)).size).toBe(DICTATIONS_COUNT)
    const order = ['easy', 'medium', 'hard', 'epic']
    const levels = DICTATIONS.map(({ difficulty }) => order.indexOf(difficulty))
    expect(levels).toEqual([...levels].sort())
    expect(byChapter(DICTATIONS).map(({ dictations }) => dictations.length)).toEqual([10, 10])
    const bosses = byChapter(DICTATIONS)[1]!.dictations
    for (const { text } of bosses) expect(text.length).toBeGreaterThan(590)
  })

  it.each(DICTATIONS.map((dictation) => [dictation.id, dictation] as const))(
    '%s : longueur, groupes, pièges et mots donnés',
    (_, dictation) => {
      expect(dictation.text.length).toBeGreaterThan(450)
      expect(dictation.text.length).toBeLessThan(720)
      for (const segment of dictation.segments) {
        expect(wordsOf(segment).length, segment).toBeGreaterThan(0)
        expect(wordsOf(segment).length, segment).toBeLessThanOrEqual(9)
      }
      expect(dictation.text).not.toMatch(/[/']| {2}/)
      expect(dictation.notes.length).toBeGreaterThanOrEqual(6)
      for (const note of dictation.notes) {
        expect(dictation.text, note.excerpt).toContain(note.excerpt)
      }
      for (const word of dictation.given) expect(dictation.text).toContain(word)
      // Ce que l'élève lit avant d'écrire ne lui souffle pas le texte.
      const before = [dictation.teaser, ...dictation.focus, ...dictation.checks].join(' ')
      for (const { excerpt } of dictation.notes) expect(before).not.toContain(excerpt)
    },
  )

  it.each(DICTATIONS.map((dictation) => [dictation.id, dictation] as const))(
    '%s : chaque piège est retrouvé dans le texte affiché',
    (_, dictation) => {
      const trapped = correctionTokens(dictation).filter((token) => token.trap)
      const words = trapped.map((token) => bareWord(token.text))
      for (const { excerpt } of dictation.notes) {
        expect(words, excerpt).toEqual(expect.arrayContaining(wordsOf(excerpt)))
      }
    },
  )
})

describe('voix des dictées', () => {
  it('dit la ponctuation', () => {
    expect(spokenSegment('Au loin,')).toBe('Au loin, virgule.')
    expect(spokenSegment('«\u00A0Tu es nouveau\u00A0?\u00A0»')).toBe(
      'ouvrez les guillemets, Tu es nouveau, point d’interrogation, fermez les guillemets.',
    )
    expect(spokenSegment('«\u00A0Circulez\u00A0!\u00A0»')).toBe(
      'ouvrez les guillemets, Circulez, point d’exclamation, fermez les guillemets.',
    )
    expect(spokenSegment('l’école étaient clos\u00A0;')).toBe(
      'l’école étaient clos, point virgule.',
    )
  })

  it('a un audio pour chaque texte, à jour, et aucun audio de trop', () => {
    const digests = JSON.parse(
      readFileSync(join(root, 'scripts/dictees-audio.json'), 'utf8'),
    ) as Record<string, string>
    const expected = recordings()
    for (const { path, text } of expected) {
      const file = join(root, 'public', path)
      expect(existsSync(file), path).toBe(true)
      expect(statSync(file).size, path).toBeGreaterThan(4000)
      const digest = createHash('sha256').update(text).digest('hex').slice(0, 16)
      expect(digests[path], `${path} : audio à refaire, voir docs/dictees.md`).toBe(digest)
    }
    const files = readdirSync(join(root, 'public/dictees'), { recursive: true, encoding: 'utf8' })
      .filter((file) => file.endsWith('.mp3'))
      .map((file) => `/dictees/${file.replaceAll('\\', '/')}`)
    expect(files.sort()).toEqual(expected.map(({ path }) => path).sort())
  })

  it('n’apparaît pas dans le code envoyé au navigateur', () => {
    const sources = ['src', 'shared'].flatMap((folder) =>
      readdirSync(join(root, folder), { recursive: true, encoding: 'utf8' })
        .filter((file) => /\.tsx?$/.test(file))
        .map((file) => readFileSync(join(root, folder, file), 'utf8')),
    )
    for (const source of sources) {
      expect(source).not.toMatch(/server\/dictations/)
      for (const { segments } of DICTATIONS) expect(source).not.toContain(segments.join(' '))
    }
  })
})
