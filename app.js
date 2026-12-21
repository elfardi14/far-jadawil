const { createApp, ref, reactive, computed, watch, onMounted } = Vue;

/* ===== النصوص ===== */
const messages = {
  ar: {
    title: 'FAR جداول الحصص: برنامج استعمالات الزمن للمؤسسات التعليمية',
    description: 'برنامج مغربي لاستعمالات الزمن في الابتدائي والإعدادي والتأهيلي: إدخال البنية، توليد بلا تعارض، طباعة رسمية، واستدعاءات الحراسة.',
    brand: 'FAR جداول الحصص',
    skip: 'إلى المحتوى',
    navLabel: 'أقسام الصفحة',
    nav: [
      { to: '#path', text: 'كيف يعمل' },
      { to: '#exams', text: 'حراسة الامتحانات' },
      { to: '#data', text: 'بياناتكم' },
      { to: '#questions', text: 'أسئلة' },
    ],
    h1: 'استعمالات زمن مؤسستكم، بلا تعارض',
    sub: 'برنامج مغربي للابتدائي والإعدادي والتأهيلي. تُدخلون بنية المؤسسة، فيولّد جداول الأقسام والأساتذة والقاعات، ويهيّئها للطباعة الرسمية.',
    download: 'تحميل النسخة التجريبية',
    trialNote: 'تجربة لمدة 7 أيام، على Windows 10 و11.',
    days: ['الإثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'],
    subjects: { maths: 'الرياضيات', physics: 'الفيزياء والكيمياء', svt: 'علوم الحياة والأرض', french: 'اللغة الفرنسية', arabic: 'اللغة العربية', english: 'اللغة الإنجليزية', history: 'التاريخ والجغرافيا', islamic: 'التربية الإسلامية', sport: 'التربية البدنية', info: 'المعلوميات', philo: 'الفلسفة' },
    rooms: { room: 'قاعة {n}', physics: 'مختبر الفيزياء {n}', svt: 'مختبر العلوم {n}', info: 'قاعة المعلوميات', sport: 'ملعب {n}' },
    demo: {
      title: 'جدول القسم TCSF-1',
      hint: 'مثال للتجربة: اختاروا حصة، ثم انقلوها إلى خانة أخرى.',
      day: 'اليوم', hour: 'الساعة', daysLabel: 'الأيام المعروضة',
      halves: ['الإثنين إلى الأربعاء', 'الخميس إلى السبت'],
      morning: 'صباحًا', afternoon: 'مساءً', free: 'متاح',
      start: 'لكل خانة مرفوضة سبب. جرّبوا نقل حصة لمعرفته.',
      chosen: '{subject}: الخانات المتاحة معلّمة، والمخطّطة فيها تعارض.',
      moved: 'نُقلت {subject} إلى {day}، {hour}.',
      freeAt: '{day} {hour}، متاح', blockedAt: '{day} {hour}، متعذّر: {reason}',
      reasons: {
        class: 'القسم يدرس {subject} في هذا الوقت.',
        teacher: 'الأستاذ(ة) يدرّس القسم {cls} في هذا الوقت.',
        room: 'المكان مشغول ({room}): فيه القسم {cls}.',
        sameDay: 'للقسم حصة أخرى من {subject} في اليوم نفسه.',
        split: 'حصة الساعتين لا تُقسم بين فترتين.',
      },
    },
    enter: {
      title: '1. أدخلوا بنية المؤسسة',
      text: [
        'الأقسام وموادها وساعاتها، والأساتذة، والقاعات والمختبرات والملاعب.',
        'إن كانت البنية مكتوبة من قبل، فاستوردوها من Excel أو CSV أو PDF أو FET، وراجعوها قبل اعتمادها.',
      ],
      importAlt: 'صفحة الاستيراد في البرنامج: اختيار ملف أو لصق محتواه، ثم استيراده.',
      importCaption: 'الاستيراد من ملف، أو بلصق محتواه.',
      dashboardAlt: 'لوحة القيادة في البرنامج: أعداد الأقسام والأساتذة والتلاميذ والساعات والقاعات في مؤسسة مثال.',
      dashboardCaption: 'لوحة القيادة تلخّص ما أُدخل. الأرقام لمؤسسة مثال.',
    },
    generate: {
      title: '2. ولّدوا الجداول',
      text: [
        'قبل التوليد، يراجع البرنامج البنية ويذكر ما ينقصها: مادة بلا أستاذ، أو قاعات لا تكفي، أو قيود متناقضة.',
        'ثم يوزع الحصص على الأسبوع دون أن يجمع أستاذًا أو قسمًا أو قاعة في مكانين. وإن لم تتسع البنية لكل الساعات، ذكر ما بقي منها وسببه.',
      ],
      alt: 'جدول قسم مولّد: الأيام أسطر، والساعات أعمدة، وخط مزدوج يفصل الصباح عن المساء، وفي كل خانة الأستاذ والقاعة.',
      caption: 'جدول قسم كما يظهر بعد التوليد.',
    },
    print: {
      title: '3. اطبعوا ووزّعوا',
      text: 'تخرج الوثائق على ورق A4 أو في ملف PDF، بالعربية أو بالفرنسية، ومعها موضع التوقيع.',
      list: ['جدول لكل أستاذ(ة)، بنسخة للإدارة ونسخة للمعني(ة)', 'جدول لكل قسم', 'جدول لكل قاعة، وجداول القاعات حسب اليوم', 'جداول أطر الإدارة'],
      alt: 'ورقة جدول حصص أستاذ، وتحتها موضع توقيع الأستاذ ومدير المؤسسة.',
      caption: 'ورقة أستاذ(ة) جاهزة للطباعة.',
    },
    cycles: {
      title: 'لكل سلك قواعده',
      heads: ['السلك', 'ما يراعيه الجدول', 'امتحانات الحراسة'],
      rows: [
        ['الابتدائي', 'أستاذ واحد للقسم، أو تقاسم بين العربية والفرنسية، أو أستاذ متخصص', 'المحلي والإقليمي للسنة السادسة'],
        ['الثانوي الإعدادي', 'ساعات كل مستوى، والمختبرات، وتفويج المعلوميات', 'المحلي والجهوي للسنة الثالثة'],
        ['الثانوي التأهيلي', 'الشعب والمسالك، والمختبرات، والتفويج، وحصص الساعتين', 'الجهوي والوطني للبكالوريا'],
      ],
    },
    exams: {
      title: 'من جدول الامتحان إلى استدعاء كل أستاذ',
      text: [
        'يوزع البرنامج الحراسة بالتساوي على القاعات وحصص الامتحان، ويهيّئ الاحتياط، ثم يكتب لكل مكلَّف استدعاءه باليوم والساعة والقاعة.',
        'تُطبع الاستدعاءات واحدًا في الصفحة أو اثنين، ومعها استدعاءات الكتابة ورئيس المركز.',
      ],
      caption: 'نموذج توضيحي لاستدعاء، بلا أسماء.',
      summons: {
        title: 'استدعاء للحراسة',
        lines: [['المرسل:', 'رئيس مركز الامتحان'], ['المرسل إليه:', ''], ['الموضوع:', 'استدعاء للقيام بمهمة الحراسة']],
        body: 'يشرفني أن أطلب منكم الحضور إلى مركز الامتحان للقيام بالحراسة وفق الجدول الآتي:',
        heads: ['اليوم', 'الساعة', 'المادة', 'القاعة'],
        rows: [['الخميس', '08:00–10:00', 'اللغة العربية', 'قاعة 4'], ['الجمعة', '15:00–17:00', 'الرياضيات', 'احتياط']],
        signatures: ['توقيع المعني(ة) بالأمر', 'رئيس المركز'],
      },
    },
    data: {
      title: 'بيانات المؤسسة تبقى على حاسوبكم',
      text: 'يحفظها البرنامج مشفّرة على الحاسوب نفسه، ولا يحتاج العمل اليومي إلى الإنترنت. الاتصال الوحيد هو تسجيل النسخة، وهذا كل ما فيه.',
      sides: [
        { title: 'لا يغادر الحاسوب', items: ['الجداول واستعمالات الزمن', 'أسماء الأساتذة وساعاتهم', 'بنية الأقسام وأعداد التلاميذ', 'كلمة السر'] },
        { title: 'يُرسل عند تسجيل النسخة', items: ['اسم المؤسسة والإقليم والسلك', 'اسم المستخدم', 'اسم الحاسوب وبصمته', 'إصدار البرنامج وحالة التفعيل'] },
      ],
    },
    questions: {
      title: 'قبل أن تجرّبوا',
      list: [
        { q: 'ماذا تتيح التجربة؟', a: 'كل وظائف البرنامج لمدة 7 أيام، ببيانات مؤسستكم. تحمل المطبوعات خلالها علامة «نسخة تجريبية».' },
        { q: 'ماذا بعد الأيام السبعة؟', a: 'يُغلق البرنامج إلى أن يُفعَّل بكود، وتبقى بياناتكم محفوظة. الكود خاص باسم مستخدم واحد وحاسوب واحد.' },
        { q: 'هل يمكن تعديل الجدول بعد توليده؟', a: 'نعم. تُنقل الحصة يدويًا، ويفحص البرنامج التعارض قبل قبول النقل.' },
        { q: 'هل يعمل بالفرنسية؟', a: 'نعم. تتبع الواجهة والمطبوعات اللغة المختارة، ويمكن تغييرها دون إعادة التشغيل.' },
      ],
    },
    trial: { title: 'جرّبوه على بنية مؤسستكم', text: 'سبعة أيام بكل الوظائف. ثبّتوه، وأدخلوا الأقسام والأساتذة، وولّدوا أول جدول.' },
    footer: 'FAR جداول الحصص، برنامج مغربي لاستعمالات الزمن.',
  },

  fr: {
    title: 'FAR Emploi du temps : logiciel pour établissements scolaires',
    description: "Logiciel marocain d'emplois du temps pour le primaire, le collège et le lycée : saisie de la structure, génération sans conflit, impression officielle et convocations de surveillance.",
    brand: 'FAR Emploi du temps',
    skip: 'Aller au contenu',
    navLabel: 'Sections de la page',
    nav: [
      { to: '#path', text: 'Fonctionnement' },
      { to: '#exams', text: 'Surveillance des examens' },
      { to: '#data', text: 'Vos données' },
      { to: '#questions', text: 'Questions' },
    ],
    h1: 'Les emplois du temps de votre établissement, sans conflit',
    sub: "Un logiciel marocain pour le primaire, le collège et le lycée. Vous saisissez la structure de l'établissement ; il génère les emplois du temps des classes, des enseignants et des salles, et les prépare pour l'impression officielle.",
    download: "Télécharger la version d'essai",
    trialNote: 'Essai de 7 jours, sous Windows 10 et 11.',
    days: ['Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi'],
    subjects: { maths: 'Maths', physics: 'Physique-Chimie', svt: 'SVT', french: 'Français', arabic: 'Arabe', english: 'Anglais', history: 'Histoire-Géo', islamic: 'Éducation islamique', sport: 'EPS', info: 'Informatique', philo: 'Philosophie' },
    rooms: { room: 'Salle {n}', physics: 'Labo PC {n}', svt: 'Labo SVT {n}', info: 'Salle info', sport: 'Terrain {n}' },
    demo: {
      title: 'Emploi du temps de la classe TCSF-1',
      hint: 'Exemple à essayer : choisissez une séance, puis déplacez-la vers une autre case.',
      day: 'Jour', hour: 'Heure', daysLabel: 'Jours affichés',
      halves: ['Lundi à mercredi', 'Jeudi à samedi'],
      morning: 'Matin', afternoon: 'Après-midi', free: 'Libre',
      start: 'Chaque case refusée a une raison. Déplacez une séance pour la connaître.',
      chosen: '{subject} : les cases libres sont signalées, les cases hachurées créent un conflit.',
      moved: '{subject} déplacé : {day}, {hour}.',
      freeAt: '{day} {hour}, libre', blockedAt: '{day} {hour}, impossible : {reason}',
      reasons: {
        class: 'La classe suit déjà un cours à cette heure : {subject}.',
        teacher: "L'enseignant(e) a la classe {cls} à cette heure.",
        room: 'Lieu déjà pris ({room}) par la classe {cls}.',
        sameDay: 'La classe a déjà une séance de cette matière ce jour-là ({subject}).',
        split: 'Une séance de deux heures ne se coupe pas entre deux demi-journées.',
      },
    },
    enter: {
      title: '1. Saisissez la structure',
      text: [
        "Les classes, leurs matières et leurs heures, les enseignants, les salles, les laboratoires et les terrains.",
        "Si la structure existe déjà, importez-la depuis Excel, CSV, PDF ou FET, et vérifiez-la avant de la valider.",
      ],
      importAlt: "Page d'import du logiciel : choix d'un fichier ou collage de son contenu, puis import.",
      importCaption: "Import d'un fichier, ou collage de son contenu. Interface affichée en arabe.",
      dashboardAlt: "Tableau de bord du logiciel : nombre de classes, d'enseignants, d'élèves, d'heures et de salles d'un établissement d'exemple.",
      dashboardCaption: "Le tableau de bord résume la saisie. Les chiffres sont ceux d'un établissement d'exemple.",
    },
    generate: {
      title: '2. Générez les emplois du temps',
      text: [
        "Avant la génération, le logiciel contrôle la structure et signale ce qui manque : une matière sans enseignant, des salles en nombre insuffisant, des contraintes contradictoires.",
        "Il répartit ensuite les séances sur la semaine sans placer un enseignant, une classe ou une salle à deux endroits à la fois. Si la structure ne permet pas de placer toutes les heures, il indique lesquelles et pourquoi.",
      ],
      alt: "Emploi du temps d'une classe : les jours en lignes, les heures en colonnes, un double filet entre le matin et l'après-midi, l'enseignant et la salle dans chaque case.",
      caption: "Emploi du temps d'une classe après génération.",
    },
    print: {
      title: '3. Imprimez et distribuez',
      text: "Les documents sortent sur papier A4 ou en PDF, en arabe ou en français, avec l'emplacement des signatures.",
      list: ["Un emploi du temps par enseignant(e), avec un exemplaire pour l'administration", 'Un emploi du temps par classe', 'Un emploi du temps par salle, et les salles jour par jour', "Les emplois du temps du personnel administratif"],
      alt: "Feuille d'emploi du temps d'un enseignant, avec l'emplacement des signatures de l'enseignant et du directeur.",
      caption: "Feuille d'un(e) enseignant(e), prête à imprimer.",
    },
    cycles: {
      title: 'À chaque cycle ses règles',
      heads: ['Cycle', "Ce que l'emploi du temps respecte", 'Examens surveillés'],
      rows: [
        ['Primaire', "Un enseignant par classe, un partage entre arabe et français, ou un enseignant spécialisé", 'Local et provincial, 6e année'],
        ['Collège', "Les heures de chaque niveau, les laboratoires, l'informatique en groupes", 'Local et régional, 3e année'],
        ['Lycée', 'Les filières, les laboratoires, les groupes, les séances de deux heures', 'Régional et national du baccalauréat'],
      ],
    },
    exams: {
      title: "Du calendrier de l'examen à la convocation de chacun",
      text: [
        "Le logiciel répartit la surveillance de façon équilibrée entre les salles et les épreuves, prévoit les remplaçants, puis rédige pour chacun sa convocation avec le jour, l'heure et la salle.",
        "Les convocations s'impriment à une ou deux par page, avec celles du secrétariat et du chef de centre.",
      ],
      caption: 'Modèle de convocation, à titre d’illustration et sans noms.',
      summons: {
        title: 'Convocation pour surveillance',
        lines: [['De :', "Le chef du centre d'examen"], ['À :', ''], ['Objet :', 'Convocation pour assurer la surveillance']],
        body: "J'ai l'honneur de vous demander de vous présenter au centre d'examen pour assurer la surveillance selon le tableau suivant :",
        heads: ['Jour', 'Heure', 'Matière', 'Salle'],
        rows: [['Jeudi', '08:00–10:00', 'Arabe', 'Salle 4'], ['Vendredi', '15:00–17:00', 'Maths', 'Réserve']],
        signatures: ["Signature de l'intéressé(e)", 'Le chef du centre'],
      },
    },
    data: {
      title: "Les données de l'établissement restent sur votre ordinateur",
      text: "Le logiciel les enregistre chiffrées sur l'ordinateur même, et le travail quotidien se passe d'Internet. La seule connexion est l'enregistrement de votre copie, et voici tout ce qu'elle contient.",
      sides: [
        { title: "Ne quitte pas l'ordinateur", items: ['Les emplois du temps', 'Les noms et les heures des enseignants', 'La structure des classes et les effectifs', 'Le mot de passe'] },
        { title: "Envoyé à l'enregistrement", items: ["Le nom de l'établissement, la province et le cycle", "Le nom d'utilisateur", "Le nom et l'empreinte de l'ordinateur", "La version et l'état d'activation"] },
      ],
    },
    questions: {
      title: "Avant d'essayer",
      list: [
        { q: "Que permet l'essai ?", a: "Toutes les fonctions pendant 7 jours, avec les données de votre établissement. Les impressions portent alors un filigrane « version d'essai »." },
        { q: 'Et après les 7 jours ?', a: "Le logiciel se ferme jusqu'à son activation par un code, et vos données restent enregistrées. Le code vaut pour un seul nom d'utilisateur et un seul ordinateur." },
        { q: 'Peut-on modifier un emploi du temps généré ?', a: "Oui. Vous déplacez la séance à la main, et le logiciel vérifie les conflits avant d'accepter." },
        { q: 'Fonctionne-t-il en arabe ?', a: "Oui. L'interface et les impressions suivent la langue choisie, que l'on change sans redémarrer." },
      ],
    },
    trial: { title: 'Essayez-le avec la structure de votre établissement', text: 'Sept jours, toutes les fonctions. Installez-le, saisissez les classes et les enseignants, puis générez un premier emploi du temps.' },
    footer: "FAR Emploi du temps, logiciel marocain pour les établissements scolaires.",
  },
};

