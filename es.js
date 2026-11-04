/* Textos en castellano (idioma de referencia).
   Para traducir: copia este archivo, cambia la clave final (es -> xx)
   y traduce SOLO los textos. No cambies claves, URLs ni teléfonos. */
window.I18N = window.I18N || {};
window.I18N.es = {
  meta: { code: 'es', htmlLang: 'es', dir: 'ltr', name: 'Castellano' },

  ui: {
    siteTitle: 'Espacio de Autocuidado',
    siteSub: 'Un lugar seguro para cuidarte',
    sos: 'Necesito ayuda',
    sosLong: 'Necesito ayuda ahora',
    quickExit: 'Salir rápido',
    quickExitHint: 'Cierra esta página al instante y abre otra web. Atajo: pulsa Esc dos veces.',
    language: 'Idioma',
    home: 'Inicio',
    help: 'Pedir ayuda',
    close: 'Cerrar',
    backHome: 'Volver al inicio',
    menu: 'Secciones',
    optional: 'Orientativo',
    optionalNote: 'Todo lo que verás aquí son ideas orientativas. Puedes probar lo que te encaje y dejar lo que no. Nadie te obliga a nada.',
    evidence: 'Qué dice la ciencia',
    resources: 'Recursos fiables',
    habits: 'Ideas que puedes probar (si te encajan)',
    whenHelp: 'Cuándo es buena idea pedir ayuda',
    whenHelpCta: 'Ver a quién puedo acudir',
    call: 'Llamar',
    chat: 'Chat',
    whatsapp: 'WhatsApp',
    web: 'Web',
    email: 'Correo',
    sign: 'Lengua de signos',
    langEN: 'en inglés',
    save: 'Guardar en este dispositivo',
    saved: 'Guardado solo en tu dispositivo',
    delete: 'Borrar',
    clear: 'Limpiar',
    start: 'Empezar',
    stop: 'Parar',
    reset: 'Reiniciar',
    next: 'Siguiente',
    prev: 'Anterior',
    finish: 'Terminar',
    seeMore: 'Ver más',
    minutes: 'min',
    pending: 'Pendiente',
    pendingTitle: 'Dato pendiente de completar por el centro',
    privacyTitle: 'Tu privacidad',
    privacyText: 'Esta web no usa cookies, no tiene cuentas y no envía nada a ningún servidor. Lo que escribas en los ejercicios se guarda solo en este dispositivo y solo si pulsas «Guardar». Si usas un móvil u ordenador compartido, puedes borrarlo todo aquí.',
    deleteAll: 'Borrar todo lo que he guardado',
    deleteConfirm: '¿Seguro? Se borrarán tus notas, diario y valores guardados en este dispositivo.',
    deleted: 'Hecho. No queda nada guardado en este dispositivo.',
    footerDisclaimer: 'Este espacio ofrece información orientativa y basada en evidencia científica. No sustituye la atención de un profesional sanitario o de la psicología. Si lo necesitas, pide ayuda: hacerlo es una habilidad, no una debilidad.',
    footerVerified: 'Teléfonos y enlaces revisados en:',
    footerBroken: '¿Algún enlace no funciona? Avisa al Departamento de Orientación.',
    emergencyStrip: '¿Peligro inmediato? Llama al 112 · ¿Pensamientos de hacerte daño? Llama al 024',
    skip: 'Saltar al contenido'
  },

  home: {
    hello: 'Hola. Este es tu espacio.',
    intro: 'Aquí encontrarás ideas, herramientas y contactos para cuidar de tu bienestar: cuerpo, mente, emociones, relaciones, la forma en que te tratas y aquello que da sentido a tu vida. Es para alumnado de ESO, Bachillerato y FP.',
    promises: [
      { icon: '🤝', title: 'Nadie te obliga a nada', text: 'Son propuestas. Tú decides qué probar y a tu ritmo.' },
      { icon: '🔒', title: 'Lo tuyo es tuyo', text: 'No pedimos datos. Lo que escribas se queda en tu dispositivo.' },
      { icon: '🔬', title: 'Basado en evidencia', text: 'Solo incluimos ideas con respaldo científico, y te decimos cuándo la evidencia es limitada.' },
      { icon: '💬', title: 'Pedir ayuda está bien', text: 'Hablar con alguien es una forma de cuidarte. Siempre hay alguien dispuesto a escucharte.' }
    ],
    checkinTitle: '¿Cómo estás ahora mismo?',
    checkinSub: 'Elige si te apetece. No se guarda ni se envía a nadie.',
    checkin: [
      { id: 'bien', emoji: '🙂', label: 'Bien', reply: '¡Qué bien! Si quieres, puedes aprovechar para anotar algo por lo que te sientas agradecido/a o pensar en lo que te importa.', go: 'sentido', goLabel: 'Ir a Sentido y valores' },
      { id: 'regular', emoji: '😐', label: 'Regular', reply: 'Los días «regulares» también cuentan. Ponerle nombre a lo que sientes a veces ayuda a entenderlo mejor.', go: 'emocional', goLabel: 'Explorar mis emociones' },
      { id: 'estres', emoji: '😣', label: 'Con estrés o nervios', reply: 'Es muy humano sentirse así, sobre todo en épocas de exámenes. Un ejercicio breve de respiración o revisar un pensamiento puede ayudarte a bajar un poco la activación.', go: 'emocional/respira', goLabel: 'Probar una respiración' },
      { id: 'triste', emoji: '😔', label: 'Triste o de bajón', reply: 'Siento que estés así. No tienes que pasarlo en soledad: hablar con alguien de confianza suele ayudar. También puedes probar a tratarte con la amabilidad que tendrías con un amigo o amiga.', go: 'amor', goLabel: 'Ir a Amor propio' },
      { id: 'mal', emoji: '😢', label: 'Muy mal', reply: 'Gracias por decirlo. Mereces apoyo ahora. Aquí tienes personas que pueden escucharte, de forma gratuita y confidencial.', go: 'sos', goLabel: 'Ver ayuda inmediata' }
    ],
    dimensionsTitle: 'Las seis dimensiones del autocuidado',
    helpCardTitle: 'Pedir ayuda',
    helpCardText: 'Teléfonos, chats y personas del cole que pueden escucharte.',
    qrNote: 'Has llegado aquí escaneando un QR del colegio. Puedes volver cuando quieras.'
  },

  sos: {
    title: 'Ayuda ahora',
    calm: 'Has hecho bien en buscar ayuda. Respira. No estás solo ni sola.',
    groups: [
      { title: 'Si tu vida o la de otra persona está en peligro ahora', lines: ['l112', 'l024'] },
      { title: 'Si necesitas hablar con alguien', lines: ['anar', 'esperanza'] },
      { title: 'Si estás en el colegio', school: true }
    ],
    schoolText: 'Acércate a cualquier profesor o profesora, a tu tutor/a o al Departamento de Orientación. No tienes que explicarlo todo: basta con decir «necesito hablar con alguien».',
    allHelp: 'Ver todos los recursos de ayuda'
  },

  lines: {
    l112: { name: '112 · Emergencias', who: 'Riesgo para la vida, autolesiones graves, violencia o accidentes.', when: '24 h · Gratis', extra: 'Atiende también en inglés, francés y alemán.' },
    l024: { name: '024 · Línea de atención a la conducta suicida', who: 'Si piensas en quitarte la vida o en hacerte daño, o si te preocupa alguien.', when: '24 h · Gratis · Confidencial', extra: 'Tiene chat y acceso en lengua de signos.' },
    anar: { name: 'Fundación ANAR · Teléfono/Chat de ayuda a niños, niñas y adolescentes', who: 'Para menores de 18 años: cualquier problema (familia, acoso, tristeza, violencia, relaciones…).', when: '24 h · Gratis · Confidencial', extra: 'Si tienes 18 años o más, usa el 024 o el Teléfono de la Esperanza.' },
    esperanza: { name: 'Teléfono de la Esperanza', who: 'Escucha y apoyo emocional para cualquier edad. Tiene un chat pensado para jóvenes.', when: 'Teléfono 24 h · Chat de 18:00 a 00:00', extra: 'El chat está en su web.' },
    acoso: { name: 'Teléfono contra el acoso escolar', who: 'Si sufres o ves acoso en el centro o por redes.', when: '24 h · Gratis · Anónimo', extra: 'Atendido por psicólogos de la Fundación ANAR.' },
    incibe: { name: '017 · Tu Ayuda en Ciberseguridad (INCIBE)', who: 'Ciberacoso, fotos íntimas difundidas, chantaje, cuentas robadas o suplantación.', when: 'Todos los días de 8:00 a 23:00 · Gratis', extra: 'También por WhatsApp y Telegram (@INCIBE017).' },
    l016: { name: '016 · Violencia contra las mujeres', who: 'Violencia de género o violencia sexual. También si te preocupa alguien.', when: '24 h · Gratis', extra: 'No aparece en la factura (sí en el historial del móvil). Atiende en 53 idiomas.' },
    orienta: { name: 'ORIENTA · Servicio LGTBI de la Generalitat', who: 'Orientación y apoyo a personas LGTBI, también adolescentes, y a sus familias.', when: 'L-V 10:00–14:00 · M-J también 16:00–19:00 · Gratis', extra: '' },
    avalcab: { name: 'AVALCAB · Asociación valenciana de TCA', who: 'Si te preocupa tu relación con la comida o con tu cuerpo (o la de alguien cercano).', when: 'Consulta horarios en su web', extra: '' },
    pmd: { name: 'Plan Municipal de Adicciones de València (UPCCA)', who: 'Dudas sobre alcohol, tabaco, vapeo, cannabis, apuestas o videojuegos.', when: 'Horario de oficina', extra: '' }
  },

  helpPage: {
    title: 'Pedir ayuda',
    intro: 'Pedir ayuda no es exagerar ni molestar. Es una forma de cuidarte. Estos servicios son reales, gratuitos y confidenciales.',
    groups: [
      { title: 'Emergencia ahora', icon: '🚨', lines: ['l112', 'l024'] },
      { title: 'Necesito hablar con alguien', icon: '💬', lines: ['anar', 'esperanza'] },
      { title: 'Según lo que estoy viviendo', icon: '🧭', lines: ['acoso', 'incibe', 'l016', 'orienta', 'avalcab', 'pmd'] }
    ],
    langNote: 'La mayoría de estos servicios atienden en castellano (muchos también en valenciano). El 112 atiende además en inglés, francés y alemán, y el 016 en 53 idiomas. Si el idioma te frena, alguien del colegio puede acompañarte a llamar.',
    schoolTitle: 'Dentro del colegio',
    schoolIntro: 'En el colegio hay personas cuyo trabajo es escucharte y protegerte. Puedes acudir a quien te inspire más confianza.',
    orientacion: 'Departamento de Orientación',
    bienestar: 'Coordinación de Bienestar y Protección',
    bienestarNote: 'Por ley (LOPIVI), todos los centros tienen una persona encargada de prevenir y actuar ante cualquier tipo de violencia, acoso o malestar grave.',
    tutor: 'Tu tutor o tutora, o cualquier profesor/a de confianza',
    tutorNote: 'No tiene que ser alguien concreto. Basta con decir: «¿Puedo hablar contigo un momento?».',
    buzon: 'Buzón del centro',
    buzonText: 'Para pedir una cita o comunicar algo por escrito.',
    labels: { contact: 'Contacto', email: 'Correo', phone: 'Teléfono', location: 'Dónde', hours: 'Horario' },
    whatHappensTitle: '¿Qué pasa cuando pido ayuda en el cole?',
    whatHappens: [
      'Te escucharán sin juzgarte. No hace falta que lo tengas todo claro ni que encuentres las palabras perfectas.',
      'Lo que cuentes se tratará con discreción y solo lo sabrán las personas que necesiten saberlo para ayudarte.',
      'Hay una excepción, y te la decimos con sinceridad: si hay riesgo para tu vida, tu seguridad o la de otra persona, los adultos tienen la obligación de protegerte, y eso puede implicar avisar a tu familia o a otros profesionales. Normalmente te lo explicarán antes y contarán contigo.',
      'Pedir ayuda no te mete en problemas. Te da apoyo.'
    ],
    friendTitle: 'Si te preocupa un amigo o amiga',
    friend: [
      'Pregúntale cómo está y escúchale de verdad, sin juzgar y sin prisa.',
      'No tienes que tener soluciones. Estar a su lado ya ayuda.',
      'Si te cuenta algo que pone en riesgo su vida o su seguridad, no lo guardes en secreto aunque te lo pida. Cuéntaselo a un adulto de confianza: es una forma de cuidarle.',
      'Ofrécete a acompañarle a Orientación o a llamar juntos a una línea de ayuda.',
      'Cuídate tú también: no tienes que cargar con esto en soledad.'
    ],
    adultsTitle: 'Si tienes 18 años o más',
    adultsText: 'La línea principal de ANAR es para menores. Si eres mayor de edad puedes usar el 024, el Teléfono de la Esperanza o pedir cita con tu médico/a de familia, que puede derivarte a salud mental. El Departamento de Orientación también te atiende.',
    healthTitle: 'Tu centro de salud',
    healthText: 'Tu pediatra o médico/a de familia es la puerta de entrada a la Unidad de Salud Mental Infantil y Adolescente de la sanidad pública valenciana. Puedes pedir cita para hablar de cómo te sientes, no solo de dolencias físicas.'
  },

  sections: {
    /* ---------------------------------------------------------- */
    emocional: {
      nav: 'Emocional',
      title: 'Bienestar emocional',
      tagline: 'Entender lo que sientes y aprender a acompañarlo.',
      intro: 'No hay emociones «buenas» ni «malas»: todas tienen una función. Algunas son cómodas y otras incómodas. No eres culpable de lo que sientes, pero sí puedes aprender a decidir qué hacer con ello.',
      blocks: [
        {
          type: 'emotions', id: 'rueda',
          title: 'Explorador de emociones',
          sub: 'Toca una emoción para ver para qué sirve, cómo puede notarse en el cuerpo y qué puede ayudarte.',
          comfortable: 'Emociones cómodas',
          uncomfortable: 'Emociones incómodas',
          labels: { purpose: 'Para qué sirve', body: 'Cómo puede notarse', helps: 'Qué puede ayudar' },
          items: [
            { c: true, emoji: '😊', name: 'Alegría', purpose: 'Te indica que algo es bueno para ti y te anima a compartirlo y repetirlo.', body: 'Energía, sonrisa, ganas de moverte o de estar con gente.', helps: 'Saborearla: fíjate en qué la ha provocado y compártela.' },
            { c: true, emoji: '😌', name: 'Calma', purpose: 'Permite descansar, recuperarse y pensar con claridad.', body: 'Respiración lenta, músculos relajados, sensación de seguridad.', helps: 'Recordar qué lugares, personas o actividades te la dan.' },
            { c: true, emoji: '🤩', name: 'Ilusión', purpose: 'Te impulsa hacia metas y cosas nuevas.', body: 'Cosquilleo, ganas de empezar, pensamientos sobre el futuro.', helps: 'Convertirla en un primer paso pequeño y concreto.' },
            { c: true, emoji: '🥰', name: 'Cariño', purpose: 'Crea y mantiene vínculos con otras personas.', body: 'Calidez en el pecho, ganas de cercanía.', helps: 'Expresarlo con palabras o gestos.' },
            { c: true, emoji: '😎', name: 'Orgullo sano', purpose: 'Reconoce tu esfuerzo y refuerza lo que valoras.', body: 'Postura erguida, satisfacción.', helps: 'Reconocer también el esfuerzo, no solo el resultado.' },
            { c: false, emoji: '😨', name: 'Miedo', purpose: 'Te protege avisándote de un posible peligro.', body: 'Corazón acelerado, tensión, estómago encogido, ganas de huir.', helps: 'Preguntarte si el peligro es real y probable. Respirar despacio. Hablarlo.' },
            { c: false, emoji: '😟', name: 'Ansiedad o nervios', purpose: 'Te prepara ante algo importante o incierto, como un examen.', body: 'Inquietud, sudor, respiración rápida, dificultad para dormir.', helps: 'Una respiración con exhalación larga, moverte, dividir la tarea en pasos.' },
            { c: false, emoji: '😠', name: 'Enfado', purpose: 'Te avisa de que se ha cruzado un límite o de algo injusto, y te da energía para defenderte.', body: 'Calor, mandíbula o puños apretados, voz más alta.', helps: 'Esperar a que baje la activación antes de hablar. Decir lo que necesitas sin herir.' },
            { c: false, emoji: '😢', name: 'Tristeza', purpose: 'Te ayuda a procesar pérdidas y a pedir apoyo a los demás.', body: 'Pesadez, cansancio, ganas de llorar o de estar solo/a.', helps: 'Permitirte sentirla, buscar compañía y cuidar lo básico (dormir, comer, moverte).' },
            { c: false, emoji: '😳', name: 'Vergüenza', purpose: 'Regula cómo nos mostramos ante el grupo.', body: 'Calor en la cara, ganas de esconderte, mirada baja.', helps: 'Recordar que a todo el mundo le pasa. Hablarte con amabilidad.' },
            { c: false, emoji: '😤', name: 'Frustración', purpose: 'Señala que algo no sale como esperabas y que quizá toca cambiar de estrategia.', body: 'Tensión, irritabilidad, ganas de abandonar.', helps: 'Hacer una pausa y probar otro camino o pedir ayuda.' }
          ]
        },
        {
          type: 'breathing', id: 'respira',
          title: 'Respira conmigo',
          sub: 'Dos técnicas breves que pueden ayudar a bajar la activación del cuerpo. Elige una, ponte cómodo/a y sigue el círculo.',
          modes: [
            { id: 'suspiro', name: 'Suspiro cíclico', desc: 'Dos inspiraciones por la nariz (una larga y otra corta para llenar del todo) y una espiración lenta y larga por la boca.', phases: ['Inspira por la nariz', 'Un poco más de aire', 'Suelta despacio por la boca'] },
            { id: 'cuadrada', name: 'Respiración cuadrada (4-4-4-4)', desc: 'Inspira 4 segundos, mantén 4, espira 4 y mantén 4 con los pulmones vacíos.', phases: ['Inspira', 'Mantén', 'Espira', 'Mantén'] }
          ],
          duration: 'Duración',
          safety: 'Si te mareas o te sientes incómodo/a, para y respira con normalidad. No es obligatorio llegar al final.',
          done: 'Hecho. Fíjate en cómo está tu cuerpo ahora, sin juzgarlo.'
        },
        {
          type: 'steps', id: 'intensa',
          title: 'Cuando una emoción es muy intensa',
          sub: 'Una secuencia que puedes seguir paso a paso. Tómate el tiempo que necesites.',
          items: [
            { t: 'Para', d: 'Si puedes, detén lo que estás haciendo. No hace falta responder ni decidir nada ahora mismo.' },
            { t: 'Ponle nombre', d: '«Siento rabia», «siento miedo». Nombrar la emoción ayuda a entenderla y a veces reduce su intensidad.' },
            { t: 'Localízala en el cuerpo', d: '¿Dónde la notas? ¿Pecho, garganta, estómago, manos? Obsérvala con curiosidad, sin pelearte con ella.' },
            { t: 'Respira despacio', d: 'Haz varias espiraciones largas. Espera a que el cuerpo se calme un poco antes de hablar o actuar.' },
            { t: 'Pregúntate qué necesitas', d: '¿Espacio, compañía, descansar, poner un límite, pedir perdón, pedir ayuda? Céntrate en lo que tú puedes hacer, no en controlar a los demás.' },
            { t: 'Elige cómo expresarla', d: 'Busca el momento, el lugar y la persona adecuados. Puedes decir lo que sientes sin herirte ni herir a nadie.' }
          ]
        }
      ],
      habits: [
        'Ampliar tu vocabulario emocional: no solo «bien» o «mal», sino «decepcionado/a», «inquieto/a», «orgulloso/a»…',
        'Hablar de cómo te sientes con alguien de confianza.',
        'Escribir lo que sientes cuando te cueste decirlo en voz alta.',
        'Cuidar lo básico: dormir, comer con regularidad y moverte influyen en cómo te sientes.',
        'Darte permiso para sentir emociones incómodas sin juzgarte por ello.'
      ],
      evidence: [
        { text: 'Poner en palabras lo que sientes (lo que en psicología se llama «etiquetado afectivo») se asocia en estudios de laboratorio a una menor reactividad emocional.', src: 'Lieberman et al., 2007 · Psychological Science', url: 'https://pubmed.ncbi.nlm.nih.gov/17576282/' },
        { text: 'En un ensayo con adultos jóvenes, 5 minutos diarios de suspiro cíclico mejoraron el estado de ánimo algo más que la meditación. Es un estudio pequeño: tómalo como una herramienta útil, no como un tratamiento.', src: 'Balban et al., 2023 · Cell Reports Medicine', url: 'https://doi.org/10.1016/j.xcrm.2022.100895' }
      ],
      whenHelp: [
        'Si la tristeza, la ansiedad o la irritabilidad duran más de dos semanas o te impiden hacer tu vida (estudiar, dormir, estar con gente).',
        'Si sientes que no puedes con ello o que una emoción te desborda a menudo.',
        'Si piensas en hacerte daño: pide ayuda ahora (024 o 112).'
      ],
      resources: [
        { title: 'Guía «Jóvenes y salud psicológica»', desc: 'Guía del Colegio Oficial de Psicología de la Comunitat Valenciana con pautas prácticas para jóvenes.', url: 'http://www.infocoponline.es/pdf/GU%C3%8DA-J%C3%93VENES-Y-SALUD-PSICOL%C3%93GICA-EN-TIEMPOS-DE-COVID.pdf', tag: 'PDF' },
        { title: 'Línea 024 · Ministerio de Sanidad', desc: 'Información oficial, chat y acceso en lengua de signos.', url: 'https://www.sanidad.gob.es/linea024/home.htm' },
        { title: 'Teléfono de la Esperanza', desc: 'Escucha emocional por teléfono 24 h y chat para jóvenes por la tarde.', url: 'https://telefonodelaesperanza.org' }
      ]
    },

    /* ---------------------------------------------------------- */
    mente: {
      nav: 'Mente',
      title: 'Mente y estudio',
      tagline: 'Cuidar tus pensamientos, tu atención y tu forma de estudiar.',
      intro: 'Lo que pensamos sobre lo que nos pasa influye en cómo nos sentimos. A veces la mente nos tiende «trampas» que hacen las cosas más grandes de lo que son. Aprender a detectarlas, y a estudiar de forma eficaz, reduce mucho el estrés.',
      blocks: [
        {
          type: 'thought', id: 'pensamiento',
          title: 'Revisa un pensamiento',
          sub: 'Un ejercicio en 4 pasos inspirado en la terapia cognitivo-conductual. Escribe solo lo que quieras; puedes no guardar nada.',
          steps: [
            { t: '¿Qué ha pasado?', ph: 'Describe la situación como lo haría una cámara, sin opiniones. Ej.: «He sacado un 4 en el examen de mates».' },
            { t: '¿Qué te has dicho?', ph: 'El pensamiento automático. Ej.: «No sirvo para estudiar».' },
            { t: 'Revisa las pruebas', ph: '¿Qué datos lo apoyan? ¿Cuáles no? ¿Qué le dirías a un amigo/a que pensara esto?' },
            { t: 'Un pensamiento más realista', ph: 'Ej.: «Este resultado no me gusta, pero me dice qué tengo que repasar y puedo pedir ayuda en tutoría».' }
          ],
          trapLabel: '¿Reconoces alguna trampa mental? (opcional)',
          traps: [
            { n: 'Catastrofismo', d: 'Imaginar siempre el peor final posible.' },
            { n: 'Todo o nada', d: 'Ver las cosas en blanco o negro: o perfecto o un desastre.' },
            { n: 'Generalizar', d: 'Sacar una regla general de un solo hecho: «siempre», «nunca».' },
            { n: 'Leer la mente', d: 'Dar por hecho lo que piensan los demás sin preguntar.' },
            { n: 'Adivinar el futuro', d: 'Predecir que algo saldrá mal sin pruebas.' },
            { n: 'Etiquetarse', d: 'Definirte entero/a por un error: «soy un desastre».' }
          ],
          savedTitle: 'Mis pensamientos revisados',
          empty: 'Aún no has guardado ninguno. No pasa nada: el ejercicio funciona igual sin guardarlo.'
        },
        {
          type: 'cards', id: 'estudio',
          title: 'Estudiar mejor (con evidencia)',
          sub: 'Estrategias con buen respaldo en investigación educativa.',
          items: [
            { icon: '❓', t: 'Ponte a prueba', d: 'Intenta recordar sin mirar (preguntas, tarjetas, explicarlo en voz alta). Releer y subrayar se siente útil, pero funciona menos.' },
            { icon: '📅', t: 'Reparte el estudio', d: 'Varias sesiones cortas en días distintos funcionan mejor que un atracón la noche antes.' },
            { icon: '🔀', t: 'Mezcla tipos de ejercicios', d: 'Alterna problemas de temas distintos para aprender a elegir la estrategia correcta.' },
            { icon: '🧩', t: 'Pregúntate «¿por qué?»', d: 'Explica cómo y por qué funcionan las cosas y conéctalas con lo que ya sabes.' },
            { icon: '🖼️', t: 'Palabras + imágenes', d: 'Combina texto con esquemas, dibujos o líneas del tiempo.' },
            { icon: '🔕', t: 'Protege tu atención', d: 'Silencia las notificaciones y deja el móvil fuera de la vista mientras estudias.' }
          ]
        },
        {
          type: 'checklist', id: 'fatiga',
          title: '¿Mente saturada?',
          sub: 'Algunas señales de cansancio mental. Marcarlas no es un diagnóstico; solo te ayuda a darte cuenta.',
          items: [
            'Me cuesta concentrarme o leo varias veces lo mismo.',
            'Me irrito con más facilidad de lo normal.',
            'Tengo dolor de cabeza o tensión en cuello y hombros.',
            'Paso mucho rato con el móvil sin darme cuenta.',
            'Me cuesta desconectar al irme a dormir.',
            'Lo dejo todo para última hora porque me agobia empezar.'
          ],
          resultFew: 'Parece que tu mente está bastante en forma. ¡Sigue cuidándola!',
          resultSome: 'Puede que te venga bien una pausa. Prueba el temporizador de abajo o una actividad sin pantallas.',
          resultMany: 'Parece que llevas mucha carga. Descansar no es perder el tiempo. Si dura, háblalo con tu tutor/a u Orientación: pueden ayudarte a organizarte.'
        },
        {
          type: 'timer', id: 'pausa',
          title: 'Pausa de 3 minutos',
          sub: 'Deja el móvil boca abajo (o usa este temporizador y bloquea la pantalla). Mira por la ventana, estírate o simplemente respira.',
          ideas: ['Mira algo lejano', 'Estira cuello y hombros', 'Bebe agua', 'Fíjate en 5 cosas que ves y 3 que oyes'],
          done: 'Pausa terminada. ¿Cómo estás?'
        }
      ],
      habits: [
        'Planificar la semana con bloques de estudio y también de descanso y ocio.',
        'Empezar por una tarea pequeña cuando algo te agobie («solo 10 minutos»).',
        'Reservar momentos del día sin pantallas.',
        'Comprobar la fuente antes de creerte (o reenviar) una noticia o un rumor.',
        'Pedir ayuda al profesorado cuando algo no lo entiendes: es parte de aprender.'
      ],
      evidence: [
        { text: 'Una revisión de las técnicas de estudio más usadas concluyó que ponerse a prueba y repartir el estudio en el tiempo son las de mayor utilidad; releer y subrayar, de las de menor.', src: 'Dunlosky et al., 2013 · Psychological Science in the Public Interest', url: 'https://doi.org/10.1177/1529100612453266' },
        { text: 'La reestructuración cognitiva forma parte de la terapia cognitivo-conductual, uno de los enfoques con más respaldo para la ansiedad y el ánimo bajo en jóvenes. El ejercicio de aquí es una práctica sencilla, no una terapia.', src: 'Organización Mundial de la Salud · Salud mental del adolescente', url: 'https://www.who.int/es/news-room/fact-sheets/detail/adolescent-mental-health' }
      ],
      whenHelp: [
        'Si el estrés por los estudios te quita el sueño o el apetito de forma continuada.',
        'Si los pensamientos negativos se repiten y no consigues pararlos.',
        'Si sientes que no llegas a todo: Orientación puede ayudarte a organizarte y valorar apoyos.'
      ],
      resources: [
        { title: 'The Learning Scientists', desc: 'Materiales descargables sobre las 6 estrategias de estudio con evidencia (hay traducciones).', url: 'https://www.learningscientists.org/downloadable-materials', tag: 'EN' },
        { title: 'Plan Digital Familiar · Asociación Española de Pediatría', desc: 'Herramienta para pactar un uso saludable de las pantallas en casa.', url: 'https://plandigitalfamiliar.aeped.es' },
        { title: 'INCIBE · Menores', desc: 'Consejos de privacidad, redes y ciberseguridad para jóvenes.', url: 'https://www.incibe.es/menores' }
      ]
    },

    /* ---------------------------------------------------------- */
    cuerpo: {
      nav: 'Cuerpo',
      title: 'Cuerpo: sueño, movimiento y alimentación',
      tagline: 'Tu cuerpo es la base sobre la que se apoya todo lo demás.',
      intro: 'Dormir, moverte y comer con regularidad influyen en tu ánimo, tu concentración y tu energía. Aquí no hay dietas ni metas de peso: solo información fiable para que tomes tus propias decisiones.',
      blocks: [
        {
          type: 'sleep', id: 'sueno',
          title: 'Revisa tu descanso',
          sub: 'Un cuestionario rápido y orientativo. No se guarda ni se envía.',
          q: {
            age: '¿Qué edad tienes?', ageOpts: ['12 años', '13 a 17 años', '18 o más'],
            hours: '¿Cuántas horas sueles dormir entre semana?',
            screens: '¿Usas el móvil u otras pantallas en la cama justo antes de dormir?', screensOpts: ['Casi nunca', 'A veces', 'Casi siempre'],
            caffeine: '¿Tomas café, té, refrescos de cola o bebidas energéticas por la tarde o noche?', caffeineOpts: ['No', 'A veces', 'A menudo'],
            regular: '¿Te acuestas y te levantas a horas parecidas, incluso el fin de semana?', regularOpts: ['Sí, bastante', 'Más o menos', 'No, cambia mucho']
          },
          check: 'Ver resultado',
          rangeText: 'Para tu edad, la recomendación es dormir entre {min} y {max} horas.',
          okHours: 'Tus horas de sueño están dentro de lo recomendado. ¡Bien!',
          lowHours: 'Duermes menos de lo recomendado. Es muy frecuente en la adolescencia y puede afectar al ánimo y a la concentración.',
          tips: {
            screens: 'Prueba a dejar las pantallas unos 60 minutos antes de dormir y a cargar el móvil fuera de la cama. La luz y la estimulación dificultan conciliar el sueño.',
            caffeine: 'La cafeína tarda unas 4 horas de media (entre 2 y 8) en reducirse a la mitad en el cuerpo. Las bebidas energéticas no se recomiendan en menores.',
            regular: 'Mantener horarios parecidos todos los días ayuda a tu reloj biológico. Si un día trasnochas, intenta no desplazar más de 1–2 horas la hora de levantarte.',
            phase: 'Dato curioso: en la adolescencia el reloj biológico se retrasa de forma natural, por eso te entra sueño más tarde. No es pereza, es biología.'
          },
          disclaimer: 'Resultado orientativo. Si tienes problemas de sueño que duran semanas, coméntalo con tu médico/a.'
        },
        {
          type: 'cards', id: 'movimiento',
          title: 'Pausas activas (5 minutos)',
          sub: 'Para hacer entre bloques de estudio. Muévete dentro de lo que te resulte cómodo; si algo duele, para.',
          items: [
            { icon: '🙆', t: 'Cuello y hombros', d: 'Gira los hombros hacia atrás 10 veces. Inclina despacio la cabeza a cada lado y mantén 15 segundos.' },
            { icon: '🧍', t: 'Estírate', d: 'De pie, entrelaza las manos y estira los brazos hacia el techo. Respira hondo 3 veces.' },
            { icon: '🚶', t: 'Camina', d: 'Da una vuelta por casa o por el pasillo, o sube y baja unas escaleras.' },
            { icon: '🦵', t: 'Activa las piernas', d: 'Haz 10 sentadillas suaves o ponte de puntillas 15 veces.' },
            { icon: '🤸', t: 'Muévete a tu manera', d: 'Pon una canción y baila, salta suavemente o haz lo que te apetezca.' }
          ]
        },
        {
          type: 'cards', id: 'comer',
          title: 'Comer bien, sin obsesiones',
          sub: 'Ideas generales. Cada cuerpo y cada persona es distinta.',
          items: [
            { icon: '🍽️', t: 'Regularidad', d: 'Saltarse comidas suele traer más cansancio, irritabilidad y peor concentración.' },
            { icon: '🥗', t: 'Variedad', d: 'Verduras, frutas, legumbres, cereales integrales, proteínas… Ningún alimento es «prohibido» ni «milagroso».' },
            { icon: '💧', t: 'Agua', d: 'El agua es la mejor bebida. Lleva una botella al cole.' },
            { icon: '🧠', t: 'Escucha a tu cuerpo', d: 'Come cuando tengas hambre y para cuando estés satisfecho/a. Comer también es disfrutar y compartir.' }
          ]
        }
      ],
      habits: [
        'Acostarte y levantarte a horas parecidas.',
        'Dejar el móvil fuera del dormitorio o lejos de la cama por la noche.',
        'Moverte cada día de una forma que disfrutes: caminar, bici, deporte, bailar…',
        'Evitar estar muchas horas seguidas sentado/a: haz pausas.',
        'Desayunar o tomar algo a media mañana si te ayuda a rendir.'
      ],
      evidence: [
        { text: 'La Academia Americana de Medicina del Sueño recomienda 8–10 horas para adolescentes de 13 a 18 años (9–12 h entre 6 y 12 años). Para adultos, al menos 7 horas.', src: 'AASM · Paruthi et al., 2016', url: 'https://doi.org/10.5664/jcsm.5866' },
        { text: 'La OMS recomienda que niños y adolescentes (5–17 años) hagan una media de 60 minutos diarios de actividad física moderada o intensa, y reducir el tiempo sedentario. Para adultos, 150–300 minutos a la semana.', src: 'OMS · Directrices sobre actividad física, 2020', url: 'https://www.who.int/es/news-room/fact-sheets/detail/physical-activity' },
        { text: 'La cafeína tiene una vida media de unas 4 horas (2–8 h) y unos 100 mg cerca de la hora de dormir pueden afectar al sueño.', src: 'EFSA · Autoridad Europea de Seguridad Alimentaria, 2015', url: 'https://www.efsa.europa.eu/sites/default/files/corporate_publications/files/efsaexplainscaffeine150527.pdf' }
      ],
      whenHelp: [
        'Si te cuesta dormir casi todas las noches durante semanas, o estás agotado/a aunque duermas.',
        'Si la comida, el peso o tu cuerpo ocupan gran parte de tus pensamientos, o comes con culpa o a escondidas.',
        'Si haces ejercicio para compensar lo que comes o te sientes mal si no lo haces.'
      ],
      resources: [
        { title: 'El sueño en adolescentes · En Familia (AEP)', desc: 'Por qué necesitas dormir más y consejos prácticos de pediatras.', url: 'https://enfamilia.aeped.es/vida-sana/sueno-en-adolescentes' },
        { title: 'Actividad física · OMS', desc: 'Recomendaciones oficiales de actividad física por edades.', url: 'https://www.who.int/es/news-room/fact-sheets/detail/physical-activity' },
        { title: 'El Plato para Comer Saludable · Harvard', desc: 'Una guía visual sencilla para comidas equilibradas.', url: 'https://nutritionsource.hsph.harvard.edu/healthy-eating-plate/translations/spanish_spain' },
        { title: 'AVALCAB', desc: 'Asociación valenciana que ayuda en trastornos de la conducta alimentaria. Tel. 963 462 120.', url: 'https://www.avalcab.org' }
      ]
    },

    /* ---------------------------------------------------------- */
    social: {
      nav: 'Social',
      title: 'Relaciones y vida social',
      tagline: 'Vínculos sanos, límites claros y redes seguras.',
      intro: 'Tener personas de confianza protege tu bienestar. Cuidar tus relaciones también incluye saber decir que no, respetar los límites de los demás y usar las redes de forma segura.',
      blocks: [
        {
          type: 'boundaries', id: 'limites',
          title: 'Mis límites',
          sub: 'Un límite es lo que necesitas para sentirte bien y respetado/a. Toca cada tipo para ver ejemplos de frases asertivas.',
          phrasesLabel: 'Puedes decir:',
          items: [
            { icon: '🧍', n: 'Físicos', d: 'Tu cuerpo y tu espacio personal. Tú decides quién se acerca y cómo.', p: ['«Prefiero que no me abraces, ¿vale?»', '«Necesito un poco más de espacio.»', '«Para, no me gusta.»'] },
            { icon: '💗', n: 'Emocionales', d: 'Puedes acompañar a los demás sin cargar con todos sus problemas.', p: ['«Te quiero ayudar, pero ahora mismo no tengo energía para esto.»', '«Esto es importante; creo que deberías hablarlo con un adulto.»', '«No es mi responsabilidad cómo te sientes, pero aquí estoy.»'] },
            { icon: '💭', n: 'De opinión', d: 'Tienes derecho a pensar distinto sin que te presionen.', p: ['«Respeto tu opinión, pero yo lo veo de otra manera.»', '«No voy a cambiar de idea porque lo digáis todos.»', '«Prefiero no hablar de esto ahora.»'] },
            { icon: '🔐', n: 'Sexuales', d: 'El consentimiento es libre, claro y se puede retirar en cualquier momento. Sin un «sí» claro, es «no».', p: ['«No quiero.»', '«He cambiado de opinión.»', '«No me envíes ese tipo de fotos.»'] },
            { icon: '⏰', n: 'De tiempo', d: 'No tienes que estar disponible siempre ni contestar al instante.', p: ['«Te contesto mañana, ahora estoy descansando.»', '«Hoy no puedo quedar.»', '«Silencio el grupo mientras estudio.»'] },
            { icon: '📱', n: 'Digitales y materiales', d: 'Tus cosas, tus contraseñas, tus fotos y tus datos son tuyos.', p: ['«Mi contraseña no la comparto con nadie.»', '«Borra esa foto, no te di permiso para subirla.»', '«No me gusta que mires mi móvil.»'] }
          ]
        },
        {
          type: 'checklist', id: 'redes', persist: true,
          title: 'Mis redes, mi espacio seguro',
          sub: 'Marca lo que ya haces. Se guarda solo en este dispositivo.',
          items: [
            'Tengo mi perfil en privado y reviso quién me sigue.',
            'No comparto mi ubicación en tiempo real con personas que no conozco bien.',
            'Antes de publicar o comentar, me pregunto: ¿me importaría que lo viera mi familia o el profesorado?',
            'Uso contraseñas distintas y la verificación en dos pasos.',
            'No reenvío fotos o capturas de otras personas sin su permiso.',
            'Si recibo algo que me incomoda, no respondo, guardo pruebas y lo cuento.',
            'Silencio o dejo de seguir cuentas que me hacen sentir mal conmigo mismo/a.'
          ],
          resultFew: 'Hay margen para proteger más tu privacidad. Empieza por uno.',
          resultSome: 'Vas por buen camino. ¿Cuál podrías añadir esta semana?',
          resultMany: '¡Muy bien! Cuidas tu espacio digital.',
          alert: 'Si alguien te chantajea con fotos o vídeos: no pagues ni envíes más, no es culpa tuya, guarda pruebas y llama al 017 o cuéntaselo a un adulto de confianza.'
        },
        {
          type: 'compare', id: 'relaciones',
          title: 'Relación sana o señal de alerta',
          sub: 'Vale para amistades y para parejas.',
          left: { t: 'Relación sana', items: ['Te sientes libre de ser tú.', 'Respeta tus tiempos, amistades y decisiones.', 'Podéis discutir sin miedo ni insultos.', 'Confía en ti sin revisar tu móvil.', 'Te apoya en tus metas.'] },
          right: { t: 'Señales de alerta', items: ['Te controla el móvil, la ropa o con quién quedas.', 'Te aísla de tus amistades o familia.', 'Celos constantes presentados como amor.', 'Te hace sentir culpable o con miedo.', 'Te presiona para hacer cosas que no quieres.'] },
          note: 'Si reconoces señales de alerta, no estás exagerando. Puedes hablarlo con Orientación, con ANAR (900 20 20 10) o, en casos de violencia de género, con el 016.'
        },
        {
          type: 'cards', id: 'ocio',
          title: 'Ocio y comunidad en València',
          sub: 'Planes cerca de casa para conocer gente y desconectar de las pantallas.',
          items: [
            { icon: '🏛️', t: 'Centros Municipales de Juventud (CMJ)', d: 'Espacios gratuitos por barrios (Benimaclet, Campanar, Ciutat Vella, Malilla, Patraix, Russafa y más) con actividades y lugares para quedar.', url: 'https://www.joventut-valencia.es/' },
            { icon: '🎭', t: 'Talleres «Apúnta-t»', d: 'Talleres gratuitos del Ayuntamiento para jóvenes que viven, estudian o trabajan en València: teatro, arte, juegos de rol, danza…', url: 'https://www.joventut-valencia.es/pagina/5/apuntate/talleres-apuntate/' },
            { icon: '🌳', t: 'Jardí del Túria', d: 'Más de 9 km de parque para pasear, correr, ir en bici o quedar al aire libre.', url: 'https://www.visitvalencia.com/que-visitar-valencia/parques-y-jardines/jardines-del-turia' },
            { icon: '🦆', t: "Parc Natural de l'Albufera", d: 'Rutas por la naturaleza y centro de interpretación del Racó de l’Olla.', url: 'https://parquesnaturales.gva.es/es/web/pn-l-albufera' }
          ]
        }
      ],
      habits: [
        'Tener al menos una persona de confianza con quien hablar de verdad.',
        'Quedar en persona, no solo por mensajes.',
        'Practicar decir «no» en situaciones pequeñas.',
        'Escuchar sin juzgar cuando un amigo/a lo pasa mal.',
        'Participar en algo colectivo: deporte, voluntariado, música, un grupo del cole…'
      ],
      evidence: [
        { text: 'Las relaciones de apoyo con familia, iguales y adultos de referencia, y un entorno escolar seguro, están entre los factores de protección más estudiados de la salud mental adolescente.', src: 'OMS · Salud mental del adolescente', url: 'https://www.who.int/es/news-room/fact-sheets/detail/adolescent-mental-health' }
      ],
      whenHelp: [
        'Si sufres o presencias acoso, en el centro o por redes (900 018 018).',
        'Si alguien difunde imágenes tuyas o te chantajea (017).',
        'Si tu relación te da miedo o te controla (ANAR para menores; 016 en violencia de género).',
        'Si te sientes solo/a la mayor parte del tiempo.'
      ],
      resources: [
        { title: '017 · Tu Ayuda en Ciberseguridad', desc: 'Teléfono, WhatsApp, Telegram y formulario para jóvenes y familias.', url: 'https://www.incibe.es/menores/ayuda' },
        { title: 'Joventut València', desc: 'Agenda de actividades, CMJ y talleres gratuitos para jóvenes.', url: 'https://www.joventut-valencia.es/' },
        { title: '016 · Violencia contra las mujeres', desc: 'Información, chat y recursos del Ministerio de Igualdad.', url: 'https://violenciagenero.igualdad.gob.es/' }
      ]
    },

    /* ---------------------------------------------------------- */
    amor: {
      nav: 'Amor propio',
      title: 'Amor propio y autocompasión',
      tagline: 'Tratarte como tratarías a alguien que te importa.',
      intro: 'Muchas veces nos hablamos con una dureza que nunca usaríamos con un amigo o amiga. La autocompasión no es pena ni conformismo: es tratarte con amabilidad cuando las cosas van mal, y eso, según la investigación, ayuda a levantarse y a seguir intentándolo.',
      blocks: [
        {
          type: 'compare', id: 'autoestima',
          title: 'Autoestima vs. autocompasión',
          sub: 'Las dos son valiosas, pero funcionan de forma distinta.',
          left: { t: 'Autoestima que depende de los resultados', items: ['Me valoro si saco buenas notas o tengo likes.', 'Necesito ser mejor que los demás.', 'Cuando fallo, me hundo.', 'Puede llevar al perfeccionismo y al miedo a equivocarme.'] },
          right: { t: 'Autocompasión', items: ['Me valoro también cuando fallo.', 'No necesito compararme.', 'Cuando fallo, me hablo con amabilidad y aprendo.', 'Me da estabilidad y ganas de volver a intentarlo.'] }
        },
        {
          type: 'cards', id: 'neff',
          title: 'Los 3 ingredientes de la autocompasión',
          sub: 'Según el modelo de la investigadora Kristin Neff.',
          items: [
            { icon: '🤲', t: 'Amabilidad contigo', d: 'Hablarte con apoyo en lugar de criticarte con dureza. ¿Qué le dirías a tu mejor amigo/a?' },
            { icon: '🌍', t: 'Humanidad compartida', d: 'Equivocarse y pasarlo mal es parte de ser humano. No eres la única persona a la que le pasa.' },
            { icon: '🧘', t: 'Atención plena', d: 'Reconocer lo que sientes sin exagerarlo ni esconderlo. «Esto duele», sin que defina quién eres.' }
          ]
        },
        {
          type: 'compassion', id: 'pausa-compasion',
          title: 'Pausa de autocompasión',
          sub: 'Un ejercicio de 1–2 minutos para cuando algo te ha salido mal o te sientes mal contigo.',
          steps: [
            { t: 'Reconoce el momento', d: 'Piensa en la situación. Dite en silencio: «Esto es difícil» o «Esto duele».' },
            { t: 'No estás solo/a', d: 'Dite: «Equivocarse y sufrir forma parte de crecer. A otras personas también les pasa».' },
            { t: 'Un gesto amable', d: 'Si te apetece, pon una mano sobre el pecho o donde te resulte reconfortante. Dite: «Que pueda tratarme con amabilidad» o la frase que necesites oír.' }
          ],
          ownLabel: 'Mi frase amable (opcional)',
          ownPh: 'Ej.: «Estoy haciéndolo lo mejor que puedo».',
          done: 'Gracias por dedicarte este momento.'
        },
        {
          type: 'friend', id: 'amigo',
          title: 'Háblate como a un amigo/a',
          sub: 'Escribe algo que te dices a ti cuando fallas. Luego reescríbelo como se lo dirías a alguien que quieres.',
          criticLabel: 'Lo que me digo',
          criticPh: 'Ej.: «Soy un desastre, siempre lo estropeo todo».',
          friendLabel: 'Lo que le diría a un amigo/a',
          friendPh: 'Ej.: «Has tenido un mal día, eso no te define. ¿Qué necesitas ahora?».'
        }
      ],
      habits: [
        'Notar cuándo te criticas y preguntarte si se lo dirías a otra persona.',
        'Reconocer el esfuerzo, no solo el resultado.',
        'Dejar de seguir cuentas que te hacen compararte o sentirte mal con tu cuerpo.',
        'Recordar que tu valor no depende de notas, likes ni apariencia.',
        'Darte permiso para descansar sin sentir culpa.'
      ],
      evidence: [
        { text: 'Un metaanálisis con más de 7.000 adolescentes encontró una relación fuerte entre mayor autocompasión y menos ansiedad, depresión y estrés. Son estudios de correlación: indican asociación, no causa.', src: 'Marsh, Chan y MacBeth, 2018 · Mindfulness', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6061226/' }
      ],
      whenHelp: [
        'Si te hablas con mucha dureza casi todo el tiempo o sientes que no vales nada.',
        'Si la preocupación por tu imagen o tu cuerpo te hace sufrir.',
        'Si te haces daño cuando te sientes mal contigo: busca apoyo, mereces cuidado.'
      ],
      resources: [
        { title: 'Self-Compassion · Kristin Neff', desc: 'Ejercicios y meditaciones guiadas de autocompasión.', url: 'https://self-compassion.org', tag: 'EN' },
        { title: 'Making Friends with Yourself · Karen Bluth', desc: 'Programa de autocompasión adaptado a adolescentes.', url: 'https://selfcompassion.web.unc.edu', tag: 'EN' }
      ]
    },

    /* ---------------------------------------------------------- */
    sentido: {
      nav: 'Sentido',
      title: 'Sentido y valores',
      tagline: 'Lo que te importa, lo que agradeces y hacia dónde quieres ir.',
      intro: 'La dimensión espiritual, entendida en sentido amplio, tiene que ver con lo que da sentido a tu vida: tus valores, tu manera de mirar el mundo, la gratitud, el servicio a los demás y, para quien la vive, la fe. Cada persona la vive a su manera.',
      blocks: [
        {
          type: 'gratitude', id: 'gratitud',
          title: 'Mi diario de gratitud',
          sub: 'Si te apetece, anota hasta tres cosas, grandes o pequeñas, por las que te sientas agradecido/a hoy. Se guarda solo en este dispositivo.',
          ph: ['Algo que me ha hecho sonreír…', 'Alguien que me ha ayudado…', 'Algo que he hecho bien…'],
          listTitle: 'Mis entradas',
          empty: 'Todavía no hay entradas.',
          note: 'No hace falta hacerlo cada día. Algunas personas lo disfrutan una o dos veces por semana.'
        },
        {
          type: 'values', id: 'brujula',
          title: 'Mi brújula de valores',
          sub: 'Elige hasta 3 valores que sean importantes para ti y piensa en un pequeño gesto para vivirlos esta semana.',
          values: ['Autenticidad', 'Amistad', 'Familia', 'Justicia', 'Solidaridad', 'Cuidado del planeta', 'Creatividad', 'Esfuerzo', 'Honestidad', 'Libertad', 'Respeto', 'Aprender', 'Fe o espiritualidad', 'Humor', 'Valentía', 'Servicio a los demás'],
          chosen: 'Mis valores',
          commitLabel: 'Un pequeño gesto para esta semana',
          commitPh: 'Ej.: «Ayudar a mi hermano con los deberes» o «Llevar mi propia botella de agua».',
          max: 'Puedes elegir hasta 3.'
        },
        {
          type: 'cards', id: 'servicio',
          title: 'Sentido en comunidad',
          sub: 'Hacer algo por los demás y conectar con algo más grande que uno mismo.',
          items: [
            { icon: '🤝', t: 'Voluntariado', d: 'Colaborar en una causa que te importe. Pregunta en el colegio por las propuestas de voluntariado y Pastoral.', school: 'pastoral' },
            { icon: '🌅', t: 'Momentos de silencio', d: 'Unos minutos de calma, en la naturaleza, en oración o en reflexión, para escucharte.' },
            { icon: '✉️', t: 'Agradecer a alguien', d: 'Escribir o decir a alguien por qué le estás agradecido/a.' }
          ]
        }
      ],
      habits: [
        'Fijarte en las cosas buenas del día, aunque sean pequeñas.',
        'Decir «gracias» de forma concreta: «gracias por esperarme».',
        'Tomar decisiones pensando en tus valores, no solo en lo que hace el grupo.',
        'Dedicar tiempo a ayudar a otras personas.',
        'Reservar momentos para reflexionar o simplemente estar en silencio.'
      ],
      evidence: [
        { text: 'Los ejercicios de gratitud muestran efectos positivos pero pequeños sobre el bienestar. Pueden ser un buen complemento, pero no sustituyen otras formas de apoyo.', src: 'Davis et al., 2016 · Journal of Counseling Psychology', url: 'https://doi.org/10.1037/cou0000107' }
      ],
      whenHelp: [
        'Si sientes que nada tiene sentido o que no hay salida: habla con alguien hoy (024).',
        'Si llevas tiempo sin ilusión por nada de lo que antes te gustaba.'
      ],
      resources: [
        { title: 'Greater Good in Action · UC Berkeley', desc: 'Prácticas de gratitud, amabilidad y propósito con base científica.', url: 'https://ggia.berkeley.edu/', tag: 'EN' }
      ]
    }
  }
};
