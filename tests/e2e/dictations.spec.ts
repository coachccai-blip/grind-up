import AxeBuilder from '@axe-core/playwright'
import { expect, test, type Page } from '@playwright/test'
import {
  acknowledgeCelebration,
  expectNoHorizontalScroll,
  openAdminScreen,
  openStudentScreen,
  signUpAdmin,
  signUpStudent,
  uniquePseudo,
  watchForProblems,
} from './helpers'

test.use({ reducedMotion: 'reduce' })

async function audit(page: Page, screen: string) {
  const { violations } = await new AxeBuilder({ page }).analyze()
  expect
    .soft(
      violations.map(({ id, nodes }) => `${id} : ${nodes.map((node) => node.target).join(' | ')}`),
      screen,
    )
    .toEqual([])
  const small = await page.evaluate(() =>
    [...document.querySelectorAll('main button, main select, main summary, main label')]
      .filter((element) => element.checkVisibility())
      .map((element) => ({ box: element.getBoundingClientRect(), text: element.textContent }))
      .filter(({ box, text }) => box.height < 43.5 && text !== 'Rythme')
      .map(({ box, text }) => `${text} ${box.height}`),
  )
  expect.soft(small, `${screen} : zones tactiles`).toEqual([])
  await expectNoHorizontalScroll(page)
}

/**
 * Le parcours d'une dictée : se préparer, écouter, écrire sur papier, se relire,
 * se corriger, puis gagner ses étoiles. Joué aussi avec le moteur de Safari.
 */