/* ===== مثال الواجهة: جدول قسم واحد، وما تشغله بقية الأقسام من أساتذته وقاعاته ===== */
const HOURS = ['08:00', '09:00', '10:00', '11:00', '14:00', '15:00', '16:00', '17:00'];
const NOON = 4;
const LESSONS = [
  // [المادة، القاعة، اليوم، الساعة، المدة]
  ['maths', 'room 11', 0, 0, 2], ['french', 'room 12', 0, 2, 2], ['sport', 'sport 1', 0, 6, 2],
  ['physics', 'physics 1', 1, 0, 2], ['english', 'room 10', 1, 2, 1], ['arabic', 'room 2', 1, 4, 2],
  ['svt', 'svt 1', 2, 1, 2], ['history', 'room 14', 2, 5, 2],
  ['french', 'room 12', 3, 0, 2], ['physics', 'physics 1', 3, 2, 2], ['islamic', 'room 8', 3, 4, 2],
  ['maths', 'room 11', 4, 0, 2], ['philo', 'room 5', 4, 2, 2], ['english', 'room 10', 4, 6, 2],
  ['info', 'info', 5, 0, 2], ['svt', 'svt 1', 5, 2, 1],
];
const BUSY = [
  // [أستاذ المادة أو القاعة، القسم الآخر، اليوم، الساعة، المدة]
  ['maths', '2BACSP-1', 1, 4, 2], ['maths', '1BACSF-2', 2, 0, 2], ['maths', '2BACSP-1', 3, 6, 2], ['room 11', '1BACSF-4', 5, 2, 2],
  ['french', 'TCSF-3', 1, 2, 2], ['french', '1BACSF-1', 2, 4, 2], ['room 12', '2BACSVT-1', 4, 4, 2], ['french', 'TCSF-3', 5, 0, 2],
  ['physics', '2BACSP-3', 0, 4, 2], ['physics 1', '1BACSF-3', 2, 0, 2], ['physics', '2BACSP-3', 5, 2, 2], ['physics 1', 'TCSF-2', 4, 6, 2],
  ['svt', '2BACSVT-1', 0, 2, 2], ['svt 1', 'TCSF-5', 1, 4, 2], ['svt', '2BACSVT-2', 3, 0, 2], ['svt 1', 'TCSF-4', 4, 4, 2],
  ['english', '1BACSF-1', 0, 4, 2], ['english', 'TCSF-4', 2, 2, 2], ['room 10', '2BACSP-2', 3, 6, 2], ['english', 'TCSF-2', 5, 4, 2],
  ['arabic', 'TCSF-5', 0, 0, 2], ['arabic', '1BACSF-2', 2, 3, 1], ['arabic', '1BACSF-3', 3, 6, 2], ['arabic', 'TCSF-2', 4, 4, 2],
  ['history', 'TCSF-3', 0, 4, 1], ['history', '1BACSF-4', 1, 6, 2], ['room 14', '2BACSP-1', 5, 6, 2],
  ['islamic', '2BACSP-2', 0, 4, 2], ['islamic', 'TCSF-4', 2, 0, 1], ['room 8', '1BACSF-1', 5, 4, 2],
  ['philo', '2BACSVT-1', 1, 6, 2], ['room 5', '2BACSP-3', 2, 3, 1], ['philo', '1BACSF-3', 5, 2, 2],
  ['info', '1BACSF-2', 0, 4, 2], ['info', 'TCSF-3', 3, 6, 2], ['sport 1', 'TCSF-5', 1, 6, 2], ['sport', '2BACSP-1', 3, 6, 2], ['sport 1', '1BACSF-4', 5, 4, 2],
];
const FILL_MS = 1900;
const NARROW = '(max-width: 719px)';

