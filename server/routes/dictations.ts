import { Hono } from 'hono'
import {
  finishDictationSchema,
  type AdminDictationResponse,
  type AdminDictationsResponse,
  type CorrectionResponse,
  type FinishDictationResponse,
  type StudentDictationResponse,
  type StudentDictationsResponse,
} from '../../shared/schemas/dictations.js'
import { signedInUser } from '../auth/middleware.js'
import type { AppEnv } from '../context.js'
import {
  finishRun,
  listForAdmin,
  listForStudent,
  openCorrection,
  readForAdmin,
  readForStudent,
} from '../dictations/service.js'
import { parseBody } from '../http.js'

/** Dictées côté élève. Monté sous /dictations, réservé aux élèves, sur leur seule session. */
export const studentDictationRoutes = new Hono<AppEnv>()

studentDictationRoutes.get('/', async (c) => {
  const student = signedInUser(c)
  const list = await c.var.storage.database.read((tx) => listForStudent(tx, student.id))
  return c.json<StudentDictationsResponse>(list)
})

studentDictationRoutes.get('/:id', async (c) => {
  const student = signedInUser(c)
  const id = c.req.param('id')
  const dictation = await c.var.storage.database.read((tx) => readForStudent(tx, student.id, id))
  return c.json<StudentDictationResponse>({ dictation })
})

// L'élève a posé son stylo : le texte et ses pièges lui sont montrés.
studentDictationRoutes.post('/:id/correction', async (c) => {
  const student = signedInUser(c)
  const id = c.req.param('id')
  const now = c.var.now()
  const opened = await c.var.storage.database.write((tx) => openCorrection(tx, student.id, id, now))
  return c.json<CorrectionResponse>(opened)
})

studentDictationRoutes.post('/:id/runs/:runId', async (c) => {
  const student = signedInUser(c)
  const id = c.req.param('id')
  const runId = c.req.param('runId')
  const { missed } = await parseBody(c, finishDictationSchema)
  const now = c.var.now()
  const response = await c.var.storage.database.write((tx) => ({
    result: finishRun(tx, student.id, id, runId, missed, now),
    dictation: readForStudent(tx, student.id, id),
  }))
  return c.json<FinishDictationResponse>(response)
})

/** Dictées côté admin, pour les lancer en classe. Monté sous /admin : le texte y est servi. */
export const adminDictationRoutes = new Hono<AppEnv>()

adminDictationRoutes.get('/', async (c) =>
  c.json<AdminDictationsResponse>(await c.var.storage.database.read((tx) => listForAdmin(tx))),
)

adminDictationRoutes.get('/:id', async (c) => {
  const id = c.req.param('id')
  const dictation = await c.var.storage.database.read((tx) => readForAdmin(tx, id))
  return c.json<AdminDictationResponse>({ dictation })
})
