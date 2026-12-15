const records=[
  {id:'dushegreya',title:'Душегрея',category:'Одежда и народный костюм',period:'Дата не указана',themes:['Народный костюм'],people:[],materials:[],techniques:[],display:'Не подтверждено',keywords:'верхняя одежда поверх сарафана традиционный костюм крестьянки купечество',image:'assets/dushegreya-cutout.png',source:'https://lamanovamuseumnn.ru/d5',desc:'Короткую верхнюю одежду носили поверх сарафана. Музейная публикация рассказывает о её месте в традиционном костюме и различиях праздничной отделки.',kind:'Публикация музея'},
  {id:'epanechka',title:'Епанечка',category:'Одежда и народный костюм',period:'Дата не указана',themes:['Народный костюм'],people:[],materials:[],techniques:[],display:'Не подтверждено',keywords:'епанча дорожный плащ капюшон женская одежда бархат вышивка нижегородская губерния',image:'assets/epanechka-cutout.png',source:'https://lamanovamuseumnn.ru/e2',desc:'Дорожная накидка со временем стала частью женского праздничного образа. В материале музея рассказано о епанечке и её роли в костюме Нижегородской губернии.',kind:'Публикация музея'},
  {id:'iron',title:'Утюг угольный',category:'Утюги',period:'Дата не указана',themes:['Уход за одеждой'],people:[],materials:['Металл'],techniques:['Глажение'],display:'Не подтверждено',keywords:'уголь глажение уход металл портновское дело инструмент',image:'assets/coal-irons-cutout.png',source:'https://lamanovamuseumnn.ru/u8',desc:'Угольный утюг нагревался от углей внутри корпуса. Через отверстия по бокам к ним поступал воздух.',detail:'Угли раздували, чтобы сохранить жар во время глажки. При резком движении горячие частицы могли высыпаться на одежду.',kind:'Музейный предмет'},
  {id:'tula',title:'Швейная машина «Тула»',category:'Швейные машины',period:'XX век',themes:['Портновское дело','Советский быт'],people:[],materials:['Металл'],techniques:['Машинное шитьё'],era:'Советский период',display:'Не подтверждено',keywords:'машинка шитье электропривод лампочка техника дом',image:'assets/sewing-machine-cutout.png',source:'https://lamanovamuseumnn.ru/sh6',desc:'Электромеханическая машина для домашнего шитья. На корпусе музейного экземпляра видна надпись «Модель 7».',detail:'Лампа освещала ткань прямо у иглы. В 1960-х о машинах «Тула» писали и за пределами СССР: французская пресса отметила точность механизма и разнообразие операций у модели № 6.',kind:'Музейный предмет'},
  {id:'scissors',title:'Портновские ножницы',category:'Приспособления для рукоделия',period:'Дата не указана',themes:['Портновское дело'],people:[],materials:['Металл'],techniques:['Крой'],display:'Не подтверждено',keywords:'ножницы ткань крой инструмент портной ремесло металл',image:'assets/handwork-scissors-cutout.png',source:'https://lamanovamuseumnn.ru/n4',desc:'Ножницы связывают историю портновского дела с работой над тканью. Длинными лезвиями удобно вести разрез по ткани.',kind:'Музейный предмет'},
  {id:'gloves',title:'Лайковые перчатки',category:'Аксессуары',period:'Дата не указана',themes:['Повседневная одежда'],people:[],materials:['Кожа'],techniques:[],display:'Не подтверждено',keywords:'перчатки кожа лайка аксессуар этикет одежда руки',image:'assets/archive-gloves.jpg',source:'https://lamanovamuseumnn.ru/l1',desc:'Перчатки дополняли костюм и были частью этикета. Тонкая лайковая кожа плотно облегала руку.',kind:'Музейный предмет'},
  {id:'parasol',title:'Парасоль',category:'Аксессуары',period:'Дата не указана',themes:['Повседневная одежда'],people:[],materials:[],techniques:[],display:'Не подтверждено',keywords:'зонт от солнца аксессуар парасоль дождь мода',image:'assets/archive-parasol.jpg',source:'https://lamanovamuseumnn.ru/p4',desc:'Зонт от солнца долго был и защитой, и частью костюма. Музейная публикация прослеживает путь аксессуара к повседневной вещи.',kind:'Музейный предмет'},
  {id:'childmachine',title:'Детская швейная машинка',category:'Швейные машины',period:'XX век',themes:['Портновское дело','Советский быт'],people:[],materials:['Металл'],techniques:['Машинное шитьё'],era:'Советский период',display:'Не подтверждено',keywords:'детская игрушка шитье машинка для детей цепная строчка',image:'assets/archive-child-machine.jpg',source:'https://lamanovamuseumnn.ru/sh4',desc:'Упрощённая машинка знакомила детей с шитьём. Статья музея объясняет работу однониточной цепной строчки.',kind:'Музейный предмет'},
  {id:'jumper',title:'Джемпер',category:'Одежда и народный костюм',period:'XX век',themes:['Повседневная одежда'],people:[],materials:[],techniques:[],display:'Не применимо',keywords:'джемпер свитер пуловер велосипедистка трикотаж вязальная машина спорт повседневная одежда',image:'assets/archive-jumper.jpg',source:'https://lamanovamuseumnn.ru/d2',desc:'Публикация рассказывает, как джемпер перешёл из спортивной формы в повседневный гардероб.',kind:'Редакционная публикация'}
];
const facets=[
  {key:'category',title:'Тип предмета',values:['Одежда и народный костюм','Швейные машины','Утюги','Приспособления для рукоделия','Аксессуары']},
  {key:'period',title:'Период',values:['XIX век','XX век','Советский период','Дата не указана']},
  {key:'themes',title:'Тема',values:['Вечерний костюм','Повседневная одежда','Портновское дело','Народный костюм','Уход за одеждой']},
  {key:'people',title:'Связанные люди',values:['Надежда Ламанова','Александра Фёдоровна','Александра Хохлова']},
  {key:'materials',title:'Материал',values:['Ткань и отделка','Металл','Кожа']},
  {key:'techniques',title:'Техника',values:['Крой','Машинное шитьё','Машинное вязание','Глажение']},
  {key:'display',title:'Показ в музее',values:['Сейчас экспонируется','Находится в фонде']}
];

