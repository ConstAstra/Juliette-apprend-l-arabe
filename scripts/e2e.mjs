// Parcours de bout en bout sur viewport iPhone, contre dist/ servi statiquement.
// Prérequis : npm run build. Usage : npm run test:e2e
import { spawn } from 'node:child_process'
import { mkdir } from 'node:fs/promises'
import { join } from 'node:path'
import { devices } from 'playwright-core'
import { launch } from './browser.mjs'

const PORT = 4321
const URL_BASE = `http://localhost:${PORT}/Juliette-apprend-l-arabe/`
const SHOTS = join(import.meta.dirname, '..', 'screenshots')
await mkdir(SHOTS, { recursive: true })

const server = spawn(process.execPath, [join(import.meta.dirname, 'serve.mjs')], { env: { ...process.env, PORT: String(PORT) }, stdio: 'pipe' })
await new Promise((r) => server.stdout.once('data', r))

const browser = await launch()
const { defaultBrowserType: _ignored, ...iphone } = devices['iPhone 13']
const context = await browser.newContext({ ...iphone, locale: 'fr-FR' })
const page = await context.newPage()
const errors = []
// La pile d'appels (trois lignes) aide à situer l'erreur, surtout avec un build non minifié.
page.on('pageerror', (e) => errors.push((e.stack ?? e.message).split('\n').slice(0, 4).join('\n    ')))
page.on('console', (m) => m.type() === 'error' && !/fonts\.g|ERR_|net::/.test(m.text()) && errors.push(m.text()))

let failures = 0
async function step(name, fn) {
  const start = Date.now()
  try {
    await fn()
    console.log(`✓ ${name} (${((Date.now() - start) / 1000).toFixed(1)} s)`)
  } catch (e) {
    failures++
    console.log(`✗ ${name}\n  ${e.message.split('\n')[0]}`)
  }
}
// Parcours autonomes (contexte de navigateur à part) : lancés en parallèle, attendus à la fin.
const aside = []
const assert = (cond, msg) => { if (!cond) throw new Error(msg) }
const noHorizontalScroll = async () => {
  const [sw, iw] = await page.evaluate(() => [document.documentElement.scrollWidth, window.innerWidth])
  assert(sw <= iw, `défilement horizontal : ${sw} > ${iw}`)
}
const shot = (name) => page.screenshot({ path: join(SHOTS, `${name}.png`), fullPage: false })
const go = async (hash) => {
  await page.goto(URL_BASE + '#' + hash)
  await page.waitForLoadState('networkidle').catch(() => {})
}

await step('Tableau de bord', async () => {
  await go('/')
  await page.getByRole('heading', { name: /Bienvenue, Juliette/ }).waitFor()
  assert(await page.getByRole('navigation', { name: 'Navigation principale' }).isVisible(), 'barre de navigation absente')
  await noHorizontalScroll()
  await shot('01-accueil')
})

