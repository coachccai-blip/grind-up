# Grind up

Plateforme de quêtes gamifiée pour élèves : un accompagnant donne des quêtes, les élèves les
réalisent, gagnent de l'XP, montent de niveau et se comparent sur un leaderboard.

**État : version 1.3.0.** Les six étapes du brief sont livrées ; la version 1.1 y ajoute une
bibliothèque d'exercices de mathématiques de 3e, prêts à être donnés aux élèves. L'admin crée des
quêtes dans cinq formats, ou reprend un exercice de la bibliothèque, les donne à ses élèves et
valide les réalisations. Chaque quête validée crédite de l'XP : niveau, série, badges. Le
leaderboard classe les élèves par missions accomplies, puis par XP, sur la semaine, le mois ou
depuis toujours ; l'admin peut l'animer avec des bots. Une vue d'ensemble lui montre ce qui
demande son attention, et ses paramètres règlent le barème, les bonus et l'export des données. Le
site s'installe sur l'écran d'accueil d'un téléphone. Les choix faits là où le brief ne tranchait
pas sont consignés dans [docs/decisions.md](docs/decisions.md).

## Mise en ligne sur Netlify

1. **Récupérer le zip.** Onglet _Releases_ du dépôt GitHub, fichier `quetes-v<version>.zip`.
2. **Se connecter à Netlify** sur <https://app.netlify.com>. Sans connexion, Netlify publie les
   fichiers tels quels, sans construire le projet.
3. **Première mise en ligne.** Glisser le zip sur <https://app.netlify.com/drop>. Netlify
   construit le projet et le publie à une adresse en `netlify.app`.
4. **Rendre le site public.** Sur les comptes Netlify créés depuis le 28 juillet 2026, un
   nouveau projet n'est visible que par son propriétaire. Pour l'ouvrir aux élèves : bouton
   _Make public_ du projet, ou _Project configuration > General > Visitor access > Project
   visibility_.
5. **Mises à jour.** Dans le tableau de bord du projet, sous _Production deploys_, glisser le
   nouveau zip. L'adresse ne change pas.

Aucune variable n'est à définir : le site fonctionne dès le dépôt du zip.

### Vérifier le déploiement

Ouvrir l'adresse du site suivie de `/sante`. La page lance le test et doit afficher **Test
réussi**, avec sept vérifications au résultat « Réussi » :

| Vérification                                 | Ce qu'elle prouve                                    |
| -------------------------------------------- | ---------------------------------------------------- |
| Affichage de la page                         | Le site statique est publié                          |
| Appel de la fonction serveur                 | La fonction est publiée et répond sous `/api/`       |
| Fonction serveur                             | Version de Node et contexte de déploiement           |
| Écriture dans la base                        | La fonction écrit ; le numéro augmente à chaque test |
| Relecture depuis le stockage                 | Ce qui est écrit est conservé et relu                |
| Protection contre les écritures concurrentes | Deux écritures simultanées ne peuvent pas s'écraser  |
| Copie quotidienne de la base                 | La sauvegarde du jour existe                         |

L'adresse `/api/sante` renvoie le même résultat sous forme de données : `"ok": true` quand tout
fonctionne. En cas d'échec, le bouton _Copier le détail_ de la page copie le diagnostic complet.

## Premiers pas

1. **Créer le compte admin.** Ouvrir `/inscription`, choisir un pseudo et un mot de passe,
   déplier _J'ai un code spécial_ et saisir `SuperAdmin`. Le compte arrive dans l'espace admin.
2. **Inviter les élèves.** La vue d'ensemble de l'espace admin affiche l'adresse d'inscription à
   leur transmettre. Chaque élève y choisit un pseudo et un mot de passe, puis reçoit son
   identifiant `XXXX-XXXX`, qu'il retrouve dans son profil.
3. **Créer une quête.** Dans _Quêtes_, choisir _Nouvelle quête_ : catégorie, format, titre,
   consigne, contenu, récompense, deadline, élèves. _Enregistrer le brouillon_ la garde pour
   plus tard ; _Publier la quête_ la donne aussitôt aux élèves choisis.
