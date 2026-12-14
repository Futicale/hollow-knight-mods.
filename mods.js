/* ==========================================================================
   mods.js : la base de données du catalogue
   ==========================================================================

   COMMENT AJOUTER UN MOD (par copier-coller)
   ------------------------------------------
   1. Copie le modèle ci-dessous (de « { » jusqu’à « }, »).
   2. Colle-le juste après le dernier mod de la liste MODS, avant le « ]; ».
   3. Remplis les valeurs entre guillemets. N’oublie pas la virgule à la fin.

   MODÈLE :

   {
     id: "nom-unique-sans-espaces",        // identifiant unique, en minuscules
     name: "Nom du mod",
     creator: "Pseudo du créateur",
     category: "Gameplay",                 // exactement l’une des CATEGORIES ci-dessous
     description: "Une ou deux phrases pour la carte.",
     details: "Description complète, affichée dans la fenêtre « Détails ».",
     requirements: [                       // laisse [] s’il n’y a aucun prérequis
       "Modding API",
       "Un autre mod nécessaire"
     ],
     image: "images/nom-du-mod.jpg",       // URL externe ou fichier du dépôt (voir ci-dessous)
     url: "https://github.com/auteur/depot/releases/latest",  // lien direct vers le téléchargement
     source: "GitHub"                      // nom affiché sur le bouton : « Voir sur GitHub »
   },

   BON À SAVOIR
   ------------
   - LIEN DE TÉLÉCHARGEMENT : la plupart des mods Hollow Knight sont publiés
     sur GitHub, pas sur Nexus Mods. Pour un mod GitHub, ajoute
     « /releases/latest » à l’adresse de son dépôt : tu arrives directement sur
     la dernière version, avec les fichiers à télécharger. Pour un mod Nexus,
     colle l’adresse de sa page et écris source: "Nexus Mods".
     Si tu omets « source », le bouton affiche « Voir sur Nexus Mods ».
   - Les guillemets doivent rester droits (" ") et chaque ligne se termine par
     une virgule, sauf la dernière propriété d’un mod.
   - Pour mettre un guillemet dans un texte, écris-le avec un antislash : \"
   - IMAGE : télécharge l’image, place-la dans le dossier « images » de ton
     dépôt GitHub et écris "images/nom.jpg". Tu peux aussi coller l’adresse
     d’une image en ligne (clic droit, « Copier l’adresse de l’image »), mais
     elle disparaîtra si le site d’origine la supprime.
   - Si « image » est vide ("") ou si le lien ne fonctionne pas, le site
     affiche un visuel de remplacement avec l’initiale du mod.
   ========================================================================== */

// Catégories proposées dans les filtres (le bouton « Tous » est ajouté tout seul).
// Pour une nouvelle catégorie, ajoute-la ici, puis utilise exactement le même nom dans un mod.
const CATEGORIES = ["Gameplay", "Skins", "Boss & Défis", "Utilitaire", "Randomizer"];

