/* ── Переключатели для вопросов, которые ждут ответа клиентки ───────────────
   nurse / groupSize .show=true — вместо заглушки показывается текст плитки
   (его нужно вписать в ADV: d:['…','…']). showQuestionTiles=false — плитки-вопросы скрыты совсем. */
const FEATURES={
 nurse:{show:true},        // медбике / дәрігер
 groupSize:{show:true},    // бала саны в группе
 schoolPrep:{show:true},    // блок «Мектепке дайындық» (заглушка)
 transport:{show:true},     // развозка
 showQuestionTiles:true,    // false = плитки-вопросы «медбике», «бала саны» вообще не показывать
};

const TEL='+77713854141',TELD='+7 771 385 41 41',WA='https://wa.me/77713854141';
const IG='https://www.instagram.com/sadik_aikorkem.nurtas/';
const MAP='https://2gis.kz/shymkent/firm/70000001110212383';

const ICONS={
 phone:'<svg viewBox="0 0 24 24"><path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.58 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z"/></svg>',
 wa:'<svg viewBox="0 0 24 24"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.25-.12-1.47-.72-1.7-.8-.23-.09-.4-.13-.56.12-.17.25-.64.8-.79.97-.14.17-.29.19-.54.06a6.7 6.7 0 0 1-3.35-2.93c-.25-.43.25-.4.72-1.33a.46.46 0 0 0-.02-.44c-.06-.12-.56-1.35-.77-1.85-.2-.48-.41-.42-.56-.43h-.48a.92.92 0 0 0-.67.31 2.8 2.8 0 0 0-.87 2.08 4.86 4.86 0 0 0 1.02 2.58 11.1 11.1 0 0 0 4.26 3.77c1.58.68 2.2.74 3 .62.48-.07 1.47-.6 1.68-1.18.2-.58.2-1.08.14-1.18-.06-.1-.22-.16-.47-.28z"/></svg>',
 pin:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>',
 kid:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="7" r="4"/><path d="M5 21c0-4 3-7 7-7s7 3 7 7"/></svg>',
 food:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 3v7a2 2 0 0 0 4 0V3M7 10v11M17 3c-1.7 1.3-2.5 3.5-2.5 6 0 1.7.8 3 2.5 3v9"/></svg>',
 tree:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22v-6"/><path d="M12 3 6 11h3l-4 5h14l-4-5h3z"/></svg>',
 camera:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 7l13-3 1 4-13 3z"/><circle cx="9" cy="8" r="1"/><path d="M5 11v7a2 2 0 0 0 2 2h1M17 8l4-1v5l-4-1"/></svg>',
 clock:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
 shield:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/></svg>',
 book:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5a2 2 0 0 1 2-2h6v17H6a2 2 0 0 0-2 2z"/><path d="M20 5a2 2 0 0 0-2-2h-6v17h6a2 2 0 0 1 2 2z"/></svg>',
 medic:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="7" width="18" height="13" rx="3"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M12 11v5M9.5 13.5h5"/></svg>',
 people:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="8" r="3"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6"/><circle cx="17" cy="9" r="2.5"/><path d="M16.5 14.2A5 5 0 0 1 21 19"/></svg>',
 star:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5L2.5 9.4l6.6-.9z"/></svg>',
 home:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/></svg>',
 palette:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a9 9 0 1 0 0 18c1.5 0 2-1 1.5-2-.5-1.2.3-2 1.5-2H17a4 4 0 0 0 4-4c0-5.5-4-10-9-10z"/><circle cx="7.5" cy="11" r="1"/><circle cx="10.5" cy="7" r="1"/><circle cx="15" cy="7.5" r="1"/></svg>',
 cap:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c0 1.5 2.7 3 6 3s6-1.5 6-3v-5M22 9v6"/></svg>',
 heart:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 21s-7.5-4.7-9.5-9.3C1 8 3.3 4.5 6.8 4.5c2 0 3.6 1 5.2 2.8 1.6-1.8 3.2-2.8 5.2-2.8 3.5 0 5.8 3.5 4.3 7.2C19.5 16.3 12 21 12 21z"/></svg>',
 check:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7"/></svg>',
 person:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-8 8-8s8 3.6 8 8"/></svg>',
 photo:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="6" width="18" height="14" rx="3"/><circle cx="12" cy="13" r="3.5"/><path d="M8 6l1.5-2h5L16 6"/></svg>',
 video:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="14" height="14" rx="3"/><path d="M17 10l4-2.5v9L17 14z"/></svg>',
 doc:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h6"/></svg>',
 bus:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 16V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v10"/><path d="M4 10h16"/><path d="M2 13h2M20 13h2"/><circle cx="7.5" cy="16.5" r="1.8"/><circle cx="16.5" cy="16.5" r="1.8"/><path d="M4 16h1.7M9.3 16h5.4M18.3 16H20"/><path d="M6 19.5v1M18 19.5v1"/></svg>',
};

