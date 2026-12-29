import type { DictationSource } from './authoring.js'

/**
 * Les dix dictées, de la plus accessible au brevet blanc. Textes originaux,
 * écrits pour l'application ; les plus longs ont la longueur d'une dictée du
 * brevet (environ 600 signes).
 *
 * Après toute modification d'un texte, refaire son audio : voir docs/dictees.md.
 */
export const DICTATION_SOURCES: readonly DictationSource[] = [
  {
    id: 'le-port',
    title: 'Le port au petit matin',
    emoji: '⚓',
    difficulty: 'easy',
    teaser: 'Un quai, de la brume, et quelqu’un qui attend. Embarque pour ta première étape.',
    focus: ['Les terminaisons de l’imparfait', 'L’accord du verbe avec son sujet'],
    given: [],
    checks: [
      'Souligne chaque verbe, cherche son sujet, puis vérifie la terminaison.',
      'Le récit est à l’imparfait : -ait au singulier, -aient au pluriel.',
      'Un participe passé placé près d’un nom s’accorde avec lui.',
    ],
    text: `Au petit matin, / la brume enveloppait encore le port. / Les pêcheurs rangeaient leurs filets /
      sur le quai mouillé / et parlaient à voix basse. / Quelques mouettes tournaient /
      au-dessus des bateaux, / attirées par l’odeur du poisson. / Assise sur un vieux banc de bois, /
      une femme regardait l’horizon. / Elle attendait son fils, / parti en mer trois jours plus tôt. /
      Soudain, / une lumière blanche perça le brouillard. / La femme se leva et sourit. /
      Les cloches du village sonnaient sept heures : / la journée pouvait commencer.`,
    notes: [
      [
        'rangeaient leurs filets',
        'Le sujet « Les pêcheurs » est au pluriel : -aient. On garde le e après le g pour le son « j ». « Leurs » prend un s : ils ont plusieurs filets.',
      ],
      ['attirées par', 'Le participe se rapporte à « Quelques mouettes », féminin pluriel : -ées.'],
      ['Assise sur', 'Le participe se rapporte à « une femme » : féminin singulier.'],
      ['parti en mer', 'C’est le fils qui est parti : masculin singulier, sans e.'],
      ['perça', 'Passé simple : une action soudaine. La cédille garde le son « s » devant le a.'],
      [
        'pouvait commencer',
        'Après un verbe conjugué, le second verbe est à l’infinitif : -er. On peut dire « pouvait finir ».',
      ],
    ],
  },
  {
    id: 'le-nouveau',
    title: 'Le nouveau',
    emoji: '🎒',
    difficulty: 'easy',
    teaser:
      'Nouvelle ville, nouveau collège, aucun visage connu. Et si tout commençait par un mot ?',
    focus: ['Les homophones a / à, et / est, son / sont', 'Les terminaisons du présent'],
    given: ['Samir'],
    checks: [
      'Pour a / à : si tu peux dire « avait », écris a sans accent.',
      'Pour et / est : si tu peux dire « était », écris est.',
      'As-tu bien ouvert et fermé les guillemets ?',
    ],
    text: `Ce matin, / Samir est arrivé en avance au collège. / Ses mains sont froides /
      et son cœur bat très vite. / Il ne connaît personne, / car sa famille a déménagé /
      pendant les vacances. / Devant la grille, / des élèves rient / et se racontent leur été. /
      Samir hésite, / puis il s’approche d’un petit groupe. / « Tu es nouveau ? » /
      lui demande une fille / aux cheveux bouclés. / Il hoche la tête. /
      Elle lui montre alors la cour, / la cantine et le gymnase. / À midi, /
      Samir a déjà deux amis / et il n’a plus peur.`,
    notes: [
      [
        'Ses mains sont froides',
        '« Ses » : les mains de Samir. « Sont » : on peut dire « étaient ». L’adjectif s’accorde avec « mains », féminin pluriel.',
      ],
      ['et son cœur', '« Et » relie deux idées. « Son » : on peut dire « mon cœur ».'],
      [
        'a déménagé',
        'On peut dire « avait déménagé » : a sans accent, puis le participe passé en -é.',
      ],
      ['rient', 'Verbe rire au présent, 3e personne du pluriel : ri + ent.'],
      ['leur été', 'Chacun raconte son été : « leur » reste au singulier devant un nom singulier.'],
      ['À midi', 'On ne peut pas dire « avait midi » : à avec un accent, même en majuscule.'],
    ],
  },
  {
    id: 'le-grenier',
    title: 'Le grenier de grand-père',
    emoji: '🗝️',
    difficulty: 'easy',
    teaser: 'Une porte qui grince, des malles, une boîte fermée à clé. Qu’y a-t-il dedans ?',
    focus: ['L’imparfait avec « nous »', 'Les adjectifs et participes au pluriel'],
    given: [],
    checks: [
      'Avec « nous », l’imparfait finit par -ions.',
      'Repère chaque nom au pluriel : ses adjectifs sont-ils au pluriel ?',
      'Après « avoir », le participe s’accorde seulement avec un COD placé avant.',
    ],
    text: `Chaque été, / nous passions nos vacances / chez mon grand-père. / Quand il pleuvait, /
      ma sœur et moi montions au grenier. / Nous poussions la porte, / qui grinçait toujours, /
      et nous avancions / entre les malles poussiéreuses. / Il y avait là des jouets cassés, /
      de vieilles photographies / et des lettres jaunies / que personne ne lisait plus. /
      Un jour, / nous avons découvert / une boîte fermée à clé. /
      Que pouvait-elle bien contenir ? / Grand-père a souri / sans répondre. /
      Il nous a seulement promis / qu’un jour, elle serait à nous.`,
    notes: [
      ['ma sœur et moi montions', 'Le sujet « ma sœur et moi » équivaut à « nous » : -ions.'],
      [
        'grinçait',
        'Le sujet « qui » remplace « la porte » : singulier. La cédille garde le son « s ».',
      ],
      ['poussiéreuses', 'Accord avec « les malles », féminin pluriel.'],
      ['lettres jaunies', 'Participe employé comme adjectif : féminin pluriel, comme « lettres ».'],
      [
        'avons découvert',
        'Le COD « une boîte » est après le verbe : pas d’accord. Le t s’entend au féminin : découverte.',
      ],
      [
        'a seulement promis',
        'Le s muet s’entend au féminin : promise. Même chose pour « compris » et « permis ».',
      ],
    ],
  },
  {
    id: 'l-orage',
    title: 'L’orage sur la plaine',
    emoji: '⛈️',
    difficulty: 'medium',
    teaser: 'L’air est lourd, plus rien ne bouge. Prépare ton stylo : ça va gronder.',
    focus: ['Imparfait et passé simple', 'Le participe passé avec « être »'],
    given: ['s’amoncelaient'],
    checks: [
      'Décor à l’imparfait, actions soudaines au passé simple.',
      'Au passé simple, « ils » donne -èrent ou -urent.',
      'Avec « être », le participe s’accorde avec le sujet.',
    ],
    text: `La chaleur était devenue insupportable. / Au loin, / de lourds nuages noirs /
      s’amoncelaient au-dessus des collines. / Les oiseaux s’étaient tus / et les feuilles des peupliers /
      ne bougeaient plus. / Tout à coup, / un éclair déchira le ciel. / Le tonnerre gronda, /
      si fort que les vitres tremblèrent. / Puis la pluie s’abattit sur la plaine, / violente et glacée. /
      Les paysans, / surpris au milieu des champs, / coururent se réfugier / sous le hangar. /
      L’averse dura à peine un quart d’heure. / Quand le soleil reparut, /
      l’air sentait la terre mouillée / et toutes les couleurs / semblaient avoir été lavées.`,
    notes: [
      ['était devenue', 'Auxiliaire être : le participe s’accorde avec « la chaleur ».'],
      [
        's’étaient tus',
        'Verbe se taire : le participe s’accorde avec « les oiseaux », masculin pluriel.',
      ],
      [
        'ne bougeaient plus',
        'Le sujet est « les feuilles », pas « peupliers » : pluriel. On garde le e après le g.',
      ],
      ['violente et glacée', 'Même loin du nom, les adjectifs s’accordent avec « la pluie ».'],
      [
        'coururent se réfugier',
        'Courir, passé simple : un seul r, puis -urent. Le second verbe est à l’infinitif.',
      ],
      ['reparut', 'Passé simple de reparaître : -ut, sans accent circonflexe.'],
      ['avoir été lavées', 'Avec « été », on accorde avec le sujet : « toutes les couleurs ».'],
    ],
  },
  {
    id: 'la-lettre',
    title: 'La lettre du front',
    emoji: '✉️',
    difficulty: 'medium',
    teaser: 'Hiver 1916. À la lueur d’une bougie, un soldat écrit à celle qu’il aime.',
    focus: ['Le participe passé avec « avoir »', 'Le COD placé avant le verbe'],
    given: ['Louise', 'Jeanne', 'Émile'],
    checks: [
      'Avec « avoir », cherche le COD : placé avant, il commande l’accord.',
      '« Que » et « les » remplacent souvent ce COD : retrouve le nom.',
      'Au futur, « je » finit par -rai.',
    ],
    text: `Ma chère Louise, / j’ai bien reçu / les deux lettres que tu m’as envoyées. /
      Je les ai lues plusieurs fois, / le soir, / à la lueur d’une bougie. / Ici, /
      les journées sont longues / et la boue recouvre tout. / Hier, /
      nous avons creusé une nouvelle tranchée / sous une pluie battante. / Mes camarades et moi /
      partageons le pain, / les nouvelles et les silences. / Les chaussettes que ma mère a tricotées /
      me tiennent chaud. / Ne vous inquiétez pas pour moi. / Dis à notre petite Jeanne /
      que je pense à elle chaque jour / et que je rentrerai / dès que cette guerre sera finie. /
      Ton mari qui t’aime, / Émile.`,
    notes: [
      [
        'que tu m’as envoyées',
        'Le COD « que » remplace « les deux lettres » et il est placé avant : féminin pluriel.',
      ],
      ['Je les ai lues', '« Les » remplace « lettres », COD placé avant : lues.'],
      ['avons creusé', 'Le COD « une nouvelle tranchée » est après le verbe : pas d’accord.'],
      ['partageons', 'Le sujet équivaut à « nous » : -ons. On garde le e après le g.'],
      ['a tricotées', 'Le COD « que » remplace « les chaussettes », placé avant : -ées.'],
      ['Ne vous inquiétez pas', 'Impératif avec « vous » : -ez.'],
      ['rentrerai', 'Futur : -rai. On peut dire « nous rentrerons ».'],
    ],
  },
  {
    id: 'la-ville',
    title: 'La ville la nuit',
    emoji: '🌃',
    difficulty: 'medium',
    teaser: 'Quand tout devrait dormir, la ville s’éveille. Suis ses lumières.',
    focus: ['Le sujet placé après le verbe', 'Les marques du pluriel'],
    given: [],
    checks: [
      'Le sujet est parfois après le verbe : demande-toi « qui est-ce qui ? ».',
      '-s pour les noms et les adjectifs, -ent pour les verbes.',
      'Ces : on montre. Ses : on possède.',
    ],
    text: `La nuit tombe, / mais la ville ne dort pas. / Sur les boulevards brillent /
      des centaines d’enseignes multicolores. / Des voitures passent, /
      leurs phares se reflètent / dans les flaques. / Derrière les fenêtres éclairées /
      vivent des inconnus / dont on devine les silhouettes. / Un boulanger allume son four, /
      une infirmière rentre chez elle, / épuisée, / et deux étudiants courent /
      pour attraper le dernier métro. / Que pensent tous ces gens / qui se croisent sans se parler ? /
      Chacun garde ses secrets. / Vers cinq heures, / les premiers bus démarrent /
      et le ciel pâlit au-dessus des toits. / La ville se frotte les yeux.`,
    notes: [
      [
        'brillent',
        'Le sujet est après le verbe : ce sont « des centaines d’enseignes » qui brillent.',
      ],
      ['leurs phares', 'Chaque voiture a plusieurs phares : « leurs » avec un s.'],
      ['vivent des inconnus', 'Sujet inversé : « des inconnus » vivent derrière les fenêtres.'],
      ['épuisée', 'Entre virgules, mais accordé avec « une infirmière ».'],
      ['tous ces gens', '« Tous » au masculin pluriel ; « ces » montre les gens dont on parle.'],
      ['ses secrets', 'Les secrets de chacun, les siens : « ses ».'],
      ['pâlit', 'Pâlir au présent : il finit, il pâlit. L’accent circonflexe reste sur le a.'],
    ],
  },
  {
    id: 'le-choix',
    title: 'Le choix d’Inès',
    emoji: '🪚',
    difficulty: 'medium',
    teaser: 'Que faire après la troisième ? Inès a déjà sa petite idée.',
    focus: ['Futur ou conditionnel', 'La ponctuation du dialogue'],
    given: ['Inès'],
    checks: [
      'Avec « si » et l’imparfait, l’autre verbe est au conditionnel : -rais, -rait.',
      'Deux verbes qui se suivent, ou un verbe après « à » : infinitif en -er.',
      'Vérifie les guillemets, les traits d’union et les virgules du dialogue.',
    ],
    text: `Depuis des semaines, / Inès se posait la même question : / que ferait-elle après la troisième ? /
      Ses professeurs lui conseillaient / le lycée général. / Elle, pourtant, /
      rêvait de travailler le bois. / Dans l’atelier de son oncle, / elle avait appris /
      à choisir une planche, / à la scier et à la poncer. / « Si j’étais à ta place, /
      j’écouterais mon envie », / lui répétait-il. / Un soir, / elle rassembla son courage /
      et parla à ses parents. / Ils l’écoutèrent longtemps, / sans l’interrompre. /
      « Ce métier, tu l’as choisi, / dit enfin sa mère. / Tu y mettras tout ton cœur, /
      et nous te ferons confiance. »`,
    notes: [
      [
        'que ferait-elle',
        'Conditionnel : -ait. Le trait d’union relie le verbe et le pronom sujet.',
      ],
      [
        'lui conseillaient',
        'Le sujet est « Ses professeurs ». Attention à « lui », placé juste devant : il ne commande pas l’accord.',
      ],
      ['avait appris', 'Le s muet s’entend au féminin : apprise.'],
      [
        'à la scier et à la poncer',
        'Après « à », le verbe est à l’infinitif. On peut dire « à la finir ».',
      ],
      [
        'j’écouterais',
        'Après « Si j’étais », conditionnel : -rais. On peut dire « nous écouterions ».',
      ],
      ['tu l’as choisi', '« L’ » remplace « ce métier », masculin singulier : choisi.'],
      ['Tu y mettras', 'Futur avec « tu » : -ras. Mettre garde ses deux t.'],
    ],
  },
  {
    id: 'la-foret',
    title: 'La forêt retrouvée',
    emoji: '🌳',
    difficulty: 'hard',
    teaser: 'On la croyait condamnée. C’était compter sans ceux qui l’aiment.',
    focus: ['La voix passive', 'Les participes passés, avec être ou avoir'],
    given: ['nichoirs'],
    checks: [
      '« Ont été » suivi d’un participe : accorde avec le sujet.',
      'Un auxiliaire peut servir à plusieurs participes à la suite.',
      'Se sont / ce sont : si tu peux dire « il s’est », écris se.',
    ],
    text: `Autrefois, / cette forêt s’étendait / jusqu’aux portes de la ville. / Des chênes centenaires /
      y abritaient des milliers d’insectes, / d’oiseaux et de petits mammifères. / Peu à peu, /
      les arbres ont été abattus, / les ruisseaux détournés / et les clairières recouvertes de béton. /
      Les animaux qui y vivaient / se sont enfuis / ou ont disparu. / Aujourd’hui, /
      des habitants de tous âges / se sont réunis / pour sauver les derniers hectares. /
      Ils ont planté de jeunes arbres, / nettoyé les sentiers / et installé des nichoirs. /
      Leurs efforts n’ont pas été vains : / au printemps dernier, / des pics noirs, /
      que l’on croyait perdus pour toujours, / sont revenus nicher au cœur du bois.`,
    notes: [
      ['ont été abattus', 'Voix passive : le participe s’accorde avec « les arbres ».'],
      ['les ruisseaux détournés', '« Ont été » est sous-entendu : accord avec « les ruisseaux ».'],
      ['clairières recouvertes', 'Même construction : féminin pluriel.'],
      ['se sont enfuis', 'Verbe s’enfuir, avec être : accord avec « les animaux ».'],
      ['ont disparu', 'Avec avoir et sans COD : pas d’accord.'],
      [
        'ont planté',
        'Le COD « de jeunes arbres » est après : pas d’accord. De même pour « nettoyé » et « installé ».',
      ],
      [
        'vains',
        'Vain : inutile. Il s’accorde avec « leurs efforts ». À ne pas confondre avec vin ou vingt.',
      ],
      ['perdus pour toujours', 'Accord avec « des pics noirs », repris par « que ».'],
    ],
  },
  {
    id: 'le-spectacle',
    title: 'Le dernier spectacle',
    emoji: '🎭',
    difficulty: 'hard',
    teaser: 'Trois coups, un rideau rouge, une salle qui retient son souffle. À toi de jouer.',
    focus: ['Le plus-que-parfait', 'Les verbes pronominaux'],
    given: ['Clara'],
    checks: [
      'Pour chaque participe : quel auxiliaire ? Où est le COD ?',
      'Au passé simple, ne confonds pas -a, -it et -ut.',
      'S’était : c’est un verbe pronominal, écris s’ et non c’.',
    ],
    text: `Les trois coups avaient retenti / et la salle s’était tue. / Derrière le rideau, /
      Clara serrait contre elle / les feuilles qu’elle avait cent fois relues. / Cette scène, /
      elle l’avait jouée tous les soirs / pendant vingt ans. / Combien de spectateurs /
      avait-elle fait rire ou pleurer ? / Elle ne le savait plus. / Les projecteurs s’allumèrent, /
      éblouissants. / Toutes les peurs qui l’avaient assaillie / s’évanouirent /
      dès la première réplique. / Sa voix, claire et posée, / emplit le théâtre. /
      Quand elle eut prononcé les derniers mots, / un long silence s’installa, /
      puis les applaudissements éclatèrent. / Des inconnus s’étaient levés. / Clara s’inclina, /
      les yeux brillants : / jamais elle ne s’était sentie aussi vivante.`,
    notes: [
      ['s’était tue', 'Se taire : le participe s’accorde avec « la salle ».'],
      ['relues', 'Le COD « qu’ » remplace « les feuilles », placé avant : féminin pluriel.'],
      ['elle l’avait jouée', '« L’ » remplace « cette scène » : féminin singulier.'],
      ['fait rire ou pleurer', '« Fait » suivi d’un infinitif ne s’accorde jamais.'],
      ['éblouissants', 'Accord avec « les projecteurs », masculin pluriel.'],
      [
        'l’avaient assaillie',
        '« L’ » remplace Clara, COD placé avant : -ie. Le sujet, « les peurs », met l’auxiliaire au pluriel.',
      ],
      ['s’évanouirent', 'Le sujet est « toutes les peurs » : -irent.'],
      ['emplit', 'Passé simple, 3e personne du singulier : -it, sans accent.'],
      ['s’étaient levés', 'Accord avec « des inconnus », masculin pluriel.'],
      ['ne s’était sentie', 'Accord avec « elle », qui s’est sentie elle-même vivante.'],
    ],
  },
  {
    id: 'le-retour',
    title: 'Brevet blanc : Le retour',
    emoji: '🏰',
    difficulty: 'epic',
    teaser: 'Le boss final. Tout ce que tu as appris, dans une seule dictée. Respire, et fonce.',
    focus: ['Tous les accords', 'Quel que, le passé simple, la ponctuation'],
    given: ['Antoine', 'Marguerite'],
    checks: [
      'Relis une première fois pour les verbes, une deuxième pour les accords.',
      'Quel que, en deux mots, s’accorde avec le nom qui suit le verbe être.',
      'Vérifie les majuscules, les traits d’union et le point-virgule.',
    ],
    text: `Vingt ans avaient passé / quand Antoine revint / dans le village de son enfance. /
      Les maisons, / qu’il avait crues immenses, / lui parurent minuscules. /
      Les volets de l’école étaient clos ; / des herbes folles avaient envahi la cour / où, jadis, /
      résonnaient les cris des enfants. / Il s’arrêta devant la fontaine. / Combien d’heures /
      y avait-il passées / à rêver de voyages ? / Une vieille dame, / appuyée sur sa canne, /
      s’approcha de lui / et le dévisagea longuement. / « Ne serais-tu pas / le fils de Marguerite ? » /
      murmura-t-elle. / Antoine sentit sa gorge se nouer. / Quelqu’un, ici, /
      se souvenait encore de lui. / Quels que soient les chemins / que l’on a parcourus, /
      pensa-t-il, / il y a toujours un endroit / qui nous attend.`,
    notes: [
      ['qu’il avait crues', 'Le COD « qu’ » remplace « les maisons », placé avant : crues.'],
      ['lui parurent', 'Le sujet est « Les maisons » : passé simple pluriel, -urent.'],
      ['étaient clos', 'Accord avec « les volets » : le s est déjà là au singulier.'],
      ['avaient envahi', 'Le COD « la cour » est après le verbe : pas d’accord.'],
      [
        'résonnaient',
        'Sujet inversé : « les cris des enfants ». Résonner, faire du son ; raisonner, réfléchir.',
      ],
      ['y avait-il passées', 'Le COD « Combien d’heures » est placé avant : féminin pluriel.'],
      [
        'serais-tu',
        'Conditionnel avec « tu » : -rais. Trait d’union entre le verbe et le sujet inversé.',
      ],
      ['murmura-t-elle', 'Le t entre deux traits d’union évite la rencontre de deux voyelles.'],
      [
        'Quels que soient',
        'En deux mots devant le verbe être : accord avec « les chemins », et subjonctif.',
      ],
      ['a parcourus', 'Le COD « que » remplace « les chemins », placé avant : masculin pluriel.'],
    ],
  },
]
