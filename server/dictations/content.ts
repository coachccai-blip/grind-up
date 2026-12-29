import type { DictationSource } from './authoring.js'

/**
 * Le parcours de dix dictées, de la plus accessible au brevet blanc, puis dix autres
 * brevets blancs. Textes originaux,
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
  // Les brevets blancs : dix dictées de plus, toutes au niveau de l'épreuve.
  {
    id: 'l-aviatrice',
    title: 'L’aviatrice',
    emoji: '✈️',
    difficulty: 'epic',
    teaser: 'Un avion fragile, une promesse à tenir, et tout le ciel devant soi.',
    focus: ['Le participe passé et la place du COD', 'Quoi que, l’exclamation'],
    given: ['Adrienne'],
    checks: [
      'Pour chaque participe avec « avoir », cherche le COD et sa place.',
      'Entre deux virgules, un adjectif s’accorde quand même avec son nom.',
      'Vérifie la ponctuation : toutes les phrases ne finissent pas par un point.',
    ],
    text: `L’aube pointait à peine / quand Adrienne grimpa dans son avion. / Les mécaniciens, inquiets, / s’étaient rassemblés près de la piste. / Ils lui avaient répété cent fois / les dangers qu’elle courait. / Elle les avait écoutés / sans les croire. / Le moteur toussa, / puis rugit. / Quelques secondes plus tard, / les maisons, les routes et les champs / n’étaient plus que des taches colorées. / Vue d’en haut, / la mer semblait immobile. / Que d’heures elle avait consacrées / à étudier les cartes du ciel ! / Quoi qu’il arrive désormais, / elle aurait tenu / la promesse faite à son père. / Soudain, / les nuages qu’elle avait redoutés / se déchirèrent / et la côte apparut, / éclatante de lumière.`,
    notes: [
      ['inquiets', 'Accord avec « Les mécaniciens », même entre virgules.'],
      ['s’étaient rassemblés', 'Verbe pronominal, avec être : accord avec « Les mécaniciens ».'],
      [
        'lui avaient répété',
        'Le COD, « les dangers », est après : pas d’accord. « Lui » n’est pas un COD.',
      ],
      ['les avait écoutés', '« Les » remplace « les mécaniciens », COD placé avant : -és.'],
      ['Vue d’en haut', 'Le participe se rapporte à « la mer » : féminin singulier.'],
      ['elle avait consacrées', 'Le COD « Que d’heures » est placé avant : féminin pluriel.'],
      [
        'Quoi qu’il arrive',
        'En deux mots : on peut dire « quelle que soit la chose qui arrive ». Quoiqu’il, en un mot, veut dire « bien qu’il ».',
      ],
      ['la promesse faite', 'Participe employé comme adjectif : accord avec « la promesse ».'],
      ['avait redoutés', 'Le COD « qu’ » remplace « les nuages », placé avant : masculin pluriel.'],
    ],
  },
  {
    id: 'le-phare',
    title: 'Le gardien du phare',
    emoji: '🌊',
    difficulty: 'epic',
    teaser: 'Une nuit de tempête, un navire perdu, et une seule lampe pour le guider.',
    focus: [
      'Le participe passé avec « avoir » et avec « en »',
      'L’accord avec « aucun » et « tous »',
    ],
    given: [],
    checks: [
      '« En » n’entraîne pas d’accord du participe passé.',
      'Aucun est toujours suivi du singulier.',
      'Relie chaque verbe pronominal à son sujet.',
    ],
    text: `Chaque soir, / le vieux gardien gravissait les marches usées / qui menaient à la lanterne. / Il les connaissait toutes ; / il en avait même baptisé quelques-unes. / Cette nuit-là, / le vent hurlait et les vagues, / hautes comme des immeubles, / se brisaient contre les rochers. / Au large, / un navire cherchait sa route. / Les signaux qu’il avait lancés / s’étaient perdus dans la tempête. / Le gardien ralluma la lampe / que la pluie avait éteinte. / Ses mains tremblaient, / mais son regard restait fixé sur l’horizon. / Enfin, / une lueur lui répondit. / Tous les marins furent sauvés. / Aucun d’eux ne sut jamais / à qui il devait la vie.`,
    notes: [
      ['gravissait', 'Gravir, comme finir : deux s à l’imparfait.'],
      ['qui menaient', '« Qui » remplace « les marches » : pluriel, -aient.'],
      ['en avait même baptisé', 'Avec « en », le participe passé reste invariable.'],
      ['quelques-unes', 'Un trait d’union, et l’accord avec « marches » : féminin pluriel.'],
      ['hautes comme', 'Accord avec « les vagues ».'],
      ['avait lancés', 'Le COD « qu’ » remplace « Les signaux », placé avant : masculin pluriel.'],
      ['s’étaient perdus', 'Verbe pronominal : accord avec « Les signaux ».'],
      ['avait éteinte', 'Le COD « que » remplace « la lampe » : féminin. Au masculin, éteint.'],
      ['furent sauvés', 'Voix passive : accord avec « Tous les marins ».'],
      [
        'Aucun d’eux ne sut',
        'Aucun commande le singulier. Sut : passé simple de savoir, sans accent.',
      ],
    ],
  },
  {
    id: 'le-message',
    title: 'Le message',
    emoji: '🚲',
    difficulty: 'epic',
    teaser: 'La guerre, une bicyclette, un papier caché. Surtout, ne pas se retourner.',
    focus: ['Passé simple et conditionnel', 'Le participe passé et ses pronoms'],
    given: ['Rose'],
    checks: [
      'Une action achevée : passé simple. Une action à venir vue du passé : -rait.',
      'Remplace chaque « que » par le nom qu’il reprend.',
      'Après une préposition, le verbe est à l’infinitif.',
    ],
    text: `La route était déserte. / Rose pédalait, le cœur serré, / un message caché / dans la doublure de son manteau. / Elle avait à peine seize ans / et personne ne se méfiait d’elle. / Au bout du pont, / deux soldats lui firent signe de s’arrêter. / Les papiers qu’elle leur tendit étaient faux. / Ils les examinèrent lentement, / échangèrent quelques mots, / puis l’un d’eux fouilla son panier. / Il n’y trouva que des pommes et du pain. / « Circulez ! » / ordonna-t-il. / Rose repartit sans se retourner. / Ses jambes, / qu’elle avait crues si solides, / ne la portaient plus. / Des années plus tard, / elle raconterait cette peur / à ses petits-enfants, / mais jamais elle ne se vanterait / des vies qu’elle avait sauvées.`,
    notes: [
      ['le cœur serré', 'Accord avec « le cœur » : masculin singulier.'],
      ['lui firent signe', 'Faire au passé simple : ils firent.'],
      ['leur tendit', '« Leur » devant un verbe est un pronom : jamais de s.'],
      ['étaient faux', 'Le sujet est « Les papiers ». Faux garde son x au pluriel.'],
      [
        'échangèrent',
        'Passé simple pluriel : -èrent. Il échangea prend un e devant le a ; devant un è, il n’en faut pas.',
      ],
      ['sans se retourner', 'Après « sans », infinitif : -er.'],
      ['avait crues', 'Le COD « qu’ » remplace « Ses jambes » : féminin pluriel.'],
      ['raconterait', 'L’avenir vu depuis le passé se dit au conditionnel : -rait.'],
      ['petits-enfants', 'Trait d’union, et les deux mots au pluriel.'],
      ['avait sauvées', 'Le COD « qu’ » remplace « des vies » : féminin pluriel.'],
    ],
  },
  {
    id: 'le-tableau',
    title: 'Le portrait',
    emoji: '🖼️',
    difficulty: 'epic',
    teaser: 'Le musée est vide. Le gardien de nuit, lui, a rendez-vous avec un visage.',
    focus: ['Les adjectifs de couleur', 'Le sujet inversé'],
    given: ['Karim'],
    checks: [
      'Une couleur suivie d’un autre adjectif reste invariable.',
      'Cherche les sujets placés après leur verbe.',
      '-é, -er ou -ée : remplace par « finir » ou « fini ».',
    ],
    text: `Les visiteurs étaient partis / et les salles du musée / s’étaient vidées une à une. / Seul Karim, / le gardien de nuit, / arpentait encore les couloirs. / Depuis des mois, / un portrait l’intriguait : / celui d’une jeune fille / vêtue d’une robe bleu pâle. / Qui était-elle ? / Quels secrets cachaient ses yeux mi-clos ? / Aucune des notices qu’il avait lues / ne le disait. / Ce soir-là, / il s’approcha si près / qu’il distingua, / dans l’ombre du cadre, / deux lettres à demi effacées. / Personne, semblait-il, / ne les avait remarquées. / Karim sourit. / Les œuvres que l’on regarde longtemps / finissent toujours par nous parler. / Encore faut-il leur laisser le temps.`,
    notes: [
      ['étaient partis', 'Avec être : accord avec « Les visiteurs ».'],
      ['s’étaient vidées', 'Accord avec « les salles », féminin pluriel.'],
      ['vêtue', 'Le participe se rapporte à « une jeune fille ».'],
      ['bleu pâle', 'Une couleur formée de deux mots est invariable : pas de e à bleu.'],
      ['cachaient ses yeux', 'Sujet inversé : ce sont « ses yeux » qui cachent des secrets.'],
      ['mi-clos', '« Mi- » ne varie jamais ; clos a déjà son s.'],
      ['avait lues', 'Le COD « qu’ » remplace « des notices » : féminin pluriel.'],
      [
        'à demi effacées',
        '« À demi » est invariable ; « effacées » s’accorde avec « deux lettres ».',
      ],
      ['les avait remarquées', '« Les » remplace « deux lettres », placé avant : féminin pluriel.'],
      ['par nous parler', 'Après « par », infinitif : -er. « Nous » n’est pas le sujet.'],
    ],
  },
  {
    id: 'la-mine',
    title: 'La descente',
    emoji: '⛏️',
    difficulty: 'epic',
    teaser: 'Il a treize ans. Ce matin, il ne prend pas le chemin de l’école.',
    focus: ['L’accord avec plusieurs noms', 'Le conditionnel passé'],
    given: ['Augustin'],
    checks: [
      'Un nom masculin et un nom féminin ensemble : masculin pluriel.',
      'Les uns, les autres : tout est au pluriel.',
      'Vérifie les adjectifs séparés de leur nom.',
    ],
    text: `Avant l’aube, / des centaines d’ouvriers / marchaient en silence vers la mine. / On n’entendait que le bruit des sabots / sur les pavés glacés. / Augustin, / âgé de treize ans à peine, / suivait son père. / La veille, / sa mère avait recousu / la veste et le pantalon / que ses frères avaient portés avant lui. / Dans la cage, / les hommes se serrèrent / les uns contre les autres. / La descente commença. / L’air devint chaud, presque irrespirable, / et les lampes éclairaient / des visages déjà noircis. / Augustin pensa à l’école / qu’il avait quittée la semaine précédente, / aux livres qu’il n’ouvrirait plus. / Il aurait voulu pleurer. / Cependant, / lorsque son père / lui posa la main sur l’épaule, / il releva la tête.`,
    notes: [
      [
        'On n’entendait que',
        'Ne… que : le n’ s’entend à peine après « on ». Essaie « il n’entendait que ».',
      ],
      ['pavés glacés', 'Accord avec « les pavés », masculin pluriel.'],
      ['avait recousu', 'Le COD est après le verbe : pas d’accord.'],
      ['avaient portés', 'Le COD « que » remplace « la veste et le pantalon » : masculin pluriel.'],
      ['se serrèrent', 'Passé simple pluriel : -èrent. Deux r dans serrer.'],
      ['devint', 'Devenir au passé simple : -int, sans accent circonflexe.'],
      ['déjà noircis', 'Accord avec « des visages ».'],
      ['avait quittée', 'Le COD « qu’ » remplace « l’école » : féminin singulier.'],
      ['n’ouvrirait plus', 'L’avenir vu depuis le passé : conditionnel, -rait.'],
      ['aurait voulu', 'Conditionnel passé : aurait, puis le participe.'],
    ],
  },
  {
    id: 'le-dernier-kilometre',
    title: 'Le dernier kilomètre',
    emoji: '🏃',
    difficulty: 'epic',
    teaser: 'Des jambes de plomb, une foule en délire, et une main tendue.',
    focus: ['Quel que et les participes pronominaux', 'Le pluriel des noms et des adjectifs'],
    given: ['Nour'],
    checks: [
      'Quel que s’accorde avec le nom qui suit le verbe être.',
      'Dans une énumération, vérifie chaque pluriel.',
      'Pour un verbe pronominal, demande-toi avec qui il s’accorde.',
    ],
    text: `Il ne restait qu’un kilomètre. / Les jambes de Nour, / lourdes comme du plomb, / refusaient de lui obéir. / Autour d’elle, / la foule criait des encouragements / qu’elle n’entendait plus. / Tous les efforts / qu’elle avait fournis depuis un an / défilaient dans sa mémoire : / les réveils matinaux, / les entraînements sous la pluie, / les blessures mal soignées. / Allait-elle abandonner / si près du but ? / Une coureuse qu’elle ne connaissait pas / ralentit, / se tourna vers elle / et lui tendit la main. / « On finira ensemble », / souffla-t-elle. / Elles franchirent la ligne côte à côte, / épuisées mais heureuses. / Quelle que soit leur place au classement, / elles s’étaient senties victorieuses.`,
    notes: [
      ['lourdes comme', 'Accord avec « Les jambes ».'],
      ['la foule criait', 'Foule est un nom singulier, même s’il désigne beaucoup de gens.'],
      ['avait fournis', 'Le COD « qu’ » remplace « Tous les efforts » : masculin pluriel.'],
      ['matinaux', 'Un adjectif en -al fait son pluriel en -aux.'],
      [
        'mal soignées',
        '« Mal » est un adverbe, invariable ; « soignées » s’accorde avec « les blessures ».',
      ],
      ['Allait-elle abandonner', 'Deux verbes à la suite : le second est à l’infinitif.'],
      ['franchirent', 'Passé simple pluriel : -irent.'],
      ['épuisées mais heureuses', 'Accord avec « Elles », féminin pluriel.'],
      ['Quelle que soit', 'En deux mots devant le verbe être : accord avec « leur place ».'],
      ['s’étaient senties', 'Accord avec « elles », qui se sont senties elles-mêmes victorieuses.'],
    ],
  },
  {
    id: 'la-librairie',
    title: 'La vieille librairie',
    emoji: '📚',
    difficulty: 'epic',
    teaser: 'Au fond d’une ruelle, des livres jusqu’au plafond et un enfant qui dévore tout.',
    focus: ['Le sujet inversé et le passé simple', 'Le participe passé et ses pronoms'],
    given: [],
    checks: [
      'Le passé simple à la première personne finit par -ai pour les verbes en -er.',
      'Imparfait ou passé simple ? Remplace « je » par « il ».',
      'Repère les sujets placés loin du verbe.',
    ],
    text: `Au fond d’une ruelle oubliée / se trouvait une minuscule librairie. / Des piles de livres, / plus ou moins stables, / montaient jusqu’au plafond. / Le propriétaire, / un homme aux cheveux blancs, / prétendait les avoir tous lus. / Quand j’étais enfant, / je m’y réfugiais dès que je le pouvais. / Assis par terre, / je dévorais les aventures / que d’autres avaient imaginées / et j’oubliais les miennes. / Un matin, / je trouvai le rideau baissé. / Quelques lignes, écrites à la hâte, / annonçaient la fermeture. / Les livres s’étaient envolés, / mais les histoires, elles, / ne m’ont jamais quitté. / Peut-être est-ce pour cela / qu’à mon tour, / je me suis mis à écrire.`,
    notes: [
      ['se trouvait', 'Sujet inversé au singulier : « une minuscule librairie ».'],
      ['montaient', 'Le sujet est « Des piles » : pluriel.'],
      ['les avoir tous lus', '« Les » remplace les livres, COD placé avant : lus.'],
      ['réfugiais', 'Imparfait, une habitude : -ais. On peut dire « il se réfugiait ».'],
      ['avaient imaginées', 'Le COD « que » remplace « les aventures » : féminin pluriel.'],
      ['je trouvai', 'Passé simple, un seul matin : -ai. On peut dire « il trouva ».'],
      ['écrites à la hâte', 'Accord avec « Quelques lignes ». Hâte prend un accent circonflexe.'],
      ['s’étaient envolés', 'Verbe pronominal : accord avec « Les livres ».'],
      [
        'm’ont jamais quitté',
        'Le COD « m’ » désigne le narrateur, « assis » : masculin singulier.',
      ],
      ['me suis mis', 'Le s muet s’entend au féminin : mise.'],
    ],
  },
  {
    id: 'la-caravane',
    title: 'La caravane',
    emoji: '🐪',
    difficulty: 'epic',
    teaser: 'Trois jours de désert, presque plus d’eau. Qui osera montrer le chemin ?',
    focus: ['Tout devant un adjectif', 'L’impératif et les pronoms'],
    given: ['Leïla'],
    checks: [
      'Tout qui veut dire « très » ne varie pas devant un masculin.',
      'À l’impératif, le pronom suit le verbe avec un trait d’union.',
      'Un adjectif peut être loin du nom qu’il décrit.',
    ],
    text: `Depuis trois jours, / la caravane avançait sous un soleil de plomb. / Les dunes se succédaient, / toutes semblables et pourtant différentes. / Les réserves d’eau / que les voyageurs avaient emportées / diminuaient dangereusement. / Nul ne se plaignait ; / on échangeait seulement / des regards soucieux. / Leïla, la plus jeune, / observait le ciel. / Sa grand-mère lui avait appris / à reconnaître les étoiles / et à se fier au vent. / « Suivez-moi », / dit-elle soudain. / Les adultes hésitèrent. / Devaient-ils faire confiance à une enfant ? / Quelques heures plus tard, / des palmiers surgirent à l’horizon. / Tout épuisés qu’ils étaient, / ils se mirent à courir. / L’eau fraîche / n’avait jamais paru aussi précieuse.`,
    notes: [
      ['se succédaient', 'Le sujet est « Les dunes » : -aient. Deux c, un seul d.'],
      ['toutes semblables', 'Accord avec « Les dunes », féminin pluriel.'],
      ['avaient emportées', 'Le COD « que » remplace « Les réserves » : féminin pluriel.'],
      ['Nul ne se plaignait', 'Nul veut dire « personne » : verbe au singulier.'],
      ['regards soucieux', 'Un adjectif en -eux ne change pas au masculin pluriel.'],
      ['et à se fier', 'Après « à », infinitif : -er.'],
      ['Suivez-moi', 'Impératif : trait d’union entre le verbe et le pronom.'],
      ['surgirent', 'Passé simple pluriel : -irent.'],
      [
        'Tout épuisés',
        '« Tout » veut dire « très » : adverbe, invariable devant un adjectif masculin.',
      ],
      ['fraîche', 'Frais fait fraîche au féminin.'],
    ],
  },
  {
    id: 'l-ocean',
    title: 'Les géants de l’océan',
    emoji: '🐋',
    difficulty: 'epic',
    teaser: 'On les croyait disparus à jamais. Sous la surface, quelque chose a changé.',
    focus: ['La voix passive et les pronominaux', 'L’hypothèse au conditionnel'],
    given: ['récifs'],
    checks: [
      'Avec « si » et l’imparfait, l’autre verbe est au conditionnel.',
      '« Ont été » suivi d’un participe : accorde avec le sujet.',
      'Leur devant un nom peut prendre un s.',
    ],
    text: `Longtemps, / les hommes ont cru l’océan inépuisable. / Ils y ont pêché des tonnes de poissons, / y ont déversé leurs déchets / et ne se sont guère souciés / des conséquences. / Les scientifiques, eux, / s’étaient alarmés très tôt ; / on ne les a pas toujours écoutés. / Aujourd’hui, / les baleines / que l’on avait chassées sans relâche / reviennent peu à peu / le long de certaines côtes. / Des récifs entiers, jadis détruits, / ont été replantés / par des plongeurs bénévoles. / Rien n’est pourtant gagné. / Chaque geste compte, / aussi petit soit-il. / Si nous le voulions vraiment, / nous pourrions transmettre à nos enfants / des mers vivantes, / où chanteraient encore / les géants des profondeurs.`,
    notes: [
      [
        'ont déversé leurs déchets',
        'Le COD est après : pas d’accord. « Leurs » devant un nom pluriel prend un s.',
      ],
      ['se sont guère souciés', 'Verbe pronominal : accord avec « Ils ».'],
      ['s’étaient alarmés', 'Accord avec « Les scientifiques ».'],
      ['toujours écoutés', '« Les » remplace « Les scientifiques », COD placé avant : -és.'],
      ['avait chassées', 'Le COD « que » remplace « les baleines » : féminin pluriel.'],
      ['jadis détruits', 'Accord avec « Des récifs », masculin pluriel.'],
      ['ont été replantés', 'Voix passive : accord avec « Des récifs ».'],
      ['soit-il', 'Subjonctif d’être, avec un trait d’union devant le pronom inversé.'],
      ['nous le voulions', 'Après « Si », imparfait : -ions.'],
      ['chanteraient', 'Sujet inversé : « les géants ». Conditionnel pluriel : -raient.'],
    ],
  },
  {
    id: 'le-grand-jour',
    title: 'Le grand jour',
    emoji: '🎓',
    difficulty: 'epic',
    teaser: 'Des tables bien alignées, un silence complet. Cette fois, c’est pour de vrai.',
    focus: ['Tous les accords, encore', 'L’exclamation et le passé dans le passé'],
    given: ['Maya'],
    checks: [
      'Relis pour les verbes, puis pour les accords, puis pour la ponctuation.',
      'Tout devant « aussi » est un adverbe.',
      'Quel que : deux mots, et un accord.',
    ],
    text: `Dans quelques heures, / tout serait terminé. / Les élèves, assis en silence, / attendaient, le stylo à la main. / On aurait entendu une mouche voler. / Maya révisait dans sa tête les règles / qu’elle avait apprises, oubliées, / puis réapprises. / Que de dictées elle avait recommencées / avant de réussir ! / Ses professeurs lui avaient souvent répété / que la peur s’efface / dès que l’on se met au travail. / Elle respira profondément. / Autour d’elle, / ses camarades semblaient tout aussi émus. / Les feuilles furent distribuées. / Puis une voix claire / prononça la première phrase. / Maya sourit : / ces mots-là, / elle les avait déjà rencontrés. / « Quelles que soient les difficultés, / pensa-t-elle, / je suis prête. »`,
    notes: [
      [
        'assis en silence',
        'Accord avec « Les élèves » : assis a déjà son s au masculin singulier.',
      ],
      ['On aurait entendu', 'Conditionnel passé. Pas de n’ ici : la phrase n’est pas négative.'],
      [
        'avait apprises, oubliées',
        'Le COD « qu’ » remplace « les règles » : tous les participes sont au féminin pluriel.',
      ],
      ['avait recommencées', 'Le COD « Que de dictées » est placé avant : féminin pluriel.'],
      ['avaient souvent répété', 'Pas de COD placé avant : « lui » veut dire « à elle ».'],
      [
        'tout aussi émus',
        '« Tout » est un adverbe, invariable ; « émus » s’accorde avec « ses camarades ».',
      ],
      ['furent distribuées', 'Voix passive : accord avec « Les feuilles ».'],
      ['les avait déjà rencontrés', '« Les » remplace « ces mots-là » : masculin pluriel.'],
      [
        'Quelles que soient',
        'En deux mots devant le verbe être : accord avec « les difficultés ».',
      ],
      ['je suis prête', 'Prêt fait prête au féminin. Près, lui, indique la distance.'],
    ],
  },
]
