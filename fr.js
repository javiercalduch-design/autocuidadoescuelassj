/* Textes en français (traduits depuis es.js, langue de référence).
   Ne change que les textes. Ne modifie pas les clés, les URL ni les numéros de téléphone. */
window.I18N = window.I18N || {};
window.I18N.fr = {
  meta: { code: 'fr', htmlLang: 'fr', dir: 'ltr', name: 'Français' },

  ui: {
    siteTitle: "Espace bien-être",
    siteSub: "Un lieu sûr pour prendre soin de toi",
    sos: "J'ai besoin d'aide",
    sosLong: "J'ai besoin d'aide maintenant",
    quickExit: "Sortie rapide",
    quickExitHint: "Ferme cette page tout de suite et ouvre un autre site. Raccourci : appuie deux fois sur Échap.",
    language: "Langue",
    home: "Accueil",
    help: "Demander de l'aide",
    close: "Fermer",
    backHome: "Retour à l'accueil",
    menu: "Rubriques",
    optional: "À titre indicatif",
    optionalNote: "Tout ce que tu verras ici, ce sont des idées à titre indicatif. Tu peux essayer ce qui te convient et laisser le reste. Personne ne t'oblige à rien.",
    evidence: "Ce que dit la science",
    resources: "Ressources fiables",
    habits: "Des idées à essayer (si elles te conviennent)",
    whenHelp: "Quand c'est une bonne idée de demander de l'aide",
    whenHelpCta: "Voir vers qui je peux me tourner",
    call: "Appeler",
    chat: "Chat",
    whatsapp: "WhatsApp",
    web: "Site web",
    email: "E-mail",
    sign: "Langue des signes",
    langEN: "en anglais",
    save: "Enregistrer sur cet appareil",
    saved: "Enregistré uniquement sur ton appareil",
    delete: "Supprimer",
    clear: "Effacer",
    start: "Commencer",
    stop: "Arrêter",
    reset: "Recommencer",
    next: "Suivant",
    prev: "Précédent",
    finish: "Terminer",
    seeMore: "Voir plus",
    minutes: "min",
    pending: "À compléter",
    pendingTitle: "Information que l'établissement doit encore compléter",
    privacyTitle: "Ta vie privée",
    privacyText: "Ce site n'utilise pas de cookies, n'a pas de comptes et n'envoie rien à aucun serveur. Ce que tu écris dans les exercices est enregistré uniquement sur cet appareil, et seulement si tu appuies sur « Enregistrer ». Si tu utilises un téléphone ou un ordinateur partagé, tu peux tout effacer ici.",
    deleteAll: "Effacer tout ce que j'ai enregistré",
    deleteConfirm: "Tu es sûr ou sûre ? Tes notes, ton journal et tes valeurs enregistrés sur cet appareil seront effacés.",
    deleted: "C'est fait. Plus rien n'est enregistré sur cet appareil.",
    footerDisclaimer: "Cet espace propose des informations indicatives fondées sur des preuves scientifiques. Il ne remplace pas l'accompagnement d'un ou d'une professionnelle de santé ou de psychologie. Si tu en as besoin, demande de l'aide : c'est une compétence, pas une faiblesse.",
    footerVerified: "Téléphones et liens vérifiés le :",
    footerBroken: "Un lien ne fonctionne pas ? Préviens le Département d'orientation.",
    emergencyStrip: "Danger immédiat ? Appelle le 112 · Des pensées de te faire du mal ? Appelle le 024",
    skip: "Aller au contenu"
  },

  home: {
    hello: "Bonjour. Cet espace est le tien.",
    intro: "Tu trouveras ici des idées, des outils et des contacts pour prendre soin de ton bien-être : ton corps, ton esprit, tes émotions, tes relations, ta façon de te traiter et ce qui donne du sens à ta vie. C'est pour les élèves de l'ESO, du Bachillerato et de la FP (collège, lycée et formation professionnelle).",
    promises: [
      { icon: '🤝', title: "Personne ne t'oblige à rien", text: "Ce sont des propositions. C'est toi qui décides quoi essayer, à ton rythme." },
      { icon: '🔒', title: "Ce qui est à toi reste à toi", text: "Nous ne demandons aucune donnée. Ce que tu écris reste sur ton appareil." },
      { icon: '🔬', title: "Fondé sur des preuves", text: "Nous n'incluons que des idées appuyées par la science, et nous te disons quand les preuves sont limitées." },
      { icon: '💬', title: "Demander de l'aide, c'est bien", text: "Parler à quelqu'un, c'est une façon de prendre soin de toi. Il y a toujours quelqu'un prêt à t'écouter." }
    ],
    checkinTitle: "Comment tu te sens en ce moment ?",
    checkinSub: "Choisis si tu en as envie. Rien n'est enregistré ni envoyé à personne.",
    checkin: [
      { id: 'bien', emoji: '🙂', label: "Bien", reply: "Super ! Si tu veux, tu peux en profiter pour noter quelque chose pour lequel tu te sens reconnaissant ou reconnaissante, ou pour penser à ce qui compte pour toi.", go: 'sentido', goLabel: "Aller à Sens et valeurs" },
      { id: 'regular', emoji: '😐', label: "Bof", reply: "Les jours « bof » comptent aussi. Mettre un nom sur ce que tu ressens aide parfois à mieux le comprendre.", go: 'emocional', goLabel: "Explorer mes émotions" },
      { id: 'estres', emoji: '😣', label: "Stress ou nervosité", reply: "C'est très humain de se sentir comme ça, surtout en période d'examens. Un court exercice de respiration ou revoir une pensée peut t'aider à faire un peu baisser la tension.", go: 'emocional/respira', goLabel: "Essayer une respiration" },
      { id: 'triste', emoji: '😔', label: "Triste ou à plat", reply: "Je suis désolé que tu te sentes comme ça. Tu n'as pas à traverser ça seul ou seule : parler à quelqu'un de confiance aide souvent. Tu peux aussi essayer de te traiter avec la gentillesse que tu aurais pour un ami ou une amie.", go: 'amor', goLabel: "Aller à Amour de soi" },
      { id: 'mal', emoji: '😢', label: "Très mal", reply: "Merci de l'avoir dit. Tu mérites du soutien maintenant. Voici des personnes qui peuvent t'écouter, gratuitement et en toute confidentialité.", go: 'sos', goLabel: "Voir l'aide immédiate" }
    ],
    dimensionsTitle: "Les six dimensions du bien-être",
    helpCardTitle: "Demander de l'aide",
    helpCardText: "Téléphones, chats et personnes de l'établissement qui peuvent t'écouter.",
    qrNote: "Tu es arrivé ou arrivée ici en scannant un QR code de l'établissement. Tu peux revenir quand tu veux."
  },

  sos: {
    title: "De l'aide maintenant",
    calm: "Tu as bien fait de chercher de l'aide. Respire. Tu n'es pas seul ni seule.",
    groups: [
      { title: "Si ta vie ou celle d'une autre personne est en danger maintenant", lines: ['l112', 'l024'] },
      { title: "Si tu as besoin de parler à quelqu'un", lines: ['anar', 'esperanza'] },
      { title: "Si tu es à l'école", school: true }
    ],
    schoolText: "Va voir n'importe quel professeur ou professeure, ton tuteur ou ta tutrice, ou le Département d'orientation. Tu n'as pas besoin de tout expliquer : il suffit de dire « j'ai besoin de parler à quelqu'un ».",
    allHelp: "Voir toutes les ressources d'aide"
  },

  lines: {
    l112: { name: "112 · Urgences", who: "Danger pour la vie, automutilation grave, violence ou accidents.", when: "24 h/24 · Gratuit", extra: "Répond aussi en anglais, en français et en allemand." },
    l024: { name: "024 · Ligne d'écoute pour la prévention du suicide", who: "Si tu penses à mettre fin à tes jours ou à te faire du mal, ou si tu t'inquiètes pour quelqu'un.", when: "24 h/24 · Gratuit · Confidentiel", extra: "Propose un chat et un accès en langue des signes." },
    anar: { name: "Fundación ANAR · Téléphone/Chat d'aide aux enfants et aux adolescents", who: "Pour les moins de 18 ans : n'importe quel problème (famille, harcèlement, tristesse, violence, relations…).", when: "24 h/24 · Gratuit · Confidentiel", extra: "Si tu as 18 ans ou plus, utilise le 024 ou le Teléfono de la Esperanza." },
    esperanza: { name: "Teléfono de la Esperanza (ligne d'écoute)", who: "Écoute et soutien émotionnel à tout âge. Propose un chat pensé pour les jeunes.", when: "Téléphone 24 h/24 · Chat de 18 h à minuit", extra: "Le chat se trouve sur leur site." },
    acoso: { name: "Téléphone contre le harcèlement scolaire", who: "Si tu subis ou vois du harcèlement à l'école ou sur les réseaux.", when: "24 h/24 · Gratuit · Anonyme", extra: "Tenu par des psychologues de la Fundación ANAR." },
    incibe: { name: "017 · Tu Ayuda en Ciberseguridad (INCIBE, aide en cybersécurité)", who: "Cyberharcèlement, photos intimes diffusées, chantage, comptes piratés ou usurpation d'identité.", when: "Tous les jours de 8 h à 23 h · Gratuit", extra: "Aussi par WhatsApp et Telegram (@INCIBE017)." },
    l016: { name: "016 · Violences faites aux femmes", who: "Violences de genre ou violences sexuelles. Aussi si tu t'inquiètes pour quelqu'un.", when: "24 h/24 · Gratuit", extra: "N'apparaît pas sur la facture (mais oui dans l'historique du téléphone). Répond en 53 langues." },
    orienta: { name: "ORIENTA · Service LGBTI de la Generalitat (gouvernement valencien)", who: "Orientation et soutien pour les personnes LGBTI, y compris les adolescents, et pour leurs familles.", when: "Lun-ven 10 h–14 h · Mar-jeu aussi 16 h–19 h · Gratuit", extra: "" },
    avalcab: { name: "AVALCAB · Association valencienne des TCA (troubles du comportement alimentaire)", who: "Si ta relation à la nourriture ou à ton corps t'inquiète (ou celle d'un proche).", when: "Consulte les horaires sur leur site", extra: "" },
    pmd: { name: "Plan Municipal de Adicciones de València (UPCCA, plan municipal contre les addictions)", who: "Questions sur l'alcool, le tabac, la vape, le cannabis, les jeux d'argent ou les jeux vidéo.", when: "Horaires de bureau", extra: "" }
  },

  helpPage: {
    title: "Demander de l'aide",
    intro: "Demander de l'aide, ce n'est ni exagérer ni déranger. C'est une façon de prendre soin de toi. Ces services sont réels, gratuits et confidentiels.",
    groups: [
      { title: "Urgence maintenant", icon: '🚨', lines: ['l112', 'l024'] },
      { title: "J'ai besoin de parler à quelqu'un", icon: '💬', lines: ['anar', 'esperanza'] },
      { title: "Selon ce que je vis", icon: '🧭', lines: ['acoso', 'incibe', 'l016', 'orienta', 'avalcab', 'pmd'] }
    ],
    langNote: "La plupart de ces services répondent en espagnol (beaucoup aussi en valencien). Le 112 répond aussi en anglais, en français et en allemand, et le 016 en 53 langues. Si la langue te bloque, quelqu'un de l'établissement peut t'accompagner pour appeler.",
    schoolTitle: "Dans l'établissement",
    schoolIntro: "Dans l'établissement, il y a des personnes dont le travail est de t'écouter et de te protéger. Tu peux aller voir celle en qui tu as le plus confiance.",
    orientacion: "Département d'orientation",
    bienestar: "Coordination du bien-être et de la protection",
    bienestarNote: "Selon la loi (LOPIVI, loi espagnole de protection de l'enfance), chaque établissement a une personne chargée de prévenir et d'agir face à tout type de violence, de harcèlement ou de mal-être grave.",
    tutor: "Ton tuteur ou ta tutrice, ou n'importe quel prof de confiance",
    tutorNote: "Ce n'est pas forcément une personne précise. Il suffit de dire : « Je peux te parler un moment ? ».",
    buzon: "Boîte aux lettres de l'établissement",
    buzonText: "Pour demander un rendez-vous ou signaler quelque chose par écrit.",
    labels: { contact: "Contact", email: "E-mail", phone: "Téléphone", location: "Où", hours: "Horaires" },
    whatHappensTitle: "Que se passe-t-il quand je demande de l'aide à l'école ?",
    whatHappens: [
      "On t'écoutera sans te juger. Tu n'as pas besoin que tout soit clair ni de trouver les mots parfaits.",
      "Ce que tu racontes sera traité avec discrétion, et seules les personnes qui ont besoin de le savoir pour t'aider seront au courant.",
      "Il y a une exception, et nous te la disons honnêtement : s'il y a un danger pour ta vie, ta sécurité ou celle d'une autre personne, les adultes ont l'obligation de te protéger, et cela peut vouloir dire prévenir ta famille ou d'autres professionnels. En général, on te l'expliquera avant et on t'impliquera.",
      "Demander de l'aide ne te cause pas d'ennuis. Ça t'apporte du soutien."
    ],
    friendTitle: "Si tu t'inquiètes pour un ami ou une amie",
    friend: [
      "Demande-lui comment il ou elle va et écoute vraiment, sans juger et sans te presser.",
      "Tu n'as pas besoin d'avoir des solutions. Être à ses côtés, ça aide déjà.",
      "S'il ou elle te raconte quelque chose qui met sa vie ou sa sécurité en danger, ne le garde pas secret, même si on te le demande. Parles-en à un adulte de confiance : c'est une façon de prendre soin de lui ou d'elle.",
      "Propose de l'accompagner à l'Orientation ou d'appeler ensemble une ligne d'aide.",
      "Prends soin de toi aussi : tu n'as pas à porter ça seul ou seule."
    ],
    adultsTitle: "Si tu as 18 ans ou plus",
    adultsText: "La ligne principale d'ANAR est pour les mineurs. Si tu es majeur ou majeure, tu peux utiliser le 024, le Teléfono de la Esperanza ou prendre rendez-vous avec ton médecin de famille, qui peut t'orienter vers la santé mentale. Le Département d'orientation peut aussi te recevoir.",
    healthTitle: "Ton centre de santé",
    healthText: "Ton pédiatre ou ton médecin de famille est la porte d'entrée vers l'Unité de santé mentale de l'enfant et de l'adolescent du système de santé public valencien. Tu peux prendre rendez-vous pour parler de comment tu te sens, pas seulement de douleurs physiques."
  },

  sections: {
    /* ---------------------------------------------------------- */
    emocional: {
      nav: "Émotions",
      title: "Bien-être émotionnel",
      tagline: "Comprendre ce que tu ressens et apprendre à l'accueillir.",
      intro: "Il n'y a pas d'émotions « bonnes » ou « mauvaises » : toutes ont une fonction. Certaines sont agréables, d'autres désagréables. Tu n'es pas coupable de ce que tu ressens, mais tu peux apprendre à décider quoi en faire.",
      blocks: [
        {
          type: 'emotions', id: 'rueda',
          title: "Explorateur d'émotions",
          sub: "Touche une émotion pour voir à quoi elle sert, comment elle peut se sentir dans le corps et ce qui peut t'aider.",
          comfortable: "Émotions agréables",
          uncomfortable: "Émotions désagréables",
          labels: { purpose: "À quoi elle sert", body: "Comment elle peut se sentir", helps: "Ce qui peut aider" },
          items: [
            { c: true, emoji: '😊', name: "Joie", purpose: "Elle t'indique que quelque chose est bon pour toi et te donne envie de le partager et de le refaire.", body: "Énergie, sourire, envie de bouger ou d'être avec des gens.", helps: "La savourer : remarque ce qui l'a provoquée et partage-la." },
            { c: true, emoji: '😌', name: "Calme", purpose: "Il permet de se reposer, de récupérer et de penser clairement.", body: "Respiration lente, muscles détendus, sentiment de sécurité.", helps: "Te souvenir des lieux, des personnes ou des activités qui te l'apportent." },
            { c: true, emoji: '🤩', name: "Enthousiasme", purpose: "Il te pousse vers des objectifs et des choses nouvelles.", body: "Picotements, envie de commencer, pensées tournées vers l'avenir.", helps: "Le transformer en un premier petit pas concret." },
            { c: true, emoji: '🥰', name: "Tendresse", purpose: "Elle crée et entretient les liens avec les autres.", body: "Chaleur dans la poitrine, envie de proximité.", helps: "L'exprimer avec des mots ou des gestes." },
            { c: true, emoji: '😎', name: "Fierté saine", purpose: "Elle reconnaît tes efforts et renforce ce qui compte pour toi.", body: "Posture droite, satisfaction.", helps: "Reconnaître aussi l'effort, pas seulement le résultat." },
            { c: false, emoji: '😨', name: "Peur", purpose: "Elle te protège en t'avertissant d'un danger possible.", body: "Cœur qui bat vite, tension, ventre noué, envie de fuir.", helps: "Te demander si le danger est réel et probable. Respirer lentement. En parler." },
            { c: false, emoji: '😟', name: "Anxiété ou nervosité", purpose: "Elle te prépare à quelque chose d'important ou d'incertain, comme un examen.", body: "Agitation, transpiration, respiration rapide, difficulté à dormir.", helps: "Une respiration avec une longue expiration, bouger, découper la tâche en étapes." },
            { c: false, emoji: '😠', name: "Colère", purpose: "Elle t'avertit qu'une limite a été franchie ou que quelque chose est injuste, et te donne de l'énergie pour te défendre.", body: "Chaleur, mâchoire ou poings serrés, voix plus forte.", helps: "Attendre que la tension baisse avant de parler. Dire ce dont tu as besoin sans blesser." },
            { c: false, emoji: '😢', name: "Tristesse", purpose: "Elle t'aide à traverser les pertes et à demander du soutien aux autres.", body: "Lourdeur, fatigue, envie de pleurer ou d'être seul ou seule.", helps: "Te permettre de la ressentir, chercher de la compagnie et prendre soin de l'essentiel (dormir, manger, bouger)." },
            { c: false, emoji: '😳', name: "Honte", purpose: "Elle règle la façon dont on se montre face au groupe.", body: "Visage qui chauffe, envie de te cacher, regard baissé.", helps: "Te rappeler que ça arrive à tout le monde. Te parler avec gentillesse." },
            { c: false, emoji: '😤', name: "Frustration", purpose: "Elle signale que quelque chose ne se passe pas comme prévu et qu'il faut peut-être changer de stratégie.", body: "Tension, irritabilité, envie d'abandonner.", helps: "Faire une pause et essayer un autre chemin, ou demander de l'aide." }
          ]
        },
        {
          type: 'breathing', id: 'respira',
          title: "Respire avec moi",
          sub: "Deux techniques courtes qui peuvent aider à faire baisser la tension du corps. Choisis-en une, installe-toi confortablement et suis le cercle.",
          modes: [
            { id: 'suspiro', name: "Soupir cyclique", desc: "Deux inspirations par le nez (une longue, puis une courte pour bien remplir) et une expiration lente et longue par la bouche.", phases: ["Inspire par le nez", "Encore un peu d'air", "Souffle doucement par la bouche"] },
            { id: 'cuadrada', name: "Respiration carrée (4-4-4-4)", desc: "Inspire 4 secondes, retiens 4, expire 4 et retiens 4 poumons vides.", phases: ["Inspire", "Retiens", "Expire", "Retiens"] }
          ],
          duration: "Durée",
          safety: "Si tu as la tête qui tourne ou que tu te sens mal à l'aise, arrête et respire normalement. Tu n'es pas obligé ou obligée d'aller jusqu'au bout.",
          done: "C'est fait. Remarque comment est ton corps maintenant, sans le juger."
        },
        {
          type: 'steps', id: 'intensa',
          title: "Quand une émotion est très forte",
          sub: "Une suite d'étapes à suivre une par une. Prends le temps qu'il te faut.",
          items: [
            { t: "Arrête-toi", d: "Si tu peux, arrête ce que tu es en train de faire. Tu n'as pas besoin de répondre ni de décider quoi que ce soit tout de suite." },
            { t: "Donne-lui un nom", d: "« Je ressens de la rage », « j'ai peur ». Nommer l'émotion aide à la comprendre et réduit parfois son intensité." },
            { t: "Repère-la dans ton corps", d: "Où est-ce que tu la sens ? Poitrine, gorge, ventre, mains ? Observe-la avec curiosité, sans te battre contre elle." },
            { t: "Respire lentement", d: "Fais plusieurs longues expirations. Attends que ton corps se calme un peu avant de parler ou d'agir." },
            { t: "Demande-toi ce dont tu as besoin", d: "D'espace, de compagnie, de repos, de poser une limite, de t'excuser, de demander de l'aide ? Concentre-toi sur ce que toi tu peux faire, pas sur le contrôle des autres." },
            { t: "Choisis comment l'exprimer", d: "Cherche le bon moment, le bon endroit et la bonne personne. Tu peux dire ce que tu ressens sans te blesser ni blesser personne." }
          ]
        }
      ],
      habits: [
        "Enrichir ton vocabulaire des émotions : pas seulement « bien » ou « mal », mais aussi « déçu ou déçue », « inquiet ou inquiète », « fier ou fière »…",
        "Parler de ce que tu ressens avec quelqu'un de confiance.",
        "Écrire ce que tu ressens quand c'est difficile de le dire à voix haute.",
        "Prendre soin de l'essentiel : dormir, manger régulièrement et bouger influencent ce que tu ressens.",
        "Te donner la permission de ressentir des émotions désagréables sans te juger pour ça."
      ],
      evidence: [
        { text: "Mettre des mots sur ce que tu ressens (ce qu'on appelle en psychologie « l'étiquetage affectif ») est associé, dans des études en laboratoire, à une réactivité émotionnelle plus faible.", src: 'Lieberman et al., 2007 · Psychological Science', url: 'https://pubmed.ncbi.nlm.nih.gov/17576282/' },
        { text: "Dans un essai avec de jeunes adultes, 5 minutes de soupir cyclique par jour ont amélioré l'humeur un peu plus que la méditation. C'est une petite étude : vois-le comme un outil utile, pas comme un traitement.", src: 'Balban et al., 2023 · Cell Reports Medicine', url: 'https://doi.org/10.1016/j.xcrm.2022.100895' }
      ],
      whenHelp: [
        "Si la tristesse, l'anxiété ou l'irritabilité durent plus de deux semaines ou t'empêchent de vivre ta vie (étudier, dormir, voir des gens).",
        "Si tu sens que tu n'y arrives pas ou qu'une émotion te submerge souvent.",
        "Si tu penses à te faire du mal : demande de l'aide maintenant (024 ou 112)."
      ],
      resources: [
        { title: "Guide « Jóvenes y salud psicológica » (Jeunes et santé psychologique)", desc: "Guide du Collège officiel de psychologie de la Communauté valencienne, avec des conseils pratiques pour les jeunes.", url: 'http://www.infocoponline.es/pdf/GU%C3%8DA-J%C3%93VENES-Y-SALUD-PSICOL%C3%93GICA-EN-TIEMPOS-DE-COVID.pdf', tag: 'PDF' },
        { title: "Ligne 024 · Ministère de la Santé", desc: "Informations officielles, chat et accès en langue des signes.", url: 'https://www.sanidad.gob.es/linea024/home.htm' },
        { title: "Teléfono de la Esperanza", desc: "Écoute émotionnelle par téléphone 24 h/24 et chat pour les jeunes en soirée.", url: 'https://telefonodelaesperanza.org' }
      ]
    },

    /* ---------------------------------------------------------- */
    mente: {
      nav: "Esprit",
      title: "Esprit et études",
      tagline: "Prendre soin de tes pensées, de ton attention et de ta façon d'étudier.",
      intro: "Ce qu'on pense de ce qui nous arrive influence ce qu'on ressent. Parfois, notre esprit nous tend des « pièges » qui rendent les choses plus grosses qu'elles ne le sont. Apprendre à les repérer, et à étudier de façon efficace, réduit beaucoup le stress.",
      blocks: [
        {
          type: 'thought', id: 'pensamiento',
          title: "Revois une pensée",
          sub: "Un exercice en 4 étapes inspiré de la thérapie cognitivo-comportementale. N'écris que ce que tu veux ; tu peux ne rien enregistrer.",
          steps: [
            { t: "Que s'est-il passé ?", ph: "Décris la situation comme le ferait une caméra, sans opinion. Ex. : « J'ai eu 4 sur 10 au contrôle de maths »." },
            { t: "Qu'est-ce que tu t'es dit ?", ph: "La pensée automatique. Ex. : « Je suis nul ou nulle pour les études »." },
            { t: "Examine les preuves", ph: "Quels faits la soutiennent ? Lesquels ne la soutiennent pas ? Que dirais-tu à un ami ou une amie qui penserait ça ?" },
            { t: "Une pensée plus réaliste", ph: "Ex. : « Ce résultat ne me plaît pas, mais il me montre ce que je dois revoir, et je peux demander de l'aide en tutorat »." }
          ],
          trapLabel: "Tu reconnais un piège de la pensée ? (facultatif)",
          traps: [
            { n: "Catastrophisme", d: "Imaginer toujours la pire fin possible." },
            { n: "Tout ou rien", d: "Voir les choses en noir ou blanc : soit parfait, soit une catastrophe." },
            { n: "Généraliser", d: "Tirer une règle générale d'un seul fait : « toujours », « jamais »." },
            { n: "Lire dans les pensées", d: "Croire savoir ce que pensent les autres sans leur demander." },
            { n: "Prédire l'avenir", d: "Prévoir que quelque chose va mal se passer sans preuves." },
            { n: "S'étiqueter", d: "Te définir tout entier ou tout entière par une erreur : « je suis une catastrophe »." }
          ],
          savedTitle: "Mes pensées revues",
          empty: "Tu n'en as encore enregistré aucune. Ce n'est pas grave : l'exercice fonctionne aussi sans enregistrer."
        },
        {
          type: 'cards', id: 'estudio',
          title: "Mieux étudier (avec des preuves)",
          sub: "Des stratégies bien appuyées par la recherche en éducation.",
          items: [
            { icon: '❓', t: "Teste-toi", d: "Essaie de te rappeler sans regarder (questions, fiches, l'expliquer à voix haute). Relire et surligner donne l'impression d'être utile, mais ça marche moins bien." },
            { icon: '📅', t: "Étale tes révisions", d: "Plusieurs séances courtes sur des jours différents marchent mieux qu'un bachotage la veille." },
            { icon: '🔀', t: "Mélange les types d'exercices", d: "Alterne des problèmes de thèmes différents pour apprendre à choisir la bonne stratégie." },
            { icon: '🧩', t: "Demande-toi « pourquoi ? »", d: "Explique comment et pourquoi les choses fonctionnent, et relie-les à ce que tu sais déjà." },
            { icon: '🖼️', t: "Mots + images", d: "Combine le texte avec des schémas, des dessins ou des frises chronologiques." },
            { icon: '🔕', t: "Protège ton attention", d: "Coupe les notifications et garde ton téléphone hors de vue pendant que tu étudies." }
          ]
        },
        {
          type: 'checklist', id: 'fatiga',
          title: "Esprit saturé ?",
          sub: "Quelques signes de fatigue mentale. Les cocher n'est pas un diagnostic ; ça t'aide juste à t'en rendre compte.",
          items: [
            "J'ai du mal à me concentrer ou je relis plusieurs fois la même chose.",
            "Je m'énerve plus facilement que d'habitude.",
            "J'ai mal à la tête ou des tensions dans la nuque et les épaules.",
            "Je passe beaucoup de temps sur mon téléphone sans m'en rendre compte.",
            "J'ai du mal à décrocher au moment d'aller dormir.",
            "Je laisse tout pour la dernière minute parce que commencer me stresse."
          ],
          resultFew: "On dirait que ton esprit est plutôt en forme. Continue d'en prendre soin !",
          resultSome: "Une pause te ferait peut-être du bien. Essaie le minuteur ci-dessous ou une activité sans écran.",
          resultMany: "On dirait que tu portes une grosse charge. Se reposer, ce n'est pas perdre son temps. Si ça dure, parles-en à ton tuteur ou ta tutrice ou à l'Orientation : ils peuvent t'aider à t'organiser."
        },
        {
          type: 'timer', id: 'pausa',
          title: "Pause de 3 minutes",
          sub: "Pose ton téléphone face contre la table (ou utilise ce minuteur et verrouille l'écran). Regarde par la fenêtre, étire-toi ou respire, tout simplement.",
          ideas: ["Regarde quelque chose au loin", "Étire ta nuque et tes épaules", "Bois de l'eau", "Remarque 5 choses que tu vois et 3 que tu entends"],
          done: "Pause terminée. Comment tu te sens ?"
        }
      ],
      habits: [
        "Planifier ta semaine avec des moments d'étude, mais aussi de repos et de loisirs.",
        "Commencer par une petite tâche quand quelque chose te stresse (« juste 10 minutes »).",
        "Garder des moments de la journée sans écrans.",
        "Vérifier la source avant de croire (ou de transférer) une info ou une rumeur.",
        "Demander de l'aide aux profs quand tu ne comprends pas quelque chose : ça fait partie de l'apprentissage."
      ],
      evidence: [
        { text: "Une revue des techniques d'étude les plus utilisées a conclu que se tester et étaler ses révisions dans le temps sont les plus utiles ; relire et surligner font partie des moins utiles.", src: 'Dunlosky et al., 2013 · Psychological Science in the Public Interest', url: 'https://doi.org/10.1177/1529100612453266' },
        { text: "La restructuration cognitive fait partie de la thérapie cognitivo-comportementale, l'une des approches les mieux appuyées pour l'anxiété et le moral bas chez les jeunes. L'exercice proposé ici est une pratique simple, pas une thérapie.", src: "Organisation mondiale de la Santé · Santé mentale des adolescents", url: 'https://www.who.int/es/news-room/fact-sheets/detail/adolescent-mental-health' }
      ],
      whenHelp: [
        "Si le stress des études t'empêche de dormir ou te coupe l'appétit de façon continue.",
        "Si les pensées négatives se répètent et que tu n'arrives pas à les arrêter.",
        "Si tu sens que tu n'arrives pas à tout gérer : l'Orientation peut t'aider à t'organiser et à voir quels soutiens existent."
      ],
      resources: [
        { title: 'The Learning Scientists', desc: "Documents à télécharger sur les 6 stratégies d'étude fondées sur des preuves (des traductions existent).", url: 'https://www.learningscientists.org/downloadable-materials', tag: 'EN' },
        { title: "Plan Digital Familiar · Association espagnole de pédiatrie", desc: "Un outil pour se mettre d'accord en famille sur une utilisation saine des écrans.", url: 'https://plandigitalfamiliar.aeped.es' },
        { title: "INCIBE · Mineurs", desc: "Conseils sur la vie privée, les réseaux et la cybersécurité pour les jeunes.", url: 'https://www.incibe.es/menores' }
      ]
    },

    /* ---------------------------------------------------------- */
    cuerpo: {
      nav: "Corps",
      title: "Corps : sommeil, activité physique et alimentation",
      tagline: "Ton corps est la base sur laquelle repose tout le reste.",
      intro: "Dormir, bouger et manger régulièrement influencent ton humeur, ta concentration et ton énergie. Ici, pas de régimes ni d'objectifs de poids : seulement des informations fiables pour que tu prennes tes propres décisions.",
      blocks: [
        {
          type: 'sleep', id: 'sueno',
          title: "Fais le point sur ton sommeil",
          sub: "Un questionnaire rapide, à titre indicatif. Rien n'est enregistré ni envoyé.",
          q: {
            age: "Quel âge as-tu ?", ageOpts: ["12 ans", "13 à 17 ans", "18 ans ou plus"],
            hours: "Combien d'heures dors-tu en général en semaine ?",
            screens: "Est-ce que tu utilises ton téléphone ou d'autres écrans au lit juste avant de dormir ?", screensOpts: ["Presque jamais", "Parfois", "Presque toujours"],
            caffeine: "Est-ce que tu prends du café, du thé, des sodas au cola ou des boissons énergisantes l'après-midi ou le soir ?", caffeineOpts: ["Non", "Parfois", "Souvent"],
            regular: "Est-ce que tu te couches et te lèves à peu près aux mêmes heures, même le week-end ?", regularOpts: ["Oui, plutôt", "Plus ou moins", "Non, ça change beaucoup"]
          },
          check: "Voir le résultat",
          rangeText: "Pour ton âge, il est recommandé de dormir entre {min} et {max} heures.",
          okHours: "Tes heures de sommeil sont dans les recommandations. Bravo !",
          lowHours: "Tu dors moins que ce qui est recommandé. C'est très fréquent à l'adolescence et ça peut affecter l'humeur et la concentration.",
          tips: {
            screens: "Essaie de laisser les écrans environ 60 minutes avant de dormir et de charger ton téléphone loin du lit. La lumière et la stimulation rendent l'endormissement plus difficile.",
            caffeine: "Il faut en moyenne environ 4 heures (entre 2 et 8) pour que la quantité de caféine dans le corps diminue de moitié. Les boissons énergisantes ne sont pas recommandées pour les mineurs.",
            regular: "Garder des horaires semblables tous les jours aide ton horloge biologique. Si un jour tu te couches tard, essaie de ne pas décaler ton heure de lever de plus de 1 à 2 heures.",
            phase: "Le savais-tu ? À l'adolescence, l'horloge biologique se décale naturellement, c'est pour ça que tu as sommeil plus tard. Ce n'est pas de la paresse, c'est de la biologie."
          },
          disclaimer: "Résultat indicatif. Si tu as des problèmes de sommeil qui durent depuis des semaines, parles-en à ton médecin."
        },
        {
          type: 'cards', id: 'movimiento',
          title: "Pauses actives (5 minutes)",
          sub: "À faire entre deux moments d'étude. Bouge dans la limite de ce qui est confortable pour toi ; si quelque chose fait mal, arrête.",
          items: [
            { icon: '🙆', t: "Nuque et épaules", d: "Fais tourner tes épaules vers l'arrière 10 fois. Penche doucement la tête de chaque côté et tiens 15 secondes." },
            { icon: '🧍', t: "Étire-toi", d: "Debout, croise les doigts et tends les bras vers le plafond. Respire profondément 3 fois." },
            { icon: '🚶', t: "Marche", d: "Fais un tour dans la maison ou dans le couloir, ou monte et descends quelques marches." },
            { icon: '🦵', t: "Réveille tes jambes", d: "Fais 10 squats doux ou mets-toi sur la pointe des pieds 15 fois." },
            { icon: '🤸', t: "Bouge à ta façon", d: "Mets une chanson et danse, saute doucement ou fais ce qui te fait envie." }
          ]
        },
        {
          type: 'cards', id: 'comer',
          title: "Bien manger, sans obsession",
          sub: "Des idées générales. Chaque corps et chaque personne est différent.",
          items: [
            { icon: '🍽️', t: "Régularité", d: "Sauter des repas entraîne souvent plus de fatigue, d'irritabilité et une moins bonne concentration." },
            { icon: '🥗', t: "Variété", d: "Légumes, fruits, légumineuses, céréales complètes, protéines… Aucun aliment n'est « interdit » ni « miracle »." },
            { icon: '💧', t: "Eau", d: "L'eau est la meilleure boisson. Emporte une bouteille à l'école." },
            { icon: '🧠', t: "Écoute ton corps", d: "Mange quand tu as faim et arrête-toi quand tu n'as plus faim. Manger, c'est aussi se faire plaisir et partager." }
          ]
        }
      ],
      habits: [
        "Te coucher et te lever à peu près aux mêmes heures.",
        "Laisser ton téléphone hors de la chambre ou loin du lit la nuit.",
        "Bouger chaque jour d'une façon qui te plaît : marcher, faire du vélo, du sport, danser…",
        "Éviter de rester assis ou assise de longues heures d'affilée : fais des pauses.",
        "Prendre un petit-déjeuner ou une collation dans la matinée si ça t'aide à être en forme."
      ],
      evidence: [
        { text: "L'Académie américaine de médecine du sommeil recommande 8 à 10 heures pour les adolescents de 13 à 18 ans (9 à 12 h entre 6 et 12 ans). Pour les adultes, au moins 7 heures.", src: 'AASM · Paruthi et al., 2016', url: 'https://doi.org/10.5664/jcsm.5866' },
        { text: "L'OMS recommande que les enfants et les adolescents (5–17 ans) fassent en moyenne 60 minutes par jour d'activité physique modérée ou intense, et qu'ils réduisent le temps passé assis. Pour les adultes, 150 à 300 minutes par semaine.", src: "OMS · Lignes directrices sur l'activité physique, 2020", url: 'https://www.who.int/es/news-room/fact-sheets/detail/physical-activity' },
        { text: "La caféine a une demi-vie d'environ 4 heures (2–8 h), et environ 100 mg pris près de l'heure du coucher peuvent affecter le sommeil.", src: "EFSA · Autorité européenne de sécurité des aliments, 2015", url: 'https://www.efsa.europa.eu/sites/default/files/corporate_publications/files/efsaexplainscaffeine150527.pdf' }
      ],
      whenHelp: [
        "Si tu as du mal à dormir presque toutes les nuits depuis des semaines, ou si tu es épuisé ou épuisée même en dormant.",
        "Si la nourriture, le poids ou ton corps occupent une grande partie de tes pensées, ou si tu manges avec culpabilité ou en cachette.",
        "Si tu fais du sport pour compenser ce que tu manges ou si tu te sens mal quand tu n'en fais pas."
      ],
      resources: [
        { title: "Le sommeil chez les adolescents · En Familia (AEP)", desc: "Pourquoi tu as besoin de dormir plus, et des conseils pratiques de pédiatres.", url: 'https://enfamilia.aeped.es/vida-sana/sueno-en-adolescentes' },
        { title: "Activité physique · OMS", desc: "Recommandations officielles d'activité physique selon l'âge.", url: 'https://www.who.int/es/news-room/fact-sheets/detail/physical-activity' },
        { title: "L'Assiette santé · Harvard", desc: "Un guide visuel simple pour des repas équilibrés.", url: 'https://nutritionsource.hsph.harvard.edu/healthy-eating-plate/translations/spanish_spain' },
        { title: 'AVALCAB', desc: "Association valencienne qui aide face aux troubles du comportement alimentaire. Tél. 963 462 120.", url: 'https://www.avalcab.org' }
      ]
    },

    /* ---------------------------------------------------------- */
    social: {
      nav: "Social",
      title: "Relations et vie sociale",
      tagline: "Des liens sains, des limites claires et des réseaux sûrs.",
      intro: "Avoir des personnes de confiance protège ton bien-être. Prendre soin de tes relations, c'est aussi savoir dire non, respecter les limites des autres et utiliser les réseaux de façon sûre.",
      blocks: [
        {
          type: 'boundaries', id: 'limites',
          title: "Mes limites",
          sub: "Une limite, c'est ce dont tu as besoin pour te sentir bien et respecté ou respectée. Touche chaque type pour voir des exemples de phrases affirmées.",
          phrasesLabel: "Tu peux dire :",
          items: [
            { icon: '🧍', n: "Physiques", d: "Ton corps et ton espace personnel. C'est toi qui décides qui s'approche et comment.", p: ["« Je préfère que tu ne me prennes pas dans tes bras, d'accord ? »", "« J'ai besoin d'un peu plus d'espace. »", "« Arrête, je n'aime pas ça. »"] },
            { icon: '💗', n: "Émotionnelles", d: "Tu peux soutenir les autres sans porter tous leurs problèmes.", p: ["« Je veux t'aider, mais là tout de suite je n'ai pas l'énergie pour ça. »", "« C'est important ; je pense que tu devrais en parler à un adulte. »", "« Ce que tu ressens n'est pas ma responsabilité, mais je suis là. »"] },
            { icon: '💭', n: "D'opinion", d: "Tu as le droit de penser autrement sans subir de pression.", p: ["« Je respecte ton avis, mais moi je vois les choses autrement. »", "« Je ne vais pas changer d'avis juste parce que vous le dites tous. »", "« Je préfère ne pas parler de ça maintenant. »"] },
            { icon: '🔐', n: "Sexuelles", d: "Le consentement est libre, clair et peut être retiré à tout moment. Sans un « oui » clair, c'est « non ».", p: ["« Je ne veux pas. »", "« J'ai changé d'avis. »", "« Ne m'envoie pas ce genre de photos. »"] },
            { icon: '⏰', n: "De temps", d: "Tu n'as pas à être toujours disponible ni à répondre tout de suite.", p: ["« Je te réponds demain, là je me repose. »", "« Aujourd'hui, je ne peux pas te voir. »", "« Je mets le groupe en sourdine pendant que j'étudie. »"] },
            { icon: '📱', n: "Numériques et matérielles", d: "Tes affaires, tes mots de passe, tes photos et tes données t'appartiennent.", p: ["« Mon mot de passe, je ne le partage avec personne. »", "« Supprime cette photo, je ne t'ai pas autorisé à la publier. »", "« Je n'aime pas que tu regardes mon téléphone. »"] }
          ]
        },
        {
          type: 'checklist', id: 'redes', persist: true,
          title: "Mes réseaux, mon espace sûr",
          sub: "Coche ce que tu fais déjà. C'est enregistré uniquement sur cet appareil.",
          items: [
            "Mon profil est privé et je vérifie qui me suit.",
            "Je ne partage pas ma position en temps réel avec des personnes que je ne connais pas bien.",
            "Avant de publier ou de commenter, je me demande : est-ce que ça me dérangerait que ma famille ou mes profs le voient ?",
            "J'utilise des mots de passe différents et la validation en deux étapes.",
            "Je ne transfère pas de photos ou de captures d'écran d'autres personnes sans leur permission.",
            "Si je reçois quelque chose qui me met mal à l'aise, je ne réponds pas, je garde des preuves et j'en parle.",
            "Je mets en sourdine ou je ne suis plus les comptes qui me font me sentir mal dans ma peau."
          ],
          resultFew: "Tu peux encore mieux protéger ta vie privée. Commence par un point.",
          resultSome: "Tu es sur la bonne voie. Lequel pourrais-tu ajouter cette semaine ?",
          resultMany: "Très bien ! Tu prends soin de ton espace numérique.",
          alert: "Si quelqu'un te fait du chantage avec des photos ou des vidéos : ne paie pas et n'envoie rien de plus, ce n'est pas ta faute, garde des preuves et appelle le 017 ou parles-en à un adulte de confiance."
        },
        {
          type: 'compare', id: 'relaciones',
          title: "Relation saine ou signal d'alerte",
          sub: "Valable pour les amitiés comme pour les relations amoureuses.",
          left: { t: "Relation saine", items: ["Tu te sens libre d'être toi-même.", "L'autre respecte ton rythme, tes amitiés et tes décisions.", "Vous pouvez vous disputer sans peur ni insultes.", "L'autre te fait confiance sans fouiller ton téléphone.", "L'autre te soutient dans tes objectifs."] },
          right: { t: "Signaux d'alerte", items: ["L'autre contrôle ton téléphone, tes vêtements ou les personnes que tu vois.", "L'autre t'isole de tes amis ou de ta famille.", "Une jalousie constante présentée comme de l'amour.", "L'autre te fait culpabiliser ou te fait peur.", "L'autre te pousse à faire des choses que tu ne veux pas faire."] },
          note: "Si tu reconnais des signaux d'alerte, tu n'exagères pas. Tu peux en parler à l'Orientation, à ANAR (900 20 20 10) ou, en cas de violence de genre, au 016."
        },
        {
          type: 'cards', id: 'ocio',
          title: "Loisirs et vie de quartier à València",
          sub: "Des activités près de chez toi pour rencontrer des gens et décrocher des écrans.",
          items: [
            { icon: '🏛️', t: "Centros Municipales de Juventud (CMJ, maisons des jeunes)", d: "Des espaces gratuits dans les quartiers (Benimaclet, Campanar, Ciutat Vella, Malilla, Patraix, Russafa et d'autres) avec des activités et des lieux pour se retrouver.", url: 'https://www.joventut-valencia.es/' },
            { icon: '🎭', t: "Ateliers « Apúnta-t »", d: "Des ateliers gratuits de la mairie pour les jeunes qui vivent, étudient ou travaillent à València : théâtre, art, jeux de rôle, danse…", url: 'https://www.joventut-valencia.es/pagina/5/apuntate/talleres-apuntate/' },
            { icon: '🌳', t: "Jardí del Túria", d: "Plus de 9 km de parc pour te promener, courir, faire du vélo ou te retrouver en plein air.", url: 'https://www.visitvalencia.com/que-visitar-valencia/parques-y-jardines/jardines-del-turia' },
            { icon: '🦆', t: "Parc Natural de l'Albufera", d: "Des balades dans la nature et le centre d'interprétation du Racó de l’Olla.", url: 'https://parquesnaturales.gva.es/es/web/pn-l-albufera' }
          ]
        }
      ],
      habits: [
        "Avoir au moins une personne de confiance avec qui parler vraiment.",
        "Se voir en vrai, pas seulement par messages.",
        "T'entraîner à dire « non » dans de petites situations.",
        "Écouter sans juger quand un ami ou une amie va mal.",
        "Participer à quelque chose de collectif : sport, bénévolat, musique, un groupe de l'école…"
      ],
      evidence: [
        { text: "Les relations de soutien avec la famille, les pairs et des adultes de référence, ainsi qu'un environnement scolaire sûr, font partie des facteurs de protection les plus étudiés de la santé mentale des adolescents.", src: "OMS · Santé mentale des adolescents", url: 'https://www.who.int/es/news-room/fact-sheets/detail/adolescent-mental-health' }
      ],
      whenHelp: [
        "Si tu subis ou es témoin de harcèlement, à l'école ou sur les réseaux (900 018 018).",
        "Si quelqu'un diffuse des images de toi ou te fait du chantage (017).",
        "Si ta relation te fait peur ou te contrôle (ANAR pour les mineurs ; 016 en cas de violence de genre).",
        "Si tu te sens seul ou seule la plupart du temps."
      ],
      resources: [
        { title: "017 · Tu Ayuda en Ciberseguridad", desc: "Téléphone, WhatsApp, Telegram et formulaire pour les jeunes et les familles.", url: 'https://www.incibe.es/menores/ayuda' },
        { title: 'Joventut València', desc: "Agenda d'activités, CMJ et ateliers gratuits pour les jeunes.", url: 'https://www.joventut-valencia.es/' },
        { title: "016 · Violences faites aux femmes", desc: "Informations, chat et ressources du ministère de l'Égalité.", url: 'https://violenciagenero.igualdad.gob.es/' }
      ]
    },

    /* ---------------------------------------------------------- */
    amor: {
      nav: "Amour de soi",
      title: "Amour de soi et autocompassion",
      tagline: "Te traiter comme tu traiterais quelqu'un qui compte pour toi.",
      intro: "Souvent, on se parle avec une dureté qu'on n'utiliserait jamais avec un ami ou une amie. L'autocompassion, ce n'est ni s'apitoyer sur soi ni se résigner : c'est te traiter avec gentillesse quand ça va mal, et selon la recherche, ça aide à se relever et à continuer d'essayer.",
      blocks: [
        {
          type: 'compare', id: 'autoestima',
          title: "Estime de soi vs autocompassion",
          sub: "Les deux ont de la valeur, mais elles fonctionnent différemment.",
          left: { t: "Une estime de soi qui dépend des résultats", items: ["Je m'apprécie si j'ai de bonnes notes ou des likes.", "J'ai besoin d'être meilleur ou meilleure que les autres.", "Quand j'échoue, je m'effondre.", "Ça peut mener au perfectionnisme et à la peur de me tromper."] },
          right: { t: "Autocompassion", items: ["Je m'apprécie aussi quand j'échoue.", "Je n'ai pas besoin de me comparer.", "Quand j'échoue, je me parle avec gentillesse et j'apprends.", "Ça me donne de la stabilité et l'envie de réessayer."] }
        },
        {
          type: 'cards', id: 'neff',
          title: "Les 3 ingrédients de l'autocompassion",
          sub: "D'après le modèle de la chercheuse Kristin Neff.",
          items: [
            { icon: '🤲', t: "Gentillesse envers toi", d: "Te parler avec soutien au lieu de te critiquer durement. Que dirais-tu à ton meilleur ami ou ta meilleure amie ?" },
            { icon: '🌍', t: "Humanité partagée", d: "Se tromper et traverser des moments difficiles, ça fait partie de la vie humaine. Tu n'es pas la seule personne à qui ça arrive." },
            { icon: '🧘', t: "Pleine conscience", d: "Reconnaître ce que tu ressens sans l'exagérer ni le cacher. « Ça fait mal », sans que ça définisse qui tu es." }
          ]
        },
        {
          type: 'compassion', id: 'pausa-compasion',
          title: "Pause d'autocompassion",
          sub: "Un exercice de 1 à 2 minutes pour quand quelque chose s'est mal passé ou que tu ne te sens pas bien avec toi-même.",
          steps: [
            { t: "Reconnais le moment", d: "Pense à la situation. Dis-toi en silence : « C'est difficile » ou « Ça fait mal »." },
            { t: "Tu n'es pas seul ou seule", d: "Dis-toi : « Se tromper et souffrir, ça fait partie du fait de grandir. Ça arrive aussi à d'autres personnes »." },
            { t: "Un geste doux", d: "Si tu en as envie, pose une main sur ta poitrine ou là où ça te réconforte. Dis-toi : « Que je puisse me traiter avec gentillesse » ou la phrase que tu as besoin d'entendre." }
          ],
          ownLabel: "Ma phrase bienveillante (facultatif)",
          ownPh: "Ex. : « Je fais de mon mieux ».",
          done: "Merci de t'être accordé ce moment."
        },
        {
          type: 'friend', id: 'amigo',
          title: "Parle-toi comme à un ami ou une amie",
          sub: "Écris quelque chose que tu te dis quand tu échoues. Puis réécris-le comme tu le dirais à quelqu'un que tu aimes.",
          criticLabel: "Ce que je me dis",
          criticPh: "Ex. : « Je suis une catastrophe, je gâche toujours tout ».",
          friendLabel: "Ce que je dirais à un ami ou une amie",
          friendPh: "Ex. : « Tu as passé une mauvaise journée, ça ne te définit pas. De quoi as-tu besoin maintenant ? »."
        }
      ],
      habits: [
        "Remarquer quand tu te critiques et te demander si tu dirais ça à quelqu'un d'autre.",
        "Reconnaître l'effort, pas seulement le résultat.",
        "Ne plus suivre les comptes qui te poussent à te comparer ou à te sentir mal dans ton corps.",
        "Te rappeler que ta valeur ne dépend ni des notes, ni des likes, ni de ton apparence.",
        "Te donner la permission de te reposer sans culpabiliser."
      ],
      evidence: [
        { text: "Une méta-analyse portant sur plus de 7 000 adolescents a trouvé un lien fort entre une plus grande autocompassion et moins d'anxiété, de dépression et de stress. Ce sont des études de corrélation : elles montrent une association, pas une cause.", src: 'Marsh, Chan et MacBeth, 2018 · Mindfulness', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6061226/' }
      ],
      whenHelp: [
        "Si tu te parles très durement presque tout le temps ou si tu as l'impression de ne rien valoir.",
        "Si l'inquiétude pour ton image ou ton corps te fait souffrir.",
        "Si tu te fais du mal quand tu ne te sens pas bien avec toi-même : cherche du soutien, tu mérites qu'on prenne soin de toi."
      ],
      resources: [
        { title: 'Self-Compassion · Kristin Neff', desc: "Exercices et méditations guidées d'autocompassion.", url: 'https://self-compassion.org', tag: 'EN' },
        { title: 'Making Friends with Yourself · Karen Bluth', desc: "Programme d'autocompassion adapté aux adolescents.", url: 'https://selfcompassion.web.unc.edu', tag: 'EN' }
      ]
    },

    /* ---------------------------------------------------------- */
    sentido: {
      nav: "Sens",
      title: "Sens et valeurs",
      tagline: "Ce qui compte pour toi, ce pour quoi tu es reconnaissant ou reconnaissante, et où tu veux aller.",
      intro: "La dimension spirituelle, au sens large, concerne ce qui donne du sens à ta vie : tes valeurs, ta façon de voir le monde, la gratitude, le service aux autres et, pour celles et ceux qui la vivent, la foi. Chaque personne la vit à sa manière.",
      blocks: [
        {
          type: 'gratitude', id: 'gratitud',
          title: "Mon journal de gratitude",
          sub: "Si tu en as envie, note jusqu'à trois choses, grandes ou petites, pour lesquelles tu te sens reconnaissant ou reconnaissante aujourd'hui. C'est enregistré uniquement sur cet appareil.",
          ph: ["Quelque chose qui m'a fait sourire…", "Quelqu'un qui m'a aidé ou aidée…", "Quelque chose que j'ai bien fait…"],
          listTitle: "Mes entrées",
          empty: "Il n'y a pas encore d'entrées.",
          note: "Pas besoin de le faire tous les jours. Certaines personnes aiment le faire une ou deux fois par semaine."
        },
        {
          type: 'values', id: 'brujula',
          title: "Ma boussole de valeurs",
          sub: "Choisis jusqu'à 3 valeurs importantes pour toi et pense à un petit geste pour les vivre cette semaine.",
          values: ["Authenticité", "Amitié", "Famille", "Justice", "Solidarité", "Respect de la planète", "Créativité", "Effort", "Honnêteté", "Liberté", "Respect", "Apprendre", "Foi ou spiritualité", "Humour", "Courage", "Service aux autres"],
          chosen: "Mes valeurs",
          commitLabel: "Un petit geste pour cette semaine",
          commitPh: "Ex. : « Aider mon frère à faire ses devoirs » ou « Apporter ma propre bouteille d'eau ».",
          max: "Tu peux en choisir jusqu'à 3."
        },
        {
          type: 'cards', id: 'servicio',
          title: "Du sens ensemble",
          sub: "Faire quelque chose pour les autres et se relier à quelque chose de plus grand que soi.",
          items: [
            { icon: '🤝', t: "Bénévolat", d: "T'engager pour une cause qui te tient à cœur. Renseigne-toi à l'école sur les propositions de bénévolat et de Pastorale (activités de la vie chrétienne de l'établissement).", school: 'pastoral' },
            { icon: '🌅', t: "Moments de silence", d: "Quelques minutes de calme, dans la nature, dans la prière ou dans la réflexion, pour t'écouter." },
            { icon: '✉️', t: "Remercier quelqu'un", d: "Écrire ou dire à quelqu'un pourquoi tu lui es reconnaissant ou reconnaissante." }
          ]
        }
      ],
      habits: [
        "Remarquer les bonnes choses de la journée, même petites.",
        "Dire « merci » de façon concrète : « merci de m'avoir attendu ».",
        "Prendre des décisions en pensant à tes valeurs, pas seulement à ce que fait le groupe.",
        "Prendre du temps pour aider d'autres personnes.",
        "Garder des moments pour réfléchir ou simplement être en silence."
      ],
      evidence: [
        { text: "Les exercices de gratitude montrent des effets positifs mais faibles sur le bien-être. Ils peuvent être un bon complément, mais ne remplacent pas d'autres formes de soutien.", src: 'Davis et al., 2016 · Journal of Counseling Psychology', url: 'https://doi.org/10.1037/cou0000107' }
      ],
      whenHelp: [
        "Si tu as l'impression que rien n'a de sens ou qu'il n'y a pas d'issue : parle à quelqu'un aujourd'hui (024).",
        "Si depuis un moment plus rien de ce que tu aimais avant ne te donne envie."
      ],
      resources: [
        { title: 'Greater Good in Action · UC Berkeley', desc: "Pratiques de gratitude, de gentillesse et de sens de la vie, fondées sur la science.", url: 'https://ggia.berkeley.edu/', tag: 'EN' }
      ]
    }
  }
};