4. **Valider.** Les quêtes à réponse libre, et les quêtes déclaratives réglées ainsi, attendent
   dans _Validations_ : _Valider_ crédite l'XP, _Refuser_ demande à l'élève de recommencer.
5. **Suivre.** La _Vue d'ensemble_ montre les élèves actifs, les quêtes en cours, les
   réalisations à valider, les quêtes qui expirent dans les 48 h et les élèves inactifs depuis
   7 jours.
6. **Animer le classement.** Dans _Bots_, créer de faux participants qui progressent seuls. Les
   élèves ne savent pas qui est un bot, sauf si l'étiquette « Bot » est activée dans les
   _Paramètres_.
7. **Mot de passe oublié.** Dans _Élèves_, ouvrir la fiche de l'élève et choisir _Mot de passe
   temporaire_. L'élève se connecte avec, puis choisit aussitôt le sien.

### Bibliothèque d'exercices

Dans _Quêtes_, le bouton _Bibliothèque_ ouvre des exercices de mathématiques prêts à l'emploi,
qui suivent le programme de la classe de 3e. Ils sont rangés par thème ; un filtre et une
recherche aident à retrouver une notion.

Chaque exercice suit le même plan :

1. **un bref rappel du cours** : les définitions et les formules utiles ;
2. **un exemple expliqué** : une question du même genre, résolue pas à pas ;
3. **des questions pour pratiquer**, de la plus simple à la plus difficile ;
4. **la correction détaillée de chaque question**, que l'élève lit une fois sa quête validée.
   Dans un QCM, chaque mauvais choix correspond à une erreur courante, que la correction nomme.

_Utiliser cet exercice_ ouvre une nouvelle quête déjà remplie. Rien n'est enregistré à ce stade et
tout reste modifiable : il reste à choisir les élèves (tous, ou quelques-uns), puis à publier.

<!-- catalogue : début -->

**30 exercices, 9 thèmes.**

| Thème                            | Exercice                                        | Difficulté | Questions            |
| -------------------------------- | ----------------------------------------------- | ---------- | -------------------- |
| Nombres et calculs               | Fractions : les quatre opérations               | Moyen      | 6, QCM               |
| Nombres et calculs               | Puissances et notation scientifique             | Moyen      | 6, QCM               |
| Nombres et calculs               | Racines carrées                                 | Facile     | 6, QCM               |
| Nombres et calculs               | Nombres premiers et fractions irréductibles     | Moyen      | 6, QCM               |
| Calcul littéral                  | Développer et réduire                           | Facile     | 6, QCM               |
| Calcul littéral                  | Factoriser avec un facteur commun               | Moyen      | 6, QCM               |
| Calcul littéral                  | Identités remarquables : cas simples            | Facile     | 6, QCM               |
| Calcul littéral                  | Identités remarquables : cas difficiles         | Difficile  | 8, QCM               |
| Équations                        | Équations du premier degré                      | Moyen      | 6, réponses à saisir |
| Équations                        | Équations produit nul et équations x² = a       | Moyen      | 6, QCM               |
| Équations                        | Résoudre un problème avec une équation          | Difficile  | 6, réponses à saisir |
| Fonctions                        | Notion de fonction : image et antécédent        | Facile     | 6, QCM               |
| Fonctions                        | Fonctions linéaires et proportionnalité         | Moyen      | 6, QCM               |
| Fonctions                        | Fonctions affines                               | Moyen      | 6, QCM               |
| Proportionnalité et pourcentages | Pourcentages et évolutions                      | Moyen      | 6, réponses à saisir |
| Proportionnalité et pourcentages | Vitesse, durée, distance                        | Moyen      | 6, réponses à saisir |
| Proportionnalité et pourcentages | Ratios, partages et échelles                    | Facile     | 6, QCM               |
| Statistiques et probabilités     | Statistiques : moyenne, médiane, étendue        | Moyen      | 6, réponses à saisir |
| Statistiques et probabilités     | Probabilités : calculer une probabilité         | Facile     | 6, QCM               |
| Statistiques et probabilités     | Probabilités : expériences à deux épreuves      | Difficile  | 6, QCM               |
| Géométrie plane                  | Théorème de Pythagore et sa réciproque          | Moyen      | 7, réponses à saisir |
| Géométrie plane                  | Théorème de Thalès : calculer une longueur      | Moyen      | 6, réponses à saisir |
| Géométrie plane                  | Réciproque de Thalès : des droites parallèles ? | Difficile  | 6, QCM               |
| Géométrie plane                  | Trigonométrie : calculer une longueur           | Moyen      | 6, réponses à saisir |
| Géométrie plane                  | Trigonométrie : calculer un angle               | Moyen      | 6, réponses à saisir |
| Géométrie plane                  | Agrandissements, réductions et transformations  | Moyen      | 8, QCM               |
| Espace et grandeurs              | Volumes : pyramide, cône, boule                 | Moyen      | 6, QCM               |
| Espace et grandeurs              | Sections de solides et repérage dans l'espace   | Moyen      | 8, QCM               |
| Algorithmique                    | Programmes de calcul                            | Moyen      | 6, QCM               |
| Algorithmique                    | Algorithmes : variables, boucles et conditions  | Moyen      | 6, QCM               |

