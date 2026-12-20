// Catalog content for the demo clinic: extra doctors, services, articles and FAQs.
// Used by demo-data.js. Prices are in so'm here; the script converts catalog prices to tiyin.

const photo = (id) => `/site/photo-${id}-960.webp`;

const SERVICES = [
  {
    id: 'srv-braces-adjust', slug: 'breket-korreksiyasi', category: 'ORTHODONTICS', durationMinutes: 30, from: 250000, to: 350000, sortOrder: 8,
    nameUz: 'Breket korreksiyasi', nameRu: 'Коррекция брекетов',
    descriptionUz: "Breket yoyini almashtirish va tortish, davolash borishini nazorat qilish. Odatda 4-6 haftada bir marta o'tkaziladi.",
    descriptionRu: 'Замена и активация дуги, контроль хода лечения. Обычно проводится раз в 4-6 недель.',
  },
  {
    id: 'srv-root-canal', slug: 'ildiz-kanali-davolash', category: 'THERAPY', durationMinutes: 60, from: 500000, to: 900000, sortOrder: 9,
    nameUz: 'Ildiz kanalini davolash', nameRu: 'Лечение корневых каналов',
    descriptionUz: "Pulpit va periodontitda kanallarni tozalash, kengaytirish va zich to'ldirish. Natija rentgen surati bilan tekshiriladi.",
    descriptionRu: 'Очистка, расширение и плотное пломбирование каналов при пульпите и периодонтите с рентген-контролем.',
  },
  {
    id: 'srv-extraction', slug: 'tish-olish', category: 'SURGERY', durationMinutes: 30, from: 200000, to: 600000, sortOrder: 10,
    nameUz: 'Tish olish', nameRu: 'Удаление зуба',
    descriptionUz: "Mahalliy anesteziya ostida oddiy va murakkab tishlarni, jumladan aql tishlarini olish. Parvarish bo'yicha yozma tavsiya beriladi.",
    descriptionRu: 'Простое и сложное удаление под местной анестезией, включая зубы мудрости. Выдаются письменные рекомендации по уходу.',
  },
  {
    id: 'srv-crown', slug: 'sirkoniy-qoplama', category: 'PROSTHETICS', durationMinutes: 60, from: 1500000, to: 2500000, sortOrder: 11,
    nameUz: "Sirkoniy qoplama (koronka)", nameRu: 'Циркониевая коронка',
    descriptionUz: "Shikastlangan tishni tiklash uchun tabiiy rangga mos sirkoniy qoplama tayyorlash va o'rnatish.",
    descriptionRu: 'Изготовление и установка циркониевой коронки, подобранной по цвету, для восстановления зуба.',
  },
  {
    id: 'srv-veneer', slug: 'keramik-vinirlar', category: 'PROSTHETICS', durationMinutes: 60, from: 2000000, to: 3500000, sortOrder: 12,
    nameUz: 'Keramik vinirlar', nameRu: 'Керамические виниры',
    descriptionUz: "Old tishlarning shakli va rangini yaxshilaydigan yupqa keramik qoplamalar. Narx bitta tish uchun ko'rsatilgan.",
    descriptionRu: 'Тонкие керамические накладки, улучшающие форму и цвет передних зубов. Цена указана за один зуб.',
  },
  {
    id: 'srv-gum', slug: 'milk-kasalliklarini-davolash', category: 'THERAPY', durationMinutes: 45, from: 300000, to: 700000, sortOrder: 13,
    nameUz: 'Milk kasalliklarini davolash', nameRu: 'Лечение дёсен',
    descriptionUz: "Milk qonashi, gingivit va parodontitni davolash: milk cho'ntaklarini tozalash va dori bilan ishlov berish.",
    descriptionRu: 'Лечение кровоточивости, гингивита и пародонтита: чистка карманов и медикаментозная обработка.',
  },
  {
    id: 'srv-ct', slug: '3d-tomografiya', category: 'DIAGNOSTICS', durationMinutes: 30, from: 180000, to: 250000, sortOrder: 14,
    nameUz: "3D tomografiya (KT)", nameRu: '3D-томография (КТ)',
    descriptionUz: "Jag' va tishlarning uch o'lchamli tasviri. Implantatsiya, kanal davolash va ortodontiyani rejalashtirish uchun kerak.",
    descriptionRu: 'Трёхмерный снимок челюсти и зубов для планирования имплантации, лечения каналов и ортодонтии.',
  },
];

