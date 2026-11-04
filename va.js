/* Textos en valencià (traduïts des del castellà).
   Per a traduir: copia este fitxer, canvia la clau final (va -> xx)
   i traduïx NOMÉS els textos. No canvies claus, URL ni telèfons. */
window.I18N = window.I18N || {};
window.I18N.va = {
  meta: { code: 'va', htmlLang: 'ca-ES-valencia', dir: 'ltr', name: 'Valencià' },

  ui: {
    siteTitle: "Espai d'Autocura",
    siteSub: "Un lloc segur per a cuidar-te",
    sos: "Necessite ajuda",
    sosLong: "Necessite ajuda ara",
    quickExit: "Eixida ràpida",
    quickExitHint: "Tanca esta pàgina a l'instant i obri una altra web. Drecera: prem Esc dues vegades.",
    language: "Idioma",
    home: "Inici",
    help: "Demanar ajuda",
    close: "Tancar",
    backHome: "Tornar a l'inici",
    menu: "Seccions",
    optional: "Orientatiu",
    optionalNote: "Tot el que voràs ací són idees orientatives. Pots provar el que t'encaixe i deixar el que no. Ningú t'obliga a res.",
    evidence: "Què diu la ciència",
    resources: "Recursos fiables",
    habits: "Idees que pots provar (si t'encaixen)",
    whenHelp: "Quan és bona idea demanar ajuda",
    whenHelpCta: "Vore a qui puc acudir",
    call: "Telefonar",
    chat: "Xat",
    whatsapp: "WhatsApp",
    web: "Web",
    email: "Correu",
    sign: "Llengua de signes",
    langEN: "en anglés",
    save: "Guardar en este dispositiu",
    saved: "Guardat només en el teu dispositiu",
    delete: "Esborrar",
    clear: "Netejar",
    start: "Començar",
    stop: "Parar",
    reset: "Reiniciar",
    next: "Següent",
    prev: "Anterior",
    finish: "Acabar",
    seeMore: "Vore més",
    minutes: "min",
    pending: "Pendent",
    pendingTitle: "Dada pendent de completar pel centre",
    privacyTitle: "La teua privacitat",
    privacyText: "Esta web no utilitza galetes, no té comptes i no envia res a cap servidor. El que escrigues en els exercicis es guarda només en este dispositiu i només si prems «Guardar». Si utilitzes un mòbil o un ordinador compartit, ho pots esborrar tot ací.",
    deleteAll: "Esborrar tot el que he guardat",
    deleteConfirm: "Segur? S'esborraran les teues notes, el diari i els valors guardats en este dispositiu.",
    deleted: "Fet. No queda res guardat en este dispositiu.",
    footerDisclaimer: "Este espai oferix informació orientativa i basada en evidència científica. No substituïx l'atenció d'un professional sanitari o de la psicologia. Si ho necessites, demana ajuda: fer-ho és una habilitat, no una debilitat.",
    footerVerified: "Telèfons i enllaços revisats en data:",
    footerBroken: "Algun enllaç no funciona? Avisa el Departament d'Orientació.",
    emergencyStrip: "Perill immediat? Telefona al 112 · Tens pensaments de fer-te mal? Telefona al 024",
    skip: "Saltar al contingut"
  },

  home: {
    hello: "Hola. Este és el teu espai.",
    intro: "Ací trobaràs idees, eines i contactes per a cuidar el teu benestar: cos, ment, emocions, relacions, la manera com et tractes i allò que dona sentit a la teua vida. És per a l'alumnat d'ESO, Batxillerat i FP.",
    promises: [
      { icon: '🤝', title: "Ningú t'obliga a res", text: "Són propostes. Tu decidixes què provar i al teu ritme." },
      { icon: '🔒', title: "Allò teu és teu", text: "No demanem dades. El que escrigues es queda en el teu dispositiu." },
      { icon: '🔬', title: "Basat en evidència", text: "Només incloem idees amb suport científic, i et diem quan l'evidència és limitada." },
      { icon: '💬', title: "Demanar ajuda està bé", text: "Parlar amb algú és una manera de cuidar-te. Sempre hi ha algú disposat a escoltar-te." }
    ],
    checkinTitle: "Com estàs ara mateix?",
    checkinSub: "Tria si et ve de gust. No es guarda ni s'envia a ningú.",
    checkin: [
      { id: 'bien', emoji: '🙂', label: "Bé", reply: "Que bé! Si vols, pots aprofitar per a anotar alguna cosa per la qual et sentes agraït o agraïda, o per a pensar en allò que t'importa.", go: 'sentido', goLabel: "Anar a Sentit i valors" },
      { id: 'regular', emoji: '😐', label: "Regular", reply: "Els dies «regulars» també compten. Posar nom al que sents a vegades ajuda a entendre-ho millor.", go: 'emocional', goLabel: "Explorar les meues emocions" },
      { id: 'estres', emoji: '😣', label: "Amb estrés o nervis", reply: "És molt humà sentir-se així, sobretot en època d'exàmens. Un exercici breu de respiració o revisar un pensament pot ajudar-te a baixar un poc l'activació.", go: 'emocional/respira', goLabel: "Provar una respiració" },
      { id: 'triste', emoji: '😔', label: "Amb tristesa o de baixó", reply: "Sent que estigues així. No has de passar-ho en soledat: parlar amb algú de confiança sol ajudar. També pots provar de tractar-te amb l'amabilitat que tindries amb un amic o una amiga.", go: 'amor', goLabel: "Anar a Amor propi" },
      { id: 'mal', emoji: '😢', label: "Molt malament", reply: "Gràcies per dir-ho. Mereixes suport ara. Ací tens persones que poden escoltar-te, de manera gratuïta i confidencial.", go: 'sos', goLabel: "Vore ajuda immediata" }
    ],
    dimensionsTitle: "Les sis dimensions de l'autocura",
    helpCardTitle: "Demanar ajuda",
    helpCardText: "Telèfons, xats i persones del cole que poden escoltar-te.",
    qrNote: "Has arribat ací escanejant un QR del col·legi. Pots tornar quan vulgues."
  },

  sos: {
    title: "Ajuda ara",
    calm: "Has fet bé de buscar ajuda. Respira. No estàs sol ni sola.",
    groups: [
      { title: "Si la teua vida o la d'una altra persona està en perill ara", lines: ['l112', 'l024'] },
      { title: "Si necessites parlar amb algú", lines: ['anar', 'esperanza'] },
      { title: "Si estàs al col·legi", school: true }
    ],
    schoolText: "Acosta't a qualsevol professor o professora, al teu tutor o tutora o al Departament d'Orientació. No cal que ho expliques tot: n'hi ha prou amb dir «necessite parlar amb algú».",
    allHelp: "Vore tots els recursos d'ajuda"
  },

  lines: {
    l112: { name: "112 · Emergències", who: "Risc per a la vida, autolesions greus, violència o accidents.", when: "24 h · Gratuït", extra: "Atén també en anglés, francés i alemany." },
    l024: { name: "024 · Línia d'atenció a la conducta suïcida", who: "Si penses en llevar-te la vida o en fer-te mal, o si et preocupa algú.", when: "24 h · Gratuït · Confidencial", extra: "Té xat i accés en llengua de signes." },
    anar: { name: "Fundación ANAR · Telèfon/Xat d'ajuda a xiquets, xiquetes i adolescents", who: "Per a menors de 18 anys: qualsevol problema (família, assetjament, tristesa, violència, relacions…).", when: "24 h · Gratuït · Confidencial", extra: "Si tens 18 anys o més, utilitza el 024 o el Teléfono de la Esperanza." },
    esperanza: { name: "Teléfono de la Esperanza", who: "Escolta i suport emocional per a qualsevol edat. Té un xat pensat per a joves.", when: "Telèfon 24 h · Xat de 18:00 a 00:00", extra: "El xat està en la seua web." },
    acoso: { name: "Telèfon contra l'assetjament escolar", who: "Si patixes o veus assetjament al centre o per les xarxes.", when: "24 h · Gratuït · Anònim", extra: "Atés per psicòlegs de la Fundación ANAR." },
    incibe: { name: "017 · Tu Ayuda en Ciberseguridad (INCIBE)", who: "Ciberassetjament, fotos íntimes difoses, xantatge, comptes robats o suplantació.", when: "Tots els dies de 8:00 a 23:00 · Gratuït", extra: "També per WhatsApp i Telegram (@INCIBE017)." },
    l016: { name: "016 · Violència contra les dones", who: "Violència de gènere o violència sexual. També si et preocupa algú.", when: "24 h · Gratuït", extra: "No apareix en la factura (sí en l'historial del mòbil). Atén en 53 idiomes." },
    orienta: { name: "ORIENTA · Servei LGTBI de la Generalitat", who: "Orientació i suport a persones LGTBI, també adolescents, i a les seues famílies.", when: "Dl.–dv. 10:00–14:00 · Dt.–dj. també 16:00–19:00 · Gratuït", extra: '' },
    avalcab: { name: "AVALCAB · Associació valenciana de TCA", who: "Si et preocupa la teua relació amb el menjar o amb el teu cos (o la d'algú proper).", when: "Consulta els horaris en la seua web", extra: '' },
    pmd: { name: "Pla Municipal d'Addiccions de València (UPCCA)", who: "Dubtes sobre alcohol, tabac, vapeig, cànnabis, apostes o videojocs.", when: "Horari d'oficina", extra: '' }
  },

  helpPage: {
    title: "Demanar ajuda",
    intro: "Demanar ajuda no és exagerar ni molestar. És una manera de cuidar-te. Estos serveis són reals, gratuïts i confidencials.",
    groups: [
      { title: "Emergència ara", icon: '🚨', lines: ['l112', 'l024'] },
      { title: "Necessite parlar amb algú", icon: '💬', lines: ['anar', 'esperanza'] },
      { title: "Segons el que estic vivint", icon: '🧭', lines: ['acoso', 'incibe', 'l016', 'orienta', 'avalcab', 'pmd'] }
    ],
    langNote: "La majoria d'estos serveis atenen en castellà (molts també en valencià). El 112 atén, a més, en anglés, francés i alemany, i el 016 en 53 idiomes. Si l'idioma et frena, algú del col·legi pot acompanyar-te a telefonar.",
    schoolTitle: "Dins del col·legi",
    schoolIntro: "Al col·legi hi ha persones que tenen com a faena escoltar-te i protegir-te. Pots acudir a qui et transmeta més confiança.",
    orientacion: "Departament d'Orientació",
    bienestar: "Coordinació de Benestar i Protecció",
    bienestarNote: "Per llei (LOPIVI), tots els centres tenen una persona encarregada de previndre i actuar davant de qualsevol tipus de violència, assetjament o malestar greu.",
    tutor: "El teu tutor o tutora, o qualsevol professor o professora de confiança",
    tutorNote: "No ha de ser algú concret. N'hi ha prou amb dir: «Puc parlar amb tu un moment?».",
    buzon: "Bústia del centre",
    buzonText: "Per a demanar una cita o comunicar alguna cosa per escrit.",
    labels: { contact: "Contacte", email: "Correu", phone: "Telèfon", location: "On", hours: "Horari" },
    whatHappensTitle: "Què passa quan demane ajuda al cole?",
    whatHappens: [
      "T'escoltaran sense jutjar-te. No cal que ho tingues tot clar ni que trobes les paraules perfectes.",
      "El que contes es tractarà amb discreció i només ho sabran les persones que necessiten saber-ho per a ajudar-te.",
      "Hi ha una excepció, i te la diem amb sinceritat: si hi ha risc per a la teua vida, la teua seguretat o la d'una altra persona, les persones adultes tenen l'obligació de protegir-te, i això pot implicar avisar la teua família o altres professionals. Normalment t'ho explicaran abans i comptaran amb tu.",
      "Demanar ajuda no et fica en problemes. Et dona suport."
    ],
    friendTitle: "Si et preocupa un amic o una amiga",
    friend: [
      "Pregunta-li com està i escolta de veritat el que et diu, sense jutjar i sense pressa.",
      "No has de tindre solucions. Estar al seu costat ja ajuda.",
      "Si et conta alguna cosa que posa en risc la seua vida o la seua seguretat, no ho guardes en secret encara que t'ho demane. Conta-li-ho a una persona adulta de confiança: és una manera de tindre'n cura.",
      "Oferix-te per a acompanyar-lo o acompanyar-la a Orientació o per a telefonar junts a una línia d'ajuda.",
      "Cuida't tu també: no has de carregar amb això en soledat."
    ],
    adultsTitle: "Si tens 18 anys o més",
    adultsText: "La línia principal d'ANAR és per a menors. Si eres major d'edat, pots utilitzar el 024, el Teléfono de la Esperanza o demanar cita amb el teu metge o metgessa de família, que pot derivar-te a salut mental. El Departament d'Orientació també t'atén.",
    healthTitle: "El teu centre de salut",
    healthText: "El teu pediatre o pediatra, o el teu metge o metgessa de família, és la porta d'entrada a la Unitat de Salut Mental Infantil i Adolescent de la sanitat pública valenciana. Pots demanar cita per a parlar de com et sents, no només de dolències físiques."
  },

  sections: {
    /* ---------------------------------------------------------- */
    emocional: {
      nav: "Emocional",
      title: "Benestar emocional",
      tagline: "Entendre el que sents i aprendre a acompanyar-ho.",
      intro: "No hi ha emocions «bones» ni «dolentes»: totes tenen una funció. Algunes són còmodes i altres, incòmodes. No eres culpable del que sents, però sí que pots aprendre a decidir què fer-ne.",
      blocks: [
        {
          type: 'emotions', id: 'rueda',
          title: "Explorador d'emocions",
          sub: "Toca una emoció per a vore per a què servix, com es pot notar en el cos i què et pot ajudar.",
          comfortable: "Emocions còmodes",
          uncomfortable: "Emocions incòmodes",
          labels: { purpose: "Per a què servix", body: "Com es pot notar", helps: "Què pot ajudar" },
          items: [
            { c: true, emoji: '😊', name: "Alegria", purpose: "T'indica que alguna cosa és bona per a tu i t'anima a compartir-la i repetir-la.", body: "Energia, somriure, ganes de moure't o d'estar amb gent.", helps: "Assaborir-la: fixa't en què l'ha provocada i comparteix-la." },
            { c: true, emoji: '😌', name: "Calma", purpose: "Permet descansar, recuperar-se i pensar amb claredat.", body: "Respiració lenta, músculs relaxats, sensació de seguretat.", helps: "Recordar quins llocs, persones o activitats te la donen." },
            { c: true, emoji: '🤩', name: "Il·lusió", purpose: "T'impulsa cap a metes i coses noves.", body: "Formigueig, ganes de començar, pensaments sobre el futur.", helps: "Convertir-la en un primer pas xicotet i concret." },
            { c: true, emoji: '🥰', name: "Afecte", purpose: "Crea i manté vincles amb altres persones.", body: "Calidesa al pit, ganes de proximitat.", helps: "Expressar-lo amb paraules o gestos." },
            { c: true, emoji: '😎', name: "Orgull sa", purpose: "Reconeix el teu esforç i reforça allò que valores.", body: "Postura dreta, satisfacció.", helps: "Reconéixer també l'esforç, no només el resultat." },
            { c: false, emoji: '😨', name: "Por", purpose: "Et protegix avisant-te d'un possible perill.", body: "Cor accelerat, tensió, estómac encongit, ganes de fugir.", helps: "Preguntar-te si el perill és real i probable. Respirar a poc a poc. Parlar-ne." },
            { c: false, emoji: '😟', name: "Ansietat o nervis", purpose: "Et prepara davant d'alguna cosa important o incerta, com un examen.", body: "Inquietud, suor, respiració ràpida, dificultat per a dormir.", helps: "Una respiració amb l'exhalació llarga, moure't, dividir la tasca en passos." },
            { c: false, emoji: '😠', name: "Enuig", purpose: "T'avisa que s'ha creuat un límit o d'alguna cosa injusta, i et dona energia per a defendre't.", body: "Calor, mandíbula o punys estrets, veu més alta.", helps: "Esperar que baixe l'activació abans de parlar. Dir el que necessites sense ferir." },
            { c: false, emoji: '😢', name: "Tristesa", purpose: "T'ajuda a processar pèrdues i a demanar suport als altres.", body: "Pesadesa, cansament, ganes de plorar o d'estar a soles.", helps: "Permetre't sentir-la, buscar companyia i cuidar el bàsic (dormir, menjar, moure't)." },
            { c: false, emoji: '😳', name: "Vergonya", purpose: "Regula com ens mostrem davant del grup.", body: "Calor a la cara, ganes d'amagar-te, mirada baixa.", helps: "Recordar que a tothom li passa. Parlar-te amb amabilitat." },
            { c: false, emoji: '😤', name: "Frustració", purpose: "Assenyala que alguna cosa no ix com esperaves i que potser toca canviar d'estratègia.", body: "Tensió, irritabilitat, ganes d'abandonar.", helps: "Fer una pausa i provar un altre camí o demanar ajuda." }
          ]
        },
        {
          type: 'breathing', id: 'respira',
          title: "Respira amb mi",
          sub: "Dues tècniques breus que poden ajudar a baixar l'activació del cos. Tria'n una, posa't còmode o còmoda i seguix el cercle.",
          modes: [
            { id: 'suspiro', name: "Sospir cíclic", desc: "Dues inspiracions pel nas (una llarga i una altra de curta per a omplir del tot) i una espiració lenta i llarga per la boca.", phases: ["Inspira pel nas", "Un poc més d'aire", "Solta'l a poc a poc per la boca"] },
            { id: 'cuadrada', name: "Respiració quadrada (4-4-4-4)", desc: "Inspira 4 segons, aguanta 4, espira 4 i aguanta 4 amb els pulmons buits.", phases: ["Inspira", "Aguanta", "Espira", "Aguanta"] }
          ],
          duration: "Durada",
          safety: "Si et marejes o et sents incòmode o incòmoda, para i respira amb normalitat. No és obligatori arribar al final.",
          done: "Fet. Fixa't en com està ara el teu cos, sense jutjar-lo."
        },
        {
          type: 'steps', id: 'intensa',
          title: "Quan una emoció és molt intensa",
          sub: "Una seqüència que pots seguir pas a pas. Pren-te el temps que necessites.",
          items: [
            { t: "Para", d: "Si pots, atura el que estàs fent. No cal respondre ni decidir res ara mateix." },
            { t: "Posa-li nom", d: "«Sent ràbia», «sent por». Anomenar l'emoció ajuda a entendre-la i a vegades en reduïx la intensitat." },
            { t: "Localitza-la en el cos", d: "On la notes? Al pit, a la gola, a l'estómac, a les mans? Observa-la amb curiositat, sense barallar-t'hi." },
            { t: "Respira a poc a poc", d: "Fes diverses espiracions llargues. Espera que el cos es calme un poc abans de parlar o actuar." },
            { t: "Pregunta't què necessites", d: "Espai, companyia, descansar, posar un límit, demanar perdó, demanar ajuda? Centra't en allò que tu pots fer, no en controlar els altres." },
            { t: "Tria com expressar-la", d: "Busca el moment, el lloc i la persona adequats. Pots dir el que sents sense fer-te mal ni fer mal a ningú." }
          ]
        }
      ],
      habits: [
        "Ampliar el teu vocabulari emocional: no només «bé» o «malament», sinó «decebut/uda», «inquiet/a», «orgullós/osa»…",
        "Parlar de com et sents amb algú de confiança.",
        "Escriure el que sents quan et coste dir-ho en veu alta.",
        "Cuidar el bàsic: dormir, menjar amb regularitat i moure't influïxen en com et sents.",
        "Donar-te permís per a sentir emocions incòmodes sense jutjar-te per això."
      ],
      evidence: [
        { text: "Posar en paraules el que sents (el que en psicologia s'anomena «etiquetatge afectiu») s'associa, en estudis de laboratori, a una reactivitat emocional menor.", src: 'Lieberman et al., 2007 · Psychological Science', url: 'https://pubmed.ncbi.nlm.nih.gov/17576282/' },
        { text: "En un assaig amb persones adultes joves, 5 minuts diaris de sospir cíclic van millorar l'estat d'ànim una mica més que la meditació. És un estudi xicotet: pren-te'l com una eina útil, no com un tractament.", src: 'Balban et al., 2023 · Cell Reports Medicine', url: 'https://doi.org/10.1016/j.xcrm.2022.100895' }
      ],
      whenHelp: [
        "Si la tristesa, l'ansietat o la irritabilitat duren més de dues setmanes o t'impedixen fer la teua vida (estudiar, dormir, estar amb gent).",
        "Si sents que no pots amb això o que una emoció et desborda sovint.",
        "Si penses en fer-te mal: demana ajuda ara (024 o 112)."
      ],
      resources: [
        { title: "Guia «Jóvenes y salud psicológica»", desc: "Guia del Col·legi Oficial de Psicologia de la Comunitat Valenciana amb pautes pràctiques per a joves.", url: 'http://www.infocoponline.es/pdf/GU%C3%8DA-J%C3%93VENES-Y-SALUD-PSICOL%C3%93GICA-EN-TIEMPOS-DE-COVID.pdf', tag: 'PDF' },
        { title: "Línia 024 · Ministeri de Sanitat", desc: "Informació oficial, xat i accés en llengua de signes.", url: 'https://www.sanidad.gob.es/linea024/home.htm' },
        { title: "Teléfono de la Esperanza", desc: "Escolta emocional per telèfon 24 h i xat per a joves per la vesprada.", url: 'https://telefonodelaesperanza.org' }
      ]
    },

    /* ---------------------------------------------------------- */
    mente: {
      nav: "Ment",
      title: "Ment i estudi",
      tagline: "Cuidar els teus pensaments, la teua atenció i la teua manera d'estudiar.",
      intro: "Allò que pensem sobre el que ens passa influïx en com ens sentim. A vegades la ment ens para «trampes» que fan les coses més grans del que són. Aprendre a detectar-les, i a estudiar de manera eficaç, reduïx molt l'estrés.",
      blocks: [
        {
          type: 'thought', id: 'pensamiento',
          title: "Revisa un pensament",
          sub: "Un exercici en 4 passos inspirat en la teràpia cognitivoconductual. Escriu només el que vulgues; pots no guardar res.",
          steps: [
            { t: "Què ha passat?", ph: "Descriu la situació com ho faria una càmera, sense opinions. Ex.: «He tret un 4 en l'examen de mates»." },
            { t: "Què t'has dit?", ph: "El pensament automàtic. Ex.: «No valc per a estudiar»." },
            { t: "Revisa les proves", ph: "Quines dades el recolzen? Quines no? Què li diries a un amic o amiga que pensara això?" },
            { t: "Un pensament més realista", ph: "Ex.: «Este resultat no m'agrada, però em diu què he de repassar i puc demanar ajuda en tutoria»." }
          ],
          trapLabel: "Reconeixes alguna trampa mental? (opcional)",
          traps: [
            { n: "Catastrofisme", d: "Imaginar sempre el pitjor final possible." },
            { n: "Tot o res", d: "Vore les coses en blanc o negre: o perfecte o un desastre." },
            { n: "Generalitzar", d: "Traure una regla general d'un sol fet: «sempre», «mai»." },
            { n: "Llegir la ment", d: "Donar per fet el que pensen els altres sense preguntar." },
            { n: "Endevinar el futur", d: "Predir que alguna cosa eixirà malament sense proves." },
            { n: "Etiquetar-se", d: "Definir-te del tot per un error: «soc un desastre»." }
          ],
          savedTitle: "Els meus pensaments revisats",
          empty: "Encara no n'has guardat cap. No passa res: l'exercici funciona igual sense guardar-lo."
        },
        {
          type: 'cards', id: 'estudio',
          title: "Estudiar millor (amb evidència)",
          sub: "Estratègies amb un bon suport en la investigació educativa.",
          items: [
            { icon: '❓', t: "Posa't a prova", d: "Intenta recordar sense mirar (preguntes, targetes, explicar-ho en veu alta). Rellegir i subratllar pareix útil, però funciona menys." },
            { icon: '📅', t: "Repartix l'estudi", d: "Diverses sessions curtes en dies diferents funcionen millor que una panxada d'estudi la nit d'abans." },
            { icon: '🔀', t: "Mescla tipus d'exercicis", d: "Alterna problemes de temes diferents per a aprendre a triar l'estratègia correcta." },
            { icon: '🧩', t: "Pregunta't «per què?»", d: "Explica com i per què funcionen les coses i connecta-les amb el que ja saps." },
            { icon: '🖼️', t: "Paraules + imatges", d: "Combina text amb esquemes, dibuixos o línies del temps." },
            { icon: '🔕', t: "Protegix la teua atenció", d: "Silencia les notificacions i deixa el mòbil fora de la vista mentre estudies." }
          ]
        },
        {
          type: 'checklist', id: 'fatiga',
          title: "Ment saturada?",
          sub: "Alguns senyals de cansament mental. Marcar-los no és un diagnòstic; només t'ajuda a adonar-te'n.",
          items: [
            "Em costa concentrar-me o llig diverses vegades el mateix.",
            "M'irrite amb més facilitat del normal.",
            "Tinc mal de cap o tensió al coll i a les espatles.",
            "Passe molta estona amb el mòbil sense adonar-me'n.",
            "Em costa desconnectar quan me'n vaig a dormir.",
            "Ho deixe tot per a última hora perquè començar m'aclapara."
          ],
          resultFew: "Pareix que la teua ment està prou en forma. Continua cuidant-la!",
          resultSome: "Potser et vindria bé una pausa. Prova el temporitzador de baix o una activitat sense pantalles.",
          resultMany: "Pareix que portes molta càrrega. Descansar no és perdre el temps. Si dura, parla-ho amb el teu tutor o tutora o amb Orientació: et poden ajudar a organitzar-te."
        },
        {
          type: 'timer', id: 'pausa',
          title: "Pausa de 3 minuts",
          sub: "Deixa el mòbil cap per avall (o utilitza este temporitzador i bloqueja la pantalla). Mira per la finestra, estira't o simplement respira.",
          ideas: ["Mira alguna cosa llunyana", "Estira el coll i les espatles", "Beu aigua", "Fixa't en 5 coses que veus i 3 que sents"],
          done: "Pausa acabada. Com estàs?"
        }
      ],
      habits: [
        "Planificar la setmana amb blocs d'estudi i també de descans i oci.",
        "Començar per una tasca xicoteta quan alguna cosa t'aclapare («només 10 minuts»).",
        "Reservar moments del dia sense pantalles.",
        "Comprovar la font abans de creure't (o reenviar) una notícia o un rumor.",
        "Demanar ajuda al professorat quan no entens alguna cosa: és part d'aprendre."
      ],
      evidence: [
        { text: "Una revisió de les tècniques d'estudi més utilitzades va concloure que posar-se a prova i repartir l'estudi en el temps són les més útils, i rellegir i subratllar, de les menys útils.", src: 'Dunlosky et al., 2013 · Psychological Science in the Public Interest', url: 'https://doi.org/10.1177/1529100612453266' },
        { text: "La reestructuració cognitiva forma part de la teràpia cognitivoconductual, un dels enfocaments amb més suport per a l'ansietat i l'estat d'ànim baix en joves. L'exercici d'ací és una pràctica senzilla, no una teràpia.", src: "Organització Mundial de la Salut · Salut mental de l'adolescent", url: 'https://www.who.int/es/news-room/fact-sheets/detail/adolescent-mental-health' }
      ],
      whenHelp: [
        "Si l'estrés pels estudis et lleva la son o la gana de manera continuada.",
        "Si els pensaments negatius es repetixen i no aconseguixes aturar-los.",
        "Si sents que no arribes a tot: Orientació pot ajudar-te a organitzar-te i valorar suports."
      ],
      resources: [
        { title: 'The Learning Scientists', desc: "Materials descarregables sobre les 6 estratègies d'estudi amb evidència (n'hi ha traduccions).", url: 'https://www.learningscientists.org/downloadable-materials', tag: 'EN' },
        { title: 'Plan Digital Familiar · Asociación Española de Pediatría', desc: "Eina per a pactar un ús saludable de les pantalles a casa.", url: 'https://plandigitalfamiliar.aeped.es' },
        { title: "INCIBE · Menors", desc: "Consells de privacitat, xarxes socials i ciberseguretat per a joves.", url: 'https://www.incibe.es/menores' }
      ]
    },

    /* ---------------------------------------------------------- */
    cuerpo: {
      nav: "Cos",
      title: "Cos: son, moviment i alimentació",
      tagline: "El teu cos és la base sobre la qual es recolza tota la resta.",
      intro: "Dormir, moure't i menjar amb regularitat influïxen en el teu ànim, la teua concentració i la teua energia. Ací no hi ha dietes ni objectius de pes: només informació fiable perquè prengues les teues pròpies decisions.",
      blocks: [
        {
          type: 'sleep', id: 'sueno',
          title: "Revisa el teu descans",
          sub: "Un qüestionari ràpid i orientatiu. No es guarda ni s'envia.",
          q: {
            age: "Quina edat tens?", ageOpts: ["12 anys", "De 13 a 17 anys", "18 o més"],
            hours: "Quantes hores sols dormir entre setmana?",
            screens: "Utilitzes el mòbil o altres pantalles al llit just abans de dormir?", screensOpts: ["Quasi mai", "A vegades", "Quasi sempre"],
            caffeine: "Prens café, te, refrescos de cola o begudes energètiques per la vesprada o la nit?", caffeineOpts: ["No", "A vegades", "Sovint"],
            regular: "Te'n vas a dormir i t'alces a hores semblants, fins i tot el cap de setmana?", regularOpts: ["Sí, prou", "Més o menys", "No, canvia molt"]
          },
          check: "Vore el resultat",
          rangeText: "Per a la teua edat, la recomanació és dormir entre {min} i {max} hores.",
          okHours: "Les teues hores de son estan dins del que es recomana. Molt bé!",
          lowHours: "Dorms menys del que es recomana. És molt freqüent en l'adolescència i pot afectar l'ànim i la concentració.",
          tips: {
            screens: "Prova de deixar les pantalles uns 60 minuts abans de dormir i de carregar el mòbil fora del llit. La llum i l'estimulació fan més difícil agafar el son.",
            caffeine: "La cafeïna tarda unes 4 hores de mitjana (entre 2 i 8) a reduir-se a la mitat en el cos. Les begudes energètiques no es recomanen en menors.",
            regular: "Mantindre horaris semblants tots els dies ajuda el teu rellotge biològic. Si un dia et gites tard, intenta no desplaçar més d'1–2 hores l'hora d'alçar-te.",
            phase: "Dada curiosa: en l'adolescència el rellotge biològic es retarda de manera natural; per això et ve la son més tard. No és mandra, és biologia."
          },
          disclaimer: "Resultat orientatiu. Si tens problemes de son que duren setmanes, comenta-ho amb el teu metge o metgessa."
        },
        {
          type: 'cards', id: 'movimiento',
          title: "Pauses actives (5 minuts)",
          sub: "Per a fer entre blocs d'estudi. Mou-te dins del que et resulte còmode; si alguna cosa fa mal, para.",
          items: [
            { icon: '🙆', t: "Coll i espatles", d: "Gira les espatles cap arrere 10 vegades. Inclina a poc a poc el cap cap a cada costat i aguanta 15 segons." },
            { icon: '🧍', t: "Estira't", d: "De peu, entrellaça les mans i estira els braços cap al sostre. Respira fondo 3 vegades." },
            { icon: '🚶', t: "Camina", d: "Fes una volta per casa o pel corredor, o puja i baixa unes escales." },
            { icon: '🦵', t: "Activa les cames", d: "Fes 10 esquats suaus o posa't de puntetes 15 vegades." },
            { icon: '🤸', t: "Mou-te a la teua manera", d: "Posa una cançó i balla, bota suaument o fes el que et vinga de gust." }
          ]
        },
        {
          type: 'cards', id: 'comer',
          title: "Menjar bé, sense obsessions",
          sub: "Idees generals. Cada cos i cada persona és diferent.",
          items: [
            { icon: '🍽️', t: "Regularitat", d: "Saltar-se menjars sol portar més cansament, irritabilitat i pitjor concentració." },
            { icon: '🥗', t: "Varietat", d: "Verdures, fruites, llegums, cereals integrals, proteïnes… Cap aliment és «prohibit» ni «miraculós»." },
            { icon: '💧', t: "Aigua", d: "L'aigua és la millor beguda. Porta una botella al cole." },
            { icon: '🧠', t: "Escolta el teu cos", d: "Menja quan tingues fam i para quan estigues satisfet o satisfeta. Menjar també és gaudir i compartir." }
          ]
        }
      ],
      habits: [
        "Anar a dormir i alçar-te a hores semblants.",
        "Deixar el mòbil fora del dormitori o lluny del llit per la nit.",
        "Moure't cada dia d'una manera que gaudisques: caminar, bici, esport, ballar…",
        "Evitar estar moltes hores seguides assegut o asseguda: fes pauses.",
        "Esmorzar o prendre alguna cosa a mig matí si t'ajuda a rendir."
      ],
      evidence: [
        { text: "L'Acadèmia Americana de Medicina del Son recomana 8–10 hores per a adolescents de 13 a 18 anys (9–12 h entre 6 i 12 anys). Per a persones adultes, almenys 7 hores.", src: 'AASM · Paruthi et al., 2016', url: 'https://doi.org/10.5664/jcsm.5866' },
        { text: "L'OMS recomana que xiquets, xiquetes i adolescents (5–17 anys) facen una mitjana de 60 minuts diaris d'activitat física moderada o intensa, i que reduïsquen el temps sedentari. Per a persones adultes, 150–300 minuts a la setmana.", src: "OMS · Directrius sobre activitat física, 2020", url: 'https://www.who.int/es/news-room/fact-sheets/detail/physical-activity' },
        { text: "La cafeïna té una vida mitjana d'unes 4 hores (2–8 h) i uns 100 mg prop de l'hora de dormir poden afectar el son.", src: "EFSA · Autoritat Europea de Seguretat Alimentària, 2015", url: 'https://www.efsa.europa.eu/sites/default/files/corporate_publications/files/efsaexplainscaffeine150527.pdf' }
      ],
      whenHelp: [
        "Si et costa dormir quasi totes les nits durant setmanes, o estàs esgotat o esgotada encara que dormes.",
        "Si el menjar, el pes o el teu cos ocupen gran part dels teus pensaments, o menges amb culpa o d'amagat.",
        "Si fas exercici per a compensar el que menges o et sents malament si no en fas."
      ],
      resources: [
        { title: "El son en adolescents · En Familia (AEP)", desc: "Per què necessites dormir més i consells pràctics de pediatres.", url: 'https://enfamilia.aeped.es/vida-sana/sueno-en-adolescentes' },
        { title: "Activitat física · OMS", desc: "Recomanacions oficials d'activitat física per edats.", url: 'https://www.who.int/es/news-room/fact-sheets/detail/physical-activity' },
        { title: "El Plat per a Menjar Saludable · Harvard", desc: "Una guia visual senzilla per a menjars equilibrats.", url: 'https://nutritionsource.hsph.harvard.edu/healthy-eating-plate/translations/spanish_spain' },
        { title: 'AVALCAB', desc: "Associació valenciana que ajuda en trastorns de la conducta alimentària. Tel. 963 462 120.", url: 'https://www.avalcab.org' }
      ]
    },

    /* ---------------------------------------------------------- */
    social: {
      nav: "Social",
      title: "Relacions i vida social",
      tagline: "Vincles sans, límits clars i xarxes segures.",
      intro: "Tindre persones de confiança protegix el teu benestar. Cuidar les teues relacions també inclou saber dir que no, respectar els límits dels altres i utilitzar les xarxes de manera segura.",
      blocks: [
        {
          type: 'boundaries', id: 'limites',
          title: "Els meus límits",
          sub: "Un límit és allò que necessites per a sentir-te bé i respectat o respectada. Toca cada tipus per a vore exemples de frases assertives.",
          phrasesLabel: "Pots dir:",
          items: [
            { icon: '🧍', n: "Físics", d: "El teu cos i el teu espai personal. Tu decidixes qui s'acosta i com.", p: ["«Preferisc que no m'abraces, d'acord?»", "«Necessite una mica més d'espai.»", "«Para, no m'agrada.»"] },
            { icon: '💗', n: "Emocionals", d: "Pots acompanyar els altres sense carregar amb tots els seus problemes.", p: ["«Vull ajudar-te, però ara mateix no tinc energia per a això.»", "«Això és important; crec que hauries de parlar-ho amb una persona adulta.»", "«No és responsabilitat meua com et sents, però ací estic.»"] },
            { icon: '💭', n: "D'opinió", d: "Tens dret a pensar diferent sense que et pressionen.", p: ["«Respecte la teua opinió, però jo ho veig d'una altra manera.»", "«No canviaré d'idea perquè ho digueu tots.»", "«Preferisc no parlar d'això ara.»"] },
            { icon: '🔐', n: "Sexuals", d: "El consentiment és lliure, clar i es pot retirar en qualsevol moment. Sense un «sí» clar, és «no».", p: ["«No vull.»", "«He canviat d'opinió.»", "«No m'envies eixe tipus de fotos.»"] },
            { icon: '⏰', n: "De temps", d: "No has d'estar disponible sempre ni contestar a l'instant.", p: ["«Et conteste demà, ara estic descansant.»", "«Hui no puc quedar.»", "«Silencie el grup mentre estudie.»"] },
            { icon: '📱', n: "Digitals i materials", d: "Les teues coses, les teues contrasenyes, les teues fotos i les teues dades són teues.", p: ["«La meua contrasenya no la compartisc amb ningú.»", "«Esborra eixa foto, no et vaig donar permís per a pujar-la.»", "«No m'agrada que mires el meu mòbil.»"] }
          ]
        },
        {
          type: 'checklist', id: 'redes', persist: true,
          title: "Les meues xarxes, el meu espai segur",
          sub: "Marca el que ja fas. Es guarda només en este dispositiu.",
          items: [
            "Tinc el perfil en privat i revise qui em seguix.",
            "No compartisc la meua ubicació en temps real amb persones que no conec bé.",
            "Abans de publicar o comentar, em pregunte: m'importaria que ho veiera la meua família o el professorat?",
            "Utilitze contrasenyes diferents i la verificació en dos passos.",
            "No reenvie fotos o captures d'altres persones sense el seu permís.",
            "Si rep alguna cosa que m'incomoda, no conteste, guarde proves i ho conte.",
            "Silencie o deixe de seguir comptes que em fan sentir malament amb mi."
          ],
          resultFew: "Hi ha marge per a protegir més la teua privacitat. Comença per un.",
          resultSome: "Vas per bon camí. Quin podries afegir esta setmana?",
          resultMany: "Molt bé! Cuides el teu espai digital.",
          alert: "Si algú et fa xantatge amb fotos o vídeos: no pagues ni envies res més, no és culpa teua, guarda proves i telefona al 017 o conta-li-ho a una persona adulta de confiança."
        },
        {
          type: 'compare', id: 'relaciones',
          title: "Relació sana o senyal d'alerta",
          sub: "Val per a amistats i per a parelles.",
          left: { t: "Relació sana", items: ["Et sents lliure de ser tu.", "Respecta els teus temps, amistats i decisions.", "Podeu discutir sense por ni insults.", "Confia en tu sense revisar-te el mòbil.", "Et dona suport en les teues metes."] },
          right: { t: "Senyals d'alerta", items: ["Et controla el mòbil, la roba o amb qui quedes.", "T'aïlla de les teues amistats o de la família.", "Gelosia constant presentada com a amor.", "Et fa sentir culpable o amb por.", "Et pressiona per a fer coses que no vols."] },
          note: "Si reconeixes senyals d'alerta, no estàs exagerant. Pots parlar-ho amb Orientació, amb ANAR (900 20 20 10) o, en casos de violència de gènere, amb el 016."
        },
        {
          type: 'cards', id: 'ocio',
          title: "Oci i comunitat a València",
          sub: "Plans prop de casa per a conéixer gent i desconnectar de les pantalles.",
          items: [
            { icon: '🏛️', t: "Centres Municipals de Joventut (CMJ)", d: "Espais gratuïts per barris (Benimaclet, Campanar, Ciutat Vella, Malilla, Patraix, Russafa i més) amb activitats i llocs per a quedar.", url: 'https://www.joventut-valencia.es/' },
            { icon: '🎭', t: "Tallers «Apunta't»", d: "Tallers gratuïts de l'Ajuntament per a joves que viuen, estudien o treballen a València: teatre, art, jocs de rol, dansa…", url: 'https://www.joventut-valencia.es/pagina/5/apuntate/talleres-apuntate/' },
            { icon: '🌳', t: "Jardí del Túria", d: "Més de 9 km de parc per a passejar, córrer, anar en bici o quedar a l'aire lliure.", url: 'https://www.visitvalencia.com/que-visitar-valencia/parques-y-jardines/jardines-del-turia' },
            { icon: '🦆', t: "Parc Natural de l'Albufera", d: "Rutes per la natura i centre d'interpretació del Racó de l’Olla.", url: 'https://parquesnaturales.gva.es/es/web/pn-l-albufera' }
          ]
        }
      ],
      habits: [
        "Tindre almenys una persona de confiança amb qui parlar de veritat.",
        "Quedar en persona, no només per missatges.",
        "Practicar dir «no» en situacions xicotetes.",
        "Escoltar sense jutjar quan un amic o amiga ho passa malament.",
        "Participar en alguna cosa col·lectiva: esport, voluntariat, música, un grup del cole…"
      ],
      evidence: [
        { text: "Les relacions de suport amb la família, els iguals i les persones adultes de referència, i un entorn escolar segur, es troben entre els factors de protecció més estudiats de la salut mental adolescent.", src: "OMS · Salut mental de l'adolescent", url: 'https://www.who.int/es/news-room/fact-sheets/detail/adolescent-mental-health' }
      ],
      whenHelp: [
        "Si patixes o presencies assetjament, al centre o per les xarxes (900 018 018).",
        "Si algú difon imatges teues o et fa xantatge (017).",
        "Si la teua relació et fa por o et controla (ANAR per a menors; 016 en violència de gènere).",
        "Si et sents sol o sola la major part del temps."
      ],
      resources: [
        { title: '017 · Tu Ayuda en Ciberseguridad', desc: "Telèfon, WhatsApp, Telegram i formulari per a joves i famílies.", url: 'https://www.incibe.es/menores/ayuda' },
        { title: 'Joventut València', desc: "Agenda d'activitats, CMJ i tallers gratuïts per a joves.", url: 'https://www.joventut-valencia.es/' },
        { title: "016 · Violència contra les dones", desc: "Informació, xat i recursos del Ministeri d'Igualtat.", url: 'https://violenciagenero.igualdad.gob.es/' }
      ]
    },

    /* ---------------------------------------------------------- */
    amor: {
      nav: "Amor propi",
      title: "Amor propi i autocompassió",
      tagline: "Tractar-te com tractaries algú que t'importa.",
      intro: "Moltes vegades ens parlem amb una duresa que mai utilitzaríem amb un amic o una amiga. L'autocompassió no és pena ni conformisme: és tractar-te amb amabilitat quan les coses van malament, i això, segons la investigació, ajuda a alçar-se i a continuar intentant-ho.",
      blocks: [
        {
          type: 'compare', id: 'autoestima',
          title: "Autoestima vs. autocompassió",
          sub: "Totes dues són valuoses, però funcionen de manera diferent.",
          left: { t: "Autoestima que depén dels resultats", items: ["Em valore si trac bones notes o tinc likes.", "Necessite ser millor que els altres.", "Quan falle, m'enfonse.", "Pot portar al perfeccionisme i a la por d'equivocar-me."] },
          right: { t: "Autocompassió", items: ["Em valore també quan falle.", "No necessite comparar-me.", "Quan falle, em parle amb amabilitat i aprenc.", "Em dona estabilitat i ganes de tornar a intentar-ho."] }
        },
        {
          type: 'cards', id: 'neff',
          title: "Els 3 ingredients de l'autocompassió",
          sub: "Segons el model de la investigadora Kristin Neff.",
          items: [
            { icon: '🤲', t: "Amabilitat amb tu", d: "Parlar-te amb suport en lloc de criticar-te amb duresa. Què li diries al teu millor amic o a la teua millor amiga?" },
            { icon: '🌍', t: "Humanitat compartida", d: "Equivocar-se i passar-ho malament és part de ser humà. No eres l'única persona a qui li passa." },
            { icon: '🧘', t: "Atenció plena", d: "Reconéixer el que sents sense exagerar-ho ni amagar-ho. «Això fa mal», sense que definisca qui eres." }
          ]
        },
        {
          type: 'compassion', id: 'pausa-compasion',
          title: "Pausa d'autocompassió",
          sub: "Un exercici d'1–2 minuts per a quan alguna cosa t'ha eixit malament o et sents malament amb tu.",
          steps: [
            { t: "Reconeix el moment", d: "Pensa en la situació. Digues-te en silenci: «Això és difícil» o «Això fa mal»." },
            { t: "No estàs sol ni sola", d: "Digues-te: «Equivocar-se i patir forma part de créixer. A altres persones també els passa»." },
            { t: "Un gest amable", d: "Si et ve de gust, posa una mà sobre el pit o on et resulte reconfortant. Digues-te: «Que puga tractar-me amb amabilitat» o la frase que necessites sentir." }
          ],
          ownLabel: "La meua frase amable (opcional)",
          ownPh: "Ex.: «Ho estic fent tan bé com puc».",
          done: "Gràcies per dedicar-te este moment."
        },
        {
          type: 'friend', id: 'amigo',
          title: "Parla't com li parlaries a un amic o amiga",
          sub: "Escriu alguna cosa que et dius a tu quan falles. Després reescriu-la com li ho diries a algú que estimes.",
          criticLabel: "El que em dic",
          criticPh: "Ex.: «Soc un desastre, sempre ho espatle tot».",
          friendLabel: "El que li diria a un amic o amiga",
          friendPh: "Ex.: «Has tingut un mal dia, això no et definix. Què necessites ara?»."
        }
      ],
      habits: [
        "Notar quan et critiques i preguntar-te si li ho diries a una altra persona.",
        "Reconéixer l'esforç, no només el resultat.",
        "Deixar de seguir comptes que et fan comparar-te o sentir-te malament amb el teu cos.",
        "Recordar que el teu valor no depén de notes, likes ni aparença.",
        "Donar-te permís per a descansar sense sentir culpa."
      ],
      evidence: [
        { text: "Una metaanàlisi amb més de 7.000 adolescents va trobar una relació forta entre més autocompassió i menys ansietat, depressió i estrés. Són estudis de correlació: indiquen associació, no causa.", src: 'Marsh, Chan i MacBeth, 2018 · Mindfulness', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6061226/' }
      ],
      whenHelp: [
        "Si et parles amb molta duresa quasi tot el temps o sents que no vals res.",
        "Si la preocupació per la teua imatge o el teu cos et fa patir.",
        "Si et fas mal quan et sents malament amb tu: busca suport, mereixes cura."
      ],
      resources: [
        { title: 'Self-Compassion · Kristin Neff', desc: "Exercicis i meditacions guiades d'autocompassió.", url: 'https://self-compassion.org', tag: 'EN' },
        { title: 'Making Friends with Yourself · Karen Bluth', desc: "Programa d'autocompassió adaptat a adolescents.", url: 'https://selfcompassion.web.unc.edu', tag: 'EN' }
      ]
    },

    /* ---------------------------------------------------------- */
    sentido: {
      nav: "Sentit",
      title: "Sentit i valors",
      tagline: "El que t'importa, el que agraïxes i cap a on vols anar.",
      intro: "La dimensió espiritual, entesa en sentit ampli, té a vore amb allò que dona sentit a la teua vida: els teus valors, la teua manera de mirar el món, la gratitud, el servei als altres i, per a qui la viu, la fe. Cada persona la viu a la seua manera.",
      blocks: [
        {
          type: 'gratitude', id: 'gratitud',
          title: "El meu diari de gratitud",
          sub: "Si et ve de gust, anota fins a tres coses, grans o xicotetes, per les quals et sentes agraït o agraïda hui. Es guarda només en este dispositiu.",
          ph: ["Alguna cosa que m'ha fet somriure…", "Algú que m'ha ajudat…", "Alguna cosa que he fet bé…"],
          listTitle: "Les meues entrades",
          empty: "Encara no hi ha entrades.",
          note: "No cal fer-ho cada dia. Algunes persones ho gaudixen una o dues vegades per setmana."
        },
        {
          type: 'values', id: 'brujula',
          title: "La meua brúixola de valors",
          sub: "Tria fins a 3 valors que siguen importants per a tu i pensa en un xicotet gest per a viure'ls esta setmana.",
          values: ["Autenticitat", "Amistat", "Família", "Justícia", "Solidaritat", "Cura del planeta", "Creativitat", "Esforç", "Honestedat", "Llibertat", "Respecte", "Aprendre", "Fe o espiritualitat", "Humor", "Valentia", "Servei als altres"],
          chosen: "Els meus valors",
          commitLabel: "Un xicotet gest per a esta setmana",
          commitPh: "Ex.: «Ajudar el meu germà amb els deures» o «Portar la meua pròpia botella d'aigua».",
          max: "Pots triar-ne fins a 3."
        },
        {
          type: 'cards', id: 'servicio',
          title: "Sentit en comunitat",
          sub: "Fer alguna cosa pels altres i connectar amb alguna cosa més gran que tu.",
          items: [
            { icon: '🤝', t: "Voluntariat", d: "Col·laborar en una causa que t'importe. Pregunta al col·legi per les propostes de voluntariat i de Pastoral.", school: 'pastoral' },
            { icon: '🌅', t: "Moments de silenci", d: "Uns minuts de calma, en la natura, en oració o en reflexió, per a escoltar-te." },
            { icon: '✉️', t: "Donar les gràcies a algú", d: "Escriure o dir a algú per què li estàs agraït o agraïda." }
          ]
        }
      ],
      habits: [
        "Fixar-te en les coses bones del dia, encara que siguen xicotetes.",
        "Dir «gràcies» de manera concreta: «gràcies per esperar-me».",
        "Prendre decisions pensant en els teus valors, no només en el que fa el grup.",
        "Dedicar temps a ajudar altres persones.",
        "Reservar moments per a reflexionar o simplement estar en silenci."
      ],
      evidence: [
        { text: "Els exercicis de gratitud mostren efectes positius però xicotets sobre el benestar. Poden ser un bon complement, però no substituïxen altres formes de suport.", src: 'Davis et al., 2016 · Journal of Counseling Psychology', url: 'https://doi.org/10.1037/cou0000107' }
      ],
      whenHelp: [
        "Si sents que res té sentit o que no hi ha eixida: parla amb algú hui (024).",
        "Si fa temps que no et fa il·lusió res del que abans t'agradava."
      ],
      resources: [
        { title: 'Greater Good in Action · UC Berkeley', desc: "Pràctiques de gratitud, amabilitat i propòsit amb base científica.", url: 'https://ggia.berkeley.edu/', tag: 'EN' }
      ]
    }
  }
};