<!-- catalogue : fin -->

Des illustrations accompagnent le cours et certains énoncés (un carré découpé pour comprendre le
double produit, par exemple) ; elles ne montrent jamais une réponse attendue. Une situation de
géométrie reste décrite entièrement par son énoncé, et l'exemple commence par un schéma à main
levée. Les illustrations sont des fichiers SVG servis par le site lui-même (`public/figures/`).

### Dictées

Vingt dictées lues à voix haute : un parcours de dix, de la plus accessible au boss final, puis
« L'arène des boss », dix brevets blancs. Rien n'est à assigner : tous
les élèves les ont dans leur écran _Dictées_.

- **En classe :** espace admin, _Dictées_, _Ouvrir_. L'écran suit la séance : consignes (« Prenez
  une feuille de papier et un stylo »), première lecture, dictée par groupes de mots lus deux
  fois, relecture, puis correction à projeter avec ses pièges expliqués.
- **En autonomie :** l'élève prépare sa feuille, écoute autant de fois qu'il le veut, écrit, se
  relit, puis touche dans le texte les mots qu'il a mal écrits.
- **Le jeu :** XP à la première réussite (selon la difficulté), trois étoiles par dictée (3 fautes
  au plus, 8 au plus, ou aller au bout), rangs, records, quatre badges et un carnet des mots à revoir.
- **Après une dictée en classe,** l'élève choisit _J'ai déjà écrit cette dictée en classe_ pour
  compter ses fautes. Vous voyez alors ses résultats et les mots les plus manqués.

Les fautes sont comptées par l'élève lui-même : c'est un outil d'entraînement, pas une note. Pour
modifier un texte ou refaire un audio : [docs/dictees.md](docs/dictees.md). Voix de synthèse
« siwis », corpus SIWIS, licence CC-BY 4.0.

### Rappel du cours, exemple et corrections dans vos propres quêtes

Ces éléments ne sont pas réservés à la bibliothèque. Dans le formulaire d'une quête :

- _Rappel du cours et exemple expliqué_ : deux textes facultatifs, que l'élève lit avant la
  consigne ;
- _Correction détaillée_, sous chaque question d'une quête à réponse exacte ou d'un QCM : l'élève
  la lit une fois sa quête validée, sous la bonne réponse ; la correction d'une réponse fausse est
  déjà dépliée.

Tous s'écrivent avec la même mise en forme que la consigne.

Pour ajouter un exercice à la bibliothèque, suivre le guide [docs/bibliotheque.md](docs/bibliotheque.md).
Des tests relisent chaque exercice et recalculent toutes les égalités qu'ils savent lire.

### Paramètres et export

L'écran _Paramètres_ de l'espace admin règle :

- **le barème d'XP** : la récompense proposée pour une nouvelle quête selon sa difficulté (50,
  100, 200 et 400 XP à l'origine). Les bots y tirent l'XP de leurs missions ; les quêtes déjà
  créées gardent leur récompense ;
- **les bonus** : bonus d'avance et bonus sans faute (+10 % chacun à l'origine), et la part que
  garde une quête rendue en retard (50 %). Un changement vaut pour les validations suivantes :
  l'XP déjà gagnée ne bouge pas ;