const DOCTORS = [
  {
    id: 'doc-yusupov', slug: 'sardor-yusupov', firstNameUz: 'Sardor', lastNameUz: 'Yusupov', firstNameRu: 'Сардор', lastNameRu: 'Юсупов',
    titleUz: 'Stomatolog-ortoped, protezlash mutaxassisi', titleRu: 'Стоматолог-ортопед',
    bioUz: "Sirkoniy qoplama, vinir va implant ustiga protezlash bilan shug'ullanadi. Har bir ishni avval raqamli modelda bemorga ko'rsatadi.",
    bioRu: 'Занимается циркониевыми коронками, винирами и протезированием на имплантах. Сначала показывает результат на цифровой модели.',
    educationUz: 'Toshkent Davlat Stomatologiya Instituti (2014)', educationRu: 'Ташкентский государственный стоматологический институт (2014)',
    experienceYears: 12, languages: ['uz', 'ru'], sortOrder: 5, specialty: 'ortopediya', branches: ['branch-chilonzor'],
    services: ['srv-consultation', 'srv-crown', 'srv-veneer'], days: ['MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'SUNDAY'],
  },
  {
    id: 'doc-ergasheva', slug: 'dilnoza-ergasheva', firstNameUz: 'Dilnoza', lastNameUz: 'Ergasheva', firstNameRu: 'Дилноза', lastNameRu: 'Эргашева',
    titleUz: 'Parodontolog, gigiyena mutaxassisi', titleRu: 'Врач-пародонтолог',
    bioUz: "Milk kasalliklarini davolaydi va professional tozalash o'tkazadi. Bemorga uyda to'g'ri parvarish qilishni o'rgatadi.",
    bioRu: 'Лечит заболевания дёсен и проводит профессиональную гигиену. Обучает пациентов правильному домашнему уходу.',
    educationUz: 'Buxoro Davlat Tibbiyot Instituti (2018)', educationRu: 'Бухарский государственный медицинский институт (2018)',
    experienceYears: 8, languages: ['uz', 'ru'], sortOrder: 6, specialty: 'parodontologiya', branches: ['branch-yunusobod'],
    services: ['srv-consultation', 'srv-cleaning', 'srv-gum'], days: ['TUESDAY', 'WEDNESDAY', 'FRIDAY', 'SATURDAY', 'SUNDAY'],
  },
  {
    id: 'doc-tursunov', slug: 'bobur-tursunov', firstNameUz: 'Bobur', lastNameUz: 'Tursunov', firstNameRu: 'Бобур', lastNameRu: 'Турсунов',
    titleUz: 'Endodontist, stomatolog-terapevt', titleRu: 'Врач-эндодонтист',
    bioUz: "Murakkab ildiz kanallarini kattalashtirish ostida davolaydi va avval davolangan tishlarni qayta tiklaydi.",
    bioRu: 'Лечит сложные корневые каналы под увеличением и занимается перелечиванием ранее леченных зубов.',
    educationUz: 'Samarqand Davlat Tibbiyot Universiteti (2015)', educationRu: 'Самаркандский государственный медицинский университет (2015)',
    experienceYears: 11, languages: ['uz', 'ru', 'en'], sortOrder: 7, specialty: 'endodontiya', branches: ['branch-chilonzor'],
    services: ['srv-consultation', 'srv-caries', 'srv-root-canal', 'srv-ct'], days: ['MONDAY', 'TUESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY'],
  },
  {
    id: 'doc-saidova', slug: 'kamola-saidova', firstNameUz: 'Kamola', lastNameUz: 'Saidova', firstNameRu: 'Камола', lastNameRu: 'Саидова',
    titleUz: 'Estetik stomatologiya mutaxassisi', titleRu: 'Специалист по эстетической стоматологии',
    bioUz: "Oqartirish, old tishlarni tiklash va tabassum dizayni bilan shug'ullanadi.",
    bioRu: 'Занимается отбеливанием, реставрацией передних зубов и дизайном улыбки.',
    educationUz: 'Toshkent Davlat Stomatologiya Instituti (2020)', educationRu: 'Ташкентский государственный стоматологический институт (2020)',
    experienceYears: 6, languages: ['uz', 'ru', 'en'], sortOrder: 8, specialty: 'estetik-stomatologiya', branches: ['branch-yunusobod'],
    services: ['srv-consultation', 'srv-caries', 'srv-whitening', 'srv-cleaning'], days: ['MONDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SUNDAY'],
  },
];

const SPECIALTIES = [
  { slug: 'ortopediya', nameUz: 'Ortopediya va protezlash', nameRu: 'Ортопедия и протезирование', sortOrder: 6 },
  { slug: 'parodontologiya', nameUz: 'Parodontologiya', nameRu: 'Пародонтология', sortOrder: 7 },
  { slug: 'endodontiya', nameUz: 'Endodontiya', nameRu: 'Эндодонтия', sortOrder: 8 },
];

const ARTICLES = [
  {
    slug: 'bolani-stomatologga-qanday-tayyorlash', daysAgo: 9, authorName: 'Dr. Madina Umarova', coverImageUrl: photo('f197684384'),
    titleUz: 'Bolani stomatologga qanday tayyorlash kerak', titleRu: 'Как подготовить ребёнка к стоматологу',
    excerptUz: "Birinchi tashrif qo'rquvsiz o'tishi uchun ota-onalarga beshta oddiy maslahat.", excerptRu: 'Пять простых советов, чтобы первый визит прошёл без страха.',
    contentUz: "Birinchi tashrifni tish og'rimasdan oldin, bola uch yoshga to'lguncha rejalashtiring. Shunda shifokor shunchaki tanishadi va tishlarni sanaydi.\n\n1. Uyda «shifokor» o'yinini o'ynang: avval siz uning tishlarini sanang, keyin u siznikini.\n2. «Og'rimaydi» yoki «qo'rqma» demang. Bu so'zlar bolani aynan og'riq haqida o'ylashga majbur qiladi.\n3. Qabulni bola dam olgan va ovqatlangan vaqtga, yaxshisi ertalabga belgilang.\n4. Sevimli o'yinchog'ini olib keling.\n5. Tashrifdan keyin uni maqtang, lekin shirinlik bilan mukofotlamang.\n\nAgar bola birinchi safar og'zini ochishni istamasa, bu normal. Shifokor shoshirmaydi va davolashni keyingi tashrifga qoldiradi.",
    contentRu: 'Планируйте первый визит до появления боли, примерно до трёх лет. Тогда врач просто познакомится с ребёнком и посчитает зубы.\n\n1. Поиграйте дома «в доктора»: сначала вы считаете его зубы, потом он ваши.\n2. Не говорите «не бойся» и «не больно»: эти слова заставляют думать именно о боли.\n3. Записывайтесь на время, когда ребёнок отдохнул и поел, лучше утром.\n4. Возьмите любимую игрушку.\n5. После визита похвалите, но не награждайте сладким.\n\nЕсли в первый раз ребёнок не захочет открыть рот, это нормально. Врач не торопит и переносит лечение на следующий визит.',
  },
  {
    slug: 'breket-taqqanda-parvarish', daysAgo: 23, authorName: 'Dr. Nilufar Karimova', coverImageUrl: photo('f196715622'),
    titleUz: "Breket taqqanda tishlarni qanday parvarish qilish kerak", titleRu: 'Как ухаживать за зубами с брекетами',
    excerptUz: "Qanday cho'tka kerak, nimalarni yeb bo'lmaydi va korreksiyani qoldirsa nima bo'ladi.", excerptRu: 'Какая щётка нужна, что нельзя есть и что будет, если пропустить коррекцию.',
    contentUz: "Breket atrofida ovqat qoldig'i oson to'planadi, shuning uchun tishlarni har ovqatdan keyin tozalash kerak.\n\nKerakli vositalar: ortodontik cho'tka, tish oralig'i uchun kichik cho'tkalar va irrigator.\n\nVaqtincha voz keching: yong'oq, qotgan non, butun olma, saqich va irisga o'xshash yopishqoq shirinliklar. Olma va sabzini mayda bo'laklarga kesib yeyish mumkin.\n\nKorreksiyaga 4-6 haftada bir marta keling. Uni qoldirish davolash muddatini uzaytiradi. Breket ko'chsa yoki yoy lunjga botsa, keyingi qabulni kutmasdan bizga qo'ng'iroq qiling.",
    contentRu: 'Вокруг брекетов легко скапливается еда, поэтому зубы нужно чистить после каждого приёма пищи.\n\nПонадобятся ортодонтическая щётка, ёршики и ирригатор.\n\nНа время лечения откажитесь от орехов, сухарей, целых яблок, жвачки и ирисок. Яблоки и морковь можно есть, нарезав мелкими кусочками.\n\nПриходите на коррекцию раз в 4-6 недель: пропуск удлиняет лечение. Если брекет отклеился или дуга колет щёку, позвоните нам, не дожидаясь приёма.',
  },
  {
    slug: 'milk-qonashi-sabablari', daysAgo: 38, authorName: 'Dr. Dilnoza Ergasheva', coverImageUrl: photo('f190774257'),
    titleUz: "Milk nega qonaydi va qachon shifokorga borish kerak", titleRu: 'Почему кровоточат дёсны и когда идти к врачу',
    excerptUz: "Milk qonashi ko'pincha kasallikning birinchi belgisi. Uni erta davolash ancha oson.", excerptRu: 'Кровоточивость часто первый признак болезни, и на ранней стадии её лечить гораздо проще.',
    contentUz: "Sog'lom milk tish tozalaganda qonamaydi. Qonashning eng ko'p uchraydigan sababi tish karashi va toshi ostidagi yallig'lanishdir.\n\nBoshqa sabablar: juda qattiq cho'tka, noto'g'ri o'rnatilgan plomba yoki qoplama, homiladorlik davridagi gormonal o'zgarishlar, ayrim dorilar.\n\nMuhim: qonayotgan joyni tozalashni to'xtatmang, aks holda karash ko'payadi. Yumshoq cho'tkaga o'ting.\n\nQonash bir haftadan ko'p davom etsa, milk shishsa yoki tish qimirlasa, shifokorga yoziling. Odatda professional tozalash va to'g'ri parvarish yetarli bo'ladi.",
    contentRu: 'Здоровые дёсны не кровоточат при чистке. Самая частая причина кровоточивости — воспаление из-за налёта и камня.\n\nДругие причины: слишком жёсткая щётка, неудачная пломба или коронка, гормональные изменения при беременности, некоторые лекарства.\n\nВажно: не прекращайте чистить кровоточащее место, иначе налёта станет больше. Перейдите на мягкую щётку.\n\nЕсли кровоточивость держится больше недели, десна отекла или зуб шатается, запишитесь к врачу. Обычно хватает профессиональной чистки и правильного ухода.',
  },
  {
    slug: 'oqartirishdan-keyin-nima-mumkin', daysAgo: 56, authorName: 'Dr. Kamola Saidova', coverImageUrl: photo('f190774260'),
    titleUz: "Oqartirishdan keyin nima yeyish mumkin", titleRu: 'Что можно есть после отбеливания',
    excerptUz: "Birinchi ikki kun «oq parhez» natijani uzoqroq saqlaydi.", excerptRu: '«Белая диета» в первые два дня поможет дольше сохранить результат.',
    contentUz: "Muolajadan keyingi 48 soat ichida emal bo'yoqlarni oson shimadi. Shu vaqtda rangli mahsulotlardan saqlaning: choy, qahva, lavlagi, rezavorlar, pomidor sousi, kola.\n\nMumkin: guruch, tovuq ko'kragi, oq baliq, sut, tvorog, banan, gulkaram, suv.\n\nBirinchi kunlarda tishlar sovuq va issiqni sezishi mumkin. Bu vaqtinchalik holat, odatda 1-3 kunda o'tadi.\n\nNatija o'rtacha bir yildan ikki yilgacha saqlanadi. Chekmaslik va har olti oyda professional tozalash uni uzaytiradi.",
    contentRu: 'В первые 48 часов после процедуры эмаль легко впитывает красители. Избегайте чая, кофе, свёклы, ягод, томатного соуса и колы.\n\nМожно: рис, куриную грудку, белую рыбу, молоко, творог, бананы, цветную капусту, воду.\n\nВ первые дни зубы могут реагировать на холодное и горячее. Это временно и обычно проходит за 1-3 дня.\n\nРезультат держится в среднем год-два. Его продлевают отказ от курения и чистка раз в полгода.',
  },
];

// Covers for the two articles created by prisma/seed.ts; applied only while they have none.
const ARTICLE_COVERS = {
  'tishlarni-togri-tozalash-qoidalari': photo('f196715621'),
  'implantatsiya-haqida-nimalarni-bilish-kerak': photo('f190774270'),
};

const FAQS = [
  ["To'lovni bo'lib to'lash mumkinmi?", 'Можно ли оплатить в рассрочку?', "Ha. Breket va implantatsiya kabi uzoq davolashda to'lov bosqichlarga bo'linadi. Jadval davolash boshlanishidan oldin yoziladi.", 'Да. При длительном лечении, например брекетах и имплантации, оплата делится на этапы. График составляется до начала лечения.'],
  ["Qanday to'lov usullari bor?", 'Какие способы оплаты доступны?', "Naqd pul, bank kartasi, Payme, Click va pul o'tkazish.", 'Наличные, банковская карта, Payme, Click и перечисление.'],
  ["Qabulni bekor qilish yoki ko'chirish mumkinmi?", 'Можно ли отменить или перенести приём?', "Ha. Yozilgandan keyin berilgan havola orqali qabul vaqtini o'zingiz o'zgartirasiz yoki bekor qilasiz. Filialga qo'ng'iroq qilsangiz ham bo'ladi.", 'Да. По ссылке, полученной после записи, вы сами меняете время или отменяете приём. Можно и позвонить в филиал.'],
  ["Birinchi qabulga nima olib kelish kerak?", 'Что взять на первый приём?', "Shaxsni tasdiqlovchi hujjat va bo'lsa, oldingi rentgen suratlari. Doimiy dori ichsangiz yoki allergiyangiz bo'lsa, shifokorga ayting.", 'Документ, удостоверяющий личность, и прежние снимки, если есть. Сообщите врачу о постоянных лекарствах и аллергии.'],
  ["Professional tozalashni necha marta qilish kerak?", 'Как часто нужна профессиональная чистка?', "Ko'pchilikka olti oyda bir marta yetarli. Breket taqqanlarga va milk kasalligi borlarga uch-to'rt oyda bir marta tavsiya qilinadi.", 'Большинству достаточно раза в полгода. С брекетами и при болезнях дёсен рекомендуется раз в три-четыре месяца.'],
  ["Homiladorlikda tish davolatish mumkinmi?", 'Можно ли лечить зубы при беременности?', "Ha, eng qulay vaqt ikkinchi trimestr. Qabulga yozilayotganda homiladorlik muddatini ayting, shifokor mos usulni tanlaydi.", 'Да, удобнее всего во втором триместре. При записи сообщите срок, и врач подберёт подходящий способ.'],
];

const REVIEWS = [
  ['Malika Yoqubova', 5, "Qabul aynan belgilangan vaqtda boshlandi. Dr. Nilufar breket haqida hamma savolimga sabr bilan javob berdi.", 4],
  ['Otabek Nazarov', 5, "Ildiz kanalini davolatdim. Dr. Bobur har bosqichni suratda ko'rsatib tushuntirdi, og'riq sezmadim.", 8],
  ['Gulnora Hamidova', 4, "Davolash yaxshi, xodimlar e'tiborli. Faqat kechki payt mashina qo'yishga joy topish qiyin bo'ldi.", 13],
  ['Sherzod Ismoilov', 5, "Sirkoniy qoplama qildirdim, o'z tishimdan farqi bilinmaydi. Narxi oldindan aytilganidek chiqdi.", 19],
  ['Zilola Abdullayeva', 5, "O'g'lim bilan keldik. Dr. Madina avval o'ynab oldi, keyin davoladi. Endi o'zi qachon boramiz deb so'raydi.", 26],
  ['Farhod Mirzayev', 4, "Oqartirish natijasi yoqdi. Ikki kun tishlarim sovuqni sezdi, buni oldindan ogohlantirishgan edi.", 34],
  ['Nodira Sultonova', 5, "Saytdan ikki daqiqada yozildim, vaqtni ham o'zim ko'chirdim. Juda qulay.", 45],
  ['Акмаль Рашидов', 5, 'Записался онлайн, приняли без очереди. Врач подробно объяснил план лечения и стоимость.', 52],
  ['Dilshod Qodirov', 5, "Milk qonashi bilan kelgandim. Dr. Dilnoza davoladi va uyda qanday parvarish qilishni o'rgatdi.", 61],
];
const PENDING_REVIEWS = [
  ['Sevara Tosheva', 5, "Yunusobod filiali juda toza va shinam ekan. Rahmat!", 0],
  ['Jahongir Aliyev', 3, "Davolash yaxshi, lekin 20 daqiqa kutishga to'g'ri keldi.", 1],
  ['Kamila Azimova', 5, 'Очень довольна чисткой, спасибо врачу!', 2],
];

const INVENTORY = [
  // name, category, quantity, unit, minThreshold, unitCost (so'm)
  ['Ultrakain D-S forte 1.7 ml', 'anesthetic', 240, 'ampula', 80, 9500],
  ['Ubistezin 4% 1.7 ml', 'anesthetic', 35, 'ampula', 60, 9000],
  ['Lidokain sprey 10%', 'anesthetic', 6, 'flakon', 4, 68000],
  ['Filtek Z250 kompozit A2', 'composite', 14, 'dona', 6, 320000],
  ['Filtek Z250 kompozit A3', 'composite', 4, 'dona', 6, 320000],
  ['Single Bond adgeziv', 'composite', 7, 'flakon', 3, 540000],
  ['Osstem TS III implant 4.0x10', 'implant', 18, 'dona', 8, 1150000],
  ['Osstem TS III implant 4.5x10', 'implant', 11, 'dona', 8, 1150000],
  ['Straumann BLT implant 4.1x10', 'implant', 5, 'dona', 4, 2900000],
  ['ProTaper Gold fayllar', 'endo', 22, 'quti', 8, 410000],
  ['Guttapercha shtiftlari', 'endo', 16, 'quti', 6, 85000],
  ['Natriy gipoxlorit 3%', 'endo', 9, 'flakon', 5, 45000],
  ["Nitril qo'lqop, M", 'consumable', 34, 'quti', 15, 62000],
  ["Nitril qo'lqop, S", 'consumable', 9, 'quti', 15, 62000],
  ['Tibbiy niqob (50 dona)', 'consumable', 28, 'quti', 10, 24000],
  ["So'lak so'rg'ich naychalari", 'consumable', 19, 'quti', 8, 38000],
  ['AirFlow kukuni', 'consumable', 8, 'flakon', 5, 290000],
  ['Alginat qolip massasi', 'other', 12, 'quti', 5, 115000],
];

const LEADS = [
  // name, message, source, status, daysAgo, note
  ['Ravshan Egamov', "Implant narxini bilmoqchiman, ikkita tish yo'q.", 'website', 'NEW', 0, null],
  ['Nigora Usmonova', 'Qizimga breket kerak, 12 yosh.', 'callback', 'NEW', 0, null],
  ['Тимур Ахмедов', 'Перезвоните, пожалуйста, после 18:00.', 'callback', 'NEW', 1, null],
  ['Feruza Xoliqova', "Oqartirish bo'yicha maslahat kerak.", 'website', 'NEW', 1, null],
  ['Sanjar Boboyev', "Bo'lib to'lash bormi?", 'phone', 'CONTACTED', 2, "Jadval tushuntirildi, juma kuni qaror qiladi"],
  ['Lola Mahmudova', 'Vinir qo‘ydirmoqchiman.', 'website', 'CONTACTED', 3, "Konsultatsiya taklif qilindi"],
  ['Bekzod Salimov', 'Tish olish kerak.', 'phone', 'BOOKED', 4, 'Dr. Rahimovga yozildi'],
  ['Munisa Rahmatova', 'Bolam 4 yoshda, birinchi marta.', 'callback', 'BOOKED', 6, 'Dr. Umarovaga yozildi'],
  ['Ulugbek Xasanov', 'Koronka almashtirish.', 'website', 'BOOKED', 8, 'Dr. Yusupovga yozildi'],
  ['Елена Ким', 'Чистка зубов на выходных.', 'website', 'BOOKED', 10, 'Yakshanba kuniga yozildi'],
  ['Davron Yoldoshev', 'Milk qonayapti.', 'callback', 'BOOKED', 13, 'Dr. Ergashevaga yozildi'],
  ['Shoira Karimova', 'Narxlar haqida.', 'phone', 'CLOSED', 16, 'Boshqa shaharda yashaydi'],
  ['Aziz Norov', 'Implant kafolati haqida.', 'website', 'CLOSED', 20, "Javob bermadi"],
];

const MALE = ['Aziz', 'Bekzod', 'Dilshod', 'Eldor', 'Farrux', 'Husan', 'Ilhom', 'Jasur', 'Kamol', 'Laziz', 'Mansur', 'Nodir', 'Oybek', 'Rustam', 'Sanjar', 'Temur', 'Ulugbek', 'Shavkat', 'Xurshid', 'Zafar', 'Alisher', 'Bahodir', 'Davron', 'Sherzod', 'Jahongir', 'Muzaffar', 'Otabek', 'Sardor'];
const FEMALE = ['Aziza', 'Barno', 'Dilfuza', 'Feruza', 'Gulnora', 'Hilola', 'Iroda', 'Kamola', 'Lola', 'Malika', 'Nargiza', 'Oydin', 'Ra‘no', 'Sevara', 'Umida', 'Shahnoza', 'Xurshida', 'Yulduz', 'Zarina', 'Zilola', 'Dilbar', 'Muhabbat', 'Nigora', 'Madina', 'Mohira', 'Nilufar', 'Saida', 'Laylo'];
const SURNAMES = ['Abdullayev', 'Aliyev', 'Ahmedov', 'Boboyev', 'Ergashev', 'Fayziyev', 'G‘aniyev', 'Hakimov', 'Hamidov', 'Ibragimov', 'Ismoilov', 'Jo‘rayev', 'Karimov', 'Mahmudov', 'Mirzayev', 'Nazarov', 'Normatov', 'Olimov', 'Qodirov', 'Qosimov', 'Rahmonov', 'Rashidov', 'Sobirov', 'Sultonov', 'Toshmatov', 'Umarov', 'Usmonov', 'Xolmatov', 'Yo‘ldoshev', 'Yunusov', 'Zokirov', 'Saidov', 'Azimov', 'Bakirov', 'Davlatov', 'Eshonqulov', 'Haydarov', 'Islomov', 'Komilov', 'Latipov', 'Murodov', 'Nurmatov', 'Ortiqov', 'Po‘latov', 'Rasulov', 'Salimov', 'Tojiyev', 'Vohidov', 'Xudoyberdiyev', 'Yusupov', 'Shodiyev', 'Choriyev'];

const STAFF = [
  // email, name, role, branchId, monthly salary
  ['chilonzor.qabul@dentacare.demo', 'Dildora Karimova', 'RECEPTION', 'branch-chilonzor', 4500000],
  ['yunusobod.qabul@dentacare.demo', 'Sevinch Olimova', 'RECEPTION', 'branch-yunusobod', 4500000],
  ['administrator@dentacare.demo', 'Rustam Xolmatov', 'ADMIN', null, 7000000],
];

const COMMISSIONS = {
  // doctorId: [payType, percentage, monthlySalary]
  'doc-rahimov': ['PERCENT', 40, 0], 'doc-karimova': ['PERCENT', 35, 0], 'doc-aliev': ['PERCENT', 35, 0], 'doc-umarova': ['MIXED', 20, 4000000],
  'doc-yusupov': ['PERCENT', 35, 0], 'doc-ergasheva': ['MIXED', 20, 4000000], 'doc-tursunov': ['PERCENT', 35, 0], 'doc-saidova': ['PERCENT', 30, 0],
};

// What each doctor does at a first and at a repeat visit: [serviceId, weight]
const SERVICE_MIX = {
  'doc-rahimov': { first: [['srv-consultation', 6], ['srv-implant', 2]], repeat: [['srv-implant', 4], ['srv-consultation', 4]] },
  'doc-karimova': { first: [['srv-consultation', 6], ['srv-braces', 3]], repeat: [['srv-braces', 1]] },
  'doc-aliev': { first: [['srv-caries', 5], ['srv-cleaning', 4], ['srv-consultation', 2]], repeat: [['srv-caries', 5], ['srv-cleaning', 3], ['srv-whitening', 1]] },
  'doc-umarova': { first: [['srv-pediatric', 6], ['srv-consultation', 3]], repeat: [['srv-pediatric', 1]] },
  'doc-yusupov': { first: [['srv-consultation', 5], ['srv-crown', 3]], repeat: [['srv-crown', 6], ['srv-veneer', 1]] },
  'doc-ergasheva': { first: [['srv-cleaning', 6], ['srv-gum', 3]], repeat: [['srv-gum', 5], ['srv-cleaning', 3]] },
  'doc-tursunov': { first: [['srv-root-canal', 3], ['srv-caries', 4], ['srv-ct', 2]], repeat: [['srv-root-canal', 4], ['srv-caries', 4]] },
  'doc-saidova': { first: [['srv-cleaning', 4], ['srv-whitening', 2], ['srv-caries', 3]], repeat: [['srv-caries', 4], ['srv-whitening', 2], ['srv-cleaning', 2]] },
};
// Services the base doctors get in addition to what prisma/seed.ts gives them
const EXTRA_SERVICES = { 'doc-rahimov': ['srv-extraction', 'srv-ct'], 'doc-karimova': ['srv-braces-adjust'] };
SERVICE_MIX['doc-rahimov'].first.push(['srv-extraction', 3]);
SERVICE_MIX['doc-rahimov'].repeat.push(['srv-extraction', 3]);
SERVICE_MIX['doc-karimova'].repeat.push(['srv-braces-adjust', 8]);

module.exports = { SERVICES, DOCTORS, SPECIALTIES, ARTICLES, ARTICLE_COVERS, FAQS, REVIEWS, PENDING_REVIEWS, INVENTORY, LEADS, MALE, FEMALE, SURNAMES, STAFF, COMMISSIONS, SERVICE_MIX, EXTRA_SERVICES };
