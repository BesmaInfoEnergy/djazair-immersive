/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Monument, ARCharacter, ArtisanProduct, QuizQuestion, LanguageConfig, LanguageCode } from './types';

export const LANGUAGES: LanguageConfig[] = [
  { code: 'ar', name: 'Arabe', nativeName: 'العربية', dir: 'rtl' },
  { code: 'ber', name: 'Tamazight', nativeName: 'ⵜⴰⵎⴰⵣⵉⵖⵜ', dir: 'ltr' },
  { code: 'fr', name: 'Français', nativeName: 'Français', dir: 'ltr' },
  { code: 'en', name: 'Anglais', nativeName: 'English', dir: 'ltr' },
  { code: 'es', name: 'Espagnol', nativeName: 'Español', dir: 'ltr' },
  { code: 'de', name: 'Allemand', nativeName: 'Deutsch', dir: 'ltr' },
];

export const AR_CHARACTERS: ARCharacter[] = [
  {
    id: 'massinissa',
    name: 'Massinissa',
    title: {
      ar: 'أول ملك لنوميديا الموحدة',
      ber: 'ⴰⴳⵍⵍⵉⴷ ⴰⵎⵣⵡⴰⵔⵓ ⵏ ⵏⵓⵎⵉⴷⵢⴰ',
      fr: 'Premier Roi de la Numidie unifiée',
      en: 'First King of unified Numidia',
      es: 'Primer rey de la Numidia unificada',
      de: 'Erster König des vereinten Numidiens'
    },
    era: {
      ar: 'قرن ٣ قبل الميلاد',
      ber: 'ⵜⴰⵙⵓⵜ ⵜⵉⵙ 3 ⴷ.ⵄ',
      fr: 'IIIe siècle av. J.-C.',
      en: '3rd Century BC',
      es: 'Siglo III a.C.',
      de: '3. Jahrhundert v. Chr.'
    },
    narrationSpeech: {
      ar: 'مرحبًا بكم في نوميديا العظيمة. أنا الملك ماسينيسا. لقد وحدت هذه الأرض الشاسعة وبنيت دولة قوية مزدهرة زراعيًا وتجاريًا. أرحب بكم لاستكشاف مدننا التاريخية وقلاعنا الحصينة.',
      ber: 'Ansuf yiswen ɣer Numidya tameqqrant. Nekk d agellid Massinissa. Sgiddiɣ timura-agi, bniɣ tamurt iǧhden. ⴰⵏⵙⵓⴼ ⵢⵉⵙⵡⵏ ⵖⵔ ⵏⵓⵎⵉⴷⵢⴰ ⵜⴰⵎⵇⵇⵔⴰⵏⵜ.',
      fr: 'Soyez les bienvenus en Numidie. Je suis le roi Massinissa. J’ai unifié ces vastes terres et bâti un État fort, prospère sur le plan agricole et commercial. Je vous invite à explorer nos cités antiques et nos forteresses.',
      en: 'Welcome to Great Numidia. I am King Massinissa. I unified these vast lands and built a strong, agriculturally and commercially prosperous state. I invite you to explore our ancient cities and fortresses.',
      es: 'Bienvenidos a la Gran Numidia. Soy el rey Masinisa. Unifiqué estas vastas tierras y construí un estado fuerte, próspera en la agricultura y el comercio. Os invito a explorar nuestras antiguas ciudades and fortalezas.',
      de: 'Willkommen im Großen Numidien. Ich bin König Massinissa. Ich habe dieses weite Land vereint und einen starken, landwirtschaftlich und kommerziell blühenden Staat aufgebaut. Ich lade Sie ein, unsere antiken Städte und Festungen zu erkunden.'
    },
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150&h=150',
    imageUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'tinhinan',
    name: 'Tin Hinan',
    title: {
      ar: 'الملكة الأم للتوارق',
      ber: 'ⵜⴰⴳⵍⵍⵉⴷⵜ ⵜⵉⵏ ⵀⵉⵏⴰⵏ',
      fr: 'Reine Mère des Touaregs',
      en: 'Mother Queen of the Tuaregs',
      es: 'Reina Madre de los Tuaregs',
      de: 'Königinmutter der Tuareg'
    },
    era: {
      ar: 'القرن الرابع ميلادي',
      ber: 'ⵜⴰⵙⵓⵜ ⵜⵉⵙ 4 ⴷ.ⵎ',
      fr: 'IVe siècle apr. J.-C.',
      en: '4th Century AD',
      es: 'Siglo IV d.C.',
      de: '4. Jahrhundert n. Chr.'
    },
    narrationSpeech: {
      ar: 'أنا تين هينان، ملكة الهقار. جئت من بعيد لأستقر في هذه الواحات الساحرة في الصحراء الكبرى. شيدت حصني في أباليسا وعلمت شعبي أسرار البقاء والترحال وحب الحرية.',
      ber: 'Nekk d Tin Hinan, tagellidt n Hoggar. Useɣ-d si lebɛid ad zedɣeɣ deg tnezruft tameqqrant. ⵏⴻⴽⴽ ⴷ ⵜⵉⵏ ⵀⵉⵏⴰⵏ ⵜⴰⴳⵍⵍⵉⴷⵜ ⵏ ⵀⵓⴳⴳⴰⵔ.',
      fr: 'Je suis Tin Hinan, reine du Hoggar. Je suis venue de loin pour m’établir dans ces oasis enchanteresses du Sahara. J’ai érigé mon fort à Abalessa et enseigné à mon peuple la sagesse du désert et l’amour de la liberté.',
      en: 'I am Tin Hinan, Queen of the Hoggar. I came from afar to settle in these enchanting oases of the Sahara. I built my fort in Abalessa and taught my people the wisdom of the desert and the love of freedom.',
      es: 'Soy Tin Hinan, reina del Hoggar. Vine de lejos para establecerme en estos oasis encantados del Sahara. Erigí mi fuerte en Abalessa y enseñé a mi pueblo la sabiduría del desierto y el amor a la libertad.',
      de: 'Ich bin Tin Hinan, Königin des Hoggar. Ich kam von weit her, um mich in diesen zauberhaften Oasen der Sahara niederzulassen. Ich baute mein Fort in Abalessa und lehrte mein Volk die Weisheit der Wüste und die Liebe zur Freiheit.'
    },
    avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150&h=150',
    imageUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'jugurtha',
    name: 'Jugurtha',
    title: {
      ar: 'بطل المقاومة النوميدية',
      ber: 'ⵢⵓⴳⵓⵔⵜⵏ - ⴰⵎⴳⴰⵔⵓ ⵏ ⵏⵓⵎⵉⴷⵢⴰ',
      fr: 'Héros de la résistance numide',
      en: 'Numidian Resistance Hero',
      es: 'Héroe de la resistencia numida',
      de: 'Held des numidischen Widerstands'
    },
    era: {
      ar: 'القرن الثاني قبل الميلاد',
      ber: 'ⵜⴰⵙⵓⵜ ⵜⵉⵙ 2 ⴷ.ⵄ',
      fr: 'IIe siècle av. J.-C.',
      en: '2nd Century BC',
      es: 'Siglo II a.C.',
      de: '2. Jahrhundert v. Chr.'
    },
    narrationSpeech: {
      ar: 'أنا يوغورطة، حفيد ماسينيسا. واجهت الإمبراطورية الرومانية بكل شجاعة دفاعًا عن استقلال نوميديا. مقولتي الشهيرة لا تزال تدوي: "روما مدينة للبيع، وستهلك إذا وجدت مشتريًا!"',
      ber: 'Nekk d Yugurten, mmi-s n mmi-s n Massinissa. Nnuɣeɣ d tsardast n rrum i wakken ad d-fkeɣ tilelli n Numidya. ⵢⵓⴳⵓⵔⵜⵏ, ⴰⵎⴳⴰⵔⵓ ⵏ ⵏⵓⵎⵉⴷⵢⴰ.',
      fr: 'Je suis Jugurtha, petit-fils de Massinissa. J’ai défié la puissance de l’Empire romain pour préserver l’indépendance de la Numidie. Ma célèbre phrase résonne encore : "Rome, ville à vendre et condamnée à périr si elle trouve un acheteur !"',
      en: 'I am Jugurtha, grandson of Massinissa. I defied the might of the Roman Empire to defend the independence of Numidia. My famous quote still echoes: "Rome, a city for sale and doomed to perish if it finds a buyer!"',
      es: 'Soy Jugurtha, nieto de Masinisa. Desafié el poder del Imperio Romano para preservar la independencia de Numidia. Mi famosa frase aún resuena: "¡Roma, ciudad en venta y condenada a perecer si encuentra comprador!"',
      de: 'Ich bin Jugurtha, Enkel von Massinissa. Ich habe mich der Macht des Römischen Reiches widersetzt, um die Unabhängigkeit Numidiens zu verteidigen. Mein berühmter Satz hallt immer noch nach: "Rom, eine Stadt zum Verkauf und dem Untergang geweiht, wenn sie einen Käufer findet!"'
    },
    avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150&h=150',
    imageUrl: 'https://images.unsplash.com/photo-1552058544-f2b08422138a?auto=format&fit=crop&q=80&w=600'
  }
];

