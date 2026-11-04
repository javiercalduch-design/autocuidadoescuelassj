/* Texte auf Deutsch (übersetzt aus dem Spanischen, der Referenzsprache).
   Nur die Texte übersetzen. Keine Schlüssel, URLs oder Telefonnummern ändern. */
window.I18N = window.I18N || {};
window.I18N.de = {
  meta: { code: 'de', htmlLang: 'de', dir: 'ltr', name: 'Deutsch' },

  ui: {
    siteTitle: 'Raum für Selbstfürsorge',
    siteSub: 'Ein sicherer Ort, um gut für dich zu sorgen',
    sos: 'Ich brauche Hilfe',
    sosLong: 'Ich brauche jetzt Hilfe',
    quickExit: 'Schnell verlassen',
    quickExitHint: 'Schließt diese Seite sofort und öffnet eine andere Website. Kurzbefehl: Drück zweimal Esc.',
    language: 'Sprache',
    home: 'Start',
    help: 'Hilfe holen',
    close: 'Schließen',
    backHome: 'Zurück zum Start',
    menu: 'Bereiche',
    optional: 'Zur Orientierung',
    optionalNote: 'Alles, was du hier siehst, sind Ideen zur Orientierung. Du kannst ausprobieren, was zu dir passt, und den Rest weglassen. Niemand zwingt dich zu irgendetwas.',
    evidence: 'Was die Wissenschaft sagt',
    resources: 'Verlässliche Quellen',
    habits: 'Ideen zum Ausprobieren (wenn sie zu dir passen)',
    whenHelp: 'Wann es eine gute Idee ist, Hilfe zu holen',
    whenHelpCta: 'An wen kann ich mich wenden?',
    call: 'Anrufen',
    chat: 'Chat',
    whatsapp: 'WhatsApp',
    web: 'Website',
    email: 'E-Mail',
    sign: 'Gebärdensprache',
    langEN: 'auf Englisch',
    save: 'Auf diesem Gerät speichern',
    saved: 'Nur auf deinem Gerät gespeichert',
    delete: 'Löschen',
    clear: 'Leeren',
    start: 'Starten',
    stop: 'Stoppen',
    reset: 'Neu starten',
    next: 'Weiter',
    prev: 'Zurück',
    finish: 'Fertig',
    seeMore: 'Mehr anzeigen',
    minutes: 'Min.',
    pending: 'Ausstehend',
    pendingTitle: 'Angabe muss noch von der Schule ergänzt werden',
    privacyTitle: 'Deine Privatsphäre',
    privacyText: 'Diese Website verwendet keine Cookies, hat keine Benutzerkonten und schickt nichts an einen Server. Was du in den Übungen schreibst, wird nur auf diesem Gerät gespeichert, und nur, wenn du auf „Speichern“ tippst. Wenn du ein Handy oder einen Computer mit anderen teilst, kannst du hier alles löschen.',
    deleteAll: 'Alles löschen, was ich gespeichert habe',
    deleteConfirm: 'Bist du sicher? Deine Notizen, dein Tagebuch und deine Werte, die auf diesem Gerät gespeichert sind, werden gelöscht.',
    deleted: 'Erledigt. Auf diesem Gerät ist nichts mehr gespeichert.',
    footerDisclaimer: 'Dieser Raum bietet Informationen zur Orientierung, die auf wissenschaftlichen Erkenntnissen beruhen. Er ersetzt keine Betreuung durch medizinische oder psychologische Fachleute. Wenn du es brauchst, hol dir Hilfe: Das ist eine Fähigkeit, keine Schwäche.',
    footerVerified: 'Telefonnummern und Links überprüft am:',
    footerBroken: 'Funktioniert ein Link nicht? Gib der Schulberatung (Departamento de Orientación) Bescheid.',
    emergencyStrip: 'Akute Gefahr? Ruf die 112 an · Gedanken, dir etwas anzutun? Ruf die 024 an',
    skip: 'Zum Inhalt springen'
  },

  home: {
    hello: 'Hallo. Das ist dein Raum.',
    intro: 'Hier findest du Ideen, Werkzeuge und Kontakte, um für dein Wohlbefinden zu sorgen: Körper, Kopf, Gefühle, Beziehungen, die Art, wie du mit dir selbst umgehst, und das, was deinem Leben Sinn gibt. Der Raum ist für Schülerinnen und Schüler der ESO, des Bachillerato und der FP (Sekundarstufe, Oberstufe und Berufsausbildung).',
    promises: [
      { icon: '🤝', title: 'Niemand zwingt dich zu etwas', text: 'Das sind Vorschläge. Du entscheidest, was du ausprobierst, und in deinem Tempo.' },
      { icon: '🔒', title: 'Was dir gehört, bleibt bei dir', text: 'Wir fragen keine Daten ab. Was du schreibst, bleibt auf deinem Gerät.' },
      { icon: '🔬', title: 'Wissenschaftlich begründet', text: 'Wir nehmen nur Ideen auf, die wissenschaftlich gestützt sind, und sagen dir, wenn die Beweislage begrenzt ist.' },
      { icon: '💬', title: 'Hilfe holen ist okay', text: 'Mit jemandem zu reden ist eine Art, für dich zu sorgen. Es gibt immer jemanden, der dir zuhören will.' }
    ],
    checkinTitle: 'Wie geht es dir gerade?',
    checkinSub: 'Wähl etwas aus, wenn du magst. Es wird nicht gespeichert und an niemanden geschickt.',
    checkin: [
      { id: 'bien', emoji: '🙂', label: 'Gut', reply: 'Wie schön! Wenn du magst, kannst du die Gelegenheit nutzen und etwas aufschreiben, wofür du dankbar bist, oder darüber nachdenken, was dir wichtig ist.', go: 'sentido', goLabel: 'Zu Sinn und Werte' },
      { id: 'regular', emoji: '😐', label: 'Geht so', reply: 'Auch „Geht-so-Tage“ zählen. Dem, was du fühlst, einen Namen zu geben, hilft manchmal, es besser zu verstehen.', go: 'emocional', goLabel: 'Meine Gefühle erkunden' },
      { id: 'estres', emoji: '😣', label: 'Gestresst oder nervös', reply: 'Es ist ganz menschlich, sich so zu fühlen, besonders in Prüfungszeiten. Eine kurze Atemübung oder einen Gedanken zu überprüfen kann dir helfen, die Anspannung etwas zu senken.', go: 'emocional/respira', goLabel: 'Eine Atemübung ausprobieren' },
      { id: 'triste', emoji: '😔', label: 'Traurig oder down', reply: 'Es tut mir leid, dass es dir so geht. Du musst da nicht allein durch: Mit einer Vertrauensperson zu reden hilft meistens. Du kannst auch versuchen, so freundlich mit dir umzugehen, wie du es mit einem Freund oder einer Freundin tun würdest.', go: 'amor', goLabel: 'Zu Selbstliebe' },
      { id: 'mal', emoji: '😢', label: 'Sehr schlecht', reply: 'Danke, dass du es sagst. Du verdienst jetzt Unterstützung. Hier findest du Menschen, die dir zuhören können, kostenlos und vertraulich.', go: 'sos', goLabel: 'Sofortige Hilfe ansehen' }
    ],
    dimensionsTitle: 'Die sechs Bereiche der Selbstfürsorge',
    helpCardTitle: 'Hilfe holen',
    helpCardText: 'Telefonnummern, Chats und Menschen an der Schule, die dir zuhören können.',
    qrNote: 'Du bist hier gelandet, weil du einen QR-Code der Schule gescannt hast. Du kannst jederzeit wiederkommen.'
  },

  sos: {
    title: 'Hilfe jetzt',
    calm: 'Es war richtig, dass du Hilfe suchst. Atme. Du bist nicht allein.',
    groups: [
      { title: 'Wenn dein Leben oder das eines anderen Menschen gerade in Gefahr ist', lines: ['l112', 'l024'] },
      { title: 'Wenn du mit jemandem reden musst', lines: ['anar', 'esperanza'] },
      { title: 'Wenn du in der Schule bist', school: true }
    ],
    schoolText: 'Geh zu irgendeiner Lehrkraft, zu deiner Klassenleitung oder zur Schulberatung (Departamento de Orientación). Du musst nicht alles erklären: Es reicht zu sagen: „Ich muss mit jemandem reden.“',
    allHelp: 'Alle Hilfsangebote ansehen'
  },

  lines: {
    l112: { name: '112 · Notruf', who: 'Lebensgefahr, schwere Selbstverletzungen, Gewalt oder Unfälle.', when: '24 h · Kostenlos', extra: 'Auch auf Englisch, Französisch und Deutsch erreichbar.' },
    l024: { name: '024 · Hilfetelefon bei Suizidgedanken', who: 'Wenn du daran denkst, dir das Leben zu nehmen oder dir wehzutun, oder wenn du dir Sorgen um jemanden machst.', when: '24 h · Kostenlos · Vertraulich', extra: 'Es gibt auch einen Chat und Zugang in Gebärdensprache.' },
    anar: { name: 'Fundación ANAR · Hilfetelefon/Chat für Kinder und Jugendliche', who: 'Für unter 18-Jährige: bei jedem Problem (Familie, Mobbing, Traurigkeit, Gewalt, Beziehungen …).', when: '24 h · Kostenlos · Vertraulich', extra: 'Wenn du 18 oder älter bist, nutze die 024 oder das Teléfono de la Esperanza.' },
    esperanza: { name: 'Teléfono de la Esperanza („Telefon der Hoffnung“)', who: 'Zuhören und emotionale Unterstützung für jedes Alter. Es gibt einen Chat speziell für junge Menschen.', when: 'Telefon 24 h · Chat von 18:00 bis 00:00', extra: 'Den Chat findest du auf der Website.' },
    acoso: { name: 'Telefon gegen Mobbing in der Schule', who: 'Wenn du in der Schule oder in sozialen Netzwerken gemobbt wirst oder Mobbing mitbekommst.', when: '24 h · Kostenlos · Anonym', extra: 'Betreut von Psychologinnen und Psychologen der Fundación ANAR.' },
    incibe: { name: '017 · Tu Ayuda en Ciberseguridad (INCIBE) – Hilfe zur Cybersicherheit', who: 'Cybermobbing, verbreitete intime Fotos, Erpressung, gestohlene Konten oder wenn sich jemand als du ausgibt.', when: 'Täglich von 8:00 bis 23:00 · Kostenlos', extra: 'Auch über WhatsApp und Telegram (@INCIBE017).' },
    l016: { name: '016 · Gewalt gegen Frauen', who: 'Geschlechtsspezifische Gewalt oder sexualisierte Gewalt. Auch wenn du dir Sorgen um jemanden machst.', when: '24 h · Kostenlos', extra: 'Erscheint nicht auf der Telefonrechnung (aber im Anrufverlauf des Handys). Beratung in 53 Sprachen.' },
    orienta: { name: 'ORIENTA · LGBTI-Beratung der Generalitat (valencianische Regionalregierung)', who: 'Beratung und Unterstützung für LGBTI-Personen, auch Jugendliche, und ihre Familien.', when: 'Mo–Fr 10:00–14:00 · Di–Do auch 16:00–19:00 · Kostenlos', extra: '' },
    avalcab: { name: 'AVALCAB · Valencianischer Verein für Essstörungen', who: 'Wenn du dir Sorgen um deine Beziehung zum Essen oder zu deinem Körper machst (oder um die einer Person, die dir nahesteht).', when: 'Öffnungszeiten auf der Website', extra: '' },
    pmd: { name: 'Plan Municipal de Adicciones de València (UPCCA) – Suchtberatung der Stadt', who: 'Fragen zu Alkohol, Tabak, Vapen, Cannabis, Glücksspiel und Wetten oder Videospielen.', when: 'Bürozeiten', extra: '' }
  },

  helpPage: {
    title: 'Hilfe holen',
    intro: 'Hilfe zu holen heißt nicht, zu übertreiben oder zu nerven. Es ist eine Art, für dich zu sorgen. Diese Angebote sind echt, kostenlos und vertraulich.',
    groups: [
      { title: 'Notfall jetzt', icon: '🚨', lines: ['l112', 'l024'] },
      { title: 'Ich muss mit jemandem reden', icon: '💬', lines: ['anar', 'esperanza'] },
      { title: 'Je nachdem, was ich gerade erlebe', icon: '🧭', lines: ['acoso', 'incibe', 'l016', 'orienta', 'avalcab', 'pmd'] }
    ],
    langNote: 'Die meisten dieser Angebote sind auf Spanisch erreichbar (viele auch auf Valencianisch). Die 112 hilft außerdem auf Englisch, Französisch und Deutsch, die 016 in 53 Sprachen. Wenn die Sprache dich bremst, kann dich jemand von der Schule beim Anrufen begleiten.',
    schoolTitle: 'In der Schule',
    schoolIntro: 'In der Schule gibt es Menschen, deren Aufgabe es ist, dir zuzuhören und dich zu schützen. Du kannst dich an die Person wenden, der du am meisten vertraust.',
    orientacion: 'Schulberatung (Departamento de Orientación)',
    bienestar: 'Koordination für Wohlbefinden und Schutz (Coordinación de Bienestar y Protección)',
    bienestarNote: 'Laut Gesetz (LOPIVI) hat jede Schule eine Person, die dafür zuständig ist, jeder Art von Gewalt, Mobbing oder großem seelischem Leid vorzubeugen und dagegen vorzugehen.',
    tutor: 'Deine Klassenleitung oder eine andere Lehrkraft, der du vertraust',
    tutorNote: 'Es muss keine bestimmte Person sein. Es reicht zu sagen: „Kann ich kurz mit dir reden?“',
    buzon: 'Briefkasten der Schule',
    buzonText: 'Um einen Termin zu erbitten oder etwas schriftlich mitzuteilen.',
    labels: { contact: 'Kontakt', email: 'E-Mail', phone: 'Telefon', location: 'Wo', hours: 'Zeiten' },
    whatHappensTitle: 'Was passiert, wenn ich in der Schule um Hilfe bitte?',
    whatHappens: [
      'Man hört dir zu, ohne dich zu verurteilen. Du musst dir nicht über alles im Klaren sein und auch nicht die perfekten Worte finden.',
      'Was du erzählst, wird diskret behandelt, und nur die Personen erfahren davon, die es wissen müssen, um dir zu helfen.',
      'Es gibt eine Ausnahme, und wir sagen sie dir ehrlich: Wenn dein Leben, deine Sicherheit oder die eines anderen Menschen in Gefahr ist, sind die Erwachsenen verpflichtet, dich zu schützen. Das kann bedeuten, dass sie deine Familie oder andere Fachleute informieren. Normalerweise erklären sie es dir vorher und beziehen dich mit ein.',
      'Wer um Hilfe bittet, bekommt keinen Ärger. Du bekommst Unterstützung.'
    ],
    friendTitle: 'Wenn du dir Sorgen um einen Freund oder eine Freundin machst',
    friend: [
      'Frag, wie es der Person geht, und hör wirklich zu, ohne zu urteilen und ohne Eile.',
      'Du musst keine Lösungen haben. Schon da zu sein, hilft.',
      'Wenn die Person dir etwas erzählt, das ihr Leben oder ihre Sicherheit gefährdet, behalte es nicht für dich, auch wenn sie dich darum bittet. Erzähl es einer erwachsenen Vertrauensperson: Auch so sorgst du für sie.',
      'Biete an, sie zur Schulberatung zu begleiten oder gemeinsam bei einem Hilfetelefon anzurufen.',
      'Pass auch auf dich auf: Du musst das nicht allein tragen.'
    ],
    adultsTitle: 'Wenn du 18 oder älter bist',
    adultsText: 'Die Hauptnummer von ANAR ist für Minderjährige. Wenn du volljährig bist, kannst du die 024 oder das Teléfono de la Esperanza nutzen oder einen Termin bei deiner Hausärztin oder deinem Hausarzt machen, die oder der dich an die psychische Gesundheitsversorgung überweisen kann. Auch die Schulberatung ist für dich da.',
    healthTitle: 'Dein Gesundheitszentrum',
    healthText: 'Deine Kinderärztin, dein Kinderarzt oder deine Hausärztin bzw. dein Hausarzt ist der Weg zur Unidad de Salud Mental Infantil y Adolescente (Kinder- und Jugendpsychiatrie) im öffentlichen valencianischen Gesundheitssystem. Du kannst einen Termin machen, um darüber zu reden, wie du dich fühlst, nicht nur über körperliche Beschwerden.'
  },

  sections: {
    /* ---------------------------------------------------------- */
    emocional: {
      nav: 'Gefühle',
      title: 'Emotionales Wohlbefinden',
      tagline: 'Verstehen, was du fühlst, und lernen, gut damit umzugehen.',
      intro: 'Es gibt keine „guten“ oder „schlechten“ Gefühle: Alle haben eine Aufgabe. Manche sind angenehm, andere unangenehm. Du bist nicht schuld an dem, was du fühlst, aber du kannst lernen zu entscheiden, was du damit machst.',
      blocks: [
        {
          type: 'emotions', id: 'rueda',
          title: 'Gefühle-Entdecker',
          sub: 'Tippe auf ein Gefühl, um zu sehen, wofür es gut ist, wie es sich im Körper zeigen kann und was dir helfen kann.',
          comfortable: 'Angenehme Gefühle',
          uncomfortable: 'Unangenehme Gefühle',
          labels: { purpose: 'Wofür es gut ist', body: 'Wie es sich zeigen kann', helps: 'Was helfen kann' },
          items: [
            { c: true, emoji: '😊', name: 'Freude', purpose: 'Zeigt dir, dass etwas gut für dich ist, und motiviert dich, es zu teilen und zu wiederholen.', body: 'Energie, Lächeln, Lust, dich zu bewegen oder mit Leuten zusammen zu sein.', helps: 'Sie genießen: Achte darauf, was sie ausgelöst hat, und teile sie.' },
            { c: true, emoji: '😌', name: 'Ruhe', purpose: 'Ermöglicht dir, dich auszuruhen, zu erholen und klar zu denken.', body: 'Langsamer Atem, entspannte Muskeln, ein Gefühl von Sicherheit.', helps: 'Dich daran erinnern, welche Orte, Menschen oder Aktivitäten sie dir geben.' },
            { c: true, emoji: '🤩', name: 'Vorfreude', purpose: 'Treibt dich zu Zielen und neuen Dingen an.', body: 'Kribbeln, Lust anzufangen, Gedanken an die Zukunft.', helps: 'Sie in einen kleinen, konkreten ersten Schritt verwandeln.' },
            { c: true, emoji: '🥰', name: 'Zuneigung', purpose: 'Schafft und erhält Bindungen zu anderen Menschen.', body: 'Wärme in der Brust, Wunsch nach Nähe.', helps: 'Sie mit Worten oder Gesten zeigen.' },
            { c: true, emoji: '😎', name: 'Gesunder Stolz', purpose: 'Erkennt deine Anstrengung an und stärkt, was dir wichtig ist.', body: 'Aufrechte Haltung, Zufriedenheit.', helps: 'Auch die Anstrengung anerkennen, nicht nur das Ergebnis.' },
            { c: false, emoji: '😨', name: 'Angst', purpose: 'Schützt dich, indem sie dich vor einer möglichen Gefahr warnt.', body: 'Herzrasen, Anspannung, ein flaues Gefühl im Magen, der Wunsch wegzulaufen.', helps: 'Dich fragen, ob die Gefahr echt und wahrscheinlich ist. Langsam atmen. Darüber reden.' },
            { c: false, emoji: '😟', name: 'Angespanntheit oder Nervosität', purpose: 'Bereitet dich auf etwas Wichtiges oder Ungewisses vor, zum Beispiel eine Prüfung.', body: 'Unruhe, Schwitzen, schneller Atem, Probleme beim Einschlafen.', helps: 'Eine Atemübung mit langem Ausatmen, Bewegung, die Aufgabe in kleine Schritte aufteilen.' },
            { c: false, emoji: '😠', name: 'Wut', purpose: 'Warnt dich, dass eine Grenze überschritten wurde oder etwas ungerecht ist, und gibt dir Energie, dich zu wehren.', body: 'Hitze, zusammengebissene Zähne oder geballte Fäuste, lautere Stimme.', helps: 'Warten, bis die Anspannung nachlässt, bevor du redest. Sagen, was du brauchst, ohne zu verletzen.' },
            { c: false, emoji: '😢', name: 'Traurigkeit', purpose: 'Hilft dir, Verluste zu verarbeiten und andere um Unterstützung zu bitten.', body: 'Schwere, Müdigkeit, Lust zu weinen oder allein zu sein.', helps: 'Sie zulassen, Gesellschaft suchen und auf das Wichtigste achten (schlafen, essen, dich bewegen).' },
            { c: false, emoji: '😳', name: 'Scham', purpose: 'Regelt, wie wir uns in der Gruppe zeigen.', body: 'Heißes Gesicht, der Wunsch, dich zu verstecken, gesenkter Blick.', helps: 'Dich daran erinnern, dass das allen passiert. Freundlich mit dir reden.' },
            { c: false, emoji: '😤', name: 'Frust', purpose: 'Zeigt, dass etwas nicht so läuft wie erwartet und dass du vielleicht die Strategie wechseln solltest.', body: 'Anspannung, Gereiztheit, Lust aufzugeben.', helps: 'Eine Pause machen und einen anderen Weg ausprobieren oder um Hilfe bitten.' }
          ]
        },
        {
          type: 'breathing', id: 'respira',
          title: 'Atme mit mir',
          sub: 'Zwei kurze Techniken, die helfen können, die Anspannung im Körper zu senken. Wähl eine aus, mach es dir bequem und folge dem Kreis.',
          modes: [
            { id: 'suspiro', name: 'Zyklisches Seufzen', desc: 'Zweimal durch die Nase einatmen (einmal lang und einmal kurz, um die Lunge ganz zu füllen) und dann langsam und lange durch den Mund ausatmen.', phases: ['Durch die Nase einatmen', 'Noch ein bisschen mehr Luft', 'Langsam durch den Mund ausatmen'] },
            { id: 'cuadrada', name: 'Box-Atmung (4-4-4-4)', desc: '4 Sekunden einatmen, 4 halten, 4 ausatmen und 4 mit leerer Lunge halten.', phases: ['Einatmen', 'Halten', 'Ausatmen', 'Halten'] }
          ],
          duration: 'Dauer',
          safety: 'Wenn dir schwindelig wird oder du dich unwohl fühlst, hör auf und atme normal weiter. Du musst nicht bis zum Ende durchhalten.',
          done: 'Geschafft. Achte darauf, wie sich dein Körper jetzt anfühlt, ohne es zu bewerten.'
        },
        {
          type: 'steps', id: 'intensa',
          title: 'Wenn ein Gefühl sehr stark ist',
          sub: 'Eine Abfolge, der du Schritt für Schritt folgen kannst. Nimm dir so viel Zeit, wie du brauchst.',
          items: [
            { t: 'Stopp', d: 'Wenn du kannst, hör mit dem auf, was du gerade tust. Du musst jetzt nichts antworten oder entscheiden.' },
            { t: 'Gib ihm einen Namen', d: '„Ich bin wütend“, „Ich habe Angst“. Das Gefühl zu benennen hilft, es zu verstehen, und manchmal wird es dadurch schwächer.' },
            { t: 'Finde es im Körper', d: 'Wo spürst du es? In der Brust, im Hals, im Bauch, in den Händen? Beobachte es neugierig, ohne gegen es anzukämpfen.' },
            { t: 'Atme langsam', d: 'Atme mehrmals lange aus. Warte, bis sich dein Körper etwas beruhigt hat, bevor du redest oder handelst.' },
            { t: 'Frag dich, was du brauchst', d: 'Abstand, Gesellschaft, Ruhe, eine Grenze setzen, dich entschuldigen, um Hilfe bitten? Konzentrier dich auf das, was du tun kannst, nicht darauf, andere zu kontrollieren.' },
            { t: 'Wähle, wie du es ausdrückst', d: 'Such dir den passenden Moment, Ort und die passende Person. Du kannst sagen, was du fühlst, ohne dich selbst oder jemand anderen zu verletzen.' }
          ]
        }
      ],
      habits: [
        'Deinen Gefühlswortschatz erweitern: nicht nur „gut“ oder „schlecht“, sondern „enttäuscht“, „unruhig“, „stolz“ …',
        'Mit einer Vertrauensperson darüber reden, wie du dich fühlst.',
        'Aufschreiben, was du fühlst, wenn es dir schwerfällt, es laut auszusprechen.',
        'Auf das Wichtigste achten: Schlaf, regelmäßiges Essen und Bewegung beeinflussen, wie du dich fühlst.',
        'Dir erlauben, unangenehme Gefühle zu haben, ohne dich dafür zu verurteilen.'
      ],
      evidence: [
        { text: 'In Laborstudien geht es mit weniger starken emotionalen Reaktionen einher, Gefühle in Worte zu fassen (in der Psychologie nennt man das „Affect Labeling“).', src: 'Lieberman et al., 2007 · Psychological Science', url: 'https://pubmed.ncbi.nlm.nih.gov/17576282/' },
        { text: 'In einer Studie mit jungen Erwachsenen verbesserten 5 Minuten zyklisches Seufzen am Tag die Stimmung etwas mehr als Meditation. Es ist eine kleine Studie: Sieh es als nützliches Werkzeug, nicht als Behandlung.', src: 'Balban et al., 2023 · Cell Reports Medicine', url: 'https://doi.org/10.1016/j.xcrm.2022.100895' }
      ],
      whenHelp: [
        'Wenn Traurigkeit, Angst oder Gereiztheit länger als zwei Wochen anhalten oder dich in deinem Alltag behindern (lernen, schlafen, mit Leuten zusammen sein).',
        'Wenn du das Gefühl hast, es nicht zu schaffen, oder wenn ein Gefühl dich oft überwältigt.',
        'Wenn du daran denkst, dir etwas anzutun: Hol dir jetzt Hilfe (024 oder 112).'
      ],
      resources: [
        { title: 'Leitfaden „Jóvenes y salud psicológica“ (Junge Menschen und psychische Gesundheit)', desc: 'Leitfaden der Psychologenkammer der Comunitat Valenciana mit praktischen Tipps für junge Menschen (auf Spanisch).', url: 'http://www.infocoponline.es/pdf/GU%C3%8DA-J%C3%93VENES-Y-SALUD-PSICOL%C3%93GICA-EN-TIEMPOS-DE-COVID.pdf', tag: 'PDF' },
        { title: 'Línea 024 · Gesundheitsministerium', desc: 'Offizielle Informationen, Chat und Zugang in Gebärdensprache.', url: 'https://www.sanidad.gob.es/linea024/home.htm' },
        { title: 'Teléfono de la Esperanza', desc: 'Emotionale Unterstützung per Telefon rund um die Uhr und Chat für junge Menschen am Abend.', url: 'https://telefonodelaesperanza.org' }
      ]
    },

    /* ---------------------------------------------------------- */
    mente: {
      nav: 'Kopf',
      title: 'Kopf und Lernen',
      tagline: 'Auf deine Gedanken, deine Aufmerksamkeit und deine Art zu lernen achten.',
      intro: 'Was wir über das denken, was uns passiert, beeinflusst, wie wir uns fühlen. Manchmal stellt uns unser Kopf „Fallen“, die Dinge größer machen, als sie sind. Wenn du lernst, sie zu erkennen und wirksam zu lernen, sinkt der Stress deutlich.',
      blocks: [
        {
          type: 'thought', id: 'pensamiento',
          title: 'Überprüfe einen Gedanken',
          sub: 'Eine Übung in 4 Schritten, inspiriert von der kognitiven Verhaltenstherapie. Schreib nur, was du möchtest; du musst nichts speichern.',
          steps: [
            { t: 'Was ist passiert?', ph: 'Beschreib die Situation so, wie eine Kamera sie aufnehmen würde, ohne Meinungen. Z. B.: „Ich habe in der Mathearbeit 4 von 10 Punkten bekommen.“' },
            { t: 'Was hast du dir gesagt?', ph: 'Der automatische Gedanke. Z. B.: „Ich bin zu nichts zu gebrauchen, wenn es ums Lernen geht.“' },
            { t: 'Prüfe die Beweise', ph: 'Was spricht dafür? Was dagegen? Was würdest du einem Freund oder einer Freundin sagen, der oder die so denkt?' },
            { t: 'Ein realistischerer Gedanke', ph: 'Z. B.: „Das Ergebnis gefällt mir nicht, aber es zeigt mir, was ich wiederholen muss, und ich kann in der Sprechstunde um Hilfe bitten.“' }
          ],
          trapLabel: 'Erkennst du eine Denkfalle? (optional)',
          traps: [
            { n: 'Katastrophisieren', d: 'Sich immer das schlimmstmögliche Ende vorstellen.' },
            { n: 'Alles oder nichts', d: 'Die Dinge schwarz-weiß sehen: entweder perfekt oder eine Katastrophe.' },
            { n: 'Verallgemeinern', d: 'Aus einem einzigen Ereignis eine allgemeine Regel machen: „immer“, „nie“.' },
            { n: 'Gedankenlesen', d: 'Davon ausgehen, dass du weißt, was andere denken, ohne zu fragen.' },
            { n: 'Hellsehen', d: 'Vorhersagen, dass etwas schiefgeht, ohne Beweise.' },
            { n: 'Sich abstempeln', d: 'Dich wegen eines Fehlers ganz und gar festlegen: „Ich bin eine Katastrophe.“' }
          ],
          savedTitle: 'Meine überprüften Gedanken',
          empty: 'Du hast noch keinen gespeichert. Kein Problem: Die Übung wirkt genauso, auch ohne Speichern.'
        },
        {
          type: 'cards', id: 'estudio',
          title: 'Besser lernen (wissenschaftlich gestützt)',
          sub: 'Strategien, die in der Bildungsforschung gut belegt sind.',
          items: [
            { icon: '❓', t: 'Teste dich selbst', d: 'Versuch dich zu erinnern, ohne hinzuschauen (Fragen, Karteikarten, es laut erklären). Nochmal lesen und unterstreichen fühlt sich nützlich an, bringt aber weniger.' },
            { icon: '📅', t: 'Verteile das Lernen', d: 'Mehrere kurze Lerneinheiten an verschiedenen Tagen funktionieren besser als ein Lernmarathon am Abend vorher.' },
            { icon: '🔀', t: 'Misch verschiedene Aufgaben', d: 'Wechsle zwischen Aufgaben aus verschiedenen Themen, damit du lernst, die richtige Strategie auszuwählen.' },
            { icon: '🧩', t: 'Frag dich „Warum?“', d: 'Erklär, wie und warum Dinge funktionieren, und verbinde sie mit dem, was du schon weißt.' },
            { icon: '🖼️', t: 'Wörter + Bilder', d: 'Kombiniere Text mit Schaubildern, Zeichnungen oder Zeitstrahlen.' },
            { icon: '🔕', t: 'Schütze deine Aufmerksamkeit', d: 'Stell die Benachrichtigungen stumm und leg das Handy beim Lernen außer Sichtweite.' }
          ]
        },
        {
          type: 'checklist', id: 'fatiga',
          title: 'Kopf voll?',
          sub: 'Einige Anzeichen geistiger Erschöpfung. Sie anzukreuzen ist keine Diagnose; es hilft dir nur, sie zu bemerken.',
          items: [
            'Ich kann mich schlecht konzentrieren oder lese dasselbe mehrmals.',
            'Ich bin schneller gereizt als sonst.',
            'Ich habe Kopfschmerzen oder Verspannungen in Nacken und Schultern.',
            'Ich verbringe viel Zeit am Handy, ohne es zu merken.',
            'Ich kann beim Schlafengehen schlecht abschalten.',
            'Ich schiebe alles auf den letzten Moment, weil es mich überfordert anzufangen.'
          ],
          resultFew: 'Dein Kopf scheint ziemlich fit zu sein. Pass weiter gut auf ihn auf!',
          resultSome: 'Eine Pause könnte dir guttun. Probier den Timer unten aus oder etwas ohne Bildschirm.',
          resultMany: 'Es sieht so aus, als hättest du viel zu tragen. Ausruhen ist keine Zeitverschwendung. Wenn es anhält, sprich mit deiner Klassenleitung oder der Schulberatung: Sie können dir helfen, dich zu organisieren.'
        },
        {
          type: 'timer', id: 'pausa',
          title: '3-Minuten-Pause',
          sub: 'Leg das Handy mit dem Display nach unten hin (oder nutze diesen Timer und sperr den Bildschirm). Schau aus dem Fenster, streck dich oder atme einfach.',
          ideas: ['Schau etwas in der Ferne an', 'Dehne Nacken und Schultern', 'Trink Wasser', 'Achte auf 5 Dinge, die du siehst, und 3, die du hörst'],
          done: 'Pause vorbei. Wie geht es dir?'
        }
      ],
      habits: [
        'Die Woche mit Lernblöcken planen, aber auch mit Zeit für Pausen und Freizeit.',
        'Mit einer kleinen Aufgabe anfangen, wenn dich etwas überfordert („nur 10 Minuten“).',
        'Zeiten am Tag ohne Bildschirm einplanen.',
        'Die Quelle prüfen, bevor du eine Nachricht oder ein Gerücht glaubst (oder weiterleitest).',
        'Lehrkräfte um Hilfe bitten, wenn du etwas nicht verstehst: Das gehört zum Lernen dazu.'
      ],
      evidence: [
        { text: 'Eine Übersichtsarbeit zu den häufigsten Lerntechniken kam zu dem Ergebnis, dass Sich-selbst-Testen und über die Zeit verteiltes Lernen am nützlichsten sind; nochmal Lesen und Unterstreichen gehören zu den am wenigsten nützlichen.', src: 'Dunlosky et al., 2013 · Psychological Science in the Public Interest', url: 'https://doi.org/10.1177/1529100612453266' },
        { text: 'Kognitive Umstrukturierung ist Teil der kognitiven Verhaltenstherapie, eines der am besten belegten Ansätze bei Angst und gedrückter Stimmung bei jungen Menschen. Die Übung hier ist eine einfache Praxis, keine Therapie.', src: 'Weltgesundheitsorganisation · Psychische Gesundheit von Jugendlichen', url: 'https://www.who.int/es/news-room/fact-sheets/detail/adolescent-mental-health' }
      ],
      whenHelp: [
        'Wenn der Schulstress dir über längere Zeit den Schlaf oder den Appetit raubt.',
        'Wenn negative Gedanken immer wiederkommen und du sie nicht stoppen kannst.',
        'Wenn du das Gefühl hast, nicht alles zu schaffen: Die Schulberatung kann dir helfen, dich zu organisieren, und mit dir schauen, welche Unterstützung möglich ist.'
      ],
      resources: [
        { title: 'The Learning Scientists', desc: 'Materialien zum Herunterladen über die 6 wissenschaftlich belegten Lernstrategien (es gibt Übersetzungen).', url: 'https://www.learningscientists.org/downloadable-materials', tag: 'EN' },
        { title: 'Plan Digital Familiar · Spanischer Verband für Kinder- und Jugendmedizin', desc: 'Ein Werkzeug, um zu Hause gemeinsam eine gesunde Bildschirmnutzung zu vereinbaren.', url: 'https://plandigitalfamiliar.aeped.es' },
        { title: 'INCIBE · Minderjährige', desc: 'Tipps zu Privatsphäre, sozialen Netzwerken und Cybersicherheit für junge Menschen.', url: 'https://www.incibe.es/menores' }
      ]
    },

    /* ---------------------------------------------------------- */
    cuerpo: {
      nav: 'Körper',
      title: 'Körper: Schlaf, Bewegung und Ernährung',
      tagline: 'Dein Körper ist die Grundlage für alles andere.',
      intro: 'Schlaf, Bewegung und regelmäßiges Essen beeinflussen deine Stimmung, deine Konzentration und deine Energie. Hier gibt es keine Diäten und keine Gewichtsziele: nur verlässliche Informationen, damit du deine eigenen Entscheidungen treffen kannst.',
      blocks: [
        {
          type: 'sleep', id: 'sueno',
          title: 'Check deinen Schlaf',
          sub: 'Ein kurzer Fragebogen zur Orientierung. Er wird nicht gespeichert und nicht verschickt.',
          q: {
            age: 'Wie alt bist du?', ageOpts: ['12 Jahre', '13 bis 17 Jahre', '18 oder älter'],
            hours: 'Wie viele Stunden schläfst du unter der Woche normalerweise?',
            screens: 'Benutzt du direkt vor dem Schlafen im Bett das Handy oder andere Bildschirme?', screensOpts: ['Fast nie', 'Manchmal', 'Fast immer'],
            caffeine: 'Trinkst du nachmittags oder abends Kaffee, Tee, Cola oder Energydrinks?', caffeineOpts: ['Nein', 'Manchmal', 'Oft'],
            regular: 'Gehst du ungefähr zur gleichen Zeit ins Bett und stehst auf, auch am Wochenende?', regularOpts: ['Ja, ziemlich', 'Mehr oder weniger', 'Nein, das ist sehr unterschiedlich']
          },
          check: 'Ergebnis anzeigen',
          rangeText: 'Für dein Alter wird empfohlen, zwischen {min} und {max} Stunden zu schlafen.',
          okHours: 'Deine Schlafdauer liegt im empfohlenen Bereich. Super!',
          lowHours: 'Du schläfst weniger als empfohlen. Das ist in der Jugend sehr häufig und kann sich auf Stimmung und Konzentration auswirken.',
          tips: {
            screens: 'Versuch, etwa 60 Minuten vor dem Schlafen keine Bildschirme mehr zu nutzen und das Handy außerhalb des Bettes aufzuladen. Licht und Reize machen das Einschlafen schwerer.',
            caffeine: 'Koffein braucht im Durchschnitt etwa 4 Stunden (zwischen 2 und 8), bis seine Menge im Körper auf die Hälfte gesunken ist. Energydrinks werden für Minderjährige nicht empfohlen.',
            regular: 'Jeden Tag ähnliche Zeiten einzuhalten hilft deiner inneren Uhr. Wenn du mal lange aufbleibst, versuch, deine Aufstehzeit um nicht mehr als 1–2 Stunden zu verschieben.',
            phase: 'Interessant: In der Jugend verschiebt sich die innere Uhr ganz natürlich nach hinten, deshalb wirst du später müde. Das ist keine Faulheit, das ist Biologie.'
          },
          disclaimer: 'Ergebnis zur Orientierung. Wenn du Schlafprobleme hast, die wochenlang anhalten, sprich mit deiner Ärztin oder deinem Arzt darüber.'
        },
        {
          type: 'cards', id: 'movimiento',
          title: 'Bewegungspausen (5 Minuten)',
          sub: 'Für zwischen zwei Lernblöcken. Beweg dich so, wie es sich für dich gut anfühlt; wenn etwas wehtut, hör auf.',
          items: [
            { icon: '🙆', t: 'Nacken und Schultern', d: 'Kreise die Schultern 10-mal nach hinten. Neig den Kopf langsam zu jeder Seite und halte 15 Sekunden.' },
            { icon: '🧍', t: 'Streck dich', d: 'Im Stehen die Hände verschränken und die Arme zur Decke strecken. 3-mal tief durchatmen.' },
            { icon: '🚶', t: 'Geh ein paar Schritte', d: 'Mach eine Runde durch die Wohnung oder den Flur, oder geh ein paar Treppen rauf und runter.' },
            { icon: '🦵', t: 'Aktiviere deine Beine', d: 'Mach 10 lockere Kniebeugen oder stell dich 15-mal auf die Zehenspitzen.' },
            { icon: '🤸', t: 'Beweg dich auf deine Art', d: 'Mach ein Lied an und tanz, hüpf ein bisschen oder mach, worauf du Lust hast.' }
          ]
        },
        {
          type: 'cards', id: 'comer',
          title: 'Gut essen, ohne Zwang',
          sub: 'Allgemeine Ideen. Jeder Körper und jeder Mensch ist anders.',
          items: [
            { icon: '🍽️', t: 'Regelmäßigkeit', d: 'Wer Mahlzeiten auslässt, ist oft müder, gereizter und kann sich schlechter konzentrieren.' },
            { icon: '🥗', t: 'Abwechslung', d: 'Gemüse, Obst, Hülsenfrüchte, Vollkornprodukte, Eiweiß … Kein Lebensmittel ist „verboten“ oder ein „Wundermittel“.' },
            { icon: '💧', t: 'Wasser', d: 'Wasser ist das beste Getränk. Nimm eine Flasche mit in die Schule.' },
            { icon: '🧠', t: 'Hör auf deinen Körper', d: 'Iss, wenn du Hunger hast, und hör auf, wenn du satt bist. Essen heißt auch genießen und teilen.' }
          ]
        }
      ],
      habits: [
        'Ungefähr zur gleichen Zeit ins Bett gehen und aufstehen.',
        'Das Handy nachts aus dem Schlafzimmer verbannen oder weit weg vom Bett legen.',
        'Dich jeden Tag so bewegen, wie es dir Spaß macht: gehen, Rad fahren, Sport, tanzen …',
        'Nicht stundenlang am Stück sitzen: Mach Pausen.',
        'Frühstücken oder am Vormittag eine Kleinigkeit essen, wenn dir das hilft, leistungsfähig zu sein.'
      ],
      evidence: [
        { text: 'Die American Academy of Sleep Medicine empfiehlt 8–10 Stunden für Jugendliche von 13 bis 18 Jahren (9–12 Stunden zwischen 6 und 12 Jahren). Für Erwachsene mindestens 7 Stunden.', src: 'AASM · Paruthi et al., 2016', url: 'https://doi.org/10.5664/jcsm.5866' },
        { text: 'Die WHO empfiehlt Kindern und Jugendlichen (5–17 Jahre) im Durchschnitt 60 Minuten mäßige bis intensive körperliche Aktivität pro Tag und weniger Zeit im Sitzen. Für Erwachsene 150–300 Minuten pro Woche.', src: 'WHO · Leitlinien zu körperlicher Aktivität, 2020', url: 'https://www.who.int/es/news-room/fact-sheets/detail/physical-activity' },
        { text: 'Koffein hat eine Halbwertszeit von etwa 4 Stunden (2–8 h), und etwa 100 mg kurz vor dem Schlafengehen können den Schlaf beeinträchtigen.', src: 'EFSA · Europäische Behörde für Lebensmittelsicherheit, 2015', url: 'https://www.efsa.europa.eu/sites/default/files/corporate_publications/files/efsaexplainscaffeine150527.pdf' }
      ],
      whenHelp: [
        'Wenn du wochenlang fast jede Nacht schlecht einschläfst oder erschöpft bist, obwohl du schläfst.',
        'Wenn Essen, Gewicht oder dein Körper einen großen Teil deiner Gedanken einnehmen oder wenn du mit Schuldgefühlen oder heimlich isst.',
        'Wenn du Sport machst, um auszugleichen, was du gegessen hast, oder dich schlecht fühlst, wenn du es nicht tust.'
      ],
      resources: [
        { title: 'Schlaf bei Jugendlichen · En Familia (AEP)', desc: 'Warum du mehr Schlaf brauchst, und praktische Tipps von Kinder- und Jugendärztinnen und -ärzten.', url: 'https://enfamilia.aeped.es/vida-sana/sueno-en-adolescentes' },
        { title: 'Körperliche Aktivität · WHO', desc: 'Offizielle Empfehlungen zur körperlichen Aktivität nach Alter.', url: 'https://www.who.int/es/news-room/fact-sheets/detail/physical-activity' },
        { title: 'Der Teller für gesundes Essen · Harvard', desc: 'Eine einfache, anschauliche Anleitung für ausgewogene Mahlzeiten.', url: 'https://nutritionsource.hsph.harvard.edu/healthy-eating-plate/translations/spanish_spain' },
        { title: 'AVALCAB', desc: 'Valencianischer Verein, der bei Essstörungen hilft. Tel. 963 462 120.', url: 'https://www.avalcab.org' }
      ]
    },

    /* ---------------------------------------------------------- */
    social: {
      nav: 'Soziales',
      title: 'Beziehungen und soziales Leben',
      tagline: 'Gesunde Beziehungen, klare Grenzen und sichere soziale Netzwerke.',
      intro: 'Menschen zu haben, denen du vertraust, schützt dein Wohlbefinden. Zur Pflege deiner Beziehungen gehört auch, Nein sagen zu können, die Grenzen anderer zu respektieren und soziale Netzwerke sicher zu nutzen.',
      blocks: [
        {
          type: 'boundaries', id: 'limites',
          title: 'Meine Grenzen',
          sub: 'Eine Grenze ist das, was du brauchst, um dich wohl und respektiert zu fühlen. Tippe auf jede Art, um Beispiele für selbstbewusste Sätze zu sehen.',
          phrasesLabel: 'Du kannst sagen:',
          items: [
            { icon: '🧍', n: 'Körperliche', d: 'Dein Körper und dein persönlicher Raum. Du entscheidest, wer dir wie nahekommt.', p: ['„Ich möchte lieber nicht umarmt werden, okay?“', '„Ich brauche etwas mehr Abstand.“', '„Hör auf, das mag ich nicht.“'] },
            { icon: '💗', n: 'Emotionale', d: 'Du kannst für andere da sein, ohne all ihre Probleme mitzutragen.', p: ['„Ich will dir helfen, aber gerade habe ich keine Kraft dafür.“', '„Das ist wichtig; ich finde, du solltest mit einem Erwachsenen darüber reden.“', '„Ich bin nicht verantwortlich dafür, wie du dich fühlst, aber ich bin für dich da.“'] },
            { icon: '💭', n: 'Bei Meinungen', d: 'Du hast das Recht, anders zu denken, ohne unter Druck gesetzt zu werden.', p: ['„Ich respektiere deine Meinung, aber ich sehe das anders.“', '„Ich ändere meine Meinung nicht, nur weil ihr das alle sagt.“', '„Ich möchte jetzt lieber nicht darüber reden.“'] },
            { icon: '🔐', n: 'Sexuelle', d: 'Zustimmung ist freiwillig, klar und kann jederzeit zurückgenommen werden. Ohne ein klares „Ja“ heißt es „Nein“.', p: ['„Ich will nicht.“', '„Ich habe meine Meinung geändert.“', '„Schick mir nicht solche Fotos.“'] },
            { icon: '⏰', n: 'Zeitliche', d: 'Du musst nicht immer erreichbar sein oder sofort antworten.', p: ['„Ich antworte dir morgen, gerade ruhe ich mich aus.“', '„Heute kann ich mich nicht treffen.“', '„Ich schalte die Gruppe stumm, während ich lerne.“'] },
            { icon: '📱', n: 'Digitale und materielle', d: 'Deine Sachen, deine Passwörter, deine Fotos und deine Daten gehören dir.', p: ['„Mein Passwort teile ich mit niemandem.“', '„Lösch das Foto, ich habe dir nicht erlaubt, es hochzuladen.“', '„Ich mag es nicht, wenn du auf mein Handy schaust.“'] }
          ]
        },
        {
          type: 'checklist', id: 'redes', persist: true,
          title: 'Meine Netzwerke, mein sicherer Raum',
          sub: 'Kreuz an, was du schon machst. Es wird nur auf diesem Gerät gespeichert.',
          items: [
            'Mein Profil ist privat und ich prüfe, wer mir folgt.',
            'Ich teile meinen Live-Standort nicht mit Leuten, die ich nicht gut kenne.',
            'Bevor ich etwas poste oder kommentiere, frage ich mich: Wäre es okay für mich, wenn meine Familie oder meine Lehrkräfte das sehen?',
            'Ich benutze verschiedene Passwörter und die Zwei-Faktor-Authentifizierung.',
            'Ich leite keine Fotos oder Screenshots von anderen ohne deren Erlaubnis weiter.',
            'Wenn ich etwas bekomme, bei dem ich mich unwohl fühle, antworte ich nicht, sichere Beweise und erzähle es jemandem.',
            'Ich schalte Accounts stumm oder entfolge ihnen, wenn ich mich durch sie schlecht mit mir selbst fühle.'
          ],
          resultFew: 'Du kannst deine Privatsphäre noch besser schützen. Fang mit einem Punkt an.',
          resultSome: 'Du bist auf einem guten Weg. Welchen Punkt könntest du diese Woche dazunehmen?',
          resultMany: 'Sehr gut! Du passt auf deinen digitalen Raum auf.',
          alert: 'Wenn dich jemand mit Fotos oder Videos erpresst: Zahl nichts und schick nichts mehr, es ist nicht deine Schuld, sichere Beweise und ruf die 017 an oder erzähl es einer erwachsenen Vertrauensperson.'
        },
        {
          type: 'compare', id: 'relaciones',
          title: 'Gesunde Beziehung oder Warnsignal',
          sub: 'Gilt für Freundschaften und für Liebesbeziehungen.',
          left: { t: 'Gesunde Beziehung', items: ['Du fühlst dich frei, du selbst zu sein.', 'Die andere Person respektiert deine Zeit, deine Freundschaften und deine Entscheidungen.', 'Ihr könnt streiten, ohne Angst und ohne Beleidigungen.', 'Die andere Person vertraut dir, ohne dein Handy zu kontrollieren.', 'Die andere Person unterstützt dich bei deinen Zielen.'] },
          right: { t: 'Warnsignale', items: ['Die andere Person kontrolliert dein Handy, deine Kleidung oder mit wem du dich triffst.', 'Sie isoliert dich von deinen Freundschaften oder deiner Familie.', 'Ständige Eifersucht, die als Liebe ausgegeben wird.', 'Sie gibt dir Schuldgefühle oder macht dir Angst.', 'Sie setzt dich unter Druck, Dinge zu tun, die du nicht willst.'] },
          note: 'Wenn du Warnsignale erkennst, übertreibst du nicht. Du kannst mit der Schulberatung darüber reden, mit ANAR (900 20 20 10) oder, bei geschlechtsspezifischer Gewalt, mit der 016.'
        },
        {
          type: 'cards', id: 'ocio',
          title: 'Freizeit und Gemeinschaft in València',
          sub: 'Angebote in deiner Nähe, um Leute kennenzulernen und von den Bildschirmen abzuschalten.',
          items: [
            { icon: '🏛️', t: 'Centros Municipales de Juventud (CMJ) – städtische Jugendzentren', d: 'Kostenlose Treffpunkte in den Stadtvierteln (Benimaclet, Campanar, Ciutat Vella, Malilla, Patraix, Russafa und mehr) mit Aktivitäten und Orten, um sich zu treffen.', url: 'https://www.joventut-valencia.es/' },
            { icon: '🎭', t: 'Workshops „Apúnta-t“', d: 'Kostenlose Workshops der Stadt für junge Menschen, die in València wohnen, lernen oder arbeiten: Theater, Kunst, Rollenspiele, Tanz …', url: 'https://www.joventut-valencia.es/pagina/5/apuntate/talleres-apuntate/' },
            { icon: '🌳', t: 'Jardí del Túria (Turia-Park)', d: 'Mehr als 9 km Park zum Spazierengehen, Laufen, Radfahren oder um sich draußen zu treffen.', url: 'https://www.visitvalencia.com/que-visitar-valencia/parques-y-jardines/jardines-del-turia' },
            { icon: '🦆', t: "Parc Natural de l'Albufera (Naturpark)", d: 'Naturrouten und Besucherzentrum Racó de l’Olla.', url: 'https://parquesnaturales.gva.es/es/web/pn-l-albufera' }
          ]
        }
      ],
      habits: [
        'Mindestens eine Vertrauensperson haben, mit der du wirklich reden kannst.',
        'Dich persönlich treffen, nicht nur über Nachrichten schreiben.',
        'In kleinen Situationen üben, „Nein“ zu sagen.',
        'Zuhören, ohne zu urteilen, wenn es einem Freund oder einer Freundin schlecht geht.',
        'Bei etwas Gemeinsamem mitmachen: Sport, Ehrenamt, Musik, eine Gruppe an der Schule …'
      ],
      evidence: [
        { text: 'Unterstützende Beziehungen zu Familie, Gleichaltrigen und erwachsenen Bezugspersonen sowie ein sicheres Schulumfeld gehören zu den am besten untersuchten Schutzfaktoren für die psychische Gesundheit von Jugendlichen.', src: 'WHO · Psychische Gesundheit von Jugendlichen', url: 'https://www.who.int/es/news-room/fact-sheets/detail/adolescent-mental-health' }
      ],
      whenHelp: [
        'Wenn du in der Schule oder in sozialen Netzwerken gemobbt wirst oder Mobbing mitbekommst (900 018 018).',
        'Wenn jemand Bilder von dir verbreitet oder dich erpresst (017).',
        'Wenn dir deine Beziehung Angst macht oder dich kontrolliert (ANAR für Minderjährige; 016 bei geschlechtsspezifischer Gewalt).',
        'Wenn du dich die meiste Zeit einsam fühlst.'
      ],
      resources: [
        { title: '017 · Tu Ayuda en Ciberseguridad', desc: 'Telefon, WhatsApp, Telegram und Formular für junge Menschen und Familien.', url: 'https://www.incibe.es/menores/ayuda' },
        { title: 'Joventut València', desc: 'Veranstaltungskalender, CMJ und kostenlose Workshops für junge Menschen.', url: 'https://www.joventut-valencia.es/' },
        { title: '016 · Gewalt gegen Frauen', desc: 'Informationen, Chat und Angebote des Gleichstellungsministeriums.', url: 'https://violenciagenero.igualdad.gob.es/' }
      ]
    },

    /* ---------------------------------------------------------- */
    amor: {
      nav: 'Selbstliebe',
      title: 'Selbstliebe und Selbstmitgefühl',
      tagline: 'Dich so behandeln, wie du jemanden behandeln würdest, der dir wichtig ist.',
      intro: 'Oft reden wir mit uns selbst so hart, wie wir es nie mit einem Freund oder einer Freundin tun würden. Selbstmitgefühl ist kein Selbstmitleid und kein Sich-Abfinden: Es heißt, freundlich mit dir umzugehen, wenn es schlecht läuft. Laut Forschung hilft genau das, wieder aufzustehen und es weiter zu versuchen.',
      blocks: [
        {
          type: 'compare', id: 'autoestima',
          title: 'Selbstwert vs. Selbstmitgefühl',
          sub: 'Beides ist wertvoll, aber es funktioniert unterschiedlich.',
          left: { t: 'Selbstwert, der von Ergebnissen abhängt', items: ['Ich finde mich gut, wenn ich gute Noten oder Likes bekomme.', 'Ich muss besser sein als die anderen.', 'Wenn ich scheitere, breche ich zusammen.', 'Kann zu Perfektionismus und Angst vor Fehlern führen.'] },
          right: { t: 'Selbstmitgefühl', items: ['Ich schätze mich auch, wenn ich scheitere.', 'Ich muss mich nicht vergleichen.', 'Wenn ich scheitere, rede ich freundlich mit mir und lerne daraus.', 'Gibt mir Halt und Lust, es noch einmal zu versuchen.'] }
        },
        {
          type: 'cards', id: 'neff',
          title: 'Die 3 Zutaten des Selbstmitgefühls',
          sub: 'Nach dem Modell der Forscherin Kristin Neff.',
          items: [
            { icon: '🤲', t: 'Freundlichkeit mit dir selbst', d: 'Unterstützend mit dir reden, statt dich hart zu kritisieren. Was würdest du deinem besten Freund oder deiner besten Freundin sagen?' },
            { icon: '🌍', t: 'Gemeinsames Menschsein', d: 'Fehler zu machen und schwere Zeiten zu haben, gehört zum Menschsein dazu. Du bist nicht die einzige Person, der das passiert.' },
            { icon: '🧘', t: 'Achtsamkeit', d: 'Wahrnehmen, was du fühlst, ohne es zu übertreiben oder zu verstecken. „Das tut weh“, ohne dass es bestimmt, wer du bist.' }
          ]
        },
        {
          type: 'compassion', id: 'pausa-compasion',
          title: 'Pause für Selbstmitgefühl',
          sub: 'Eine Übung von 1–2 Minuten für Momente, in denen etwas schiefgelaufen ist oder du dich mit dir selbst schlecht fühlst.',
          steps: [
            { t: 'Erkenne den Moment an', d: 'Denk an die Situation. Sag dir still: „Das ist schwer“ oder „Das tut weh“.' },
            { t: 'Du bist nicht allein', d: 'Sag dir: „Fehler machen und leiden gehört zum Großwerden dazu. Anderen geht es auch so.“' },
            { t: 'Eine freundliche Geste', d: 'Wenn du magst, leg eine Hand auf die Brust oder dorthin, wo es sich tröstlich anfühlt. Sag dir: „Möge ich freundlich mit mir umgehen“ oder den Satz, den du gerade hören musst.' }
          ],
          ownLabel: 'Mein freundlicher Satz (optional)',
          ownPh: 'Z. B.: „Ich mache es so gut, wie ich kann.“',
          done: 'Danke, dass du dir diesen Moment genommen hast.'
        },
        {
          type: 'friend', id: 'amigo',
          title: 'Rede mit dir wie mit einem Freund oder einer Freundin',
          sub: 'Schreib etwas auf, das du dir sagst, wenn du einen Fehler machst. Schreib es dann so um, wie du es einem Menschen sagen würdest, den du gern hast.',
          criticLabel: 'Was ich mir sage',
          criticPh: 'Z. B.: „Ich bin eine Katastrophe, ich mache immer alles kaputt.“',
          friendLabel: 'Was ich einem Freund oder einer Freundin sagen würde',
          friendPh: 'Z. B.: „Du hattest einen schlechten Tag, das sagt nichts darüber, wer du bist. Was brauchst du jetzt?“'
        }
      ],
      habits: [
        'Bemerken, wann du dich kritisierst, und dich fragen, ob du das auch zu jemand anderem sagen würdest.',
        'Die Anstrengung anerkennen, nicht nur das Ergebnis.',
        'Accounts entfolgen, die dich dazu bringen, dich zu vergleichen oder dich mit deinem Körper schlecht zu fühlen.',
        'Dich daran erinnern, dass dein Wert nicht von Noten, Likes oder dem Aussehen abhängt.',
        'Dir erlauben, dich auszuruhen, ohne dich schuldig zu fühlen.'
      ],
      evidence: [
        { text: 'Eine Metaanalyse mit mehr als 7.000 Jugendlichen fand einen starken Zusammenhang zwischen mehr Selbstmitgefühl und weniger Angst, Depression und Stress. Es handelt sich um Korrelationsstudien: Sie zeigen einen Zusammenhang, keine Ursache.', src: 'Marsh, Chan und MacBeth, 2018 · Mindfulness', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6061226/' }
      ],
      whenHelp: [
        'Wenn du fast die ganze Zeit sehr hart mit dir redest oder das Gefühl hast, nichts wert zu sein.',
        'Wenn die Sorge um dein Aussehen oder deinen Körper dich leiden lässt.',
        'Wenn du dir wehtust, wenn du dich mit dir selbst schlecht fühlst: Such dir Unterstützung, du verdienst Fürsorge.'
      ],
      resources: [
        { title: 'Self-Compassion · Kristin Neff', desc: 'Übungen und angeleitete Meditationen zum Selbstmitgefühl.', url: 'https://self-compassion.org', tag: 'EN' },
        { title: 'Making Friends with Yourself · Karen Bluth', desc: 'Ein Selbstmitgefühl-Programm, das für Jugendliche angepasst ist.', url: 'https://selfcompassion.web.unc.edu', tag: 'EN' }
      ]
    },

    /* ---------------------------------------------------------- */
    sentido: {
      nav: 'Sinn',
      title: 'Sinn und Werte',
      tagline: 'Was dir wichtig ist, wofür du dankbar bist und wohin du willst.',
      intro: 'Die spirituelle Dimension, im weiten Sinn verstanden, hat mit dem zu tun, was deinem Leben Sinn gibt: deine Werte, deine Art, die Welt zu sehen, Dankbarkeit, der Einsatz für andere und, für alle, die ihn leben, der Glaube. Jeder Mensch lebt sie auf seine eigene Art.',
      blocks: [
        {
          type: 'gratitude', id: 'gratitud',
          title: 'Mein Dankbarkeitstagebuch',
          sub: 'Wenn du magst, schreib bis zu drei große oder kleine Dinge auf, für die du heute dankbar bist. Es wird nur auf diesem Gerät gespeichert.',
          ph: ['Etwas, das mich zum Lächeln gebracht hat …', 'Jemand, der mir geholfen hat …', 'Etwas, das ich gut gemacht habe …'],
          listTitle: 'Meine Einträge',
          empty: 'Noch keine Einträge.',
          note: 'Du musst das nicht jeden Tag machen. Manche Menschen machen es gern ein- oder zweimal pro Woche.'
        },
        {
          type: 'values', id: 'brujula',
          title: 'Mein Wertekompass',
          sub: 'Wähl bis zu 3 Werte aus, die dir wichtig sind, und überleg dir eine kleine Geste, um sie diese Woche zu leben.',
          values: ['Echtheit', 'Freundschaft', 'Familie', 'Gerechtigkeit', 'Solidarität', 'Schutz des Planeten', 'Kreativität', 'Fleiß', 'Ehrlichkeit', 'Freiheit', 'Respekt', 'Lernen', 'Glaube oder Spiritualität', 'Humor', 'Mut', 'Einsatz für andere'],
          chosen: 'Meine Werte',
          commitLabel: 'Eine kleine Geste für diese Woche',
          commitPh: 'Z. B.: „Meinem Bruder bei den Hausaufgaben helfen“ oder „Meine eigene Wasserflasche mitnehmen“.',
          max: 'Du kannst bis zu 3 auswählen.'
        },
        {
          type: 'cards', id: 'servicio',
          title: 'Sinn in der Gemeinschaft',
          sub: 'Etwas für andere tun und sich mit etwas verbinden, das größer ist als man selbst.',
          items: [
            { icon: '🤝', t: 'Ehrenamt', d: 'Bei einer Sache mitmachen, die dir wichtig ist. Frag in der Schule nach den Angeboten für Ehrenamt und Pastoral (Schulseelsorge).', school: 'pastoral' },
            { icon: '🌅', t: 'Momente der Stille', d: 'Ein paar ruhige Minuten in der Natur, im Gebet oder beim Nachdenken, um auf dich selbst zu hören.' },
            { icon: '✉️', t: 'Jemandem danken', d: 'Jemandem schreiben oder sagen, warum du dankbar bist.' }
          ]
        }
      ],
      habits: [
        'Auf die guten Dinge des Tages achten, auch wenn sie klein sind.',
        'Konkret „Danke“ sagen: „Danke, dass du auf mich gewartet hast.“',
        'Entscheidungen mit Blick auf deine Werte treffen, nicht nur danach, was die Gruppe macht.',
        'Dir Zeit nehmen, anderen Menschen zu helfen.',
        'Momente einplanen, um nachzudenken oder einfach still zu sein.'
      ],
      evidence: [
        { text: 'Dankbarkeitsübungen zeigen positive, aber kleine Effekte auf das Wohlbefinden. Sie können eine gute Ergänzung sein, ersetzen aber keine anderen Formen der Unterstützung.', src: 'Davis et al., 2016 · Journal of Counseling Psychology', url: 'https://doi.org/10.1037/cou0000107' }
      ],
      whenHelp: [
        'Wenn du das Gefühl hast, dass nichts einen Sinn hat oder es keinen Ausweg gibt: Rede heute mit jemandem (024).',
        'Wenn du dich schon länger auf nichts mehr freust, was dir früher Spaß gemacht hat.'
      ],
      resources: [
        { title: 'Greater Good in Action · UC Berkeley', desc: 'Wissenschaftlich fundierte Übungen zu Dankbarkeit, Freundlichkeit und Lebenssinn.', url: 'https://ggia.berkeley.edu/', tag: 'EN' }
      ]
    }
  }
};