const exhibition = {


  source: 'https://lamanovamuseumnn.ru/folk'

};

records.unshift(
  {
    id:'girls-costume', title:'Девичий праздничный костюм', category:'Одежда и народный костюм',
    period:'XXI век', date:'Реконструкция, 2024', themes:['Народный костюм','Праздничная одежда'],
    people:['Анастасия Коробкова','Наталья Чвертка'], materials:['Шёлк','Хлопок','Жемчуг','Бисер'],
    techniques:['Реконструкция','Сажение по бели'], display:'Публиковался в экспозиции',
    keywords:'сарафан накидка епанечка платье девушка нижегородская губерния золотная бахрома середина XIX века',
    image:'assets/archive-girls-costume.jpg',
    source:exhibition.source, origin:'Нижегородская губерния',
    desc:'Костюм по образцу середины XIX века. Поверх косоклинного сарафана и долгорукавки — епанечка из шёлковой парчи с золотной бахромой.',
    detail:'Головной убор дополняют косник и ожерелье из жемчуга, нефрита, стразов, стекляруса и бисера. На сарафане и епанечке использован антикварный галун XIX века.',
    kind:'Реконструкция', photo:true, exhibition:true
  }
);
records.splice(5, 0, {
  id:'festive-costume', title:'Женский праздничный костюм', category:'Одежда и народный костюм',
  period:'XXI век', date:'Реконструкция, 2024', themes:['Народный костюм','Праздничная одежда'],
  people:['Анастасия Коробкова','Ольга Парле','Татьяна Нестерова','Анна Бутусова','Дарья Ежова','Нелли Вовк','Наталья Чвертка'],
  materials:['Шерсть','Хлопок','Лён','Шёлк','Жемчуг'], techniques:['Реконструкция','Золотная вышивка','Сажение по бели'],
  workshop:['Городецкая золотная вышивка','Модный дом PARLE'], display:'Публиковался в экспозиции',
  keywords:'шугай душегрея юбка кокошник наряд одежда верхняя нижегородская губерния середина XIX века',
  image:'assets/archive-festive-costume.png',
  source:exhibition.source, origin:'Нижегородская губерния',
  desc:'Праздничный наряд по образцу середины XIX века. Шерстяную душегрею с золотной вышивкой дополняют шёлковая юбка, льняная рубаха и двурогий кокошник.',
  detail:'В отделке душегреи использовали галун и золотные кисти XIX века. Для реплики кокошника взяли китайский шёлк, жемчуг, стразы и позумент.',
  kind:'Реконструкция', photo:true, exhibition:true
});
records.push({
  id:'ball-book', title:'Бальная книжка', category:'Аксессуары', period:'Дата не указана',
  themes:['Бальный этикет','Вечерний костюм'], people:[], materials:[], techniques:[], display:'Не подтверждено',
  keywords:'карне бал танец записная книжка кавалер этикет',
  image:'assets/archive-ball-book.jpg',
  photos:['assets/archive-ball-book-detail.jpg'],
  source:'https://lamanovamuseumnn.ru/b5',
  desc:'В маленькую книжку, которую носили на балу, записывали названия танцев и имена кавалеров.',
  detail:'У некоторых карне внутри были пластинки вместо бумажных страниц. После бала записи стирали, и книжку можно было снова взять с собой.',
  kind:'Музейный предмет', photo:true
});