export const MONUMENTS: Monument[] = [
  {
    id: 'timgad',
    nameKey: 'timgad',
    name: {
      ar: 'تيمقاد الأثرية',
      ber: 'ⵜⵉⵎⴳⴰⴷ',
      fr: 'Timgad la Romaine',
      en: 'Timgad Roman City',
      es: 'Timgad la Romana',
      de: 'Timgad die Römerstadt'
    },
    region: {
      ar: 'باتنة، الأوراس',
      ber: 'ⵜⴰⵡִⵍⴰⵢⵜ ⵏ ⴱⴰⵜⵏⴰ',
      fr: 'Batna, Aurès',
      en: 'Batna, Aurès',
      es: 'Batna, Aurès',
      de: 'Batna, Aurès'
    },
    description: {
      ar: 'بومبي إفريقيا، مدينة رومانية عريقة محفوظة بدقة متناهية تحت شمس الأوراس الدافئة.',
      ber: 'Tamdat n timgad taqburt yellan deg tamurt n L’Aures. ⵜⵉⵎⴳⴰⴷ ⵜⴰⵇⴱⵓⵔⵜ.',
      fr: 'La Pompéi de l’Afrique, une cité antique romaine parfaitement préservée au cœur des montagnes de l’Aurès.',
      en: 'The Pompeii of Africa, a perfectly preserved ancient Roman city in the heart of the Aurès mountains.',
      es: 'La Pompeya de África, una ciudad romana antigua perfectamente conservada en el corazón de las montañas del Aurès.',
      de: 'Das Pompeji Afrikas, eine perfekt erhaltene antike römische Stadt im Herzen des Aurès-Gebirges.'
    },
    latitude: 35.4851,
    longitude: 6.4673,
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/2/24/Arch_of_Trajan_(Timgad).jpg',
    historyText: {
      ar: 'تأسست مدينة تيمقاد عام ١٠٠ ميلادي في عهد الإمبراطور ترايان كحصن عسكري متطور لحماية حدود نوميديا الجنوبية، وتتميز بمخططها الشبكي الفريد المشابه لرقعة الشطرنج والذي يعد علامة معمارية رومانية فارقة.',
      ber: 'Timgad tella-d deg usegwas n 100 sɣur ugelid Trajan. ⵜⵉⵎⴳⴰⴷ ⵜⴻⵍⵍⴰ-ⴷ ⴷⴻⴳ ⵓⵙⴻⴳⵡⴰⵙ 100.',
      fr: 'Fondée en l’an 100 de notre ère par l’empereur Trajan comme colonie militaire, Timgad est un chef-d’œuvre d’urbanisme avec son tracé orthogonal parfait (plan en damier) et son arc de triomphe monumental.',
      en: 'Founded in 100 AD by Emperor Trajan as a military colony, Timgad is an urban planning masterpiece with its perfect grid plan (chessboard layout) and its majestic triumphal arch.',
      es: 'Fundada en el año 100 d.C. por el emperador Trajano como colonia militar, Timgad es una obra maestra del urbanismo con su plano de cuadrícula perfecto y su arco de triunfo monumental.',
      de: 'Gegründet im Jahr 100 n. Chr. von Kaiser Trajan als Militärkolonie, ist Timgad ein Meisterwerk der Stadtplanung mit seinem perfekten Schachbrettgrundriss und seinem monumentalen Triumphbogen.'
    },
    arCharacterId: 'massinissa'
  },
  {
    id: 'casbah',
    nameKey: 'casbah',
    name: {
      ar: 'قصبة الجزائر العاصمة',
      ber: 'ⵜⴰⵇⵙⴱⴰⵜ ⵏ ⴷⵣⴰⵢⵔ',
      fr: 'La Casbah d’Alger',
      en: 'The Casbah of Algiers',
      es: 'La Casbah de Argel',
      de: 'Die Kasbah von Algier'
    },
    region: {
      ar: 'الجزائر العاصمة',
      ber: 'ⴷⵣايⵔ ⵜⴰⵎⴰⵏⴻⵖⵜ',
      fr: 'Alger la Blanche',
      en: 'Algiers the White',
      es: 'Argel la Blanca',
      de: 'Algier die Weiße'
    },
    description: {
      ar: 'متاهة ساحرة من الأزقة المتعرجة، البيوت البيضاء التقليدية، والمساجد العثمانية المطلة على البحر الأبيض المتوسط.',
      ber: 'Axxam n taqsebat taqburt tamaneɣt n ddzayer. ⵜⴰⵇⵙⴱⴰⵜ ⵏ ⴷⵣⴰⵢⵔ.',
      fr: 'Une magnifique médina historique dotée d’une architecture traditionnelle unique, de palais ottomans et de ruelles en escalier.',
      en: 'A magnificent historic medina with unique traditional architecture, Ottoman palaces, and staircased alleys overlooking the Mediterranean.',
      es: 'Una magnífica medina histórica con una arquitectura tradicional única, palacios otomanos y callejones con escaleras con vistas al Mediterráneo.',
      de: 'Eine wunderschöne historische Medina mit einzigartiger traditioneller Architektur, osmanischen Palästen und Treppengassen mit Blick auf das Mittelmeer.'
    },
    latitude: 36.7844,
    longitude: 3.0606,
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/9/9b/Casbah_algers_algeria.jpg',
    historyText: {
      ar: 'تعتبر القصبة نموذجًا استثنائيًا للمدن التاريخية الإسلامية ومثالاً فريدًا للعمارة العثمانية الممزوجة بالهوية المحلية. تم إدراجها ضمن قائمة التراث العالمي لليونسكو عام ١٩٩٢، وكانت معقلاً شامخًا لثورة التحرير المظفرة.',
      ber: 'Taqsebat n Dzayer tura deg Unesco asgwas n 1992. ⵜⴰⵇⵙⴱⴰⵜ ⵏ ⴷⵣⴰⵢⵔ ⵜⵓⵔⴰ ⴷⴻⴳ Unesco.',
      fr: 'La Casbah est un exemple exceptionnel de ville historique islamique et de style ottoman fusionné avec l’âme maghrébine. Inscrite à l’UNESCO en 1992, elle fut également un haut lieu de la bataille d’Alger pendant la révolution.',
      en: 'The Casbah is an outstanding example of a historic Islamic city and Ottoman style merged with the Maghrebi soul. Listed by UNESCO in 1992, it was also a vital stronghold during the Battle of Algiers.',
      es: 'La Casbah es un ejemplo excepcional de ciudad histórica islámica y estilo otomano fusionado con el alma magrebí. Declarada Patrimonio de la Humanidad por la UNESCO en 1992, fue también un baluarte crucial durante la Batalla de Argel.',
      de: 'Die Kasbah ist ein herausragendes Beispiel für eine historische islamische Stadt und den osmanischen Stil, der mit der maghrebinischen Seele verschmolzen ist. 1992 von der UNESCO als Weltkulturerbe anerkannt, war sie auch eine wichtige Bastion während der Schlacht von Algier.'
    },
    arCharacterId: 'jugurtha'
  },
  {
    id: 'tassili',
    nameKey: 'tassili',
    name: {
      ar: 'طاسيلي ناجر',
      ber: 'ⵜⴰⵙⵉⵍⵉ ⵏ ⴰⵊⵊⵔ',
      fr: 'Tassili n’Ajjer',
      en: 'Tassili n’Ajjer Desert',
      es: 'Tassili n’Ajjer',
      de: 'Tassili n’Ajjer Wüste'
    },
    region: {
      ar: 'إليزي وجانت، الصحراء الكبرى',
      ber: 'ⵊⴰⵏⴻⵜ / ⵉⵍⵉⵣⵉ',
      fr: 'Djanet, Grand Sud',
      en: 'Djanet, Great Sahara',
      es: 'Djanet, Gran Sahara',
      de: 'Djanet, Große Sahara'
    },
    description: {
      ar: 'أكبر متحف مفتوح للرسومات الصخرية في العالم، يروي قصة حضارات ما قبل التاريخ وسط غابات حجرية عجيبة.',
      ber: 'Amexqoq ameqqran n tfekta n zik deg ddunit. ⵜⴰⵙⵉⵍⵉ ⵏ ⴰⵊⵊⵔ.',
      fr: 'Le plus grand musée d’art préhistorique à ciel ouvert au monde, abritant plus de 15 000 gravures et peintures rupestres.',
      en: 'The largest open-air museum of prehistoric rock art in the world, featuring more than 15,000 engravings and cave paintings.',
      es: 'El museo al aire libre de arte prehistórico más grande del mundo, que alberga más de 15.000 grabados y pinturas rupestres.',
      de: 'Das größte Freiluftmuseum für prähistorische Felsbildkunst der Welt mit mehr als 15.000 Gravuren und Höhlenmalereien.'
    },
    latitude: 24.8672,
    longitude: 9.4831,
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/f/fd/Tassili_Desert_Algeria.jpg',
    historyText: {
      ar: 'يحتضن الطاسيلي نقوشًا صخرية تعود لأكثر من ١٠ آلاف سنة ق.م، تصور حياة الإنسان عندما كانت الصحراء واحة غناء مليئة بالحيوانات كالأبقار والزرافات. يمثل هذا الموقع إرثًا إنسانيًا مذهلاً يعكس التغير المناخي والبيئي.',
      ber: 'Tassili n Ajjer yesɛa leqdic n zik n 10 000 isegwasen. ⵜⴰⵙⵉⵍⵉ ⵏ ⴰⵊⵊⵔ ⵢⴻⵙⵄⴰ 10 000 ⵉⵙⴻⴳⵡⴰⵙⴻⵏ.',
      fr: 'Le parc du Tassili témoigne de l’occupation humaine depuis le Néolithique. Ses célèbres fresques (comme les "Dieux Martiens" ou la faune sauvage) illustrent l’époque où le Sahara était verdoyant et fertile.',
      en: 'The Tassili park testifies to human occupation since the Neolithic. Its famous frescoes (such as the "Martian Gods" or wild fauna) illustrate the era when the Sahara was green, fertile, and teeming with life.',
      es: 'El parque del Tassili atestigua la ocupación humana desde el Neolítico. Sus famosos frescos (como los "Dioses Marcianos" o la fauna salvaje) ilustran la época en que el Sahara era verde, fértil y lleno de vida.',
      de: 'Der Tassili-Nationalpark zeugt von der menschlichen Besiedlung seit dem Neolithikum. Seine berühmten Fresken (wie die "Marsgötter" oder die Tierwelt) veranschaulichen die Ära, als die Sahara grün, fruchtbar und voller Leben war.'
    },
    arCharacterId: 'tinhinan'
  },
  {
    id: 'djemila',
    nameKey: 'djemila',
    name: {
      ar: 'جميلة الأثرية',
      ber: 'ⵊⵎⵉⵍⴰ',
      fr: 'Djemila la Romaine',
      en: 'Djemila Roman Ruins',
      es: 'Djemila la Romana',
      de: 'Djemila römische Ruinen'
    },
    region: {
      ar: 'سطيف، الهضاب العليا',
      ber: 'ⵙⵜⵉⴼ',
      fr: 'Sétif, Hauts Plateaux',
      en: 'Sétif, High Plateaus',
      es: 'Sétif, Mesetas Altas',
      de: 'Sétif, Hochebene'
    },
    description: {
      ar: 'كويكول الأثرية، مدينة رومانية مذهلة محفوظة بشكل ممتاز في مرتفعات سطيف الجميلة.',
      ber: 'Tamdat n djemila deg udrar n Setif. ⵊⵎⵉⵍⴰ.',
      fr: 'L’antique Cuicul, une merveille de cité romaine de montagne, préservée de façon spectaculaire à Sétif.',
      en: 'Ancient Cuicul, a spectacular mountain Roman city, wonderfully preserved in Sétif.',
      es: 'La antigua Cuicul, una espectacular ciudad romana de montaña, maravillosamente conservada en Sétif.',
      de: 'Das antike Cuicul, eine spektakuläre römische Bergstadt, die in Sétif wunderbar erhalten geblieben ist.'
    },
    latitude: 36.3184,
    longitude: 5.7358,
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/e/e6/Algerie_Djemila_09.jpg',
    historyText: {
      ar: 'تأسست كويكول في القرن الأول الميلادي في عهد الإمبراطور نيرفا. تتميز بساحتها العامة الفخمة ومعبدها المكرس لعائلة سيفروس ومسرحها المنحوت في الجبل، وهي مصنفة تراثاً عالمياً لليونسكو منذ عام ١٩٨٢.',
      ber: 'ⵊⵎⵉⵍⴰ ⵜⴻⵍⵍⴰ-ⴷ ⴷⴻⴳ ⵓⵙⴻⴳⵡⴰⵙ 96. Djemila d tamezzuɣt taqburt.',
      fr: 'Cuicul (Djemila) a été fondée à la fin du Ier siècle sous l’empereur Nerva. Elle possède un forum exceptionnel, un temple septimien majestueux, et un grand théâtre romain. Elle est inscrite au patrimoine de l’UNESCO depuis 1982.',
      en: 'Cuicul (Djemila) was founded in the late 1st century under Emperor Nerva. It features an exceptional forum, a majestic Severan temple, and a grand theatre. It has been a UNESCO World Heritage site since 1982.',
      es: 'Cuicul (Djemila) fue fundada a finales del siglo I bajo el emperador Nerva. Cuenta con un foro excepcional, un templo severo majestuoso y un gran teatro. Es Patrimonio de la Humanidad por la UNESCO desde 1982.',
      de: 'Cuicul (Djemila) wurde Ende des 1. Jahrhunderts unter Kaiser Nerva gegründet. Sie verfügt über ein außergewöhnliches Forum, einen majestätischen septimischen Tempel und ein großes römisches Theater. Seit 1982 gehört sie zum UNESCO-Weltkulturerbe.'
    },
    arCharacterId: 'massinissa'
  },
  {
    id: 'tipaza',
    nameKey: 'tipaza',
    name: {
      ar: 'تيبازة الأثرية',
      ber: 'ⵜⵉⵒⴰⵣⴰ',
      fr: 'Tipaza la Romaine',
      en: 'Tipaza Roman Coast',
      es: 'Tipaza la Romana',
      de: 'Tipaza die Römerruinen'
    },
    region: {
      ar: 'تيبازة، الساحل الغربي',
      ber: 'ⵜⵉⵒⴰⵣⴰ',
      fr: 'Tipaza, Côte Ouest',
      en: 'Tipaza, West Coast',
      es: 'Tipaza, Costa Oeste',
      de: 'Tipaza, Westküste'
    },
    description: {
      ar: 'مجموعة مذهلة من الآثار الفينيقية والرومانية المطلة مباشرة على مياه البحر الأبيض المتوسط الفيروزية.',
      ber: 'Tipaza taqburt yellan zdat n lebḥer. ⵜⵉⵒⴰⵣⴰ.',
      fr: 'Un site archéologique exceptionnel alliant ruines phéniciennes et romaines au bord d’une mer turquoise.',
      en: 'An exceptional archaeological site combining Phoenician and Roman ruins on the edge of the turquoise Mediterranean Sea.',
      es: 'Un sitio arqueológico excepcional que combina ruinas fenicias y romanas al borde del mar turquesa.',
      de: 'Eine außergewöhnliche archäologische Stätte, die phénizische und römische Ruinen am Rande des türkisfarbenen Meeres verbindet.'
    },
    latitude: 36.5942,
    longitude: 2.4430,
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/e/e1/Theater_von_Tipaza_06.jpg',
    historyText: {
      ar: 'تأسست تيبازة كمركز تجاري فينيقي قديم قبل أن تتحول إلى مستعمرة رومانية مزدهرة في عهد الإمبراطور كلاوديوس. يضم الموقع كنيسة بازيليكا كبرى ومسرحًا ومقبرة بونيقية، بالإضافة إلى الضريح الملكي الموريتاني القريب. ألهمت جماليات الموقع الكاتب الشهير ألبير كامو في مقالاته.',
      ber: 'Tipaza tella-d d adeg n wezger n zik sɣur ifiniqiyen d rrum. ⵜⵉⵒⴰⵣⴰ.',
      fr: 'Ancien comptoir punique, Tipaza est devenue une colonie romaine majeure sous l’empereur Claude. Le site abrite de somptueux vestiges (théâtre, basiliques paléochrétiennes, remparts) face au mont Chenoua, célébrés par Albert Camus.',
      en: 'An ancient Punic trading post, Tipaza became a major Roman colony under Emperor Claudius. The site houses sumptuous ruins (theatre, early Christian basilicas, defensive walls) facing Mount Chenoua, beautifully celebrated by Albert Camus.',
      es: 'Antiguo puesto comercial púnico, Tipaza se convirtió en una importante colonia romana bajo el emperador Claudio. El sitio alberga suntuosas ruinas (teatro, basílicas paleocristianas, murallas) frente al monte Chenoua, celebrado por Albert Camus.',
      de: 'Tipaza, ein ehemaliger punischer Handelsposten, wurde unter Kaiser Claudius zu einer bedeutenden römischen Kolonie. Die Stätte beherbergt prächtige Ruinen (Theater, frühchristliche Basiliken, Stadtmauern) gegenüber dem Berg Chenoua, die von Albert Camus gefeiert wurden.'
    },
    arCharacterId: 'jugurtha'
  },
  {
    id: 'hippo_regius',
    nameKey: 'hippo_regius',
    name: {
      ar: 'هيبون الأثرية (عنابة)',
      ber: 'ⵀⵉⵒⵓ ⵔⴻⴳⵉⵓⵙ',
      fr: 'Hippo Regius (Hippone)',
      en: 'Hippo Regius Archaeological Site',
      es: 'Hippo Regius (Hipona)',
      de: 'Hippo Regius (Hippone)'
    },
    region: {
      ar: 'عنابة، الشرق الجزائري',
      ber: 'ⵄⴻⵏⵏⴰﺒⴰ',
      fr: 'Annaba, Côte Est',
      en: 'Annaba, East Coast',
      es: 'Annaba, Costa Este',
      de: 'Annaba, Ostküste'
    },
    description: {
      ar: 'المدينة التاريخية الفينيقية والرومانية الشاهدة على حياة القديس أوغسطينوس وموزاييك هيبون الرائعة.',
      ber: 'Annaba taqburt n Hippo Regius zdat n lebḥer. ⵀⵉⵒⵓ.',
      fr: 'Une cité antique punique puis romaine majeure, célèbre pour avoir été le siège épiscopal de Saint Augustin et pour ses mosaïques splendides.',
      en: 'A major ancient Punic then Roman city, famous for being the episcopal see of Saint Augustine and for its splendid mosaics.',
      es: 'Una importante ciudad antigua púnica y luego romana, famosa por haber sido la sede episcopal de San Agustín y por sus espléndidos mosaicos.',
      de: 'Eine bedeutende antike punische und spätere römische Stadt, berühmt als Bischofssitz von Augustinus und für ihre prächtigen Mosaike.'
    },
    latitude: 36.8821,
    longitude: 7.7479,
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/d/d6/Hippo_Regius_Algeria.jpg',
    historyText: {
      ar: 'كانت هيبون (هيبو ريجيوس) عاصمة نوميدية هامة قبل أن تصبح مدينة رومانية مزدهرة. تشتهر بكونها المدينة التي عاش وكتب فيها الفيلسوف واللاهوتي الشهير القديس أوغسطينوس حتى وفاته عام ٤٣٠ ميلادي. يضم متحف هيبون واحدة من أكبر مجموعات الفسيفساء الرومانية في إفريقيا.',
      ber: 'Hippo Regius d adeg n uselmed n Saint Augustin zik. ⵀⵉⵒⵓ ⵔⴻⴳⵉⵓⵙ.',
      fr: 'Hippo Regius fut une importante cité numide avant d’être romanisée. Elle est universellement célèbre grâce à saint Augustin, théologien et philosophe majeur du christianisme primitif, qui y fut évêque. Ses thermes, son forum et sa basilique témoignent de sa grandeur passée.',
      en: 'Hippo Regius was an important Numidian city before being Romanized. It is universally famous thanks to Saint Augustine, a major theologian and philosopher of early Christianity, who served as bishop here. Its baths, forum, and basilica bear witness to its past grandeur.',
      es: 'Hippo Regius fue una importante ciudad númida antes de ser romanizada. Es universalmente famosa gracias a San Agustín, importante teólogo y filósofo del cristianismo primitif, que fue obispo aquí. Sus termas, foro y basílica atestiguan su grandeza pasada.',
      de: 'Hippo Regius war eine wichtige numidische Stadt, bevor sie romanisiert wurde. Sie ist weltweit bekannt durch den Heiligen Augustinus, einen bedeutenden Theologen und Philosophen des frühen Christentums, der hier Bischof war. Seine Thermen, das Forum und die Basilika zeugen von der einstigen Größe.'
    },
    arCharacterId: 'massinissa'
  }
];