- **les valeurs proposées pour une nouvelle quête** : seuil de réussite (80 %) et nombre de
  tentatives (3) ;
- **l'étiquette « Bot »** montrée ou non aux élèves.

Le même écran exporte les données en quatre fichiers CSV : élèves, quêtes, réalisations et
journal d'XP. Ils s'ouvrent d'un double clic dans Excel, LibreOffice ou Numbers (séparateur
point-virgule, accents reconnus, dates à l'heure de Paris). Ils ne contiennent ni mot de passe
ni identifiant interne.

### Installer Grind up sur l'écran d'accueil

Le site s'installe comme une application, sans passer par un magasin d'applications. Il lui
faut toujours une connexion : il ne fonctionne pas hors ligne.

- **iPhone ou iPad :** bouton _Partager_ du navigateur, puis _Sur l'écran d'accueil_.
- **Android :** menu du navigateur, puis _Ajouter à l'écran d'accueil_ ou _Installer
  l'application_.
- **Ordinateur :** dans Chrome ou Edge, icône d'installation à droite de la barre d'adresse.

Le profil de l'élève et les paramètres de l'admin rappellent la marche à suivre pour l'appareil
utilisé ; là où le navigateur le permet, un bouton _Installer l'application_ s'en charge.

### Changer le code admin

Le code `SuperAdmin` est connu de quiconque a lu ce dépôt. Pour le remplacer :

1. Dans Netlify, ouvrir _Project configuration > Environment variables_.
2. Ajouter la variable `ADMIN_SIGNUP_CODE` avec le code de votre choix.
3. Déposer à nouveau le zip : une variable n'est prise en compte qu'à la mise en ligne suivante.

Le code n'est vérifié que par le serveur et n'apparaît jamais dans le code envoyé au navigateur.
Les essais sont limités à 5 par heure et par adresse IP.

## Où sont les données

La base est un fichier SQLite rangé dans Netlify Blobs, l'espace de stockage de fichiers de
Netlify, inclus dans l'offre gratuite. La fonction serveur charge le fichier, applique le
changement dans une transaction, puis réenregistre le fichier à condition que personne ne l'ait
modifié entre-temps ; sinon elle recommence sur la nouvelle version.

- **Emplacement :** magasin `grind-up`, fichier `db/main.sqlite`, visible dans Netlify sous
  _Data & Storage > Blobs_. Il est stocké aux États-Unis, région par défaut de Netlify.
- **Sauvegardes :** à la première écriture de chaque jour, une copie est rangée dans
  `backups/main/AAAA-MM-JJ.sqlite`. Les sept plus récentes sont conservées. Une copie se
  télécharge depuis la même page de Netlify.
- **Images des consignes :** rangées dans le même magasin, sous `images/`, à côté de la base
  et non dedans. Elles ne font pas partie des copies quotidiennes.
- **Échelle :** ce stockage est prévu pour quelques dizaines d'élèves.
- **Structure :** elle évolue par migrations numérotées, dans `server/db/migrations/`. La
  fonction applique les nouvelles migrations à son premier appel après une mise en ligne. Une
  migration déjà appliquée ne se modifie jamais : une correction est une nouvelle migration.
- **Données personnelles :** sur un élève, seuls sont conservés son pseudo, l'empreinte de son
  mot de passe et son activité sur la plateforme. Les adresses IP ne sont jamais enregistrées :
  seule leur empreinte sert, le temps de compter les tentatives de connexion.

## Budget Netlify

L'offre gratuite donne 300 crédits par mois. Chaque mise en ligne en production en consomme 15 :
une mise en ligne par étape terminée, pas à chaque modification. Le reste (appels de la
fonction, requêtes, bande passante) est estimé à quelques centièmes de crédit par visite ; la
consommation réelle se suit dans le tableau de bord Netlify. Quand les crédits sont épuisés,
tous les projets du compte sont mis en pause jusqu'au cycle suivant.

## Développement

Il faut Node 22.13 ou plus récent.

```bash
npm install
```

```bash
npm run dev
```