const objectDetails = {
  'girls-costume': {
    photos: [
      ['assets/archive-epanechka-side.jpg','Епанечка и золотная бахрома'],
      ['assets/archive-epanechka-detail.jpg','Епанечка сбоку'],
      ['assets/archive-folk-group.jpg','Костюм в экспозиции']
    ],
    useTitle:'Как собирали девичий наряд',
    use:'Так одевались девушки в Нижегородской губернии по праздничным случаям. Поверх долгорукавки надевали широкий косоклинный сарафан, а затем короткую епанечку. Открытая девичья повязка оставляла волосы на виду. Косник украшал косу.',
    maker:'Анастасия Коробкова — сарафан, долгорукавка и епанечка. Наталья Чвертка — повязка, косник и ожерелье.',
    construction:'Косоклинный сарафан, долгорукавка, епанечка, девичья повязка, косник и ожерелье',
    modelDate:'Середина XIX века', production:'2024 год',
    eventObject:'девичий праздничный костюм'
  },
  'festive-costume': {
    photos: [
      ['assets/archive-dushegreya-detail.png','Душегрея и кокошник'],
      ['assets/archive-folk-exhibition.jpg','Золотная вышивка на душегрее'],
      ['assets/archive-folk-group.jpg','Костюм в экспозиции']
    ],
    useTitle:'Как носили праздничный костюм',
    use:'В женском праздничном наряде рубаха была нижним слоем, а короткая душегрея закрывала плечи и корпус. Двурогий кокошник собирал волосы под головным убором, а жемчужная поднизь обрамляла лицо. Золотные нити на верхней одежде подхватывали свет при движении.',
    maker:'Душегрея — Анастасия Коробкова, Ольга Парле, Татьяна Нестерова, Анна Бутусова и «Городецкая золотная вышивка». Юбка — Дарья Ежова и Нелли Вовк. Кокошник и украшения — Наталья Чвертка.',
    construction:'Душегрея, юбка, рубаха, двурогий кокошник, поднизь и ожерелье',
    modelDate:'Середина XIX века', production:'2024 год',
    eventObject:'женский праздничный костюм'
  },
  dushegreya: {
    image:'assets/d5-dushegreya.png', photo:true,
    photos:[
      ['assets/archive-dushegreya-detail.png','Душегрея спереди'],
      ['assets/archive-folk-exhibition.jpg','Фрагмент золотной вышивки']
    ],
    useTitle:'Что носили поверх сарафана',
    use:'Душегрея закрывала плечи и грудь, оставляя видимой юбку или сарафан. Тёплая шерстяная ткань подходила для верхней одежды, а золотной галун и кисти выделяли праздничный вариант. В нижегородском ансамбле на фотографии душегрею дополняют льняная рубаха и шёлковая юбка.',
    detail:'На реконструкции 2024 года использовали винтажное хлопчатобумажное полотно и антикварную отделку XIX века. Золотная вышивка читается даже на расстоянии, а вдоль края виден плотный декоративный галун.',
    materials:['Шерсть','Хлопок','Золотный галун'], techniques:['Золотная вышивка','Реконструкция'],
    people:['Анастасия Коробкова','Ольга Парле','Татьяна Нестерова','Анна Бутусова'],
    workshop:['Городецкая золотная вышивка'],
    origin:'Нижегородская губерния', date:'Реконструкция, 2024', period:'XXI век', modelDate:'Середина XIX века', production:'2024 год',
    display:'Публиковался в экспозиции', exhibition:true, eventObject:'душегрею'
  },
  epanechka: {
    image:'assets/archive-epanechka-side.jpg', photo:true,
    photos:[
      ['assets/archive-girls-costume.jpg','Епанечка в составе наряда'],
      ['assets/archive-epanechka-detail.jpg','Вид сбоку'],
      ['assets/archive-epanechka-main.jpg','Епанечка и дорожная епанча']
    ],
    useTitle:'От дорожной епанчи к праздничному наряду',
    use:'Длинная епанча с капюшоном защищала в дороге от пыли и дождя. Короткая епанечка вошла в девичий праздничный костюм Нижегородской губернии. Её надевали поверх сарафана и рубахи, оставляя открытыми рукава и перед наряда.',
    detail:'Парча, антикварный галун и золотная бахрома образуют три разных края на груди и по низу накидки. На общем виде можно рассмотреть, как отделка епанечки сочетается с узором сарафана.',
    materials:['Шёлк','Золотный галун'], techniques:['Реконструкция'], people:['Анастасия Коробкова'],
    origin:'Нижегородская губерния', date:'Реконструкция, 2024', period:'XXI век', modelDate:'Середина XIX века', production:'2024 год',
    maker:'Анастасия Коробкова', display:'Публиковался в экспозиции', exhibition:true, eventObject:'епанечку'
  },
  iron: {
    image:'assets/archive-iron-main.jpg', photo:true,
    photos:[['assets/archive-iron-detail.jpg','Утюги с открытой крышкой']],
    useTitle:'Как гладили на углях',
    use:'Прежде чем взяться за бельё, хозяйка или работница прачечной разжигала угли, закладывала их в корпус и дожидалась, пока нагреется подошва. Жар приходилось поддерживать всю глажку. Плотные ткани расправлялись под собственным весом утюга.',
    construction:'Полый корпус, откидная крышка, ручка и вентиляционные отверстия',
    function:'Глажение белья и одежды'
  },
  tula: {
    image:'assets/archive-tula-side.jpg', photo:true,
    photos:[
      ['assets/archive-tula-main.jpg','Вид спереди'],
      ['assets/archive-tula-detail.jpg','Игла и заводская табличка'],
      ['assets/archive-tula-case.jpg','Рычаги и регуляторы']
    ],
    useTitle:'Домашнее ателье',
    use:'На такой машине дома подшивали юбки, меняли длину брюк и шили одежду по выкройкам. Электропривод освобождал руки для работы с тканью, а встроенная лампа помогала видеть линию строчки даже вечером.',
    model:'«Тула», модель 7', markings:'«Тула» и «Модель 7» на корпусе', production:'СССР, XX век', construction:'Электромеханический привод и встроенный светильник',
    function:'Домашнее машинное шитьё'
  },
  scissors: {
    image:'assets/archive-scissors-main.jpg', photo:true,
    photos:[['assets/archive-scissors-detail.jpg','Ножницы из музейной публикации']],
    useTitle:'На столе у портного',
    use:'После разметки мелом портной раскладывал ткань на столе и вёл лезвия вдоль контура выкройки. Большие ножницы использовали для раскроя, маленькие держали под рукой для коротких надрезов и обрезки нитей.',
    detail:'Длина лезвий и форма колец зависят от работы. На фотографии рядом лежат крупные ножницы и компактные пары с более тонкими концами.',
    construction:'Соединённые шарниром лезвия с кольцами для пальцев', function:'Раскрой ткани и обрезка нитей'
  },
  gloves: {
    photos:[['assets/archive-gloves-detail.jpg','Перчатки и приспособление для растягивания']],
    useTitle:'Перчатки в городском гардеробе',
    use:'Светлые перчатки дополняли наряд для визита, прогулки или торжественного выхода. Тонкая кожа садилась по руке. Для ухода за перчатками и расправления узких пальцев пользовались специальным приспособлением.',
    detail:'На музейных снимках можно рассмотреть длинные манжеты, швы вокруг пальцев и форму деревянного приспособления.',
    construction:'Длинная манжета, втачной большой палец и швы вдоль пальцев', function:'Дополнение к выходному костюму'
  },
  parasol: {
    photos:[
      ['assets/archive-parasol-side.jpg','Зонты от солнца на модной гравюре'],
      ['assets/archive-parasol-detail.jpg','Парасоль в прогулочном костюме']
    ],
    useTitle:'Зонт на прогулке',
    use:'Парасоль брали на дневные прогулки, в сад и на открытые приёмы. Маленький купол давал тень, а рисунок и цвет подбирали к одежде. На модных гравюрах зонт становится частью силуэта наравне со шляпой и перчатками.',
    detail:'На музейной фотографии видны тёмный ажурный край и тонкие спицы. Гравюры показывают, как зонтик держали в руке и сочетали с прогулочным платьем.',
    construction:'Купол на спицах, стержень и рукоять', function:'Защита от солнца'
  },
  childmachine: {
    photos:[['assets/archive-child-machine.jpg','Игла и рабочий столик','50% 63%']],
    useTitle:'Первые швы на кукольном платье',
    use:'Дети учились вести ткань ровно и шили наряды для кукол из небольших лоскутов. Советские фабрики выпускали такие машины как игрушки для знакомства с домашним ремеслом.',
    detail:'Машинка работала одной нитью. На изнанке получалась цепочка петель, а на лицевой стороне — ровная линия стежков.',
    production:'СССР, XX век', construction:'Рабочий столик, игла и катушечный стержень', function:'Учебное шитьё и кукольная одежда'
  },
  jumper: {
    photos:[['assets/archive-jumper-history.jpg','Трикотаж в моде XX века']],
    useTitle:'Из спортивной одежды в город',
    use:'В движении трикотаж тянулся вместе с телом, поэтому кофты такого типа вошли в гардероб спортсменок и велосипедисток. Со временем джемпер стали сочетать с обычными юбками и брюками и носить вне спортивных занятий.',
    detail:'Исторические изображения показывают, как менялась посадка: от практичной спортивной вещи к моделям с контрастным воротником, манжетами и графическим рисунком.',
    materials:['Трикотаж'], function:'Спортивный и повседневный гардероб'
  },
  'ball-book': {
    photos:[['assets/archive-ball-book-detail.jpg','Бальная книжка в руке']],
    useTitle:'В каком порядке танцевали',
    use:'Барышня брала карне с собой на бал. Когда кавалер приглашал её на вальс или мазурку, она записывала его имя против нужного танца. Так последовательность вечера помещалась в книжке размером с ладонь.',
    construction:'Миниатюрный переплёт с рельефным декором', function:'Запись танцев и имён партнёров'
  }
};