export const ARTISAN_PRODUCTS: ArtisanProduct[] = [
  {
    id: 'poterie_kabyle',
    title: {
      ar: 'مزهرية فخار قبائلي تقليدي',
      ber: 'Afeqquj n tqiḍet taqbaylit',
      fr: 'Vase en poterie traditionnelle de Kabylie',
      en: 'Traditional Kabyle Ceramic Vase',
      es: 'Jarrón de cerámica tradicional de Cabilia',
      de: 'Traditionelle kabylische Keramikvase'
    },
    artisanName: 'Arezki Ait-Ouarab',
    wilaya: 'Tizi Ouzou',
    priceDZD: 4500,
    imageUrl: 'https://images.unsplash.com/photo-1612196808214-b8e1d6145a8c?auto=format&fit=crop&q=80&w=400',
    description: {
      ar: 'صنع يدويًا من الطين الطبيعي ومزين برموز هندسية بربرية تروي قصص الأجداد والهوية الأمازيغية.',
      ber: 'Yexdem s ufus seg tqiḍet tamezwarut s rrusum n tmaziɣt. ⵢⴻⵅⴷⴻⵎ ⵙ ⵓⴼⵓⵙ ⵙⴻⴳ ⵜⵇⵉⴹⴻⵜ.',
      fr: 'Façonné à la main avec de l’argile naturelle locale et peint avec des pigments minéraux. Orné de motifs géométriques berbères ancestraux.',
      en: 'Handcrafted from local natural clay and painted with mineral pigments. Decorated with ancestral Berber geometric motifs.',
      es: 'Elaborado a mano con arcilla natural local y pintado con pigmentos minerales. Decorado con motivos geométricos bereberes ancestrales.',
      de: 'Handgefertigt aus lokalem Naturton und bemalt mit Mineralpigmenten. Verziert mit alten geometrischen Berbermotiven.'
    }
  },
  {
    id: 'tapis_gardaia',
    title: {
      ar: 'سجاد مزابي منسوج يدويًا',
      ber: 'Abeṛnus / Tapis n tɣerdayt',
      fr: 'Tapis traditionnel du M’zab (Ghardaïa)',
      en: 'Handwoven Mozabite Sahara Rug',
      es: 'Alfombra tradicional del M’zab (Ghardaïa)',
      de: 'Handgewebter mozabitischer Sahara-Teppich'
    },
    artisanName: 'Lalla Fatima',
    wilaya: 'Ghardaïa',
    priceDZD: 28000,
    imageUrl: 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&q=80&w=400',
    description: {
      ar: 'سجاد فاخر من الصوف الخالص منسوج يدويًا بنقوش وخطوط هندسية فريدة تعكس تراث وادي مزاب الشامخ.',
      ber: 'Tapis n tḍuft n Ghardaia yexdem s ufus. ⵜⴰⵒⵉⵙ ⵏ ⵜⴹⵓⴼⵜ ⵏ ⵖⴰⵔⴷⴰⵢⴰ.',
      fr: 'Tapis d’art tissé à la main avec de la laine pure de brebis, reprenant les symboles architecturaux et spirituels de la vallée du M’zab.',
      en: 'Art rug handwoven with pure sheep wool, reproducing the architectural and spiritual symbols of the M’zab valley.',
      es: 'Alfombra artística tejida a mano con pura lana de oveja, reproduciendo los símbolos arquitectónicos y espirituales del valle del M’zab.',
      de: 'Kunstvoller Teppich, handgewebt aus reiner Schafwolle, der die architektonischen und spirituellen Symbole des M’zab-Tals wiedergibt.'
    }
  },
  {
    id: 'dinanderie_constantine',
    title: {
      ar: 'صينية نحاس قسنطيني منقوشة',
      ber: 'Ssenya n nnas n Qsentina',
      fr: 'Plateau en cuivre ciselé de Constantine',
      en: 'Hand-engraved Copper Tray from Constantine',
      es: 'Bandeja de cobre cincelada de Constantina',
      de: 'Handgraviertes Kupfertablett aus Constantine'
    },
    artisanName: 'Amine El-Constantini',
    wilaya: 'Constantine',
    priceDZD: 12500,
    imageUrl: 'https://images.unsplash.com/photo-1618220179428-22790b461013?auto=format&fit=crop&q=80&w=400',
    description: {
      ar: 'نحاس أحمر خالص منقوش يدويًا بدقة متناهية بزخارف عربية أندلسية أصيلة، تحفة فنية لتزيين مجلسكم.',
      ber: 'Ssenya n nnas n Constantine. ⵙⵙⴻⵏⵢⴰ ⵏ ⵏⵏⴰⵙ ⵏ ⵇⵙⴻⵏⵜⵉⵏⴰ.',
      fr: 'Ciselé à la main à Constantine selon des techniques d’art andalou séculaires. Idéal pour servir le thé ou décorer de façon raffinée.',
      en: 'Hand-engraved in Constantine using secular Andalusian art techniques. Ideal for serving mint tea or as an elegant centerpiece.',
      es: 'Cincelado a mano en Constantina utilizando técnicas de arte andalusí seculares. Ideal para servir té de menta o como pieza de decoración refinada.',
      de: 'In Constantine nach jahrhundertealten andalusischen Kunsttechniken handgraviert. Ideal zum Servieren von Minztee oder als elegantes Prachtstück.'
    }
  }
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q1',
    monumentId: 'timgad',
    question: {
      ar: 'أي إمبراطور روماني أمر بتأسيس مدينة تيمقاد في عام ١٠٠ ميلادي؟',
      ber: 'Anwa agellid n Rrum i d-yefkan l’amr ad bnun Timgad?',
      fr: 'Quel empereur romain a ordonné la fondation de Timgad en l’an 100?',
      en: 'Which Roman emperor ordered the founding of Timgad in 100 AD?',
      es: '¿Qué emperador romano ordenó la fundación de Timgad en el año 100 d.C.?',
      de: 'Welcher römische Kaiser ordnete die Gründung von Timgad im Jahr 100 n. Chr. an?'
    },
    options: {
      ar: ['جوليوس قيصر', 'ترايان (ترايانو)', 'أغسطس', 'نيرون'],
      ber: ['Julius Caesar', 'Trajan', 'Augustus', 'Nero'],
      fr: ['Jules César', 'Trajan', 'Auguste', 'Néron'],
      en: ['Julius Caesar', 'Trajan', 'Augustus', 'Nero'],
      es: ['Julio César', 'Trajano', 'Augusto', 'Nerón'],
      de: ['Julius Cäsar', 'Trajan', 'Augustus', 'Nero']
    },
    correctIndex: 1,
    explanation: {
      ar: 'أسس الإمبراطور ترايان تيمقاد كحصن عسكري لقدامى المحاربين، ووهبها تخطيطاً شبكياً فريداً.',
      ber: 'Agellid Trajan i bnan Timgad deg usegwas n 100. ⵜⵔⴰⵊⴰⵏ.',
      fr: 'L’empereur Trajan a fondé Timgad comme colonie militaire pour les vétérans de ses légions, d’où son tracé militaire parfait.',
      en: 'Emperor Trajan founded Timgad as a military colony for his legion veterans, which is why it features a perfect military grid plan.',
      es: 'El emperador Trajano fundó Timgad como colonia militar para los veteranos de sus legiones, por lo que presenta un plano de cuadrícula perfecto.',
      de: 'Kaiser Trajan gründete Timgad als Militärkolonie für seine Legionsveteranen, weshalb es einen perfekten militärischen Rastergrundriss aufweist.'
    }
  },
  {
    id: 'q2',
    monumentId: 'casbah',
    question: {
      ar: 'في أي سنة أدرجت اليونسكو قصبة الجزائر العاصمة كإرث عالمي إنساني؟',
      ber: 'Deg ayen n usegwas i tebda Taqsebat deg Unesco?',
      fr: 'En quelle année la Casbah d’Alger a-t-elle été inscrite au patrimoine mondial de l’UNESCO?',
      en: 'In which year was the Casbah of Algiers inscribed as a UNESCO World Heritage site?',
      es: '¿En qué año fue declarada la Casbah de Argel Patrimonio de la Humanidad por la UNESCO?',
      de: 'In welchem Jahr wurde die Kasbah von Algier in die Liste des UNESCO-Weltkulturerbes aufgenommen?'
    },
    options: {
      ar: ['١٩٥٤', '١٩٦٢', '١٩٩٢', '٢٠٠١'],
      ber: ['1954', '1962', '1992', '2001'],
      fr: ['1954', '1962', '1992', '2001'],
      en: ['1954', '1962', '1992', '2001'],
      es: ['1954', '1962', '1992', '2001'],
      de: ['1954', '1962', '1992', '2001']
    },
    correctIndex: 2,
    explanation: {
      ar: 'تم إدراج قصبة الجزائر في قائمة التراث العالمي لليونسكو عام ١٩٩٢ نظرًا لهندستها المعمارية العثمانية الأصيلة.',
      ber: 'Taqsebat tura deg Unesco asgwas n 1992. 1992.',
      fr: 'La Casbah d’Alger a été classée au patrimoine mondial de l’UNESCO en 1992 en raison de sa valeur architecturale et culturelle exceptionnelle.',
      en: 'The Casbah of Algiers was classified as a UNESCO World Heritage site in 1992 because of its outstanding architectural and cultural value.',
      es: 'La Casbah de Argel fue clasificada como Patrimonio de la Humanidad por la UNESCO en 1992 debido a su excepcional valor arquitectónico y cultural.',
      de: 'Die Kasbah von Algier wurde 1992 aufgrund ihres außergewöhnlichen architektonischen und kulturellen Wertes als UNESCO-Weltkulturerbe eingestuft.'
    }
  },
  {
    id: 'q3',
    monumentId: 'tassili',
    question: {
      ar: 'ما الذي يمثله غنى نقوش طاسيلي ناجر الصخرية في الصحراء الكبرى؟',
      ber: 'D acu i d-ttmalen tifeqta n Tassili?',
      fr: 'Que racontent principalement les plus anciennes peintures rupestres du Tassili n’Ajjer?',
      en: 'What do the oldest rock paintings of Tassili n’Ajjer primarily depict?',
      es: '¿Qué representan principalmente las pinturas rupestres más antiguas de Tassili n’Ajjer?',
      de: 'Was stellen die ältesten Felsmalereien von Tassili n’Ajjer hauptsächlich dar?'
    },
    options: {
      ar: ['المعارك الفضائية', 'حياة خضراء مليئة بالأنهار والحيوانات البرية', 'رحلات التجارة البحرية', 'معادلات رياضية قديمة'],
      ber: ['Des visites d’extraterrestres', 'Une époque verdoyante avec des lacs, des rivières et de grands animaux', 'Des flottes de navires', 'Des formules d’alchimie'],
      fr: ['Des visites d’extraterrestres', 'Une époque verdoyante avec des lacs, des rivières et de grands animaux', 'Des flottes de navires', 'Des formules d’alchimie'],
      en: ['Alien visitations', 'A green, fertile period with lakes, rivers, and large savanna animals', 'Maritime shipping fleets', 'Ancient alchemical formulas'],
      es: ['Visitas de extraterrestres', 'Una época verde y fértil con lagos, ríos y grandes animaux de sabana', 'Flotas de barcos marítimos', 'Antiguas fórmulas de alquimia'],
      de: ['Besuche von Außerirdischen', 'Eine grüne, fruchtbare Periode mit Seen, Flüssen und großen Savannentieren', 'Seeschifffahrtsflotten', 'Alte alchemistische Formeln']
    },
    correctIndex: 1,
    explanation: {
      ar: 'تمثل هذه الرسوم فترة كانت فيها الصحراء الكبرى أرضاً خضراء خصبة بها بحيرات وأنهار وحيوانات كالفيلة والزرافات.',
      ber: 'Tassili n Ajjer tella d tamezzuɣt yesɛan aman d lmal. ⵜⴰسىلِ ⵏ ⴰⵊⵊⵔ.',
      fr: 'Ces peintures prouvent que le Sahara était jadis une savane humide et peuplée de girafes, de rhinocéros, d’hippopotames et de troupeaux de bœufs.',
      en: 'These paintings prove that the Sahara was once a humid savanna populated by giraffes, rhinoceroses, hippopotamuses, and cattle herds.',
      es: 'Estas pinturas demuestran que el Sahara fue una vez una sabana húmeda poblada por jirafas, rinocerontes, hipopótamos y manadas de ganado.',
      de: 'Diese Gemälde beweisen, dass die Sahara einst eine feuchte Savanne war, die von Giraffen, Nashörnern, Flusspferden und Rinderherden bevölkert war.'
    }
  },
  {
    id: 'q4',
    monumentId: 'djemila',
    question: {
      ar: 'ما هو الاسم الروماني القديم لمدينة جميلة الأثرية؟',
      ber: 'D acu i d isem aqbur n Djemila?',
      fr: 'Quel était l’ancien nom romain de la ville antique de Djemila ?',
      en: 'What was the ancient Roman name of the historic city of Djemila?',
      es: '¿Cuál era el antiguo nombre romano de la ciudad histórica de Djemila?',
      de: 'Wie lautete der alte römische Name der historischen Stadt Djemila?'
    },
    options: {
      ar: ['كويكول', 'تيمقاد', 'سيرتا', 'تيبازة'],
      ber: ['Cuicul', 'Timgad', 'Cirta', 'Tipasa'],
      fr: ['Cuicul', 'Timgad', 'Cirta', 'Tipasa'],
      en: ['Cuicul', 'Timgad', 'Cirta', 'Tipasa'],
      es: ['Cuicul', 'Timgad', 'Cirta', 'Tipasa'],
      de: ['Cuicul', 'Timgad', 'Cirta', 'Tipasa']
    },
    correctIndex: 0,
    explanation: {
      ar: 'عرفت جميلة في العهد الروماني باسم كويكول، وهو اسم بربري محلي تم إلحاقه باللغة اللاتينية.',
      ber: 'Isem n Cuicul i d-yefkan isem n Djemila zik. ⴽⵓⵢⴽⵓⵍ.',
      fr: 'Djemila s’appelait Cuicul à l’époque romaine, un nom d’origine berbère latinisé par la suite.',
      en: 'Djemila was known as Cuicul during the Roman era, a name of Berber origin that was later Latinized.',
      es: 'Djemila era conocida como Cuicul durante la época romana, un nombre de origen bereber que más tarde fue latinizado.',
      de: 'Djemila war in der Römerzeit als Cuicul bekannt, ein Name berberischen Ursprungs, der später latinisiert wurde.'
    }
  }
];