Le site s'ouvre sur <http://localhost:5173>, avec la fonction serveur sous `/api/` et une base
locale, rangée dans `.netlify/blobs-local/`. Le module `dev/local-netlify.ts` tient lieu de
Netlify : il transmet à la fonction toute adresse sous `/api/` et sert le stockage avec
l'émulateur fourni par Netlify Blobs. La CLI de Netlify (`netlify dev`, port 8888) reste
utilisable, mais ce mode n'est pas couvert par les tests.

| Commande           | Rôle                                                               |
| ------------------ | ------------------------------------------------------------------ |
| `npm run dev`      | Lance le site, la fonction et la base en local                     |
| `npm run build`    | Compile l'interface dans `dist/`                                   |
| `npm run preview`  | Sert le site compilé sur le port 4173, avec la fonction et la base |
| `npm run demo`     | Remplit la base locale avec des données de démonstration           |
| `npm test`         | Tests des règles et de l'API                                       |
| `npm run test:e2e` | Parcours dans un navigateur, sur téléphone et sur ordinateur       |
| `npm run check`    | Mise en forme, analyse, types, tests et construction               |
| `npm run zip`      | Fabrique `quetes-v<version>.zip`                                   |

Avant le premier `npm run test:e2e`, installer le navigateur de test :

```bash
npx playwright install chromium
```

Les parcours dans le navigateur compilent le site et lancent leur propre serveur, sur le port
5180, avec une base neuve à chaque série : ils ne touchent pas aux données de `npm run dev`.
Chaque parcours est joué sur un téléphone de 360 px de large et sur un ordinateur. Chaque écran
y est aussi soumis à un contrôle d'accessibilité (axe, règles WCAG 2.2 de niveau A et AA), de
largeur, de taille des zones tactiles (44 px) et des champs (16 px).

Le parcours complet et une quête de chaque format sont aussi joués sur iPhone, avec le moteur
de Safari. Ce moteur s'installe à part ; l'action _Tests_ de GitHub le fait à chaque demande de
fusion :

```bash
npx playwright install --with-deps webkit
```

```bash
GRIND_UP_WEBKIT=1 npm run test:e2e
```

### Données de démonstration

```bash
npm run demo
```

Cette commande remplit la base locale, celle de `npm run dev`, avec 1 admin (`Coach`), 6 élèves,
3 bots et 10 quêtes couvrant les cinq formats, et trois semaines d'activité : XP, niveaux,
séries, badges, classement, réalisations à valider, quête refusée, quête qui expire bientôt.
Rien n'y est écrit à la main : chaque quête est créée, réalisée et validée par les règles de
l'application, à une date simulée.

Elle affiche le mot de passe commun à tous ces comptes, tiré au sort à chaque installation.
Elle ne s'exécute que sur une base vide. Pour repartir de zéro : arrêter `npm run dev`,
supprimer le dossier `.netlify/blobs-local`, relancer `npm run demo`. Elle n'agit jamais sur
le site publié.

### La fonction telle que Netlify l'empaquette

Sur Netlify, la fonction ne tourne pas à partir du code source mais d'un paquet fabriqué à la
mise en ligne. À chaque demande de fusion, l'action _Tests_ construit le zip avec l'outil de
Netlify, puis `scripts/verify-bundle.mjs` charge ce paquet seul et lui fait jouer un parcours
complet : test de déploiement, inscriptions, session, droits, quête, classement, paramètres,
export, bibliothèque. Pour le lancer à la main, depuis un dossier où le zip a été décompressé et ses dépendances installées :

```bash
npx netlify-cli@27.20.0 build --offline
```

puis, depuis le projet :

```bash
node scripts/verify-bundle.mjs <dossier construit>
```

## Fabriquer le zip

```bash
npm run zip
```

Le zip `quetes-v<version>.zip` apparaît à la racine du projet. Il contient le projet tel que
Netlify doit le construire, sans `node_modules`, sans `.git` et sans fichier `.env`. Le script
refuse de produire un zip de plus de 50 Mo ou contenant un fichier de plus de 10 Mo.

## Publier une version