const T={
brand:['Ай Көркем','Ай Көркем'],brandSub:['бөбекжай бақшасы','детский сад'],
demo:['Сайт превьюі','Превью сайта'],
eyebrow:['Жеке бөбекжай бақшасы · Шымкент','Частный детский сад · Шымкент'],
h1:['«Ай Көркем» бөбекжай бақшасы','Детский сад «Ай Көркем»'],
lead:['Балаларды 2 жастан 6 жасқа дейін қазақ тілінде тәрбиелеп, оқытатын бөбекжай бақша.','Детский сад, где детей от 2 до 6 лет воспитывают и обучают на казахском языке.'],
ageLine:['2–6 жас аралығындағы балалар','Дети от 2 до 6 лет'],
addrDisp:['Шымкент, Нұртас ш/а, Тасқескен к-сі, 65','г. Шымкент, мкр. Нуртас, ул. Таскескен, 65'],
orientL:['Бағдар:','Ориентир:'],orientPh:['[нақтыланады]','[уточняется]'],
call:['Қоңырау шалу','Позвонить'],
advT:['Біздің артықшылықтарымыз','Наши преимущества'],
tbd:['нақтыланады','уточняется'],
about:['Біз туралы','О нас'],
aboutP:['«Ай Көркем» бөбекжай бақшасы үш қабатты екі ғимаратта және бір қабатты бір ғимаратта орналасқан.','Детский сад «Ай Көркем» расположен в двух трёхэтажных зданиях и одном одноэтажном.'],
aboutRooms:['Корпустарда мыналар бар:','В корпусах расположены:'],
rooms:[['топтың бөлмелері: ойын бөлмесі, жатын бөлме, қабылдау бөлмесі, дәретхана','групповые комнаты: игровая, спальня, приёмная, санузел'],['меңгеруші мен әдіскердің кабинеттері','кабинеты заведующей и методиста'],['медициналық кабинет, емшара кабинеті, оқшаулау бөлмесі (изолятор)','медицинский кабинет, процедурный кабинет, изолятор'],['шаруашылық меңгерушісі мен қоймашының бөлмелері','кабинеты заведующего хозяйством и кладовщика'],['асхана, дайындау цехы, ас үй ыдыстарын жуу бөлмесі','столовая, заготовочный цех, моечная кухонной посуды'],['салқындату камерасы, құрғақ азық-түлік және көкөніс қоймалары','холодильная камера, склады сухих продуктов и овощей'],['кір жуатын бөлме','прачечная']],
aboutEq:['Бөлмелер заманауи талаптарға сай жабдықталған. Балалардың денсаулығын нығайтуға, салауатты өмір салтын қалыптастыруға толық мүмкіндік жасалған.','Помещения оборудованы в соответствии с современными требованиями. Созданы все условия для укрепления здоровья детей и формирования здорового образа жизни.'],
aboutYard:['Әр топқа арналған жеке алаң бар. Ойын алаңы безендірілген және қажетті ойын құралдарымен жабдықталған, қимылды ойындар өткізуге барлық мүмкіндік жасалған. Балабақша аумағы көгалдандырылған, газондандырылған және қоршалған.','У каждой группы есть своя площадка. Игровая площадка оформлена и оснащена всем необходимым, есть условия для подвижных игр. Территория детского сада озеленена, засеяна газоном и огорожена.'],
st1:['11','11'],st1l:['топ','групп'],st2:['2–6','2–6'],st2l:['жас','лет'],st3:['3','3'],st3l:['мезгіл тамақ','раза питание в день'],
clubsT:['Үйірмелер мен қосымша сабақтар','Кружки и дополнительные занятия'],
prepT:['Мектепке дайындық','Подготовка к школе'],
prepP:['Балабақшада мектепалды даярлық тобы бар: балалар мектепке оқуға, жазуға, санауға дайындалады.','В детском саду есть подготовительная группа: дети готовятся к школе — учатся читать, писать и считать.'],
missionT:['Біздің миссиямыз','Наша миссия'],
missionP:['Біздің мақсатымыз — әр бала өзін қауіпсіз, жайлы сезінетін, қызығушылығы мен қабілеті ашылатын орта қалыптастыру. Балалардың денсаулығын нығайтуға, оларды жан-жақты дамытуға және ата-аналармен сенімді қарым-қатынас орнатуға ұмтыламыз.','Наша цель — создать среду, в которой каждый ребёнок чувствует себя в безопасности и комфорте, а его интересы и способности раскрываются. Мы стремимся укреплять здоровье детей, всесторонне развивать их и выстраивать доверительные отношения с родителями.'],
whyT:['Неге бізді таңдайды?','Почему выбирают нас?'],
why:[
 ['11 топ жұмыс істейді','Работают 11 групп'],
 ['Барлық топта тәрбие мен оқыту қазақ тілінде','Во всех группах воспитание и обучение на казахском языке'],
 ['2 жастан 6 жасқа дейінгі балаларды қабылдаймыз','Принимаем детей от 2 до 6 лет'],
 ['Үйірмелер: ағылшын тілі, орыс тілі, таэквондо, логопед, хореография','Кружки: английский, русский, таэквондо, логопед, хореография'],
 ['Балабақшаның барлық аумағы бейнебақылаумен қамтылған','Вся территория детского сада охвачена видеонаблюдением'],
 ['Жайлы ғимараттар: заманауи талаптарға сай жабдықталған бөлмелер','Уютные здания: помещения оборудованы по современным требованиям'],
 ['Әр топқа арналған жеке алаң, көгалдандырылған және қоршалған аумақ','У каждой группы своя площадка, территория озеленена и огорожена'],
 ['Жұмыс уақыты 8:00–18:30, күніне 3 мезгіл тамақ','Режим работы 8:00–18:30, трёхразовое питание']
],
dirT:['Басшы','Руководитель'],head:['Меңгеруші','Заведующая'],
photoNote:['Фото жіберілгеннен кейін қосылады','Фото будет добавлено после получения'],
dirIntro:['Балабақшаны меңгеруші басқарады. Ата-аналар кез келген сұрақ бойынша тікелей хабарласа алады — байланыс деректері төменде.','Детским садом руководит заведующая. По любым вопросам родители могут обратиться напрямую — контакты ниже.'],
gal:['Фотогалерея','Фотогалерея'],
galnote:['Балабақшаның топтары, ауласы мен ішкі бөлмелерінің фотосуреттері жіберілгеннен кейін қосылады.','Фотографии групп, двора и внутренних помещений будут добавлены после получения.'],
videoT:['Бейне','Видео'],
openIg:['Instagram-да көру: @sadik_aikorkem.nurtas','Смотреть в Instagram: @sadik_aikorkem.nurtas'],
safeT:['Қауіпсіздік','Безопасность'],
safeP:['Құрметті ата-аналар! Біздің балабақшада балалардың қауіпсіздігі мен тыныштығы — басты назарда. Осы мақсатта балабақшаның барлық аумағы толықтай заманауи бейнебақылау жүйесімен жабдықталған. Балалардың топтағы, ойын алаңындағы және балабақшаның басқа да ортақ аумақтарындағы қауіпсіздігі бейнебақылау арқылы қадағаланады. Біз үшін әр баланың қауіпсіздігі, жайлылығы мен амандығы өте маңызды. Сіздердің сенімдеріңіз — біздің басты құндылығымыз!','Уважаемые родители! В нашем детском саду безопасность и спокойствие детей — в центре внимания. Для этого вся территория детского сада полностью оборудована современной системой видеонаблюдения. За безопасностью детей в группе, на игровой площадке и в других общих помещениях следят с помощью видеонаблюдения. Для нас очень важны безопасность, комфорт и благополучие каждого ребёнка. Ваше доверие — наша главная ценность!'],
groups:['Топтар','Группы'],
groupsP:['Балабақшада 11 топ жұмыс істейді. Барлық топта тәрбие мен оқыту қазақ тілінде жүргізіледі. Балалардың жасы — 2 мен 6 жас аралығы.','В детском саду работают 11 групп. Во всех группах воспитание и обучение ведутся на казахском языке. Возраст детей — от 2 до 6 лет.'],

sched:['Жұмыс уақыты','Режим работы'],schedP:['8:00–18:30.','С 8:00 до 18:30.'],
food:['Тамақтану','Питание'],foodP:['Күніне 3 мезгіл тамақ беріледі.','Питание трёхразовое.'],
prices:['Бағасы','Стоимость'],priceV:['Айына 25 000 ₸','25 000 ₸ в месяц'],
docs:['Құжаттар','Документы'],
d1:['Лицензия','Лицензия'],d1s:['құжат келгеннен кейін қосылады','добавим, когда получим документ'],
d2:['Балабақша жарғысы','Устав детского сада'],d2s:['құжат келгеннен кейін қосылады','добавим, когда получим документ'],
d3:['Мәзір','Меню'],d3s:['құжат келгеннен кейін қосылады','добавим, когда получим документ'],
req:['Деректемелер','Реквизиты'],
rq:[['Атауы','Наименование','«Ясли сад «Ай Көркем»» жауапкершілігі шектеулі серіктестігі','ТОО «Ясли сад «Ай Көркем»»'],
['БСН','БИН','230640002084','230640002084'],
['Нақты мекенжай','Фактический адрес','Шымкент қаласы, Нұртас мкр., Таскескен көшесі, 65','г. Шымкент, мкр. Нуртас, ул. Таскескен, 65'],
['Меңгеруші','Заведующая','Мамашарипова Нұргүл Ануарқызы','Мамашарипова Нургул Ануаровна'],
['Тәрбие тілі','Язык воспитания','қазақ тілі','казахский']],
contacts:['Байланыс','Контакты'],
cPhone:['Телефон','Телефон'],cWa:['WhatsApp','WhatsApp'],cAddr:['Мекенжай','Адрес'],cHours:['Жұмыс уақыты','Часы работы'],
hoursDisp:['8:00–18:30','8:00–18:30'],
map:['2ГИС-те ашу','Открыть в 2ГИС'],
foot:['© 2026 «Ясли сад «Ай Көркем»» ЖШС · БСН 230640002084 · Сайт превьюі','© 2026 ТОО «Ясли сад «Ай Көркем»» · БИН 230640002084 · Превью сайта'],
nav:[['adv','Артықшылықтар','Преимущества'],['about','Біз туралы','О нас'],['clubs','Үйірмелер','Кружки'],['why','Неге біз?','Почему мы?'],['gallery','Фото','Фото'],['groups','Топтар','Группы'],['contacts','Байланыс','Контакты']]
};