for (const record of records) Object.assign(record, objectDetails[record.id]);
const catalogOrder = ['girls-costume','tula','iron','gloves','festive-costume','scissors','parasol','ball-book','epanechka','childmachine','jumper','dushegreya'];
records.sort((a,b) => catalogOrder.indexOf(a.id) - catalogOrder.indexOf(b.id));


const eventCards = {
  tour: {title:'Модные истории', type:'Экскурсия', page:'events.html?event=fashion-stories'},
  tools: {title:'За столом портного', type:'Экскурсия', page:'events.html?event=tailors-table'},
  accessories: {title:'Из чего складывается наряд', type:'Музейная программа', page:'events.html?event=wardrobe-stories'},
  silhouette: {title:'Линия силуэта', type:'Лекция', page:'events.html?event=evening-dress'}
};
const relatedEvents = {
  iron: ['tour','На экскурсии можно узнать, как ухаживали за одеждой и для чего в утюг закладывали угли.'],
  tula: ['tools','На экскурсии рассказывают, как менялись домашние швейные машины и какую работу они взяли на себя.'],
  childmachine: ['tools','Экскурсия о швейных машинах и инструментах, с которыми начинали учиться шить.'],
  scissors: ['tools','На экскурсии разбирают, какими инструментами портной размечал и раскраивал ткань.'],
  gloves: ['accessories','На музейной программе разбирают, как перчатки и другие аксессуары дополняли наряд.'],
  parasol: ['accessories','На музейной программе можно узнать, как аксессуары меняли силуэт и подбирались к выходному костюму.'],
  'ball-book': ['tour','На экскурсии можно узнать, как одежда и аксессуары отражали правила поведения своего времени.'],
  jumper: ['silhouette','На лекции разбирают, как ткань и посадка меняли силуэт одежды.']
};
const catalogAccents = {
  iron:'assets/coal-irons-cutout.png',
  scissors:'assets/handwork-scissors-cutout.png',
  epanechka:'assets/epanechka-cutout.png', dushegreya:'assets/dushegreya-cutout.png'
};