1. Augmenter la version dans `package.json` et dans `shared/version.ts` (un test vérifie
   qu'elles sont identiques).
2. Fusionner la demande de fusion sur `main`.

L'action GitHub _Version_ crée alors la version `v<version>` dans l'onglet _Releases_ et y
attache le zip. L'action _Tests_ vérifie chaque demande de fusion.

## Sécurité

- **Mots de passe :** 8 caractères au moins, conservés sous forme d'empreinte scrypt, jamais en
  clair.
- **Session :** cookie signé, inaccessible au JavaScript de la page, valable 30 jours après la
  dernière visite.
- **Droits :** chaque route du serveur vérifie le rôle ; tout ce qui est sous `/api/admin` exige
  un admin, tout ce qui est sous `/api/quests` ou `/api/progress` exige un élève, et un test le
  contrôle pour chaque route. Un élève ne lit et ne modifie que ses propres quêtes.
- **Export :** réservé à l'admin. Les fichiers ne contiennent ni mot de passe ni identifiant
  interne, et un texte saisi par un utilisateur ne peut pas y devenir une formule de tableur.
- **Réponses attendues :** elles restent sur le serveur, qui corrige ; l'élève ne reçoit le
  corrigé, corrections détaillées comprises, qu'une fois sa quête validée.
- **Bibliothèque :** servie à l'admin seulement. Son contenu fait partie du code du serveur et
  ne figure pas dans le code envoyé au navigateur.
- **XP :** une quête est validée et créditée dans la même transaction, une seule fois, même en
  cas de double clic ou de requête rejouée.
- **Tentatives :** connexions, inscriptions et essais du code admin sont limités par adresse IP.
- **Navigateur :** la page n'exécute que les scripts du site et ne contacte que le site
  (politique de sécurité du contenu) ; elle ne peut pas être affichée dans une autre page.
- **Tiers :** aucun service autre que Netlify ne reçoit de données ; la police d'écriture est
  servie par le site lui-même.

Aucun secret ne doit entrer dans le dépôt ni dans le zip : ni mot de passe, ni clé, ni
fichier `.env`.

## Organisation du code

```
netlify.toml               construction, dossier publié, dossier des fonctions
index.html, src/           interface (React)
  app/                     routes, protection des pages par rôle, session, titre de l'onglet
  ui/                      composants partagés : bouton, carte, champ, avatar, fenêtre, lien
  features/                un dossier par espace : auth, student, admin, quests, progress,
                           leaderboard, install, deploy-check
  styles/                  palette et règles de la section 8
public/                    manifeste web, icônes de l'application, illustrations (figures/, engendrées)
shared/                    code commun à l'interface et au serveur
  rules/                   pseudo, identifiant, palette, avatars, quêtes, statuts, calcul de
                           l'XP, niveaux, série, badges, classement, bots, paramètres
  schemas/                 formats des échanges avec l'API
server/                    logique serveur
  app.ts                   assemblage des routes ; tout ce qui est sous /admin exige un admin
  auth/                    mots de passe, sessions, limitation des tentatives, comptes
  quests/                  quêtes : création, correction automatique, validation, crédit de l'XP
  library/                 bibliothèque : exercices de 3e par thème, outils de rédaction et de dessin
  progress/                progression : XP, niveau, série, badges, journal
  leaderboard/             classement par période, mouvement depuis la veille, podium
  bots/                    bots : réglages, progression calculée à la demande
  settings/                paramètres : barème, bonus, valeurs des nouvelles quêtes
  overview/                vue d'ensemble de l'admin
  export/                  fichiers CSV
  demo/                    données de démonstration
  routes/                  une par domaine : comptes, élèves, quêtes, classement, paramètres…
  db/                      base SQLite dans Netlify Blobs, migrations
netlify/functions/api.mts  point d'entrée unique de /api/*
dev/                       Netlify en local pour `npm run dev` ; installation de la démonstration
scripts/                   zip, vérification de la fonction empaquetée, démonstration, icônes
tests/                     unit/, api/, e2e/
docs/decisions.md          choix faits là où le brief ne tranchait pas
docs/bibliotheque.md       guide de rédaction et d'illustration des exercices de la bibliothèque
.github/workflows/         tests et publication des versions
```

Le code est en anglais ; les commentaires, les messages et cette documentation sont en français.