/* Плитки «Біздің артықшылықтарымыз». ph:true = заглушка «нақтыланады». flag = ключ в FEATURES. */
const ADV=[
 {ic:'food',  c:'#f8a825', t:['Тамақтану','Питание'], d:['Күніне 3 мезгіл тамақ','Трёхразовое питание']},
 {ic:'tree',  c:'#1f9e4b', t:['Аумақ және ойын алаңдары','Территория и игровые площадки'], d:['Әр топтың өз алаңы бар, аумақ көгалдандырылған және қоршалған','У каждой группы своя площадка, территория озеленена и огорожена']},
 {ic:'camera',c:'#0b8fd0', t:['Бейнебақылау','Видеонаблюдение'], d:['Балабақшаның барлық аумағы заманауи бейнебақылау жүйесімен жабдықталған','Вся территория детского сада оборудована современной системой видеонаблюдения']},
 {ic:'clock', c:'#7b3fb5', t:['Жұмыс тәртібі','Режим работы'], d:['8:00–18:30','8:00–18:30']},
 {ic:'shield',c:'#e0002b', t:['Қауіпсіздік','Безопасность'], d:['Аумақ қоршалған, балалардың қауіпсіздігі бейнебақылау арқылы қадағаланады','Территория огорожена, за безопасностью детей следят с помощью видеонаблюдения']},
 {ic:'book',  c:'#2e2a86', t:['Оқыту','Обучение'], d:['Барлық топта тәрбие мен оқыту қазақ тілінде','Во всех группах воспитание и обучение на казахском языке']},
 {ic:'medic', c:'#0b8fd0', flag:'nurse', t:['Медбике','Медсестра'], d:['Балалардың денсаулығын күнделікті бақылайтын медбике бар','Есть медсестра, которая ежедневно следит за здоровьем детей']},
 {ic:'people',c:'#1f9e4b', flag:'groupSize', t:['Топтағы бала саны','Количество детей в группе'], d:['Әр топта 25 бала','В каждой группе 25 детей']},
 {ic:'bus',   c:'#e8590c', flag:'transport', t:['Тасымалдау','Развозка'], d:['Балаларды тасымалдау қызметі бар','Есть развозка детей']},
];