facets.push(
  {key:'workshop', title:'Мастерская', values:[]},
  {key:'kind', title:'Вид материала', values:[]}
);
for (const facet of facets) {
  const values = records.flatMap(record => record[facet.key] ?? []);
  facet.values = [...new Set([...facet.values, ...values.filter(value => !['Не применимо','Не подтверждено'].includes(value))])];
}

const selected=Object.fromEntries(facets.map(f=>[f.key,new Set()]));
const grid=document.querySelector('#objectGrid'),search=document.querySelector('#archiveSearch'),count=document.querySelector('#resultCount'),selectedBox=document.querySelector('#selectedFilters'),facetBox=document.querySelector('#facetGroups'),sort=document.querySelector('#sortSelect');
let openFacetKeys=new Set(['category']);
const norm=s=>String(s??'').toLocaleLowerCase('ru').replaceAll('ё','е').trim();
const has=(record,key,value)=>Array.isArray(record[key])?record[key].includes(value):record[key]===value||(key==='period'&&record.era===value);
function currentRecords(exceptKey=null){const q=norm(search.value).match(/[\p{L}\p{N}]+/gu) || [];let list=records.filter(r=>{const searchable=norm([r.title,r.category,r.period,r.themes.join(' '),r.people.join(' '),r.materials.join(' '),r.techniques.join(' '),r.keywords,r.era,r.desc,r.detail,r.use,r.maker,r.construction,r.workshop,r.date,r.kind].join(' '));if(!q.every(word=>searchable.includes(word)))return false;return facets.every(f=>{if(f.key===exceptKey||!selected[f.key].size)return true;return [...selected[f.key]].some(v=>has(r,f.key,v))})});if(sort.value==='az')list.sort((a,b)=>a.title.localeCompare(b.title,'ru'));if(sort.value==='za')list.sort((a,b)=>b.title.localeCompare(a.title,'ru'));return list}
function renderFacets(){if(facetBox.children.length)openFacetKeys=new Set([...facetBox.querySelectorAll('details[open]')].map(d=>d.dataset.facet));facetBox.replaceChildren();facets.forEach(f=>{const d=document.createElement('details');d.className='facet-group';d.dataset.facet=f.key;d.open=openFacetKeys.has(f.key);const s=document.createElement('summary');s.textContent=f.title;d.append(s);const opts=document.createElement('div');opts.className='facet-options';const candidates=currentRecords(f.key);f.values.forEach(value=>{const available=candidates.filter(r=>has(r,f.key,value)).length;const label=document.createElement('label');label.className='facet-option';const input=document.createElement('input');input.type='checkbox';input.checked=selected[f.key].has(value);input.disabled=available===0&&!input.checked;input.addEventListener('change',()=>{input.checked?selected[f.key].add(value):selected[f.key].delete(value);const index=[...facetBox.querySelectorAll('input')].indexOf(input);render();const next=facetBox.querySelectorAll('input')[index];(next.disabled?next.closest('details').querySelector('summary'):next).focus()});const text=document.createElement('span');text.textContent=value;const num=document.createElement('span');num.className='facet-count';num.textContent=String(available);label.append(input,text,num);opts.append(label)});d.append(opts);facetBox.append(d)})}
function renderSelected(){selectedBox.replaceChildren();facets.forEach(f=>selected[f.key].forEach(value=>{const tag=document.createElement('span');tag.className='selected-filter';const text=document.createElement('span');text.textContent=value;const remove=document.createElement('button');remove.type='button';remove.setAttribute('aria-label',`Убрать фильтр: ${value}`);remove.textContent='×';remove.addEventListener('click',()=>{selected[f.key].delete(value);render()});tag.append(text,remove);selectedBox.append(tag)}));const active=facets.reduce((n,f)=>n+selected[f.key].size,0);const badge=document.querySelector('#filterCount');badge.hidden=active===0;badge.textContent=String(active)}
function renderCards(){const list=currentRecords();count.textContent=`${list.length} ${list.length===1?'материал':list.length>1&&list.length<5?'материала':'материалов'}`;grid.replaceChildren();if(!list.length){const empty=document.createElement('div');empty.className='empty-state';const h=document.createElement('h2');h.textContent='По этому запросу ничего не нашлось';const action=document.createElement('button');action.className='text-action';action.type='button';action.innerHTML='Сбросить поиск <span aria-hidden="true">↗</span>';action.addEventListener('click',resetAll);const hint=document.createElement('p');hint.textContent='Измените запрос или снимите выбранные фильтры.';empty.append(h,hint,action);grid.append(empty);return}list.forEach((r,i)=>{const article=document.createElement('article');article.dataset.object=r.id;article.className='object-card'+(catalogAccents[r.id]?' accent':' photo');const link=document.createElement('a');link.className='object-link';link.href=objectLink(r.id);link.tabIndex=-1;link.setAttribute('aria-hidden','true');link.setAttribute('aria-label',`Открыть «${r.title}»`);link.innerHTML='<span aria-hidden="true">↗</span>';const visual=document.createElement('a');visual.className='object-visual';visual.href=objectLink(r.id);visual.setAttribute('aria-label',`Открыть «${r.title}»`);const img=document.createElement('img');img.src=catalogAccents[r.id]||r.image;img.alt=r.title;img.loading=i<3?'eager':'lazy';img.decoding='async';img.onerror=()=>{img.closest('.object-card')?.classList.add('image-unavailable');img.remove()};visual.append(img);const copy=document.createElement('div');copy.className='object-copy';const h=document.createElement('h2');h.textContent=r.title;const cat=document.createElement('p');cat.className='object-category';cat.textContent=r.category;const period=document.createElement('p');period.className='object-year';period.textContent=r.date || (r.period==='Дата не указана'?'':r.period);const kind=document.createElement('span');kind.className='object-kind';kind.textContent=r.exhibition?'Выставка «Модные истории»':r.kind;copy.append(h,cat,period,kind);article.append(visual,copy,link);grid.append(article)})}
let trackedCard=null;
grid.addEventListener('pointermove',event=>{
  if(event.pointerType!=='mouse'||!matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)').matches)return;
  const card=event.target.closest('.object-card');
  if(trackedCard!==card){trackedCard?.classList.remove('pointer-tracking');trackedCard=card;trackedCard?.classList.add('pointer-tracking')}
  if(!card)return;
  const rect=card.querySelector('.object-visual').getBoundingClientRect();
  const x=((event.clientX-rect.left)/rect.width-.5)*8;
  const y=((event.clientY-rect.top)/rect.height-.5)*8;
  card.style.setProperty('--follow-x',`${x.toFixed(1)}px`);
  card.style.setProperty('--follow-y',`${y.toFixed(1)}px`);
},{passive:true});
grid.addEventListener('pointerleave',()=>{trackedCard?.classList.remove('pointer-tracking');trackedCard=null},{passive:true});
function render(){saveFilters();renderFacets();renderSelected();renderCards();document.querySelector('#showResults').textContent='Показать результаты · '+currentRecords().length}
function resetAll(){search.value='';facets.forEach(f=>selected[f.key].clear());sort.value='curated';render()}
document.querySelector('#searchForm').addEventListener('submit',e=>{e.preventDefault();render()});search.addEventListener('input',render);sort.addEventListener('change',render);document.querySelector('#resetFilters').addEventListener('click',resetAll);
const panel=document.querySelector('#filterPanel'),backdrop=document.querySelector('#filterBackdrop'),openButton=document.querySelector('#openFilters'),closeButton=document.querySelector('#closeFilters');let lastFocus=null;
function openPanel(){lastFocus=openButton;panel.inert=false;panel.classList.add('is-open');panel.setAttribute('aria-hidden','false');backdrop.classList.add('is-open');openButton.setAttribute('aria-expanded','true');document.body.style.overflow='hidden';closeButton.focus()}
function closePanel(){panel.classList.remove('is-open');panel.inert=true;panel.setAttribute('aria-hidden','true');backdrop.classList.remove('is-open');openButton.setAttribute('aria-expanded','false');document.body.style.overflow='';if(lastFocus?.focus)lastFocus.focus()}
openButton.addEventListener('click',openPanel);closeButton.addEventListener('click',closePanel);backdrop.addEventListener('click',closePanel);document.querySelector('#showResults').addEventListener('click',closePanel);document.addEventListener('keydown',e=>{if(e.key==='Escape'&&panel.classList.contains('is-open'))closePanel();if(e.key==='Tab'&&panel.classList.contains('is-open')){const focusable=[...panel.querySelectorAll('button:not(:disabled),input:not(:disabled),summary,a,select')].filter(el=>el.offsetParent!==null);if(e.shiftKey&&document.activeElement===focusable[0]){e.preventDefault();focusable.at(-1)?.focus()}else if(!e.shiftKey&&document.activeElement===focusable.at(-1)){e.preventDefault();focusable[0]?.focus()}}});