export const DICTIONARY: { [key: string]: { [key in LanguageCode]: string } } = {
  appName: {
    ar: 'جزائر إيمرسيف',
    ber: 'ⴷⵣⴰⵢⵔ ⵉⵎⵎⴻⵔⵙⵉⴼ',
    fr: 'Djazair Immersive',
    en: 'Djazair Immersive',
    es: 'Djazair Immersive',
    de: 'Djazair Immersive'
  },
  slogan: {
    ar: 'اكتشف الجزائر بالذكاء الاصطناعي والواقع المعزز',
    ber: 'ⵜⴰⵡⵉⵍⴰ ⵏ ⴷⵣⴰⵢⵔ s IA ⴷ AR',
    fr: 'Découvrez l’Algérie par l’IA et la Réalité Augmentée',
    en: 'Explore Algeria through AI and Augmented Reality',
    es: 'Explore Argelia a través de la IA y la Realidad Aumentada',
    de: 'Entdecken Sie Algerien mit KI und Augmented Reality'
  },
  guideTab: {
    ar: 'المرشد ساكن',
    ber: 'Sakin Guide',
    fr: 'Guide Sakin',
    en: 'Sakin Guide',
    es: 'Guía Sakin',
    de: 'Sakin Guide'
  },
  arTab: {
    ar: 'الواقع المعزز 3D',
    ber: 'RA 3D',
    fr: 'Réalité Augmentée 3D',
    en: 'Augmented Reality 3D',
    es: 'Realidad Aumentada 3D',
    de: 'Augmented Reality 3D'
  },
  itineraryTab: {
    ar: 'خطوط الرحلات',
    ber: 'Ibriden n lfeṛḥ',
    fr: 'Itinéraires',
    en: 'Itineraries',
    es: 'Itinerarios',
    de: 'Routen'
  },
  journalTab: {
    ar: 'دفتر السفر',
    ber: 'Tazmamt n usafet',
    fr: 'Carnet de voyage',
    en: 'Travel Journal',
    es: 'Carnet de viaje',
    de: 'Reisetagebuch'
  },
  marketplaceTab: {
    ar: 'خدمات واكتشافات',
    ber: 'Imahalan d usenfu',
    fr: 'Services & Découvertes',
    en: 'Services & Discoveries',
    es: 'Servicios y Descubrimientos',
    de: 'Services & Entdeckungen'
  },
  gamificationTab: {
    ar: 'تحدي المعرفة',
    ber: 'Urar n tmusni',
    fr: 'Quiz & Défis',
    en: 'Quiz & Challenges',
    es: 'Quiz y Desafíos',
    de: 'Quiz & Herausforderungen'
  },
  welcomeMessage: {
    ar: 'مرحبًا بك في الجزائر الأبية! أنا مرشدك الذكي "ساكن". إسألني أي سؤال عن معالم الجزائر، تاريخها، فنادقها أو ثقافتها العريقة وسأجيبك فورًا.',
    ber: 'Ansuf yiswen! Nekk d Sakin, amɛawen nwen n usafet deg Dzayer. ⴰⵏⵙⵓⴼ ⵢⵉⵙⵡⵏ!',
    fr: 'Bienvenue en Algérie ! Je suis votre guide intelligent "Sakin". Posez-moi des questions sur le patrimoine, les circuits ou l’histoire algérienne, je vous répondrai dans votre langue.',
    en: 'Welcome to beautiful Algeria! I am "Sakin", your intelligent guide. Ask me anything about Algerian heritage, itineraries, or history, and I will reply in your language.',
    es: '¡Bienvenidos a Argelia! Soy su guía inteligente "Sakin". Pregúnteme lo que desee sobre el patrimoine, los itinerarios o la historia de Argelia, y le responderé en su idioma.',
    de: 'Willkommen im wunderschönen Algerien! Ich bin "Sakin", Ihr intelligenter Begleiter. Fragen Sie mich alles über das algerische Erbe, Reiserouten oder Geschichte, und ich werde Ihnen in Ihrer Sprache antworten.'
  },
  placeholderChat: {
    ar: 'اكتب سؤالك هنا عن الجزائر...',
    ber: 'Aru dagi asteqsi inek...',
    fr: 'Écrivez votre question sur l’Algérie...',
    en: 'Ask a question about Algeria...',
    es: 'Escriba su pregunta sobre Argelia...',
    de: 'Stellen Sie eine Frage zu Algerien...'
  },
  voiceActive: {
    ar: 'جاري الاستماع... تكلم الآن',
    ber: 'Ssel tura...',
    fr: 'Écoute active... Parlez maintenant',
    en: 'Listening... Speak now',
    es: 'Escuchando... Hable ahora',
    de: 'Aktiv zuhören... Sprechen Sie jetzt'
  },
  generateItineraryBtn: {
    ar: 'توليد خطة سفر بالذكاء الاصطناعي',
    ber: 'Aru ibriden n usafet',
    fr: 'Générer un itinéraire par l’IA',
    en: 'Generate AI Itinerary',
    es: 'Generar Itinerario con IA',
    de: 'KI-Reiseroute generieren'
  }
};