const MODS = [
  {
    id: "lumafly",
    name: "Lumafly",
    creator: "TheMulhima",
    category: "Utilitaire",
    description: "Le gestionnaire de mods moderne : installe, met à jour et active tes mods en quelques clics.",
    details: "Lumafly télécharge les mods depuis la liste de la communauté et les place automatiquement dans le bon dossier. Il installe aussi l’API de modding et gère les dépendances à ta place, ce qui évite la plupart des erreurs d’installation manuelle. C’est le point de départ recommandé si tu n’as encore jamais modifié Hollow Knight.",
    requirements: [
      "Hollow Knight installé sur ton ordinateur",
      "Aucun autre mod nécessaire"
    ],
    image: "",
    url: "https://www.nexusmods.com/hollowknight/mods/51",
    source: "Nexus Mods"
  },
  {
    id: "randomizer-4",
    name: "Randomizer 4",
    creator: "homothety",
    category: "Randomizer",
    description: "Mélange les objets, charmes et capacités dans tout Hallownest. Chaque partie devient une nouvelle aventure.",
    details: "Randomizer 4 redistribue les objets du jeu à des endroits inattendus : le sort de plongée peut se cacher à la Cité des Larmes et un charme se trouver au fond du Nid-Profond. Le mod propose de nombreux réglages (objets, transitions, skips), des profils de réglages et des journaux de suivi pour t’aider dans ta partie. Il accepte des mods de connexion qui ajoutent de nouvelles options.",
    requirements: [
      "Modding API pour la version 1.5 du jeu (installée automatiquement par Lumafly ou Scarab)",
      "Dépendances : ItemChanger, MenuChanger, RandomizerCore, RandomizerCore.Json, Benchwarp, QoL (installées automatiquement par Lumafly ou Scarab)",
      "Une nouvelle partie : le mod ne modifie pas une sauvegarde existante"
    ],
    image: "",
    url: "https://github.com/homothetyhk/RandomizerMod/releases/latest",
    source: "GitHub"
  },
  {
    id: "hkmp",
    name: "Hollow Knight Multiplayer",
    creator: "Extremelyd1",
    category: "Gameplay",
    description: "Explore Hallownest avec d’autres joueurs en hébergeant ou en rejoignant une partie.",
    details: "Hollow Knight Multiplayer (HKMP) permet à un joueur d’héberger une partie et aux autres de le rejoindre pour vivre l’aventure ensemble. L’interface du mod se trouve dans le menu de pause du jeu. Le mod prend aussi en charge des skins pour les joueurs et des extensions (addons) créées par la communauté.",
    requirements: [
      "Modding API pour la version 1.5 du jeu (installée automatiquement par Lumafly ou Scarab)",
      "Tous les joueurs doivent avoir la même version du mod",
      "Un joueur qui héberge la partie (ou un serveur dédié)"
    ],
    image: "",
    url: "https://github.com/Extremelyd1/HKMP/releases/latest",
    source: "GitHub"
  },
  {
    id: "custom-knight",
    name: "Custom Knight",
    creator: "PrashantMohta",
    category: "Skins",
    description: "Change l’apparence du Chevalier avec des skins créés par la communauté.",
    details: "Custom Knight charge des planches de textures personnalisées pour le Chevalier, mais aussi pour les sorts, les charmes, l’interface et l’inventaire. Avec sa fonction d’échange (« Swapper »), il peut même modifier l’apparence des ennemis, des boss et de l’environnement. On peut changer de skin en cours de jeu depuis le menu du mod.",
    requirements: [
      "Modding API pour la version 1.5 du jeu (installée automatiquement par Lumafly ou Scarab)",
      "Dépendances : Satchel (installées automatiquement par Lumafly ou Scarab)",
      "Au moins un skin à télécharger séparément"
    ],
    image: "",
    url: "https://github.com/PrashantMohta/HollowKnight.CustomKnight/releases/latest",
    source: "GitHub"
  },
  {
    id: "godseekerplus",
    name: "GodSeekerPlus",
    creator: "Clazex",
    category: "Boss & Défis",
    description: "Améliore Godhome : relance immédiate des combats, déblocage des panthéons et réglages de défi.",
    details: "GodSeekerPlus propose des options de défi pour la Salle des Dieux : activer la Fureur des Déchus à l’entrée des combats, ajouter de la Force de Vie ou de l’Âme au départ, diviser les dégâts subis dans les panthéons, ou relancer immédiatement un combat à la mort pour s’entraîner sur un boss. Il peut aussi débloquer automatiquement les panthéons, le Radiant et les modes Âme d’Acier et Chercheur de Dieux. Toutes les options se règlent en jeu.",
    requirements: [
      "Modding API pour la version 1.5 du jeu (installée automatiquement par Lumafly ou Scarab)",
      "Dépendances : Satchel, Osmi (installées automatiquement par Lumafly ou Scarab)",
      "Avoir accès à Godhome (DLC « Godmaster »)"
    ],
    image: "",
    url: "https://github.com/Clazex/HollowKnight.GodSeekerPlus/releases/latest",
    source: "GitHub"
  },
  {
    id: "scarab",
    name: "Scarab",
    creator: "fifty-six",
    category: "Utilitaire",
    description: "Un gestionnaire de mods plus ancien que Lumafly, simple et efficace.",
    details: "Scarab est un gestionnaire de mods pour Hollow Knight conçu pour simplifier l’installation. Télécharge la dernière version, décompresse-la et lance-la : une fois les mods installés, ils apparaissent en haut à gauche de l’écran titre du jeu. Utilise soit Scarab, soit Lumafly, mais évite de mélanger les deux sur la même installation.",
    requirements: [
      "Hollow Knight installé sur ton ordinateur",
      "Aucun autre mod nécessaire"
    ],
    image: "",
    url: "https://github.com/fifty-six/Scarab/releases/latest",
    source: "GitHub"
  },
  {
    id: "lore-randomizer",
    name: "Lore Randomizer",
    creator: "Korz",
    category: "Randomizer",
    description: "Ajoute au Randomizer 4 des objets et des emplacements liés à l’histoire d’Hallownest.",
    details: "Lore Randomizer est une connexion pour Randomizer 4 : elle ajoute un ensemble d’objets et d’emplacements liés au lore (les textes et dialogues du monde). C’est un complément pour les joueurs de Randomizer qui ont déjà fait plusieurs parties.",
    requirements: [
      "Modding API pour la version 1.5 du jeu (installée automatiquement par Lumafly ou Scarab)",
      "Dépendances : Randomizer 4, LoreCore (installées automatiquement par Lumafly ou Scarab)"
    ],
    image: "",
    url: "https://github.com/Korzer420/LoreRandomizer/releases/latest",
    source: "GitHub"
  },
  {
    id: "lightbringer",
    name: "Lightbringer",
    creator: "753, 56, a2659802 et Théodore",
    category: "Gameplay",
    description: "Une refonte du jeu : une lance de lumière, de nouveaux charmes et des sorts radiants.",
    details: "Lightbringer est une refonte majeure du gameplay : tu traverses Hallownest avec une lance de lumière qui remplace ton clou, de nouveaux charmes et des sorts radiants, à la recherche de la lumière qui hante nos rêves. Un bon choix si tu connais déjà bien le jeu de base. Selon plusieurs joueurs, il peut entrer en conflit avec d’autres mods : teste-le seul d’abord.",
    requirements: [
      "Modding API pour la version 1.5 du jeu (installée automatiquement par Lumafly ou Scarab)",
      "Aucune autre dépendance indiquée dans la liste officielle"
    ],
    image: "",
    url: "https://github.com/TheodoreChristianRadu/Lightbringer/releases/latest",
    source: "GitHub"
  },
  {
    id: "custom-knight-super-animation",
    name: "CustomKnightSuperAnimationAddon",
    creator: "RedFrog6002",
    category: "Skins",
    description: "Permet d’ajouter des animations personnalisées aux skins de Custom Knight.",
    details: "Cette extension de Custom Knight permet d’insérer des planches de sprites personnalisées pour les animations. Elle s’adresse surtout aux créateurs de skins qui veulent aller plus loin que de simples textures. Les outils d’export sont décrits sur la page du projet.",
    requirements: [
      "Modding API pour la version 1.5 du jeu (installée automatiquement par Lumafly ou Scarab)",
      "Dépendances : FrogCore, Custom Knight (installées automatiquement par Lumafly ou Scarab)"
    ],
    image: "",
    url: "https://github.com/dplochcoder/CustomKnightSuperAnimationAddon/releases/latest",
    source: "GitHub"
  },
  {
    id: "pale-court",
    name: "Pale Court",
    creator: "L’équipe Pale Court",
    category: "Boss & Défis",
    description: "Affronte de puissants champions, découvre de nouveaux charmes, des secrets et une nouvelle bande-son.",
    details: "Pale Court est un grand projet collectif de la communauté : il te propose d’affronter les plus puissants champions de Hallownest, avec de nouveaux charmes, de nouveaux secrets et de nouvelles histoires, le tout accompagné d’une bande-son inédite. Le mod est distribué en archives selon le système (Windows, Linux, Mac).",
    requirements: [
      "Modding API pour la version 1.5 du jeu (installée automatiquement par Lumafly ou Scarab)",
      "Dépendances : FrogCore, SFCore, Vasi (installées automatiquement par Lumafly ou Scarab)"
    ],
    image: "",
    url: "https://github.com/PaleCourt/PaleCourt/releases/latest",
    source: "GitHub"
  },
  {
    id: "benchwarp",
    name: "Benchwarp",
    creator: "homothety",
    category: "Utilitaire",
    description: "Choisis un banc dans le menu de pause et téléporte-toi pour y réapparaître.",
    details: "Benchwarp ajoute au menu de pause une liste cliquable de bancs. Après avoir choisi un banc, utilise le bouton de téléportation (ou sauvegarde et quitte) pour t’y rendre. Par défaut, seuls les bancs visités après l’installation du mod sont proposés. Le mod permet aussi de poser des bancs et de se téléporter vers des transitions de salles. Il corrige un bug qui pouvait bloquer le joueur en interagissant avec un banc avant l’apparition du titre de zone.",
    requirements: [
      "Modding API pour la version 1.5 du jeu (installée automatiquement par Lumafly ou Scarab)"
    ],
    image: "",
    url: "https://github.com/homothetyhk/HollowKnight.BenchwarpMod/releases/latest",
    source: "GitHub"
  },
  {
    id: "enemy-randomizer",
    name: "Enemy Randomizer",
    creator: "Kerr1291",
    category: "Randomizer",
    description: "Remplace les ennemis du jeu par d’autres, tirés au hasard.",
    details: "Enemy Randomizer mélange les ennemis et certains éléments liés pour rendre chaque salle imprévisible. La version publiée porte le nom « Alpha » : elle peut donc être moins stable que les mods plus anciens, pense à sauvegarder avant de l’essayer.",
    requirements: [
      "Modding API pour la version 1.5 du jeu (installée automatiquement par Lumafly ou Scarab)",
      "Dépendances : Satchel (installées automatiquement par Lumafly ou Scarab)"
    ],
    image: "",
    url: "https://github.com/Kerr1291/EnemyRandomizer/releases/latest",
    source: "GitHub"
  },
  {
    id: "nightmare-spark",
    name: "Nightmare Spark",
    creator: "RiverRobot",
    category: "Gameplay",
    description: "Un nouveau charme sur le thème de la Troupe Grimm, avec des synergies de charmes.",
    details: "Nightmare Spark ajoute un charme inspiré de la Troupe Grimm et plusieurs synergies avec les charmes existants. C’est un petit mod qui change la façon de construire ton équipement sans transformer tout le jeu.",
    requirements: [
      "Modding API pour la version 1.5 du jeu (installée automatiquement par Lumafly ou Scarab)",
      "Dépendances : HKMirror, Satchel, SFCore, ItemChanger (installées automatiquement par Lumafly ou Scarab)"
    ],
    image: "",
    url: "https://github.com/RiverRobot/Nightmare-Spark/releases/latest",
    source: "GitHub"
  },
  {
    id: "skin-bench-roulette",
    name: "SkinBenchRoulette",
    creator: "gabgio5311-jpg",
    category: "Skins",
    description: "Change ton skin Custom Knight au hasard à chaque fois que tu t’assois sur un banc.",
    details: "SkinBenchRoulette choisit un skin différent parmi ceux que tu as téléchargés à chaque banc. Il détecte automatiquement tes skins installés : aucun réglage n’est nécessaire.",
    requirements: [
      "Modding API pour la version 1.5 du jeu (installée automatiquement par Lumafly ou Scarab)",
      "Dépendances : Custom Knight (installées automatiquement par Lumafly ou Scarab)",
      "Plusieurs skins installés pour que le tirage ait un intérêt"
    ],
    image: "",
    url: "https://github.com/gabgio5311-jpg/SkinBenchRoulette/releases/latest",
    source: "GitHub"
  },
  {
    id: "mantis-gods",
    name: "Mantis Gods",
    creator: "fifty-six",
    category: "Boss & Défis",
    description: "Renforce nettement le combat des Seigneurs Mantis.",
    details: "Mantis Gods rend le combat contre les Seigneurs Mantis beaucoup plus difficile. Un petit mod idéal pour te mesurer à un boss que tu connais déjà par cœur.",
    requirements: [
      "Modding API pour la version 1.5 du jeu (installée automatiquement par Lumafly ou Scarab)",
      "Dépendances : Vasi (installées automatiquement par Lumafly ou Scarab)"
    ],
    image: "",
    url: "https://github.com/fifty-six/HollowKnight.Mantis-Gods/releases/latest",
    source: "GitHub"
  },
  {
    id: "qol",
    name: "QoL",
    creator: "fifty-six",
    category: "Utilitaire",
    description: "Une collection d’améliorations de confort pour le jeu de base.",
    details: "QoL regroupe diverses petites améliorations de confort. Il est aussi installé comme dépendance par Randomizer 4, qui s’en sert pour restaurer certains raccourcis attendus par la logique du mode.",
    requirements: [
      "Modding API pour la version 1.5 du jeu (installée automatiquement par Lumafly ou Scarab)",
      "Dépendances : Vasi (installées automatiquement par Lumafly ou Scarab)"
    ],
    image: "",
    url: "https://github.com/fifty-six/HollowKnight.QoL/releases/latest",
    source: "GitHub"
  },
  {
    id: "radiance-skin",
    name: "RadianceSkin",
    creator: "MCXGK3",
    category: "Skins",
    description: "Personnalise la Radiance Absolue avec des skins, musiques, effets et fonds au choix.",
    details: "RadianceSkin permet de personnaliser le combat contre la Radiance Absolue avec des skins sélectionnables, des musiques, des effets visuels, des fonds et des animations. C’est une version 0.1 : attends-toi à quelques imperfections.",
    requirements: [
      "Modding API pour la version 1.5 du jeu (installée automatiquement par Lumafly ou Scarab)",
      "Dépendances : Satchel, WavLib (installées automatiquement par Lumafly ou Scarab)",
      "Avoir accès au combat contre la Radiance (Godhome)"
    ],
    image: "",
    url: "https://github.com/MCXGK3/RadianceSkin/releases/latest",
    source: "GitHub"
  },
  {
    id: "nightmare-and-void",
    name: "Nightmare and Void",
    creator: "Samihamer1",
    category: "Boss & Défis",
    description: "Le Roi Cauchemar Grimm affronte désormais avec le Vaisseau Pur, en duo.",
    details: "Nightmare and Void transforme le combat contre le Roi Cauchemar Grimm en un combat contre un duo de boss, avec le Vaisseau Pur à ses côtés. Prépare-toi à un défi réservé aux joueurs expérimentés.",
    requirements: [
      "Modding API pour la version 1.5 du jeu (installée automatiquement par Lumafly ou Scarab)",
      "Dépendances : Vasi (installées automatiquement par Lumafly ou Scarab)",
      "Avoir accès au combat contre le Roi Cauchemar Grimm"
    ],
    image: "",
    url: "https://github.com/Samihamer1/Hollow-Knight-NightmareVoid/releases/latest",
    source: "GitHub"
  },
  {
    id: "debugmod",
    name: "DebugMod",
    creator: "Serena, TheMulhima et contributeurs",
    category: "Utilitaire",
    description: "Des outils de débogage : traverser les murs, invincibilité, ajout ou retrait d’objets et de capacités.",
    details: "DebugMod offre des outils de débogage et de test, comme le no clip, l’invincibilité, et la possibilité d’ajouter ou de retirer des objets et des capacités. Il sert beaucoup à s’entraîner (speedrun, boss) et à tester ses propres sauvegardes.",
    requirements: [
      "Modding API pour la version 1.5 du jeu (installée automatiquement par Lumafly ou Scarab)"
    ],
    image: "",
    url: "https://github.com/TheMulhima/HollowKnight.DebugMod/releases/latest",
    source: "GitHub"
  },
  {
    id: "doodle-bosses",
    name: "DoodleBosses",
    creator: "Godfriend",
    category: "Skins",
    description: "Tous les boss deviennent de petits dessins adorables.",
    details: "DoodleBosses est l’aboutissement du projet « Doodle Boss » de la communauté Hollow Knight Modding : tous les boss y sont redessinés en version « doodle ». Les crédits des artistes figurent dans le README du mod et en jeu.",
    requirements: [
      "Modding API pour la version 1.5 du jeu (installée automatiquement par Lumafly ou Scarab)"
    ],
    image: "",
    url: "https://github.com/thegodfriend/DoodleBosses/releases/latest",
    source: "GitHub"
  },
  {
    id: "boss-attacks",
    name: "Boss Attacks",
    creator: "Roy",
    category: "Boss & Défis",
    description: "Entraîne-toi contre des attaques précises de boss dans la Salle des Dieux.",
    details: "Boss Attacks permet de s’entraîner dans la Salle des Dieux contre des attaques de boss bien précises, pour répéter encore et encore le passage qui te pose problème.",
    requirements: [
      "Modding API pour la version 1.5 du jeu (installée automatiquement par Lumafly ou Scarab)",
      "Dépendances : Satchel, SFCore (installées automatiquement par Lumafly ou Scarab)",
      "Avoir accès à Godhome (DLC « Godmaster »)"
    ],
    image: "",
    url: "https://github.com/royitaqi/HollowKnight.BossAttacks/releases/latest",
    source: "GitHub"
  },
  {
    id: "rando-map-mod",
    name: "RandoMapMod",
    creator: "Phenomenol",
    category: "Utilitaire",
    description: "Refond la carte du monde pour t’aider à repérer les objets et transitions de ton Randomizer.",
    details: "RandoMapMod est une refonte de la carte du monde pour Randomizer 4. Il affiche des repères pour les objets et les transitions : les grands repères indiquent ce qui est accessible selon la logique du Randomizer, les petits repères grisés ce qui ne l’est pas ou n’est pas randomisé.",
    requirements: [
      "Modding API pour la version 1.5 du jeu (installée automatiquement par Lumafly ou Scarab)",
      "Dépendances : ItemChanger, MenuChanger, MapChanger, RandoMapCore, Randomizer 4, RandomizerCore (installées automatiquement par Lumafly ou Scarab)"
    ],
    image: "",
    url: "https://github.com/syyePhenomenol/RandoMapMod/releases/latest",
    source: "GitHub"
  },
  {
    id: "rando-settings-manager",
    name: "RandoSettingsManager",
    creator: "BadMagic",
    category: "Utilitaire",
    description: "Partage et sauvegarde tes réglages de Randomizer, extensions comprises.",
    details: "RandoSettingsManager réimplémente et étend le partage de réglages et la gestion des préréglages de Randomizer, avec une prise en charge poussée des mods de connexion. Pratique pour jouer la même configuration que d’autres joueurs.",
    requirements: [
      "Modding API pour la version 1.5 du jeu (installée automatiquement par Lumafly ou Scarab)",
      "Dépendances : MenuChanger, Randomizer 4 (installées automatiquement par Lumafly ou Scarab)"
    ],
    image: "",
    url: "https://github.com/BadMagic100/RandoSettingsManager/releases/latest",
    source: "GitHub"
  },
  {
    id: "speedrun-qol",
    name: "SpeedRunQoL",
    creator: "Mulhima, pseudorandom et Constructive Cynicism",
    category: "Utilitaire",
    description: "Des raccourcis d’entraînement pour le speedrun, en complément de DebugMod.",
    details: "SpeedRunQoL est un complément de DebugMod qui ajoute des raccourcis clavier utiles à l’entraînement au speedrun : positions sauvegardées (save states), commandes pour les glitchs, attaque supplémentaire forcée d’Uumuu et rechargement rapide du combat contre la Radiance.",
    requirements: [
      "Modding API pour la version 1.5 du jeu (installée automatiquement par Lumafly ou Scarab)",
      "Dépendances : DebugMod (installées automatiquement par Lumafly ou Scarab)"
    ],
    image: "",
    url: "https://github.com/pseudorandomhk/SpeedRunQoL/releases/latest",
    source: "GitHub"
  },
  {
    id: "pantheons-hit-counter",
    name: "Pantheons Hit Counter",
    creator: "Dastan",
    category: "Utilitaire",
    description: "Compte automatiquement les coups reçus pendant les panthéons.",
    details: "Pantheons Hit Counter compte tes coups reçus dans les panthéons de Godhome, sans que tu aies à le faire toi-même. Utile pour suivre une run sans coup (hitless) ou comparer tes essais.",
    requirements: [
      "Modding API pour la version 1.5 du jeu (installée automatiquement par Lumafly ou Scarab)",
      "Dépendances : Satchel (installées automatiquement par Lumafly ou Scarab)"
    ],
    image: "",
    url: "https://github.com/Dastan21/HollowKnight.PantheonsHitCounter/releases/latest",
    source: "GitHub"
  },
  {
    id: "orbtracker",
    name: "OrbTracker",
    creator: "Phenomenol",
    category: "Utilitaire",
    description: "Une flèche te guide vers l’orbe de racine murmurante le plus proche.",
    details: "OrbTracker pointe une flèche vers l’orbe de racine murmurante le plus proche et compte combien tu en as récupéré. Il évite de fouiller chaque zone à la recherche des derniers orbes d’Essence.",
    requirements: [
      "Modding API pour la version 1.5 du jeu (installée automatiquement par Lumafly ou Scarab)",
      "Dépendances : Vasi (installées automatiquement par Lumafly ou Scarab)"
    ],
    image: "",
    url: "https://github.com/syyePhenomenol/HollowKnight.OrbTracker/releases/latest",
    source: "GitHub"
  }

  // ↑ Colle tes nouveaux mods ici, avec une virgule après le mod précédent.
];