const url = new URLSearchParams(location.search);
const objectId = url.get('object');
const filterParams = new URLSearchParams();
function catalogLink(params) {
  return 'archive.html' + (params.size ? '?' + params : '');
}
function objectLink(id, filters = filterParams) {
  const params = new URLSearchParams(filters);
  params.set('object', id);
  return catalogLink(params);
}
function saveFilters() {

  for (const key of [...filterParams.keys()]) filterParams.delete(key);
  if (search.value.trim()) filterParams.set('q', search.value.trim());
  if (sort.value !== 'curated') filterParams.set('sort', sort.value);
  for (const facet of facets) {
    for (const value of selected[facet.key]) filterParams.append(facet.key, value);
  }
  if (location.protocol !== 'file:') history.replaceState(null, '', catalogLink(filterParams));
}

function showObject(record) {
  const detail = document.querySelector('#objectDetail');
  document.querySelector('#catalog').hidden = true;
  detail.hidden = false;
  const back = new URLSearchParams(url);
  back.delete('object');
  if (!record) {
    detail.innerHTML = '<h1>Карточка не найдена</h1><a href="archive.html">← В архив</a>';
    return;
  }
  document.title = record.title + ' — Архив музея Ламановой';
  const date = record.date || (record.period === 'Дата не указана' ? '' : record.period);

  const pictures = [[record.image, 'Общий вид'], ...record.photos];
  const fields = [
    ['Тип', record.category], ['Датировка', date], ['Исторический образец', record.modelDate],
    ['Регион', record.origin], ['Модель', record.model], ['Комплект и конструкция', record.construction],
    ['Назначение', record.function], ['Материалы', record.materials], ['Техника', record.techniques],
    ['Авторы и мастера', record.maker || record.people], ['Мастерская', record.workshop],
    ['Принадлежность', record.owner], ['Время и место создания', record.production],
    ['Маркировка', record.markings], ['Темы', record.themes]
  ].filter(([, value]) => value?.length);
  const [eventKey, eventText] = relatedEvents[record.id] || ['tour',''];
  const event = eventCards[eventKey];
  const eventPage = event.page + '&from=' + encodeURIComponent(url.toString());
  const affinity = other => 3 * Number(other.category === record.category) +
    other.themes.filter(theme => record.themes.includes(theme)).length +
    other.people.filter(person => record.people.includes(person)).length;
  const related = records.filter(other => other !== record && affinity(other))
    .sort((a,b) => affinity(b) - affinity(a)).slice(0, 3);

  detail.innerHTML = `
    <a class="detail-back" href="${catalogLink(back)}">← Архив</a>
    <div class="detail-spread">
      <figure class="detail-figure" id="objectGallery" aria-label="Галерея предмета">
        <div class="photo-stage">
          <button id="enlargePhoto" type="button" aria-label="Увеличить фото">
            <img id="detailPhoto" src="${record.image}" alt="${record.title}">
            <span aria-hidden="true">⤢</span>
          </button>
          <div class="photo-arrows">
            <button type="button" data-step="-1" aria-label="Предыдущая фотография">←</button>
            <button type="button" data-step="1" aria-label="Следующая фотография">→</button>
          </div>
        </div>
        <figcaption class="photo-caption" aria-live="polite">
          <span id="photoCaption">${pictures[0][1]}</span><span id="photoCount">1 / ${pictures.length}</span>
        </figcaption>
        <div class="photo-picks" aria-label="Фотографии">${pictures.map(([src,label],i) =>
          `<button type="button" data-photo="${i}" aria-label="${label}" aria-pressed="${i===0}"><img src="${src}" alt=""></button>`).join('')}</div>
      </figure>
      <div class="detail-copy">
        <a class="detail-category" href="${catalogLink(new URLSearchParams({category:record.category}))}">${record.category} ↗</a>
        <div class="detail-heading-line"><h1>${record.title}</h1>${shareButton(objectLink(record.id, new URLSearchParams()))}</div>
        ${date ? `<p class="detail-date">${date}</p>` : ''}
        <p class="detail-description">${record.desc}</p>
        <nav class="detail-jumps" aria-label="Разделы карточки">
          <a class="detail-button detail-button-accent" href="#in-museum">К событию <span aria-hidden="true">↓</span></a>
        </nav>
      </div>
    </div>
          <div class="detail-research">
      <div class="detail-stories">
        <section class="detail-story"><h2>${record.useTitle}</h2><p>${record.use}</p></section>
        ${record.detail ? `<section class="detail-story"><h2>Детали и устройство</h2><p>${record.detail}</p></section>` : ''}
      </div>
      <section id="passport" class="detail-passport">
        <h2>Характеристики</h2>
        <dl>${fields.map(([label, value]) => `<div><dt>${label}</dt><dd>${Array.isArray(value) ? value.join(', ') : value}</dd></div>`).join('')}</dl>
      </section>
    </div>
<section id="in-museum" class="detail-event">
        <img src="${record.image}" alt="" loading="lazy">
        <div class="detail-event-copy">
          <p class="detail-event-label">${event.type} «${event.title}»</p>
          <h2>${record.title}</h2>
          <p class="detail-event-line">${record.exhibition ? 'Этот предмет входил в выставку «Модные истории». Экспозицию можно посетить с Ольгой Парле.' : eventText}</p>
          <a class="detail-button detail-book" href="${eventPage}">Записаться <span aria-hidden="true">↗</span></a>
        </div>
      </section>
    ${related.length ? `
      <section class="detail-related">
        <h2>Связанные предметы</h2>
        <div>${related.map(item => `<a href="${objectLink(item.id, back)}"><img src="${item.image}" alt="" loading="lazy"><span>${item.title} ↗</span></a>`).join('')}</div>
      </section>` : ''}
    <div class="detail-end"><a class="detail-back" href="${catalogLink(back)}">← Вернуться к результатам</a></div>
    <dialog class="photo-dialog" id="photoDialog" aria-label="${record.title}">
      <form method="dialog"><button type="submit" aria-label="Закрыть фото">×</button></form>
      <img alt="${record.title}">
    </dialog>`;

  const gallery = detail.querySelector('#objectGallery');
  const photo = gallery.querySelector('#detailPhoto');
  const caption = gallery.querySelector('#photoCaption');
  const counter = gallery.querySelector('#photoCount');
  const dialog = detail.querySelector('#photoDialog');
  const thumbs = [...gallery.querySelectorAll('[data-photo]')];
  let activePhoto = 0;
  function selectPhoto(index) {
    activePhoto = (index + pictures.length) % pictures.length;
    const [src, label, crop] = pictures[activePhoto];
    photo.src = src;
    photo.alt = record.title + ' — ' + label;
    photo.style.transformOrigin = crop || '';
    photo.classList.toggle('photo-crop', Boolean(crop));
    caption.textContent = label;
    counter.textContent = (activePhoto + 1) + ' / ' + pictures.length;
    for (const [i, thumb] of thumbs.entries()) thumb.setAttribute('aria-pressed', String(i === activePhoto));
    if (dialog.open) {
      dialog.querySelector('img').src = src;
      dialog.querySelector('img').alt = photo.alt;
    }
  }
  for (const thumb of thumbs) thumb.addEventListener('click', () => selectPhoto(Number(thumb.dataset.photo)));
  for (const arrow of gallery.querySelectorAll('[data-step]')) {
    arrow.addEventListener('click', () => selectPhoto(activePhoto + Number(arrow.dataset.step)));
  }
  for (const surface of [gallery, dialog]) {
    surface.addEventListener('keydown', event => {
      if (!['ArrowLeft','ArrowRight'].includes(event.key)) return;
      event.preventDefault();
      selectPhoto(activePhoto + (event.key === 'ArrowRight' ? 1 : -1));
    });
  }
  gallery.querySelector('#enlargePhoto').addEventListener('click', () => {
    dialog.querySelector('img').src = photo.src;
    dialog.querySelector('img').alt = photo.alt;
    dialog.showModal();
  });
  dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });

}

if (objectId) {
  showObject(records.find(record => record.id === objectId));
} else {
  search.value = (url.get('q') || '').slice(0,160);
  if ([...sort.options].some(option => option.value === url.get('sort'))) sort.value = url.get('sort');
  for (const facet of facets) {
    for (const value of url.getAll(facet.key)) {
      if (facet.values.includes(value)) selected[facet.key].add(value);
    }
  }
  document.querySelector('#searchExamples').addEventListener('click', event => {
    const query = event.target.closest('[data-query]')?.dataset.query;
    if (!query) return;
    search.value = query;
    render();
  });
  render();
}