await step('Expression du jour, lune et carnet', async () => {
  await go('/')
  await page.getByRole('heading', { name: 'L’expression du jour' }).waitFor()
  await page.getByRole('img', { name: /Lune de ce soir/ }).waitFor()
  await page.getByText('Mot à mot :').scrollIntoViewIfNeeded()
  await shot('32-expression-du-jour')
  await page.getByRole('link', { name: /Mon carnet d’expressions · 1 \// }).click()
  await page.getByText('1 découverte', { exact: true }).waitFor()
  await noHorizontalScroll()
  await shot('33-carnet')
})

aside.push(step('Leçon du jour : dix minutes, du début au bilan', async () => {
  const ctx = await browser.newContext({ ...iphone, locale: 'fr-FR' })
  const pg = await ctx.newPage()
  pg.on('pageerror', (e) => errors.push(e.message))
  await pg.goto(URL_BASE + '#/')
  await pg.getByText('Leçon du jour · ≈ 10 min').waitFor()
  await pg.screenshot({ path: join(SHOTS, '36-lecon-du-jour.png') })
  await pg.getByRole('link', { name: 'Commencer la leçon' }).click()
  const heading = (name) => pg.getByRole('heading', { name, exact: true })
  const choose = async () => {
    await pg.locator('main .grid.gap-2 > button').first().click()
    await pg.getByRole('button', { name: 'Continuer' }).click()
  }
  await heading('La lettre du jour').waitFor()
  await pg.screenshot({ path: join(SHOTS, '37-lettre-du-jour.png') })
  await pg.getByRole('button', { name: 'Continuer' }).click()
  await heading('Mots nouveaux').waitFor()
  for (let i = 0; i < 5; i++) {
    if (i === 0) {
      await pg.getByRole('button', { name: 'Révéler le sens' }).click()
      await pg.screenshot({ path: join(SHOTS, '38-mots-nouveaux.png') })
    }
    await pg.getByRole('button', { name: /Mot suivant|Continuer/ }).click()
  }
  await heading('Grammaire express').waitFor()
  await pg.getByRole('button', { name: 'Une question pour vérifier' }).click()
  await choose()
  await heading('Écoute').waitFor()
  await choose()
  await heading('Défi final').waitFor()
  for (let i = 0; i < 5; i++) await choose()
  await pg.getByText('Leçon accomplie').waitFor()
  await pg.screenshot({ path: join(SHOTS, '39-lecon-accomplie.png') })
  const done = await pg.evaluate(() => JSON.parse(localStorage.getItem('jaa-progression-juliette')).state.dailyDone)
  assert(done['a1-1-j1'], 'leçon non enregistrée')
  await pg.getByRole('link', { name: 'Revenir à l’accueil' }).click()
  await pg.getByText('Leçon du jour accomplie').waitFor()
  await pg.goto(URL_BASE + '#/lecons')
  await pg.getByText('1 / 39 leçons').waitFor()
  await pg.screenshot({ path: join(SHOTS, '40-parcours.png') })
  await ctx.close()
}))

await step('Alphabet : 28 lettres et formes médianes', async () => {
  await go('/alphabet')
  const tiles = page.locator('a[href^="#/alphabet/"]:not([href$="exercice"])')
  assert((await tiles.count()) === 28, `nombre de lettres : ${await tiles.count()}`)
  await page.getByRole('tab', { name: 'Médiane' }).click()
  assert((await tiles.first().locator('[lang="ar"]').textContent()) === 'ـا', 'forme médiane de alif inattendue')
  assert((await tiles.nth(1).locator('[lang="ar"]').textContent()) === 'ـبـ', 'forme médiane de bā’ inattendue')
  const dir = await tiles.nth(1).locator('[lang="ar"]').getAttribute('dir')
  assert(dir === 'rtl', 'texte arabe sans dir="rtl"')
  await noHorizontalScroll()
  await shot('02-alphabet-median')
})

await step('Fiche de lettre : quatre formes, XP gagnée', async () => {
  await go('/alphabet/ba')
  await page.getByRole('heading', { name: /bā’/ }).waitFor()
  for (const f of ['Isolée', 'Initiale', 'Médiane', 'Finale']) await page.getByText(f, { exact: true }).waitFor()
  const forms = await page.locator('section .grid [lang="ar"]').allTextContents()
  assert(JSON.stringify(forms) === JSON.stringify(['ب', 'بـ', 'ـبـ', 'ـب']), `formes : ${forms}`)
  assert(await page.getByLabel(/Zone de tracé/).isVisible(), 'zone de tracé absente')
  await noHorizontalScroll()
  await shot('03-lettre-ba')
})

await step('Exercice de reconnaissance (10 questions)', async () => {
  await go('/alphabet/exercice')
  for (let i = 0; i < 10; i++) {
    await page.locator('.grid.grid-cols-2 button').first().click()
    if (i === 0) await shot('04-reconnaissance')
    await page.getByRole('button', { name: /Suivant|Résultat/ }).click()
  }
  await page.getByRole('heading', { name: /\/ 10/ }).waitFor()
})

await step('Palier A1.1 : dix onglets, validation et diacritiques', async () => {
  await go('/paliers/a1-1')
  const tabs = page.getByRole('tab')
  assert((await tabs.count()) === 10, `onglets : ${await tabs.count()}`)
  await shot('05-palier-alphabet')
  await page.getByRole('tab', { name: /Histoire/ }).click()
  const first = page.locator('[role="tabpanel"] p[lang="ar"]').first()
  assert(/[ً-ْ]/.test(await first.textContent()), 'diacritiques absents par défaut')
  await page.getByRole('button', { name: 'Avec diacritiques' }).click()
  assert(!/[ً-ْ]/.test(await first.textContent()), 'diacritiques toujours présents en mode « sans »')
  await page.getByRole('button', { name: 'Sans diacritiques' }).click()
  await page.getByRole('button', { name: /J’ai terminé/ }).click()
  await page.getByText('✓ Section terminée').waitFor()
  await page.getByRole('tab', { name: /Podcast/ }).click()
  await page.getByText('Révéler la transcription').click()
  await page.getByText('Bonjour, Juliette !').waitFor()
  await page.getByRole('tab', { name: /Conversation/ }).click()
  await page.getByLabel('Ta réponse en arabe').fill('أهلا')
  await page.getByRole('button', { name: 'Envoyer' }).click()
  await page.getByText('Bonjour (le matin).').waitFor()
  await page.getByRole('tab', { name: /Dialectes/ }).click()
  await page.getByText('Hors tronc commun.').waitFor()
  await page.getByRole('tab', { name: /Grammaire/ }).click()
  await noHorizontalScroll()
  await shot('06-palier-grammaire')
})

await step('Paliers A2 : neuf onglets, sans alphabet', async () => {
  await go('/paliers')
  for (const t of ['Raconter sa journée', 'En ville et au marché', 'Au restaurant']) await page.getByText(t, { exact: true }).waitFor()
  await page.getByText('Les formes dérivées en action', { exact: true }).waitFor()
  await shot('21-chemin')
  await go('/paliers/b1-1')
  await page.getByText('أَوْزَانُ الْفِعْلِ', { exact: true }).first().waitFor()
  await shot('22-palier-b1')
  await go('/paliers/b2-1')
  await page.getByRole('button', { name: 'Passer en lecture réelle' }).waitFor()
  await shot('27-palier-b2')
  await go('/paliers/c1-2')
  await page.getByText('لِكُلِّ مَقَامٍ مَقَالٌ', { exact: true }).first().waitFor()
  await page.getByRole('tab', { name: /Histoire/ }).click()
  await shot('29-palier-c1')
  await go('/paliers/a2-3')
  assert((await page.getByRole('tab').count()) === 9, 'nombre d’onglets A2')
  await page.getByRole('tab', { name: /Grammaire/ }).click()
  await page.getByRole('heading', { name: 'Les pluriels brisés' }).waitFor()
  await noHorizontalScroll()
  await shot('17-palier-a2')
})

await step('Vocabulaire spécial de Juliette', async () => {
  await go('/vocabulaire')
  for (const t of ['Animaux marins', 'Sports à voile', 'Alcool et cocktails', 'Écriture et lecture', 'Jeux de société']) await page.getByText(t, { exact: true }).waitFor()
  await shot('07-vocabulaire')
  for (const t of ['Le corps', 'Maux et symptômes', 'Les maladies', 'La consultation', 'Ce que disent les patients']) await page.getByText(t, { exact: true }).waitFor()
  await go('/vocabulaire/consultation')
  await page.getByText('où avez-vous mal ?').waitFor()
  await page.getByText('Révéler la transcription').click()
  await page.getByText('J’ai très mal au ventre.').waitFor()
  await noHorizontalScroll()
  await shot('15-consultation')
  await go('/vocabulaire/plaintes-patients')
  await page.getByText('j’ai mal au ventre (marocain)').waitFor()
  await noHorizontalScroll()
  await shot('16-plaintes')
  await go('/vocabulaire')
  await page.getByLabel('Chercher un mot').fill('Pharmacie')
  await page.getByText('une pharmacie').first().waitFor()
  await page.getByLabel('Chercher un mot').fill('ete')
  await page.getByText('l’été').first().waitFor()
  await page.getByLabel('Chercher un mot').fill('بحر')
  await page.getByText('la mer').first().waitFor()
  await shot('30-recherche')
  await page.getByLabel('Chercher un mot').fill('')
  await go('/vocabulaire/jeux-de-societe')
  await page.getByText('la dame (« le vizir »)').waitFor()
  await page.getByText('Une partie de ṭāwla').waitFor()
  await shot('31-jeux-de-societe')
  await go('/vocabulaire/signes-zodiaque')
  await page.locator('#signe-mois').selectOption('11')
  await page.locator('#signe-jour').selectOption('4')
  await page.getByText('le Scorpion', { exact: true }).waitFor()
  await page.locator('#signe-mois').selectOption('12')
  await page.locator('#signe-jour').selectOption('25')
  await page.getByText('le Capricorne', { exact: true }).waitFor()
  await noHorizontalScroll()
  await shot('34-zodiaque')
  await go('/vocabulaire/plongee')
  await page.getByText('le détendeur').waitFor()
  await page.getByText('Le briefing').waitFor()
  await page.getByRole('button', { name: 'Ajouter « le détendeur » aux favoris' }).click()
  await page.getByRole('button', { name: 'Retirer « le détendeur » des favoris' }).waitFor()
  await go('/vocabulaire/crepes')
  await page.getByText('le baghrir, crêpe marocaine aux mille trous').waitFor()
  await go('/vocabulaire/fromage')
  await page.getByText('la labné (yaourt égoutté)').waitFor()
  await page.getByRole('button', { name: 'Ajouter « la labné (yaourt égoutté) » aux favoris' }).click()
  await go('/vocabulaire/velo')
  await page.getByText('une pédale').waitFor()
  await go('/favoris')
  await page.getByText('le détendeur').waitFor()
  await page.getByText('la labné (yaourt égoutté)').waitFor()
  await noHorizontalScroll()
  await shot('35-favoris')
  await go('/vocabulaire/verbes')
  await page.getByText('comprendre', { exact: true }).waitFor()
  await go('/vocabulaire/animaux-marins')
  await page.getByText('un dauphin').waitFor()
  await page.getByRole('button', { name: 'Cartes' }).click()
  await noHorizontalScroll()
  await shot('08-animaux-marins-cartes')
})

await step('Profils : bascule sans rechargement', async () => {
  await go('/progres')
  const xpBefore = await page.evaluate(() => JSON.parse(localStorage.getItem('jaa-progression-juliette')).state.xp)
  assert(xpBefore > 0, 'aucune XP enregistrée pour Juliette')
  await shot('09-progres')
  await go('/profils')
  await page.evaluate(() => { window.__marqueur = 'sans-rechargement' })
  await page.getByLabel('Prénom').fill('Invité')
  await page.getByRole('button', { name: 'Créer et utiliser' }).click()
  await page.getByText('Actif').waitFor()
  await page.getByText(/Niveau 1 · 0 XP/).first().waitFor()
  await page.getByRole('link', { name: 'Accueil' }).click()
  await page.getByRole('heading', { name: /Bienvenue, Invité/ }).waitFor()
  await go('/profils')
  await page.getByRole('button', { name: 'Choisir' }).click()
  await page.getByRole('link', { name: 'Accueil' }).click()
  await page.getByRole('heading', { name: /Bienvenue, Juliette/ }).waitFor()
  await go('/progres')
  await page.getByText(`${xpBefore} XP au total`, { exact: true }).waitFor({ timeout: 5000 }).catch(() => {
    throw new Error(`XP de Juliette non restaurée (attendu ${xpBefore})`)
  })
  assert((await page.evaluate(() => window.__marqueur)) === 'sans-rechargement', 'la page a été rechargée')
})

await step('Avatar : aquarium, choix, couleur et verrous', async () => {
  await go('/')
  await page.getByRole('link', { name: /Profil : Juliette/ }).click()
  await page.getByRole('heading', { name: 'Mon avatar' }).waitFor()
  assert(await page.getByRole('button', { name: /requin : se débloque au niveau 8/ }).isDisabled(), 'le requin devrait être verrouillé')
  await page.getByRole('button', { name: 'Choisir le poisson' }).click()
  await page.getByRole('button', { name: 'Corail' }).click()
  const saved = await page.evaluate(() => JSON.parse(localStorage.getItem('jaa-profils')).state.profiles.find((p) => p.id === 'juliette'))
  assert(saved.avatar === 'poisson' && saved.color === 'corail', `avatar enregistré : ${JSON.stringify(saved)}`)
  await noHorizontalScroll()
  await shot('10-avatar')
})

await step('Avatar : notification de déblocage au passage de niveau', async () => {
  await page.evaluate(() => {
    const key = 'jaa-progression-juliette'
    const data = JSON.parse(localStorage.getItem(key))
    data.state.xp = 99
    localStorage.setItem(key, JSON.stringify(data))
  })
  await page.reload()
  await go('/alphabet/ra')
  await page.getByText(/Niveau 2 ! Nouvel ami marin/).waitFor()
  await page.getByText('la pieuvre').waitFor()
  await shot('11-deblocage')
})

aside.push(step('Migration des anciens profils (avatar emoji)', async () => {
  const ctx = await browser.newContext({ ...iphone, locale: 'fr-FR' })
  const pg = await ctx.newPage()
  await pg.addInitScript(() => {
    if (!localStorage.getItem('migration-faite')) {
      localStorage.setItem('jaa-profils', JSON.stringify({ state: { profiles: [{ id: 'juliette', name: 'Juliette', avatar: '🐬', createdAt: '2026-10-09' }, { id: 'x', name: 'Ancien', avatar: '⛵', createdAt: '2026-10-09' }], activeId: 'juliette' }, version: 0 }))
      localStorage.setItem('migration-faite', '1')
    }
  })
  await pg.goto(URL_BASE + '#/profils')
  await pg.getByText('Ancien').waitFor()
  const profiles = await pg.evaluate(() => JSON.parse(localStorage.getItem('jaa-profils')).state.profiles)
  assert(profiles[0].avatar === 'dauphin' && profiles[1].avatar === 'dauphin' && profiles[1].color === 'lagon', JSON.stringify(profiles))
  await ctx.close()
}))

aside.push(step('Mise à jour : une ancienne progression est conservée', async () => {
  const ctx = await browser.newContext({ ...iphone, locale: 'fr-FR' })
  const pg = await ctx.newPage()
  await pg.addInitScript(() => {
    if (localStorage.getItem('ancienne-progression')) return
    // Progression enregistrée par une version antérieure, sans les champs ajoutés depuis.
    localStorage.setItem('jaa-progression-juliette', JSON.stringify({
      state: { xp: 420, activity: { '2026-10-09': 420 }, seenLetters: { ba: true }, completed: { 'a1-1': ['grammaire'] }, seenThemes: {}, bestRecognition: 8, settings: { tashkeel: false, translit: true, speechRate: 0.85 } },
      version: 1,
    }))
    localStorage.setItem('ancienne-progression', '1')
  })
  await pg.goto(URL_BASE + '#/progres')
  await pg.getByText('420 XP au total').waitFor()
  const state = await pg.evaluate(() => JSON.parse(localStorage.getItem('jaa-progression-juliette')).state)
  assert(state.xp === 420 && state.seenLetters.ba && state.completed['a1-1'][0] === 'grammaire' && state.settings.tashkeel === false, 'progression altérée')
  // Les fonctions apparues depuis fonctionnent avec cette ancienne progression.
  await pg.goto(URL_BASE + '#/revisions')
  await pg.getByText(/Réviser \d+ carte/).first().waitFor()
  await pg.goto(URL_BASE + '#/jeux')
  await pg.getByText('Le chasseur de racines').waitFor()
  await pg.goto(URL_BASE + '#/recif')
  await pg.getByRole('button', { name: 'Poser l’étoile de mer pour 10 perles' }).waitFor()
  await ctx.close()
}))

aside.push(step('Cérémonie : un palier se scelle', async () => {
  const ctx = await browser.newContext({ ...iphone, locale: 'fr-FR' })
  const pg = await ctx.newPage()
  await pg.addInitScript(() => {
    if (localStorage.getItem('ceremonie-preparee')) return
    const tabs = ['alphabet', 'grammaire', 'prononciation', 'ecriture', 'vocabulaire', 'carte', 'histoire', 'podcast', 'conversation']
    localStorage.setItem('jaa-progression-juliette', JSON.stringify({ state: { xp: 200, completed: { 'a1-1': tabs } }, version: 1 }))
    localStorage.setItem('ceremonie-preparee', '1')
  })
  await pg.goto(URL_BASE + '#/paliers/a1-1/dialectes')
  await pg.getByRole('button', { name: /J’ai terminé/ }).click()
  await pg.getByRole('dialog', { name: 'Palier scellé' }).waitFor()
  await pg.waitForTimeout(1200)
  await pg.screenshot({ path: join(SHOTS, '25-ceremonie.png') })
  await pg.getByRole('link', { name: /Ouvrir le palier suivant/ }).click()
  await pg.getByText('Se présenter', { exact: true }).first().waitFor()
  const xp = await pg.evaluate(() => JSON.parse(localStorage.getItem('jaa-progression-juliette')).state.xp)
  assert(xp === 260, `XP après cérémonie : ${xp} (attendu 200 + 10 + 50)`)
  await pg.goto(URL_BASE + '#/')
  await pg.getByText('Objectif du jour').waitFor()
  // 60 XP de la cérémonie, plus 2 XP pour l'expression du jour découverte sur l'accueil.
  await pg.getByText(/62 \/ 30 XP/).waitFor()
  await pg.screenshot({ path: join(SHOTS, '26-objectif.png') })
  await ctx.close()
}))

await step('Révisions Leitner : vocabulaire et grammaire séparés', async () => {
  await go('/revisions')
  await shot('12-revisions')
  await page.getByRole('link', { name: /Réviser \d+ carte/ }).first().click()
  await page.getByRole('button', { name: 'Voir la réponse' }).click()
  await page.getByRole('button', { name: 'Je savais ✓' }).click()
  await page.getByRole('button', { name: 'Voir la réponse' }).click()
  await page.getByRole('button', { name: 'À revoir' }).click()
  const srs = await page.evaluate(() => JSON.parse(localStorage.getItem('jaa-progression-juliette')).state.srs)
  const boxes = Object.values(srs.vocabulaire).map((e) => e.box).sort()
  assert(JSON.stringify(boxes) === '[1,1]', `boîtes inattendues : ${JSON.stringify(boxes)}`)
  assert(Object.keys(srs.grammaire).length === 0, 'le paquet grammaire ne doit pas bouger')
  await noHorizontalScroll()
})

await step('Fiches : racines et dix formes verbales', async () => {
  await go('/fiches')
  await page.getByText('Racines et formes verbales').click()
  for (const f of ['I', 'V', 'X']) await page.getByRole('cell', { name: f, exact: true }).waitFor()
  await page.getByText('ar:', { exact: false }).count().then((n) => assert(n === 0, 'préfixe ar: visible'))
  await noHorizontalScroll()
  await shot('13-fiche-racines')
  await go('/fiches/cas')
  await page.getByRole('heading', { name: /Nominatif, accusatif, génitif/ }).waitFor()
  await go('/revisions')
  await page.getByText(/questions des paliers/).waitFor()
})

await step('Test de niveau CECR', async () => {
  await go('/test-niveau')
  const blocks = page.locator('fieldset')
  assert((await blocks.count()) === 20, `affirmations : ${await blocks.count()}`)
  for (let i = 0; i < 4; i++) await blocks.nth(i).getByRole('button', { name: 'Oui' }).click()
  await page.getByRole('button', { name: /Voir mon niveau/ }).click()
  await page.getByRole('heading', { name: 'Ton niveau estimé : A1' }).waitFor()
})

await step('Bibliothèque : liseuse, traductions voilées et quiz', async () => {
  await go('/bibliotheque')
  for (const t of ['Juḥā, son fils et l’âne', 'Sindbad et l’île étrange', 'Quatre vers immortels', 'Une nuit aux urgences']) await page.getByText(t, { exact: true }).waitFor()
  await go('/bibliotheque/sindbad')
  assert(!(await page.getByText('Soudain, l’île bougea !').isVisible()), 'traduction visible avant dévoilement')
  await page.getByRole('button', { name: 'Dévoiler la traduction' }).nth(3).click()
  await page.getByText('Soudain, l’île bougea !').waitFor()
  await noHorizontalScroll()
  await shot('18-sindbad')
  for (let i = 0; i < 3; i++) {
    await page.locator('.grid.gap-2 button').first().click()
    await page.getByRole('button', { name: /Suivant|Résultat/ }).click()
  }
  await page.getByText(/Texte lu/).waitFor()
  await go('/bibliotheque/vers-celebres')
  await shot('19-poesie')
})

await step('Histoire : frise et chapitres', async () => {
  await go('/histoire')
  await page.getByRole('button', { name: /Bagdad et l’âge d’or/ }).click()
  await page.getByText(/Canon de la médecine/).waitFor()
  await page.getByText('Le savais-tu ?').waitFor()
  await noHorizontalScroll()
  await shot('20-histoire')
})

await step('Jeux : racines, formes et mémo', async () => {
  await go('/jeux')
  await page.getByText('Le chasseur de racines').click()
  for (let i = 0; i < 10; i++) {
    if (i === 0) await shot('23-racines')
    await page.locator('.grid.grid-cols-2 button').first().click()
    await page.getByRole('button', { name: /Suivant|Résultat/ }).click()
  }
  await page.getByText(/\/ 10/).waitFor()
  await go('/jeux/formes')
  await page.getByText('À quelle forme appartient ce verbe ?').waitFor()
  await go('/jeux/oreille')
  await page.getByText('Écoute, puis touche le mot entendu.').waitFor()
  assert((await page.locator('.grid.grid-cols-2 button').count()) === 4, 'la dictée doit proposer 4 mots')
  await shot('28-oreille')
  await go('/jeux/memoire')
  const cards = page.getByRole('button', { name: 'Carte retournée' })
  assert((await cards.count()) === 12, 'le mémo doit compter 12 cartes')
  await cards.nth(0).click()
  await cards.nth(0).click()
  await page.getByText(/1 coup ·/).waitFor()
  await noHorizontalScroll()
  await shot('24-memo')
})

aside.push(step('Récif et quêtes : récolte, coffre, trésor conservé', async () => {
  const ctx = await browser.newContext({ ...iphone, locale: 'fr-FR', reducedMotion: 'reduce' }) // les boutons à récolter palpitent
  const pg = await ctx.newPage()
  pg.on('pageerror', (e) => errors.push(e.stack ?? e.message))
  await pg.addInitScript(() => {
    if (localStorage.getItem('jaa-progression-juliette')) return
    const d = new Date()
    const day = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
    // Toutes les quêtes possibles sont accomplies, quelle que soit la date du test.
    localStorage.setItem('jaa-progression-juliette', JSON.stringify({
      state: { xp: 700, activity: { [day]: 60 }, daily: { date: day, counts: { lecon: 1, reussite: 15, jeu: 1, combo: 5, ecoute: 8 }, claimed: [] } },
      version: 1,
    }))
  })
  await pg.goto(URL_BASE)
  const harvest = pg.getByRole('button', { name: /^Récolter 5 perles/ })
  assert((await harvest.count()) === 3, 'trois quêtes récoltables attendues')
  for (let n = 3; n > 0; n--) await harvest.first().click()
  await pg.getByRole('button', { name: /Ouvrir le coffre/ }).click()
  await pg.getByText('Coffre ouvert.').waitFor()
  // 15 au départ, 3 × 5, puis 10 du coffre.
  // Le bouton ouvre le guide, lu en cinq pages, puis disparaît partout.
  const invite = pg.getByRole('link', { name: /Clique ici/ })
  await invite.click()
  const guide = pg.getByRole('dialog')
  for (let n = 0; n < 4; n++) await guide.getByRole('button', { name: 'Suivant' }).click()
  await guide.getByRole('button', { name: 'Plonger !' }).click()
  await guide.waitFor({ state: 'detached' })
  for (const h of ['/recif', '/avatar', '/']) {
    await pg.goto(URL_BASE + '#' + h)
    await pg.getByRole('heading', { level: 1 }).waitFor()
    assert((await invite.count()) === 0, `le bouton du guide persiste sur ${h}`)
  }
  await pg.getByRole('link', { name: /Mon récif 40/ }).waitFor()
  await pg.goto(URL_BASE + '#/profils')
  await pg.getByRole('link', { name: /Revoir le guide/ }).click()
  await guide.getByText('Voici ton récif').waitFor()
  await guide.getByRole('button', { name: 'Passer' }).click()
  await guide.waitFor({ state: 'detached' })
  await pg.getByRole('button', { name: 'Saluer le dauphin' }).dispatchEvent('click')
  await pg.getByRole('status').getByText('dulfīn').waitFor()
  await pg.getByRole('button', { name: 'Poser l’étoile de mer pour 10 perles' }).click()
  await pg.reload()
  await pg.getByText('dans le récif').waitFor()
  assert((await guide.count()) === 0, 'le guide ne doit pas se rouvrir')
  const state = await pg.evaluate(() => JSON.parse(localStorage.getItem('jaa-progression-juliette')).state)
  assert(state.pearls === 30 && state.reef.includes('etoile'), `perles : ${state.pearls}, récif : ${state.reef}`)
  const [sw, iw] = await pg.evaluate(() => [document.documentElement.scrollWidth, window.innerWidth])
  assert(sw <= iw, `défilement horizontal : ${sw} > ${iw}`)
  await ctx.close()
}))

await step('Onglet « Plus » et progrès', async () => {
  await go('/plus')
  await page.getByText('Fiches de référence').waitFor()
  await go('/progres')
  await page.getByText('Boussole').waitFor()
  await noHorizontalScroll()
  await shot('14-progres')
})

await Promise.all(aside)

if (errors.length) {
  failures++
  console.log('✗ Erreurs JavaScript :\n  ' + errors.join('\n  '))
} else console.log('✓ Aucune erreur JavaScript')

await browser.close()
server.kill()
console.log(failures ? `\n${failures} échec(s).` : '\nTous les parcours passent.')
process.exit(failures ? 1 : 0)