test('parcours complet d’une dictée : feuille, écoute, correction, étoiles, puis résultats en classe', async ({
  browser,
  page,
}) => {
  test.slow()
  const problems = watchForProblems(page)
  const pseudo = uniquePseudo('Lou')
  await signUpStudent(page, pseudo)
  await openStudentScreen(page, 'Dictées')
  await expect(page.getByRole('heading', { level: 1, name: 'Dictées' })).toBeVisible()
  await expect(page.getByRole('heading', { name: 'Plume en herbe' })).toBeVisible()
  const stages = page.getByRole('list', { name: 'Le parcours' }).getByRole('listitem')
  await expect(stages).toHaveCount(10)
  await expect(
    page.getByRole('list', { name: 'L’arène des boss' }).getByRole('listitem'),
  ).toHaveCount(10)
  await expect(stages.first()).toContainText('Prochaine étape')
  await audit(page, 'Parcours')
  await stages.first().getByRole('link').click()

  // 1. Le matériel : le bouton ne s'ouvre qu'une fois tout coché.
  await expect(page.getByRole('heading', { name: 'Prends une feuille et un stylo' })).toBeVisible()
  await expect(page.getByRole('button', { name: /Encore 5 choses/ })).toBeDisabled()
  for (const box of await page.getByRole('checkbox').all()) await box.check()
  await audit(page, 'Préparer')
  await page.getByRole('button', { name: 'Tout est prêt, c’est parti' }).click()

  // 2. L'écoute, autant de fois que l'on veut.
  await expect(page.getByRole('heading', { name: 'Écoute, stylo posé' })).toBeFocused()
  const reading = page.waitForResponse((response) => response.url().endsWith('/lecture.mp3'))
  await page.getByRole('button', { name: 'Écouter toute la dictée' }).click()
  expect((await reading).ok()).toBe(true)
  await page.getByRole('button', { name: 'Pause' }).click()
  await expect(page.getByRole('button', { name: 'Reprendre' })).toBeVisible()
  await audit(page, 'Écouter')
  await page.getByRole('button', { name: 'J’ai compris, je prends mon stylo' }).click()

  // 3. La dictée, groupe par groupe ; en mode manuel, l'élève avance lui-même.
  await page.getByRole('checkbox', { name: /Avancer tout seul/ }).uncheck()
  await page.getByRole('button', { name: 'Lancer la dictée' }).click()
  await expect(page.getByText('Groupe 1 sur 17')).toBeVisible()
  await expect(page.getByText('Écris ce que tu as entendu.')).toBeVisible()
  const second = page.waitForResponse((response) => response.url().endsWith('/groupe-02.mp3'))
  await page.getByRole('button', { name: 'Groupe suivant' }).click()
  expect((await second).ok()).toBe(true)
  await expect(page.getByText('Groupe 2 sur 17')).toBeVisible()
  await audit(page, 'Écrire')
  await page.getByRole('button', { name: 'J’ai tout écrit, je me relis' }).click()

  // 4. La relecture, puis la correction : le texte n'apparaît qu'ici.
  await expect(page.getByRole('heading', { name: 'La chasse aux fautes' })).toBeVisible()
  await expect(page.getByText('enveloppait')).toHaveCount(0)
  await audit(page, 'Relire')
  await page.getByRole('button', { name: 'Je pose mon stylo, voir la correction' }).click()
  const words = page.getByRole('group', { name: 'Texte de la dictée, mot par mot' })
  for (const word of ['enveloppait', 'rangeaient', 'attirées', 'perça']) {
    await words.getByRole('button', { name: word }).click()
  }
  await expect(page.getByText('4 fautes', { exact: true })).toBeVisible()
  await words.getByRole('button', { name: 'enveloppait' }).click()
  await expect(page.getByText('3 fautes', { exact: true })).toBeVisible()
  await audit(page, 'Corriger')
  await page.getByRole('checkbox', { name: /honnêtement/ }).check()
  await page.getByRole('button', { name: 'Terminer et compter mes étoiles' }).click()

  // 5. Les étoiles, l'XP, le badge, et les mots à revoir.
  await acknowledgeCelebration(page, ['Nouveau badge\u00A0: Fine oreille'])
  await expect(page.getByRole('heading', { name: 'Magistral\u00A0!' })).toBeVisible()
  await expect(page.getByText('+80\u00A0XP')).toBeVisible()
  await audit(page, 'Résultat')
  await page.getByRole('link', { name: 'Continuer le parcours' }).click()
  await expect(page.getByRole('heading', { name: /Mon carnet de mots/ })).toBeVisible()
  await expect(page.getByRole('listitem').filter({ hasText: /^rangeaient$/ })).toBeVisible()
  await expect(stages.first()).toContainText('Record\u00A0: 3 fautes')
  await expect(stages.nth(1)).toContainText('Prochaine étape')
  await openStudentScreen(page, 'Tableau de bord')
  await expect(page.getByRole('heading', { name: 'Prochaine dictée' })).toBeVisible()
  await audit(page, 'Tableau de bord')

  // 6. L'accompagnant la lance en classe, affiche la correction et voit les résultats.
  const context = await browser.newContext({
    viewport: page.viewportSize(),
    reducedMotion: 'reduce',
  })
  const admin = await context.newPage()
  const adminProblems = watchForProblems(admin)
  await signUpAdmin(admin, uniquePseudo('Coach'))
  await openAdminScreen(admin, 'Dictées')
  await audit(admin, 'Dictées, admin')
  await admin.getByRole('link', { name: 'Ouvrir la dictée\u00A0: Le port au petit matin' }).click()
  await expect(admin.getByText('Prenez une feuille de papier et un stylo.')).toBeVisible()
  await expect(admin.getByText('rangeaient', { exact: true })).toHaveCount(0)
  await admin.getByRole('button', { name: 'Afficher la correction' }).click()
  await expect(admin.getByText('rangeaient', { exact: true })).toBeVisible()
  await expect(admin.getByRole('listitem').filter({ hasText: pseudo })).toContainText('3 fautes')
  await audit(admin, 'Dictée en classe')

  expect(problems).toEqual([])
  expect(adminProblems).toEqual([])
  await context.close()
})

test('une dictée écrite en classe se corrige directement ; en automatique, la voix enchaîne', async ({
  page,
}) => {
  test.slow()
  await signUpStudent(page, uniquePseudo('Lou'))
  await page.goto('/dictees/le-nouveau')
  await page.getByRole('button', { name: 'J’ai déjà écrit cette dictée en classe' }).click()
  await expect(page.getByRole('heading', { name: 'La chasse aux fautes' })).toBeVisible()

  await page.goto('/dictees/le-port')
  await expect(page.getByRole('button', { name: /Encore 5 choses/ })).toBeVisible()
  for (const box of await page.getByRole('checkbox').all()) await box.check()
  await page.getByRole('button', { name: 'Tout est prêt, c’est parti' }).click()
  await page.getByRole('button', { name: 'J’ai compris, je prends mon stylo' }).click()
  await page.getByLabel('Rythme').selectOption('exam')
  await page.getByRole('button', { name: 'Lancer la dictée' }).click()
  // Deux lectures et deux temps d'écriture plus tard, le deuxième groupe commence seul.
  await expect(page.getByText('Groupe 2 sur 17')).toBeVisible({ timeout: 45_000 })
  await page.getByRole('button', { name: 'Pause' }).click()
  await expect(page.getByText('En pause.')).toBeVisible()

  await page.goto('/dictees/inconnue')
  await expect(page.getByRole('heading', { name: 'Dictée introuvable' })).toBeVisible()
})