/* Топтардың атаулары (клиенттің фотосы бойынша, реті сақталған) */
const GROUPS=['Дарын','Құлыншақ','Гүлдер','Тұлпар','Балбұлақ','Болашақ','Бәйтерек','Балапан','Ақжібек','Балбөбек','Күншуақ'];
const GCOLORS=['#f8a825','#0b8fd0','#e0002b','#1f9e4b','#7b3fb5','#e8590c','#0b8f7a','#d6336c','#2e2a86','#c98a00','#3b8fd9'];

const CLUBS=[
 {e:'🇬🇧',c:'#0b8fd0',n:['Ағылшын тілі','Английский язык'],d:['Шет тіліне ерте жастан қызығушылық оятып, сөздік қорын кеңейтеді.','Пробуждает интерес к иностранному языку с ранних лет и расширяет словарный запас.']},
 {e:'🇷🇺',c:'#e0002b',n:['Орыс тілі','Русский язык'],d:['Баланың сөйлеу тілін дамытып, тілдік ортамен танысуына көмектеседі.','Развивает речь ребёнка и помогает познакомиться с языковой средой.']},
 {e:'🥋',c:'#f8a825',n:['Таэквондо','Таэквондо'],d:['Дене шынықтырып, ептілік пен тәртіпке, төзімділікке баулиды.','Укрепляет физическую форму, воспитывает ловкость, дисциплину и выносливость.']},
 {e:'🗣️',c:'#1f9e4b',n:['Логопед','Логопед'],d:['Дыбыстарды дұрыс айтуға және сөйлеу тілінің дамуына көмектеседі.','Помогает правильно произносить звуки и развивать речь.']},
 {e:'💃',c:'#7b3fb5',n:['Хореография','Хореография'],d:['Ырғақ сезімін, икемділік пен сахнада өзін еркін ұстауды дамытады.','Развивает чувство ритма, пластику и уверенность на сцене.']},
];