const fillIn = (text, values) => text.replace(/\{(\w+)\}/g, (_, key) => values[key] ?? '');
const overlaps = (x, day, start, size) => x.day === day && x.start < start + size && start < x.start + x.size;
const read = () => { try { return localStorage.getItem('far-lang'); } catch { return null; } };
const write = value => { try { localStorage.setItem('far-lang', value); } catch { /* التخزين معطّل */ } };

createApp({
  setup() {
    const lang = ref(read() === 'fr' ? 'fr' : 'ar');
    const t = computed(() => messages[lang.value]);
    const logo = computed(() => `assets/far-logo-${lang.value}.png`);
    const switchLanguage = () => { lang.value = lang.value === 'ar' ? 'fr' : 'ar'; write(lang.value); };
    watch(lang, value => {
      Object.assign(document.documentElement, { lang: value, dir: value === 'ar' ? 'rtl' : 'ltr' });
      document.title = t.value.title;
      document.querySelector('meta[name=description]').content = t.value.description;
    }, { immediate: true });

    const lessons = reactive(LESSONS.map(([subject, room, day, start, size], id) => ({ id, subject, room, day, start, size })));
    const busy = BUSY.map(([owner, cls, day, start, size]) => ({ owner, cls, day, start, size }));
    const selectedId = ref(null);
    const selected = computed(() => lessons.find(x => x.id === selectedId.value));
    const status = ref({ kind: 'start' });
    const roomName = room => { const [kind, n] = room.split(' '); return fillIn(t.value.rooms[kind], { n }); };

    /** سبب تعذّر النقل، أو isFree. */
    const checkMove = (lesson, day, start) => {
      if (lesson.size === 2 && start % NOON === NOON - 1) return { key: 'split' };
      const others = lessons.filter(x => x !== lesson);
      const inWay = others.find(x => overlaps(x, day, start, lesson.size));
      if (inWay) return { key: 'class', subject: inWay.subject };
      if (others.some(x => x.day === day && x.subject === lesson.subject)) return { key: 'sameDay', subject: lesson.subject };
      const taken = busy.find(x => [lesson.subject, lesson.room].includes(x.owner) && overlaps(x, day, start, lesson.size));
      if (!taken) return { isFree: true };
      return { key: taken.owner === lesson.subject ? 'teacher' : 'room', cls: taken.cls, room: lesson.room };
    };
    const cellAt = (day, start) => {
      const lesson = lessons.find(x => x.day === day && x.start === start);
      const check = !lesson && selected.value ? checkMove(selected.value, day, start) : null;
      return { key: `${day}-${start}`, day, start, lesson, check, size: lesson?.size ?? 1,
        classes: { pm: start === NOON, 'is-pair': lesson?.size === 2, 'is-selected': !!lesson && lesson.id === selectedId.value, 'is-free': check?.isFree, 'is-blocked': check && !check.isFree } };
    };
    const isCovered = (day, slot) => lessons.some(x => x.day === day && x.start < slot && slot < x.start + x.size);
    const cellsOf = pairs => pairs.filter(([day, slot]) => !isCovered(day, slot)).map(([day, slot]) => cellAt(day, slot));
    const rows = computed(() => [0, 1, 2, 3, 4, 5].map(day => cellsOf(HOURS.map((_, slot) => [day, slot]))));

    const half = ref(0);
    const shownDays = computed(() => [0, 1, 2].map(i => i + half.value * 3));
    const turnedRows = computed(() => HOURS.map((_, slot) => cellsOf(shownDays.value.map(day => [day, slot]))));

    const reasonOf = ({ key, subject, cls, room }) => fillIn(t.value.demo.reasons[key], { subject: t.value.subjects[subject], cls, room: room && roomName(room) });
    const whereOf = ({ day, start }) => ({ day: t.value.days[day], hour: HOURS[start] });
    const targetLabel = cell => fillIn(cell.check.isFree ? t.value.demo.freeAt : t.value.demo.blockedAt, { ...whereOf(cell), reason: cell.check.isFree ? '' : reasonOf(cell.check) });
    const statusText = computed(() => {
      const { kind, check, subject, at } = status.value;
      if (kind === 'blocked') return reasonOf(check);
      return fillIn(t.value.demo[kind], { subject: t.value.subjects[subject], ...(at && whereOf(at)) });
    });
    const select = lesson => {
      selectedId.value = selectedId.value === lesson.id ? null : lesson.id;
      status.value = selectedId.value === null ? { kind: 'start' } : { kind: 'chosen', subject: lesson.subject };
    };
    const place = ({ day, start, check }) => {
      if (!check.isFree) { status.value = { kind: 'blocked', check }; return; }
      const lesson = selected.value;
      Object.assign(lesson, { day, start });
      status.value = { kind: 'moved', subject: lesson.subject, at: { day, start } };
      selectedId.value = null;
    };

    const media = matchMedia(NARROW);
    const isNarrow = ref(media.matches);
    const isFilling = ref(true);
    onMounted(() => {
      media.addEventListener('change', event => { isNarrow.value = event.matches; });
      setTimeout(() => { isFilling.value = false; }, FILL_MS);
    });

    return { lang, t, logo, switchLanguage, hours: HOURS, rows, turnedRows, shownDays, half, selectedId, status, statusText, roomName, targetLabel, select, place, isNarrow, isFilling };
  },
}).mount('#app');
