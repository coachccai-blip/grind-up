import type { Migration } from '../migrate.js'

/**
 * Version 1.2 (dictées). Un essai s'ouvre quand l'élève a posé son stylo et
 * demande la correction ; il se termine quand l'élève a compté ses mots faux.
 * `missed` garde leurs rangs dans le texte (JSON). Le contenu des dictées reste
 * dans le code : la base n'en connaît que l'identifiant.
 */
export const migration0009: Migration = {
  id: '0009_create_dictation_runs',
  sql: `
    CREATE TABLE dictation_runs (
      id           TEXT PRIMARY KEY,
      user_id      TEXT NOT NULL REFERENCES users (id) ON DELETE CASCADE,
      dictation_id TEXT NOT NULL,
      opened_at    TEXT NOT NULL,
      finished_at  TEXT,
      missed       TEXT NOT NULL DEFAULT '[]',
      errors       INTEGER CHECK (errors >= 0),
      stars        INTEGER CHECK (stars BETWEEN 1 AND 3)
    ) STRICT;

    CREATE INDEX dictation_runs_by_user ON dictation_runs (user_id, dictation_id);
  `,
}