const PHOTOS=[
 {src:'img/event.jpg',w:1600,h:1200,cap:['Балабақша ауласындағы мереке','Праздник на площадке детского сада']},
 {src:'img/building.jpg',w:1600,h:1200,cap:['Балабақшаға кіреберіс','Вход в детский сад']}
];
const VIDEOS=[
 {n:1,cap:['Мерекелік іс-шара','Праздничное мероприятие']},
 {n:2,cap:['Балабақша және ұлттық бұрыш','Детский сад и национальный уголок']},
 {n:3,cap:['Сабақтан көрініс','Фрагмент занятия']},
 {n:4,cap:['Арт-терапия сабағы','Занятие арт-терапией']},
 {n:5,cap:['«Хан талапай» ойыны · спорт залы','Игра «Хан талапай» · спортивный зал']}
];

let L=+(localStorage.getItem('akl')||0);const $=id=>document.getElementById(id);const t=k=>T[k][L];
const ph=s=>`<span class="ph">${s}</span>`;
let LB=0;

function icons(){document.querySelectorAll('[data-ic]').forEach(e=>{if(!e.dataset.done){e.innerHTML=ICONS[e.dataset.ic]||'';e.dataset.done=1}})}
function feat(k){return FEATURES[k]||{show:false}}

function draw(){
 const navHtml=T.nav.map(n=>`<a href="#${n[0]}">${n[1+L]}</a>`).join('');
 $('nav').innerHTML=navHtml; $('mmenu').innerHTML=navHtml;
 $('lang').innerHTML=`<div class="lang"><button data-l="0" aria-pressed="${!L}">KZ</button><button data-l="1" aria-pressed="${!!L}">RU</button></div>`;
 document.querySelectorAll('[data-t]').forEach(e=>e.textContent=t(e.dataset.t));
 document.querySelectorAll('.logo .lg b').forEach(e=>e.textContent=t('brand'));
 document.querySelectorAll('.logo .lg small').forEach(e=>e.textContent=t('brandSub'));
 $('addrline').textContent=t('addrDisp');
 $('orientv').innerHTML=ph(t('orientPh'));
 // преимущества
 $('advbox').innerHTML=ADV.map(a=>{
  const isQ=a.flag&&!feat(a.flag).show;
  if(a.flag&&FEATURES.showQuestionTiles===false) return '';
  return `<div class="tile${isQ?' q':''}" style="--c:${a.c}"><span class="tic">${ICONS[a.ic]}</span><b>${a.t[L]}</b>${isQ?`<span class="badge">${t('tbd')}</span>`:`<p>${a.d[L]}</p>`}</div>`;
 }).join('');
 $('rooms').innerHTML=T.rooms.map(r=>`<li>${r[L]}</li>`).join('');
 $('clublist').innerHTML=CLUBS.map(c=>`<div class="club" style="--c:${c.c}"><span class="ce">${c.e}</span><b>${c.n[L]}</b><p>${c.d[L]}</p></div>`).join('');
 // мектепке дайындық
 const prepSec=$('prep');
 if(!FEATURES.schoolPrep.show){prepSec.hidden=true}else{prepSec.hidden=false;
  $('prepbox').innerHTML=`<p>${t('prepP')}</p>`;}
 $('whylist').innerHTML=T.why.map(w=>`<li><span class="ck">${ICONS.check}</span><span>${w[L]}</span></li>`).join('');
 $('gal').innerHTML=PHOTOS.map((p,i)=>`<a href="${p.src}" data-i="${i}"><div class="fr"><img src="${p.src}" width="${p.w}" height="${p.h}" alt="${p.cap[L]}" loading="lazy"></div><span class="c">${p.cap[L]}</span></a>`).join('');
 $('galnote').textContent=t('galnote');
 $('vids').innerHTML=VIDEOS.map(v=>`<figure><video controls preload="none" playsinline poster="v/p${v.n}.jpg" src="v/v${v.n}.mp4"></video><figcaption>${v.cap[L]}</figcaption></figure>`).join('');
 $('igcard').href=IG;$('igcard').textContent='📷 '+t('openIg');
 $('grp').innerHTML=GROUPS.map((g,i)=>`<li class="g" style="--c:${GCOLORS[i%GCOLORS.length]}"><span class="gn">${i+1}</span><b>${L?'<small>группа</small>':''}<span>${L?'«'+g+'»':'«'+g+' тобы»'}</span></b></li>`).join('');
 $('price').innerHTML=`<p class="pricev">${t('priceV')}</p>`;
 $('dcs').innerHTML=['d1','d2','d3'].map(k=>`<li><b>${t(k)}</b><small>${t(k+'s')}</small></li>`).join('');
 $('req').innerHTML='<dl>'+T.rq.map(r=>`<dt>${r[L]}</dt><dd>${/^\[/.test(r[2+L])?ph(r[2+L]):r[2+L]}</dd>`).join('')+'</dl>';
 $('cnt').innerHTML=`<dl><dt>${t('cPhone')}</dt><dd><a href="tel:${TEL}">${TELD}</a></dd><dt>${t('cWa')}</dt><dd><a href="${WA}" target="_blank" rel="noopener">${TELD}</a></dd><dt>Instagram</dt><dd><a href="${IG}" target="_blank" rel="noopener">@sadik_aikorkem.nurtas</a></dd><dt>${t('cAddr')}</dt><dd>${t('addrDisp')}</dd><dt>${t('orientL').replace(':','')}</dt><dd>${ph(t('orientPh'))}</dd><dt>${t('cHours')}</dt><dd>${t('hoursDisp')}</dd></dl><a class="btn bwa" href="${WA}" target="_blank" rel="noopener"><i class="ic">${ICONS.wa}</i>WhatsApp</a><a class="btn b2" href="${MAP}" target="_blank" rel="noopener">${t('map')}</a>`;
 $('maplink').href=MAP;$('maplink').textContent=t('map');
 $('foot').innerHTML=t('foot')+' · <a href="'+IG+'" target="_blank" rel="noopener">📷 @sadik_aikorkem.nurtas</a>';
 document.documentElement.lang=L?'ru':'kk';
 document.title=t('h1')+' · Шымкент';
 icons();
}
$('lang').onclick=e=>{const b=e.target.closest('button');if(b){L=+b.dataset.l;localStorage.setItem('akl',L);draw()}};
// мобильное меню
(function(){const b=$('burger'),m=$('mmenu');
 const set=o=>{m.classList.toggle('on',o);b.setAttribute('aria-expanded',o);b.classList.toggle('x',o)};
 b.onclick=()=>set(!m.classList.contains('on'));
 m.onclick=e=>{if(e.target.closest('a'))set(false)};
})();
$('gal').onclick=e=>{const a=e.target.closest('a');if(a){e.preventDefault();LB=+a.dataset.i;lbShow()}};
function lbShow(){const lb=$('lb'),p=PHOTOS[LB];lb.querySelector('img').src=p.src;lb.querySelector('.c').textContent=p.cap[L]+' · '+(LB+1)+' / '+PHOTOS.length;lb.classList.add('on')}
(function(){const lb=$('lb'),close=()=>lb.classList.remove('on');
 lb.querySelector('.x').onclick=close;lb.querySelector('.p').onclick=()=>{LB=(LB+PHOTOS.length-1)%PHOTOS.length;lbShow()};lb.querySelector('.n').onclick=()=>{LB=(LB+1)%PHOTOS.length;lbShow()};
 lb.onclick=e=>{if(e.target===lb)close()};addEventListener('keydown',e=>{if(!lb.classList.contains('on'))return;if(e.key==='Escape')close();if(e.key==='ArrowLeft')lb.querySelector('.p').click();if(e.key==='ArrowRight')lb.querySelector('.n').click()});
})();
draw();
