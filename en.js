/* English texts (translated from es.js, the reference language).
   To translate: copy this file, change the final key (en -> xx)
   and translate ONLY the texts. Do not change keys, URLs or phone numbers. */
window.I18N = window.I18N || {};
window.I18N.en = {
  meta: { code: 'en', htmlLang: 'en', dir: 'ltr', name: 'English' },

  ui: {
    siteTitle: 'Self-Care Space',
    siteSub: 'A safe place to look after yourself',
    sos: 'I need help',
    sosLong: 'I need help now',
    quickExit: 'Quick exit',
    quickExitHint: 'Closes this page straight away and opens another website. Shortcut: press Esc twice.',
    language: 'Language',
    home: 'Home',
    help: 'Get help',
    close: 'Close',
    backHome: 'Back to home',
    menu: 'Sections',
    optional: 'Just a guide',
    optionalNote: 'Everything you see here is just ideas to guide you. You can try what suits you and leave what doesn’t. Nobody forces you to do anything.',
    evidence: 'What science says',
    resources: 'Trusted resources',
    habits: 'Ideas you can try (if they suit you)',
    whenHelp: 'When it’s a good idea to ask for help',
    whenHelpCta: 'See who I can go to',
    call: 'Call',
    chat: 'Chat',
    whatsapp: 'WhatsApp',
    web: 'Website',
    email: 'Email',
    sign: 'Sign language',
    langEN: 'English',
    save: 'Save on this device',
    saved: 'Saved only on your device',
    delete: 'Delete',
    clear: 'Clear',
    start: 'Start',
    stop: 'Stop',
    reset: 'Restart',
    next: 'Next',
    prev: 'Back',
    finish: 'Finish',
    seeMore: 'See more',
    minutes: 'min',
    pending: 'Pending',
    pendingTitle: 'Information still to be added by the school',
    privacyTitle: 'Your privacy',
    privacyText: 'This website does not use cookies, has no accounts and does not send anything to any server. What you write in the exercises is saved only on this device, and only if you press “Save”. If you use a shared phone or computer, you can delete everything here.',
    deleteAll: 'Delete everything I have saved',
    deleteConfirm: 'Are you sure? Your notes, journal and values saved on this device will be deleted.',
    deleted: 'Done. Nothing is saved on this device any more.',
    footerDisclaimer: 'This space offers guidance based on scientific evidence. It does not replace care from a health professional or a psychologist. If you need it, ask for help: doing so is a skill, not a weakness.',
    footerVerified: 'Phone numbers and links checked on:',
    footerBroken: 'Is a link not working? Tell the Guidance Department.',
    emergencyStrip: 'In immediate danger? Call 112 · Thinking of hurting yourself? Call 024',
    skip: 'Skip to content'
  },

  home: {
    hello: 'Hello. This is your space.',
    intro: 'Here you will find ideas, tools and contacts to look after your wellbeing: body, mind, emotions, relationships, the way you treat yourself and what gives meaning to your life. It is for students in ESO (secondary school), Bachillerato and FP (vocational training).',
    promises: [
      { icon: '🤝', title: 'Nobody forces you to do anything', text: 'These are suggestions. You decide what to try, at your own pace.' },
      { icon: '🔒', title: 'What’s yours is yours', text: 'We don’t ask for your data. What you write stays on your device.' },
      { icon: '🔬', title: 'Based on evidence', text: 'We only include ideas with scientific support, and we tell you when the evidence is limited.' },
      { icon: '💬', title: 'It’s OK to ask for help', text: 'Talking to someone is a way of looking after yourself. There is always someone ready to listen to you.' }
    ],
    checkinTitle: 'How are you right now?',
    checkinSub: 'Choose one if you want. It is not saved or sent to anyone.',
    checkin: [
      { id: 'bien', emoji: '🙂', label: 'Good', reply: 'That’s great! If you like, you can use this moment to write down something you feel grateful for, or to think about what matters to you.', go: 'sentido', goLabel: 'Go to Meaning and values' },
      { id: 'regular', emoji: '😐', label: 'So-so', reply: '“So-so” days count too. Putting a name to what you feel can sometimes help you understand it better.', go: 'emocional', goLabel: 'Explore my emotions' },
      { id: 'estres', emoji: '😣', label: 'Stressed or nervous', reply: 'It’s very human to feel this way, especially at exam time. A short breathing exercise or looking again at a thought can help you calm your body down a little.', go: 'emocional/respira', goLabel: 'Try a breathing exercise' },
      { id: 'triste', emoji: '😔', label: 'Sad or down', reply: 'I’m sorry you feel like this. You don’t have to go through it alone: talking to someone you trust usually helps. You can also try treating yourself with the kindness you would show a friend.', go: 'amor', goLabel: 'Go to Self-love' },
      { id: 'mal', emoji: '😢', label: 'Really bad', reply: 'Thank you for saying it. You deserve support now. Here are people who can listen to you, for free and confidentially.', go: 'sos', goLabel: 'See help right now' }
    ],
    dimensionsTitle: 'The six dimensions of self-care',
    helpCardTitle: 'Get help',
    helpCardText: 'Phone numbers, chats and people at school who can listen to you.',
    qrNote: 'You got here by scanning a QR code at school. You can come back whenever you want.'
  },

  sos: {
    title: 'Help now',
    calm: 'You did the right thing by looking for help. Breathe. You are not alone.',
    groups: [
      { title: 'If your life or someone else’s life is in danger now', lines: ['l112', 'l024'] },
      { title: 'If you need to talk to someone', lines: ['anar', 'esperanza'] },
      { title: 'If you are at school', school: true }
    ],
    schoolText: 'Go to any teacher, your form tutor or the Guidance Department. You don’t have to explain everything: just saying “I need to talk to someone” is enough.',
    allHelp: 'See all help resources'
  },

  lines: {
    l112: { name: '112 · Emergencies', who: 'Danger to life, serious self-harm, violence or accidents.', when: '24 h · Free', extra: 'Also answers in English, French and German.' },
    l024: { name: '024 · Helpline for suicidal thoughts and behaviour', who: 'If you are thinking about ending your life or hurting yourself, or if you are worried about someone.', when: '24 h · Free · Confidential', extra: 'Has a chat and access in sign language.' },
    anar: { name: 'Fundación ANAR (ANAR Foundation) · Help line/chat for children and teenagers', who: 'For under-18s: any problem (family, bullying, sadness, violence, relationships…).', when: '24 h · Free · Confidential', extra: 'If you are 18 or older, use 024 or the Teléfono de la Esperanza.' },
    esperanza: { name: 'Teléfono de la Esperanza (Hope Helpline)', who: 'Listening and emotional support for any age. It has a chat designed for young people.', when: 'Phone 24 h · Chat from 18:00 to 00:00', extra: 'The chat is on their website.' },
    acoso: { name: 'Helpline against school bullying', who: 'If you suffer or see bullying at school or online.', when: '24 h · Free · Anonymous', extra: 'Answered by psychologists from Fundación ANAR.' },
    incibe: { name: '017 · Tu Ayuda en Ciberseguridad (Your Cybersecurity Help, INCIBE)', who: 'Cyberbullying, intimate photos shared, blackmail, stolen accounts or someone pretending to be you.', when: 'Every day from 8:00 to 23:00 · Free', extra: 'Also on WhatsApp and Telegram (@INCIBE017).' },
    l016: { name: '016 · Violence against women', who: 'Gender-based violence or sexual violence. Also if you are worried about someone.', when: '24 h · Free', extra: 'It does not appear on the phone bill (it does appear in your phone’s call history). Answers in 53 languages.' },
    orienta: { name: 'ORIENTA · LGBTI service of the Generalitat (Valencian regional government)', who: 'Guidance and support for LGBTI people, including teenagers, and their families.', when: 'Mon–Fri 10:00–14:00 · Tue–Thu also 16:00–19:00 · Free', extra: '' },
    avalcab: { name: 'AVALCAB · Valencian association for eating disorders', who: 'If you are worried about your relationship with food or with your body (or that of someone close to you).', when: 'Check opening hours on their website', extra: '' },
    pmd: { name: 'Plan Municipal de Adicciones de València (UPCCA – City addiction prevention service)', who: 'Questions about alcohol, tobacco, vaping, cannabis, gambling or video games.', when: 'Office hours', extra: '' }
  },

  helpPage: {
    title: 'Get help',
    intro: 'Asking for help is not overreacting or being a bother. It is a way of looking after yourself. These services are real, free and confidential.',
    groups: [
      { title: 'Emergency now', icon: '🚨', lines: ['l112', 'l024'] },
      { title: 'I need to talk to someone', icon: '💬', lines: ['anar', 'esperanza'] },
      { title: 'Depending on what I’m going through', icon: '🧭', lines: ['acoso', 'incibe', 'l016', 'orienta', 'avalcab', 'pmd'] }
    ],
    langNote: 'Most of these services work in Spanish (many also in Valencian). 112 also answers in English, French and German, and 016 in 53 languages. If language is holding you back, someone at school can go with you to make the call.',
    schoolTitle: 'Inside the school',
    schoolIntro: 'At school there are people whose job is to listen to you and protect you. You can go to whoever you trust most.',
    orientacion: 'Guidance Department',
    bienestar: 'Wellbeing and Protection Coordinator',
    bienestarNote: 'By law (LOPIVI), every school has a person in charge of preventing and acting on any kind of violence, bullying or serious distress.',
    tutor: 'Your form tutor, or any teacher you trust',
    tutorNote: 'It doesn’t have to be a specific person. Just say: “Can I talk to you for a moment?”.',
    buzon: 'School mailbox',
    buzonText: 'To ask for an appointment or to tell us something in writing.',
    labels: { contact: 'Contact', email: 'Email', phone: 'Phone', location: 'Where', hours: 'Hours' },
    whatHappensTitle: 'What happens when I ask for help at school?',
    whatHappens: [
      'They will listen to you without judging you. You don’t need to have everything clear or find the perfect words.',
      'What you tell them will be handled discreetly, and only the people who need to know in order to help you will know.',
      'There is one exception, and we are telling you honestly: if there is a risk to your life, your safety or someone else’s, adults have a duty to protect you, and that may mean telling your family or other professionals. Usually they will explain this to you first and involve you.',
      'Asking for help does not get you into trouble. It gets you support.'
    ],
    friendTitle: 'If you are worried about a friend',
    friend: [
      'Ask them how they are and really listen, without judging and without rushing.',
      'You don’t have to have solutions. Being by their side already helps.',
      'If they tell you something that puts their life or safety at risk, don’t keep it secret, even if they ask you to. Tell an adult you trust: it is a way of looking after them.',
      'Offer to go with them to the Guidance Department or to call a helpline together.',
      'Look after yourself too: you don’t have to carry this alone.'
    ],
    adultsTitle: 'If you are 18 or older',
    adultsText: 'ANAR’s main line is for under-18s. If you are an adult, you can use 024, the Teléfono de la Esperanza, or make an appointment with your family doctor (GP), who can refer you to mental health services. The Guidance Department can also help you.',
    healthTitle: 'Your health centre',
    healthText: 'Your paediatrician or family doctor (GP) is the way in to the Child and Adolescent Mental Health Unit of the Valencian public health service. You can make an appointment to talk about how you feel, not only about physical problems.'
  },

  sections: {
    /* ---------------------------------------------------------- */
    emocional: {
      nav: 'Emotional',
      title: 'Emotional wellbeing',
      tagline: 'Understanding what you feel and learning to be with it.',
      intro: 'There are no “good” or “bad” emotions: they all have a purpose. Some are comfortable and others are uncomfortable. It is not your fault what you feel, but you can learn to decide what to do with it.',
      blocks: [
        {
          type: 'emotions', id: 'rueda',
          title: 'Emotion explorer',
          sub: 'Tap an emotion to see what it is for, how you might notice it in your body and what can help you.',
          comfortable: 'Comfortable emotions',
          uncomfortable: 'Uncomfortable emotions',
          labels: { purpose: 'What it’s for', body: 'How you might notice it', helps: 'What can help' },
          items: [
            { c: true, emoji: '😊', name: 'Joy', purpose: 'It tells you that something is good for you and encourages you to share it and do it again.', body: 'Energy, smiling, wanting to move or to be with people.', helps: 'Enjoy it: notice what caused it and share it.' },
            { c: true, emoji: '😌', name: 'Calm', purpose: 'It lets you rest, recover and think clearly.', body: 'Slow breathing, relaxed muscles, a feeling of safety.', helps: 'Remember which places, people or activities give it to you.' },
            { c: true, emoji: '🤩', name: 'Excitement', purpose: 'It pushes you towards goals and new things.', body: 'Tingling, wanting to get started, thoughts about the future.', helps: 'Turn it into a small, concrete first step.' },
            { c: true, emoji: '🥰', name: 'Affection', purpose: 'It creates and keeps bonds with other people.', body: 'Warmth in your chest, wanting to be close.', helps: 'Express it with words or gestures.' },
            { c: true, emoji: '😎', name: 'Healthy pride', purpose: 'It recognises your effort and strengthens what you value.', body: 'Standing up straight, satisfaction.', helps: 'Recognise the effort too, not only the result.' },
            { c: false, emoji: '😨', name: 'Fear', purpose: 'It protects you by warning you about possible danger.', body: 'Fast heartbeat, tension, a tight stomach, wanting to run away.', helps: 'Ask yourself if the danger is real and likely. Breathe slowly. Talk about it.' },
            { c: false, emoji: '😟', name: 'Anxiety or nerves', purpose: 'It prepares you for something important or uncertain, like an exam.', body: 'Restlessness, sweating, fast breathing, trouble sleeping.', helps: 'A breath with a long out-breath, moving your body, breaking the task into steps.' },
            { c: false, emoji: '😠', name: 'Anger', purpose: 'It warns you that a limit has been crossed or that something is unfair, and gives you energy to stand up for yourself.', body: 'Heat, clenched jaw or fists, a louder voice.', helps: 'Wait for your body to calm down before speaking. Say what you need without hurting anyone.' },
            { c: false, emoji: '😢', name: 'Sadness', purpose: 'It helps you deal with losses and ask others for support.', body: 'Heaviness, tiredness, wanting to cry or to be alone.', helps: 'Allow yourself to feel it, look for company and take care of the basics (sleep, eat, move).' },
            { c: false, emoji: '😳', name: 'Embarrassment', purpose: 'It controls how we show ourselves to the group.', body: 'Hot face, wanting to hide, looking down.', helps: 'Remember that it happens to everyone. Talk to yourself kindly.' },
            { c: false, emoji: '😤', name: 'Frustration', purpose: 'It shows that something is not going as you expected and that maybe it’s time to change your approach.', body: 'Tension, irritability, wanting to give up.', helps: 'Take a break and try another way, or ask for help.' }
          ]
        },
        {
          type: 'breathing', id: 'respira',
          title: 'Breathe with me',
          sub: 'Two short techniques that can help calm your body down. Choose one, get comfortable and follow the circle.',
          modes: [
            { id: 'suspiro', name: 'Cyclic sighing', desc: 'Two breaths in through your nose (one long and one short to fill up completely) and one slow, long breath out through your mouth.', phases: ['Breathe in through your nose', 'A little more air', 'Breathe out slowly through your mouth'] },
            { id: 'cuadrada', name: 'Box breathing (4-4-4-4)', desc: 'Breathe in for 4 seconds, hold for 4, breathe out for 4 and hold for 4 with empty lungs.', phases: ['Breathe in', 'Hold', 'Breathe out', 'Hold'] }
          ],
          duration: 'Duration',
          safety: 'If you feel dizzy or uncomfortable, stop and breathe normally. You don’t have to get to the end.',
          done: 'Done. Notice how your body feels now, without judging it.'
        },
        {
          type: 'steps', id: 'intensa',
          title: 'When an emotion is very strong',
          sub: 'A sequence you can follow step by step. Take as much time as you need.',
          items: [
            { t: 'Stop', d: 'If you can, stop what you are doing. You don’t need to answer or decide anything right now.' },
            { t: 'Name it', d: '“I feel angry”, “I feel scared”. Naming the emotion helps you understand it and sometimes makes it less strong.' },
            { t: 'Find it in your body', d: 'Where do you notice it? Chest, throat, stomach, hands? Observe it with curiosity, without fighting it.' },
            { t: 'Breathe slowly', d: 'Take several long breaths out. Wait for your body to calm down a little before you speak or act.' },
            { t: 'Ask yourself what you need', d: 'Space, company, rest, setting a limit, saying sorry, asking for help? Focus on what you can do, not on controlling other people.' },
            { t: 'Choose how to express it', d: 'Find the right moment, place and person. You can say what you feel without hurting yourself or anyone else.' }
          ]
        }
      ],
      habits: [
        'Grow your emotion vocabulary: not just “good” or “bad”, but “disappointed”, “restless”, “proud”…',
        'Talk about how you feel with someone you trust.',
        'Write down what you feel when it’s hard to say it out loud.',
        'Take care of the basics: sleeping, eating regularly and moving affect how you feel.',
        'Give yourself permission to feel uncomfortable emotions without judging yourself for it.'
      ],
      evidence: [
        { text: 'Putting what you feel into words (what psychology calls “affect labelling”) is linked in laboratory studies to lower emotional reactivity.', src: 'Lieberman et al., 2007 · Psychological Science', url: 'https://pubmed.ncbi.nlm.nih.gov/17576282/' },
        { text: 'In a trial with young adults, 5 minutes a day of cyclic sighing improved mood slightly more than meditation. It is a small study: see it as a useful tool, not as a treatment.', src: 'Balban et al., 2023 · Cell Reports Medicine', url: 'https://doi.org/10.1016/j.xcrm.2022.100895' }
      ],
      whenHelp: [
        'If sadness, anxiety or irritability last more than two weeks or stop you from living your life (studying, sleeping, being with people).',
        'If you feel you can’t cope or an emotion often overwhelms you.',
        'If you are thinking of hurting yourself: ask for help now (024 or 112).'
      ],
      resources: [
        { title: 'Guide “Jóvenes y salud psicológica” (Young people and psychological health)', desc: 'Guide from the Official College of Psychology of the Valencian Community with practical tips for young people.', url: 'http://www.infocoponline.es/pdf/GU%C3%8DA-J%C3%93VENES-Y-SALUD-PSICOL%C3%93GICA-EN-TIEMPOS-DE-COVID.pdf', tag: 'PDF' },
        { title: '024 Line · Ministerio de Sanidad (Spanish Ministry of Health)', desc: 'Official information, chat and access in sign language.', url: 'https://www.sanidad.gob.es/linea024/home.htm' },
        { title: 'Teléfono de la Esperanza', desc: 'Emotional listening by phone 24 h and a chat for young people in the evening.', url: 'https://telefonodelaesperanza.org' }
      ]
    },

    /* ---------------------------------------------------------- */
    mente: {
      nav: 'Mind',
      title: 'Mind and study',
      tagline: 'Looking after your thoughts, your attention and the way you study.',
      intro: 'What we think about what happens to us affects how we feel. Sometimes our mind plays “tricks” on us that make things seem bigger than they are. Learning to spot them, and to study effectively, reduces stress a lot.',
      blocks: [
        {
          type: 'thought', id: 'pensamiento',
          title: 'Check a thought',
          sub: 'A 4-step exercise inspired by cognitive behavioural therapy. Write only what you want; you don’t have to save anything.',
          steps: [
            { t: 'What happened?', ph: 'Describe the situation like a camera would, without opinions. E.g.: “I got a 4 out of 10 in my maths exam”.' },
            { t: 'What did you tell yourself?', ph: 'The automatic thought. E.g.: “I’m useless at studying”.' },
            { t: 'Check the evidence', ph: 'What facts support it? Which ones don’t? What would you say to a friend who thought this?' },
            { t: 'A more realistic thought', ph: 'E.g.: “I don’t like this result, but it shows me what I need to revise, and I can ask for help in tutorial time”.' }
          ],
          trapLabel: 'Do you recognise any thinking trap? (optional)',
          traps: [
            { n: 'Catastrophising', d: 'Always imagining the worst possible ending.' },
            { n: 'All or nothing', d: 'Seeing things in black and white: either perfect or a disaster.' },
            { n: 'Overgeneralising', d: 'Making a general rule from just one event: “always”, “never”.' },
            { n: 'Mind reading', d: 'Assuming what other people think without asking.' },
            { n: 'Fortune telling', d: 'Predicting that something will go wrong without evidence.' },
            { n: 'Labelling yourself', d: 'Defining your whole self by one mistake: “I’m a disaster”.' }
          ],
          savedTitle: 'My checked thoughts',
          empty: 'You haven’t saved any yet. That’s fine: the exercise works just as well without saving it.'
        },
        {
          type: 'cards', id: 'estudio',
          title: 'Study better (with evidence)',
          sub: 'Strategies with good support from educational research.',
          items: [
            { icon: '❓', t: 'Test yourself', d: 'Try to remember without looking (questions, flashcards, explaining it out loud). Rereading and underlining feel useful, but they work less well.' },
            { icon: '📅', t: 'Spread out your study', d: 'Several short sessions on different days work better than cramming the night before.' },
            { icon: '🔀', t: 'Mix types of exercises', d: 'Switch between problems from different topics to learn how to choose the right strategy.' },
            { icon: '🧩', t: 'Ask yourself “why?”', d: 'Explain how and why things work and connect them with what you already know.' },
            { icon: '🖼️', t: 'Words + pictures', d: 'Combine text with diagrams, drawings or timelines.' },
            { icon: '🔕', t: 'Protect your attention', d: 'Turn off notifications and keep your phone out of sight while you study.' }
          ]
        },
        {
          type: 'checklist', id: 'fatiga',
          title: 'Mind overloaded?',
          sub: 'Some signs of mental tiredness. Ticking them is not a diagnosis; it just helps you notice.',
          items: [
            'I find it hard to concentrate or I read the same thing several times.',
            'I get annoyed more easily than usual.',
            'I have a headache or tension in my neck and shoulders.',
            'I spend a long time on my phone without noticing.',
            'I find it hard to switch off when I go to bed.',
            'I leave everything until the last minute because starting stresses me out.'
          ],
          resultFew: 'It looks like your mind is in pretty good shape. Keep looking after it!',
          resultSome: 'A break might do you good. Try the timer below or an activity without screens.',
          resultMany: 'It looks like you are carrying a lot. Resting is not wasting time. If it goes on, talk to your tutor or the Guidance Department: they can help you get organised.'
        },
        {
          type: 'timer', id: 'pausa',
          title: '3-minute break',
          sub: 'Put your phone face down (or use this timer and lock the screen). Look out of the window, stretch or just breathe.',
          ideas: ['Look at something far away', 'Stretch your neck and shoulders', 'Drink some water', 'Notice 5 things you can see and 3 you can hear'],
          done: 'Break over. How are you?'
        }
      ],
      habits: [
        'Plan your week with blocks for study and also for rest and free time.',
        'Start with a small task when something overwhelms you (“just 10 minutes”).',
        'Keep some moments in the day without screens.',
        'Check the source before you believe (or forward) a news story or a rumour.',
        'Ask your teachers for help when you don’t understand something: it’s part of learning.'
      ],
      evidence: [
        { text: 'A review of the most common study techniques concluded that testing yourself and spreading study over time are the most useful; rereading and underlining are among the least useful.', src: 'Dunlosky et al., 2013 · Psychological Science in the Public Interest', url: 'https://doi.org/10.1177/1529100612453266' },
        { text: 'Cognitive restructuring is part of cognitive behavioural therapy, one of the approaches with the most support for anxiety and low mood in young people. The exercise here is a simple practice, not therapy.', src: 'World Health Organization · Adolescent mental health', url: 'https://www.who.int/es/news-room/fact-sheets/detail/adolescent-mental-health' }
      ],
      whenHelp: [
        'If stress about studying keeps taking away your sleep or appetite.',
        'If negative thoughts keep coming back and you can’t stop them.',
        'If you feel you can’t keep up with everything: the Guidance Department can help you get organised and look at what support you could get.'
      ],
      resources: [
        { title: 'The Learning Scientists', desc: 'Downloadable materials on the 6 study strategies with evidence (translations available).', url: 'https://www.learningscientists.org/downloadable-materials', tag: 'EN' },
        { title: 'Plan Digital Familiar · Asociación Española de Pediatría (Spanish Paediatrics Association)', desc: 'A tool to agree on healthy screen use at home.', url: 'https://plandigitalfamiliar.aeped.es' },
        { title: 'INCIBE · Menores (Minors)', desc: 'Tips on privacy, social media and cybersecurity for young people.', url: 'https://www.incibe.es/menores' }
      ]
    },

    /* ---------------------------------------------------------- */
    cuerpo: {
      nav: 'Body',
      title: 'Body: sleep, movement and food',
      tagline: 'Your body is the base that everything else rests on.',
      intro: 'Sleeping, moving and eating regularly affect your mood, your concentration and your energy. There are no diets or weight goals here: only reliable information so you can make your own decisions.',
      blocks: [
        {
          type: 'sleep', id: 'sueno',
          title: 'Check your sleep',
          sub: 'A quick quiz, just as a guide. It is not saved or sent.',
          q: {
            age: 'How old are you?', ageOpts: ['12 years old', '13 to 17 years old', '18 or older'],
            hours: 'How many hours do you usually sleep on school nights?',
            screens: 'Do you use your phone or other screens in bed just before sleeping?', screensOpts: ['Almost never', 'Sometimes', 'Almost always'],
            caffeine: 'Do you drink coffee, tea, cola or energy drinks in the afternoon or evening?', caffeineOpts: ['No', 'Sometimes', 'Often'],
            regular: 'Do you go to bed and get up at similar times, even at the weekend?', regularOpts: ['Yes, mostly', 'More or less', 'No, it changes a lot']
          },
          check: 'See result',
          rangeText: 'For your age, the recommendation is to sleep between {min} and {max} hours.',
          okHours: 'Your hours of sleep are within the recommended range. Well done!',
          lowHours: 'You sleep less than recommended. This is very common in the teenage years and can affect your mood and concentration.',
          tips: {
            screens: 'Try putting screens away about 60 minutes before sleeping and charging your phone away from your bed. Light and stimulation make it harder to fall asleep.',
            caffeine: 'Caffeine takes about 4 hours on average (between 2 and 8) to drop to half in your body. Energy drinks are not recommended for under-18s.',
            regular: 'Keeping similar times every day helps your body clock. If you stay up late one day, try not to move your wake-up time by more than 1–2 hours.',
            phase: 'Fun fact: in the teenage years your body clock naturally shifts later, which is why you feel sleepy later. It’s not laziness, it’s biology.'
          },
          disclaimer: 'This result is just a guide. If you have sleep problems that last for weeks, talk to your doctor.'
        },
        {
          type: 'cards', id: 'movimiento',
          title: 'Active breaks (5 minutes)',
          sub: 'To do between study blocks. Move only as much as feels comfortable; if something hurts, stop.',
          items: [
            { icon: '🙆', t: 'Neck and shoulders', d: 'Roll your shoulders backwards 10 times. Slowly tilt your head to each side and hold for 15 seconds.' },
            { icon: '🧍', t: 'Stretch', d: 'Standing up, link your hands together and stretch your arms up to the ceiling. Take 3 deep breaths.' },
            { icon: '🚶', t: 'Walk', d: 'Walk around the house or the corridor, or go up and down some stairs.' },
            { icon: '🦵', t: 'Wake up your legs', d: 'Do 10 gentle squats or go up on tiptoe 15 times.' },
            { icon: '🤸', t: 'Move your way', d: 'Put on a song and dance, jump gently or do whatever you feel like.' }
          ]
        },
        {
          type: 'cards', id: 'comer',
          title: 'Eating well, without obsessing',
          sub: 'General ideas. Every body and every person is different.',
          items: [
            { icon: '🍽️', t: 'Regular meals', d: 'Skipping meals often brings more tiredness, irritability and poorer concentration.' },
            { icon: '🥗', t: 'Variety', d: 'Vegetables, fruit, pulses (beans, lentils, chickpeas), wholegrain cereals, protein… No food is “forbidden” or “miracle”.' },
            { icon: '💧', t: 'Water', d: 'Water is the best drink. Bring a bottle to school.' },
            { icon: '🧠', t: 'Listen to your body', d: 'Eat when you are hungry and stop when you are full. Eating is also about enjoying and sharing.' }
          ]
        }
      ],
      habits: [
        'Go to bed and get up at similar times.',
        'Keep your phone out of your bedroom or far from your bed at night.',
        'Move every day in a way you enjoy: walking, cycling, sport, dancing…',
        'Avoid sitting for many hours in a row: take breaks.',
        'Have breakfast or a mid-morning snack if it helps you perform.'
      ],
      evidence: [
        { text: 'The American Academy of Sleep Medicine recommends 8–10 hours for teenagers aged 13 to 18 (9–12 h between ages 6 and 12). For adults, at least 7 hours.', src: 'AASM · Paruthi et al., 2016', url: 'https://doi.org/10.5664/jcsm.5866' },
        { text: 'The WHO recommends that children and teenagers (5–17 years) do an average of 60 minutes a day of moderate or vigorous physical activity, and spend less time sitting still. For adults, 150–300 minutes a week.', src: 'WHO · Guidelines on physical activity, 2020', url: 'https://www.who.int/es/news-room/fact-sheets/detail/physical-activity' },
        { text: 'Caffeine has a half-life of about 4 hours (2–8 h), and about 100 mg close to bedtime can affect sleep.', src: 'EFSA · European Food Safety Authority, 2015', url: 'https://www.efsa.europa.eu/sites/default/files/corporate_publications/files/efsaexplainscaffeine150527.pdf' }
      ],
      whenHelp: [
        'If you find it hard to sleep almost every night for weeks, or you are exhausted even though you sleep.',
        'If food, weight or your body take up a big part of your thoughts, or you eat with guilt or in secret.',
        'If you exercise to make up for what you eat, or you feel bad if you don’t.'
      ],
      resources: [
        { title: 'Sleep in teenagers · En Familia (AEP)', desc: 'Why you need more sleep, and practical tips from paediatricians.', url: 'https://enfamilia.aeped.es/vida-sana/sueno-en-adolescentes' },
        { title: 'Physical activity · WHO', desc: 'Official physical activity recommendations by age.', url: 'https://www.who.int/es/news-room/fact-sheets/detail/physical-activity' },
        { title: 'The Healthy Eating Plate · Harvard', desc: 'A simple visual guide to balanced meals.', url: 'https://nutritionsource.hsph.harvard.edu/healthy-eating-plate/translations/spanish_spain' },
        { title: 'AVALCAB', desc: 'Valencian association that helps with eating disorders. Tel. 963 462 120.', url: 'https://www.avalcab.org' }
      ]
    },

    /* ---------------------------------------------------------- */
    social: {
      nav: 'Social',
      title: 'Relationships and social life',
      tagline: 'Healthy relationships, clear limits and safe social media.',
      intro: 'Having people you trust protects your wellbeing. Looking after your relationships also means knowing how to say no, respecting other people’s limits and using social media safely.',
      blocks: [
        {
          type: 'boundaries', id: 'limites',
          title: 'My boundaries',
          sub: 'A boundary is what you need to feel good and respected. Tap each type to see examples of assertive phrases.',
          phrasesLabel: 'You can say:',
          items: [
            { icon: '🧍', n: 'Physical', d: 'Your body and your personal space. You decide who comes close and how.', p: ['“I’d rather you didn’t hug me, OK?”', '“I need a bit more space.”', '“Stop, I don’t like it.”'] },
            { icon: '💗', n: 'Emotional', d: 'You can support others without carrying all their problems.', p: ['“I want to help you, but right now I don’t have the energy for this.”', '“This is important; I think you should talk to an adult about it.”', '“I’m not responsible for how you feel, but I’m here for you.”'] },
            { icon: '💭', n: 'Opinions', d: 'You have the right to think differently without being pressured.', p: ['“I respect your opinion, but I see it differently.”', '“I’m not going to change my mind just because you all say so.”', '“I’d rather not talk about this now.”'] },
            { icon: '🔐', n: 'Sexual', d: 'Consent is free, clear and can be taken back at any moment. Without a clear “yes”, it’s a “no”.', p: ['“I don’t want to.”', '“I’ve changed my mind.”', '“Don’t send me that kind of photo.”'] },
            { icon: '⏰', n: 'Time', d: 'You don’t have to be available all the time or reply straight away.', p: ['“I’ll reply tomorrow, I’m resting now.”', '“I can’t meet up today.”', '“I’m muting the group while I study.”'] },
            { icon: '📱', n: 'Digital and belongings', d: 'Your things, your passwords, your photos and your data belong to you.', p: ['“I don’t share my password with anyone.”', '“Delete that photo, I didn’t give you permission to post it.”', '“I don’t like you looking at my phone.”'] }
          ]
        },
        {
          type: 'checklist', id: 'redes', persist: true,
          title: 'My social media, my safe space',
          sub: 'Tick what you already do. It is saved only on this device.',
          items: [
            'My profile is private and I check who follows me.',
            'I don’t share my live location with people I don’t know well.',
            'Before I post or comment, I ask myself: would I mind if my family or teachers saw it?',
            'I use different passwords and two-step verification.',
            'I don’t forward other people’s photos or screenshots without their permission.',
            'If I get something that makes me uncomfortable, I don’t reply, I keep evidence and I tell someone.',
            'I mute or unfollow accounts that make me feel bad about myself.'
          ],
          resultFew: 'There is room to protect your privacy more. Start with one.',
          resultSome: 'You’re on the right track. Which one could you add this week?',
          resultMany: 'Great! You look after your digital space.',
          alert: 'If someone blackmails you with photos or videos: don’t pay or send anything more, it’s not your fault, keep evidence and call 017 or tell an adult you trust.'
        },
        {
          type: 'compare', id: 'relaciones',
          title: 'Healthy relationship or warning sign',
          sub: 'This works for friendships and for romantic relationships.',
          left: { t: 'Healthy relationship', items: ['You feel free to be yourself.', 'They respect your time, friends and decisions.', 'You can argue without fear or insults.', 'They trust you without checking your phone.', 'They support you in your goals.'] },
          right: { t: 'Warning signs', items: ['They control your phone, your clothes or who you meet.', 'They cut you off from your friends or family.', 'Constant jealousy presented as love.', 'They make you feel guilty or afraid.', 'They pressure you to do things you don’t want to do.'] },
          note: 'If you recognise warning signs, you are not overreacting. You can talk about it with the Guidance Department, with ANAR (900 20 20 10) or, in cases of gender-based violence, with 016.'
        },
        {
          type: 'cards', id: 'ocio',
          title: 'Free time and community in València',
          sub: 'Things to do near home to meet people and get away from screens.',
          items: [
            { icon: '🏛️', t: 'Centros Municipales de Juventud (CMJ – City youth centres)', d: 'Free spaces in different neighbourhoods (Benimaclet, Campanar, Ciutat Vella, Malilla, Patraix, Russafa and more) with activities and places to meet up.', url: 'https://www.joventut-valencia.es/' },
            { icon: '🎭', t: '“Apúnta-t” workshops', d: 'Free workshops from the City Council for young people who live, study or work in València: theatre, art, role-playing games, dance…', url: 'https://www.joventut-valencia.es/pagina/5/apuntate/talleres-apuntate/' },
            { icon: '🌳', t: 'Jardí del Túria (Turia Gardens)', d: 'More than 9 km of park for walking, running, cycling or meeting up outdoors.', url: 'https://www.visitvalencia.com/que-visitar-valencia/parques-y-jardines/jardines-del-turia' },
            { icon: '🦆', t: "Parc Natural de l'Albufera", d: 'Nature trails and the Racó de l’Olla visitor centre.', url: 'https://parquesnaturales.gva.es/es/web/pn-l-albufera' }
          ]
        }
      ],
      habits: [
        'Have at least one person you trust who you can really talk to.',
        'Meet up in person, not just by message.',
        'Practise saying “no” in small situations.',
        'Listen without judging when a friend is having a hard time.',
        'Take part in something as a group: sport, volunteering, music, a school group…'
      ],
      evidence: [
        { text: 'Supportive relationships with family, peers and trusted adults, and a safe school environment, are among the most studied protective factors for teenage mental health.', src: 'WHO · Adolescent mental health', url: 'https://www.who.int/es/news-room/fact-sheets/detail/adolescent-mental-health' }
      ],
      whenHelp: [
        'If you suffer or see bullying, at school or online (900 018 018).',
        'If someone shares images of you or blackmails you (017).',
        'If your relationship scares you or controls you (ANAR for under-18s; 016 for gender-based violence).',
        'If you feel lonely most of the time.'
      ],
      resources: [
        { title: '017 · Tu Ayuda en Ciberseguridad (Your Cybersecurity Help)', desc: 'Phone, WhatsApp, Telegram and an online form for young people and families.', url: 'https://www.incibe.es/menores/ayuda' },
        { title: 'Joventut València (Valencia Youth)', desc: 'Calendar of activities, CMJ youth centres and free workshops for young people.', url: 'https://www.joventut-valencia.es/' },
        { title: '016 · Violence against women', desc: 'Information, chat and resources from the Ministerio de Igualdad (Spanish Ministry of Equality).', url: 'https://violenciagenero.igualdad.gob.es/' }
      ]
    },

    /* ---------------------------------------------------------- */
    amor: {
      nav: 'Self-love',
      title: 'Self-love and self-compassion',
      tagline: 'Treating yourself the way you would treat someone you care about.',
      intro: 'We often talk to ourselves in a harsh way that we would never use with a friend. Self-compassion is not self-pity or giving up: it means treating yourself kindly when things go wrong, and research shows this helps you get back up and keep trying.',
      blocks: [
        {
          type: 'compare', id: 'autoestima',
          title: 'Self-esteem vs. self-compassion',
          sub: 'Both are valuable, but they work in different ways.',
          left: { t: 'Self-esteem that depends on results', items: ['I value myself if I get good marks or likes.', 'I need to be better than others.', 'When I fail, I fall apart.', 'It can lead to perfectionism and fear of making mistakes.'] },
          right: { t: 'Self-compassion', items: ['I value myself even when I fail.', 'I don’t need to compare myself.', 'When I fail, I talk to myself kindly and learn.', 'It gives me stability and makes me want to try again.'] }
        },
        {
          type: 'cards', id: 'neff',
          title: 'The 3 ingredients of self-compassion',
          sub: 'Based on the model by researcher Kristin Neff.',
          items: [
            { icon: '🤲', t: 'Kindness to yourself', d: 'Talking to yourself supportively instead of criticising yourself harshly. What would you say to your best friend?' },
            { icon: '🌍', t: 'Common humanity', d: 'Making mistakes and having a hard time is part of being human. You are not the only person this happens to.' },
            { icon: '🧘', t: 'Mindfulness', d: 'Recognising what you feel without exaggerating or hiding it. “This hurts”, without letting it define who you are.' }
          ]
        },
        {
          type: 'compassion', id: 'pausa-compasion',
          title: 'Self-compassion break',
          sub: 'A 1–2 minute exercise for when something has gone wrong or you feel bad about yourself.',
          steps: [
            { t: 'Notice the moment', d: 'Think about the situation. Say silently to yourself: “This is hard” or “This hurts”.' },
            { t: 'You are not alone', d: 'Tell yourself: “Making mistakes and suffering are part of growing up. It happens to other people too”.' },
            { t: 'A kind gesture', d: 'If you like, put a hand on your chest or wherever feels comforting. Tell yourself: “May I treat myself with kindness” or whatever phrase you need to hear.' }
          ],
          ownLabel: 'My kind phrase (optional)',
          ownPh: 'E.g.: “I’m doing the best I can”.',
          done: 'Thank you for giving yourself this moment.'
        },
        {
          type: 'friend', id: 'amigo',
          title: 'Talk to yourself like a friend',
          sub: 'Write something you say to yourself when you fail. Then rewrite it the way you would say it to someone you love.',
          criticLabel: 'What I say to myself',
          criticPh: 'E.g.: “I’m a disaster, I always ruin everything”.',
          friendLabel: 'What I would say to a friend',
          friendPh: 'E.g.: “You’ve had a bad day, that doesn’t define you. What do you need right now?”.'
        }
      ],
      habits: [
        'Notice when you criticise yourself and ask whether you would say it to someone else.',
        'Recognise the effort, not only the result.',
        'Unfollow accounts that make you compare yourself or feel bad about your body.',
        'Remember that your worth does not depend on marks, likes or appearance.',
        'Give yourself permission to rest without feeling guilty.'
      ],
      evidence: [
        { text: 'A meta-analysis with more than 7,000 teenagers found a strong link between more self-compassion and less anxiety, depression and stress. These are correlation studies: they show a link, not a cause.', src: 'Marsh, Chan and MacBeth, 2018 · Mindfulness', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6061226/' }
      ],
      whenHelp: [
        'If you talk to yourself very harshly almost all the time or feel that you are worthless.',
        'If worrying about your image or your body makes you suffer.',
        'If you hurt yourself when you feel bad about yourself: look for support, you deserve care.'
      ],
      resources: [
        { title: 'Self-Compassion · Kristin Neff', desc: 'Self-compassion exercises and guided meditations.', url: 'https://self-compassion.org', tag: 'EN' },
        { title: 'Making Friends with Yourself · Karen Bluth', desc: 'A self-compassion programme adapted for teenagers.', url: 'https://selfcompassion.web.unc.edu', tag: 'EN' }
      ]
    },

    /* ---------------------------------------------------------- */
    sentido: {
      nav: 'Meaning',
      title: 'Meaning and values',
      tagline: 'What matters to you, what you are grateful for and where you want to go.',
      intro: 'The spiritual dimension, understood in a broad sense, is about what gives meaning to your life: your values, the way you see the world, gratitude, serving others and, for those who live it, faith. Each person lives it in their own way.',
      blocks: [
        {
          type: 'gratitude', id: 'gratitud',
          title: 'My gratitude journal',
          sub: 'If you like, write down up to three things, big or small, that you feel grateful for today. It is saved only on this device.',
          ph: ['Something that made me smile…', 'Someone who helped me…', 'Something I did well…'],
          listTitle: 'My entries',
          empty: 'No entries yet.',
          note: 'You don’t need to do it every day. Some people enjoy doing it once or twice a week.'
        },
        {
          type: 'values', id: 'brujula',
          title: 'My values compass',
          sub: 'Choose up to 3 values that are important to you and think of a small action to live them this week.',
          values: ['Being true to myself', 'Friendship', 'Family', 'Justice', 'Solidarity', 'Caring for the planet', 'Creativity', 'Effort', 'Honesty', 'Freedom', 'Respect', 'Learning', 'Faith or spirituality', 'Humour', 'Courage', 'Serving others'],
          chosen: 'My values',
          commitLabel: 'A small action for this week',
          commitPh: 'E.g.: “Help my brother with his homework” or “Bring my own water bottle”.',
          max: 'You can choose up to 3.'
        },
        {
          type: 'cards', id: 'servicio',
          title: 'Meaning in community',
          sub: 'Doing something for others and connecting with something bigger than yourself.',
          items: [
            { icon: '🤝', t: 'Volunteering', d: 'Help with a cause that matters to you. Ask at school about volunteering opportunities and the Pastoral (faith and values) team.', school: 'pastoral' },
            { icon: '🌅', t: 'Moments of silence', d: 'A few minutes of calm, in nature, in prayer or in reflection, to listen to yourself.' },
            { icon: '✉️', t: 'Thank someone', d: 'Write to or tell someone why you are grateful to them.' }
          ]
        }
      ],
      habits: [
        'Notice the good things in your day, even small ones.',
        'Say “thank you” in a specific way: “thanks for waiting for me”.',
        'Make decisions based on your values, not only on what the group does.',
        'Spend time helping other people.',
        'Keep some moments to reflect or simply be in silence.'
      ],
      evidence: [
        { text: 'Gratitude exercises show positive but small effects on wellbeing. They can be a good extra, but they do not replace other kinds of support.', src: 'Davis et al., 2016 · Journal of Counseling Psychology', url: 'https://doi.org/10.1037/cou0000107' }
      ],
      whenHelp: [
        'If you feel that nothing makes sense or that there is no way out: talk to someone today (024).',
        'If for a while now you have not felt excited about anything you used to enjoy.'
      ],
      resources: [
        { title: 'Greater Good in Action · UC Berkeley', desc: 'Science-based practices for gratitude, kindness and purpose.', url: 'https://ggia.berkeley.edu/', tag: 'EN' }
      ]
    }
  }
};
