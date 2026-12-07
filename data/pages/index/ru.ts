export default {
  dummy: {
    title: 'Мастер-классы от известных фигуристов',
    date: '5 декабря 2026 — 28 февраля 2027',
    logos: [
      { src: '/images/logos/major.svg', alt: 'Проект Мэра Москвы', href: 'https://www.mos.ru/', width: 90, height: 44 },
      { src: '/images/logos/winter.svg', alt: 'Зима в Москве', href: 'https://zima.mos.ru/', width: 111, height: 44 },
      { src: '/images/logos/dep.svg', alt: 'Департамент спорта города Москвы', href: 'https://www.mos.ru/moskomsport/', width: 128, height: 44 },
      { src: '/images/logos/mossport.svg', alt: 'Московский спорт', href: 'https://sport.mos.ru/', width: 146, height: 44 },
    ],
    entry: {
      label: 'Вход бесплатный',
      address: ['Лужники,', 'Южный спортивный центр'],
    },
    description: 'Скоро на сайте появится больше информации, расписание и подробности по всем активностям. Следите за обновлениями — будет интересно!',
    portal: {
      lead: 'С другими событиями вы можете ознакомиться на портале',
      linkText: 'Московского спорта',
      href: 'https://sport.mos.ru/',
    },
  },
  hero: {
    title: 'День фигурного катания в Лужниках',
    date: '16 января 2027 года',
    venue: 'Южный спортивный центр',
    admission: 'Бесплатно',
    registrationLinks: [
      { label: 'Регистрация на мастер-классы', href: '#master-classes' },
      { label: 'Регистрация на массовую тренировку', href: '#mass-training' },
    ],
    portal: {
      label: 'sport.mos.ru',
      href: 'https://sport.mos.ru/',
    },
    ageRating: '0+',
    logos: [
      { src: '/images/logos/major-white.svg', alt: 'Проект Мэра Москвы', href: 'https://www.mos.ru/', width: 90, height: 44 },
      { src: '/images/logos/winter-white.svg', alt: 'Зима в Москве', href: 'https://zima.mos.ru/', width: 111, height: 44 },
      { src: '/images/logos/dep-white.svg', alt: 'Департамент спорта города Москвы', href: 'https://www.mos.ru/moskomsport/', width: 128, height: 44 },
      { src: '/images/logos/mossport-white.svg', alt: 'Московский спорт', href: 'https://sport.mos.ru/', width: 146, height: 44 },
    ],
  },
  aboutEvent: {
    title: 'О событии',
    cards: [
      {
        title: 'Олимпийские чемпионы рядом',
        text: 'Участвуйте в мастер-классах совершенно бесплатно',
      },
      {
        title: 'Можно с нуля',
        text: 'Катайтесь под руководством известных фигуристов и профи',
      },
      {
        title: 'Бесплатно',
        text: 'Освойте базовые техники и научитесь более сложным элементам',
      },
      {
        title: 'Концерт и автограф-сессия',
        text: 'Попробуйте себя на льду независимо от уровня подготовки',
      },
    ],
  },
  masterClasses: {
    title: 'Мастер-классы',
    description: [
      'Полчаса на льду вместе с тренерами олимпийских чемпионов.',
      'Тренер показывает движения, инструкторы помогают повторить их в группе.',
    ],
    registrationLabel: 'Регистрация',
    note: 'участие не подтверждено',
    cards: [
      {
        name: 'Рафаэль Арутюнян',
        photo: '/images/mk/white-boy.jpg',
        photoAlt: 'Мальчик на коньках',
        time: '14:00–14:30',
        unconfirmed: true,
        registrationHref: null,
      },
      {
        name: 'Этери Тутберидзе',
        photo: '/images/mk/chinese-girl.jpg',
        photoAlt: 'Девушка на коньках',
        time: '14:30–15:00',
        unconfirmed: true,
        registrationHref: null,
      },
    ],
  },
  massTraining: {
    title: 'Массовая тренировка с чемпионами',
    time: '16:30–17:00',
    description: 'Участники делятся на группы до 20 человек, в каждой — свой инструктор. Фигуристы показывают базовые движения, участники повторяют.',
    registration: { label: 'Регистрация', href: null },
    athletes: [
      { name: 'Алексей Ягудин', description: 'Олимпийский чемпион' },
      { name: 'Евгения Медведева', description: 'Двукратная чемпионка мира, двукратный серебряный призер Олимпийских игр' },
      { name: 'Анна Щербакова', description: 'Олимпийская чемпионка' },
      { name: 'Петр Гуменник', description: 'Один из сильнейших одиночников России, чемпион России' },
    ],
  },
  schedule: {
    title: 'Программа дня',
    note: 'участие не подтверждено',
    items: [
      { time: '13:00–14:00', name: 'Открытие фестиваля' },
      { time: '14:00–14:30', name: 'Мастер-класс с Рафаэлем Арутюняном', unconfirmed: true },
      { time: '14:30–15:00', name: 'Мастер-класс с Этери Тутберидзе', unconfirmed: true },
      { time: '15:00–15:30', name: 'Выступление группы «Моя Мишель»' },
      { time: '16:30–17:00', name: 'Массовая тренировка на льду' },
      { time: '17:00–17:30', name: 'Выступление Bearwolf' },
      { time: '17:30–18:15', name: 'Автограф-сессия с фигуристами массовой тренировки' },
    ],
  },
  map: {
    title: 'Карта',
    address: ['Москва, Лужники, каток «Южный»', 'Южный спортивный центр, Лужники 24, стр. 7'],
    routeLinks: [
      { label: 'Как добраться', href: 'https://www.luzhniki.ru/objects/yuzhnyj-sportivnyj-centr/' },
      { label: 'Построить маршрут', href: 'https://yandex.ru/maps/-/CLdjrFzM' },
    ],
    stops: ['Вход для участников', 'Здание проката', 'Сцена', 'Вход для зрителей'],
    image: '/images/map/map.jpg',
    imageAlt: 'Карта катка «Южный» с четырьмя отметками и станцией метро «Воробьёвы горы»',
  },
  concert: {
    title: 'Концерт',
    artists: [
      { name: 'Группа «Моя Мишель»', time: '15:00–15:30', photo: '/images/concert/mishel.jpg' },
      { name: 'Bearwolf', time: '17:00–17:30', photo: '/images/concert/bearwolf.jpg' },
    ],
  },
  previousWinter: {
    title: 'Как это было прошлой зимой',
    photos: [
      { src: '/images/how-it-was/1.jpg', alt: 'Участники зимнего фестиваля на катке перед стадионом «Лужники»' },
      { src: '/images/how-it-was/2.jpg', alt: 'Артист с микрофоном приветствует зрителей у катка' },
      { src: '/images/how-it-was/3.jpg', alt: 'Участники повторяют движения инструктора на массовой тренировке' },
      { src: '/images/how-it-was/4.jpg', alt: 'Две участницы в голубых куртках на катке' },
      { src: '/images/how-it-was/5.jpg', alt: 'Участники тренировки поднимают руки над головой' },
      { src: '/images/how-it-was/6.jpg', alt: 'Участница в бордовой куртке на фоне катающихся' },
      { src: '/images/how-it-was/7.jpg', alt: 'Посетители катаются на коньках при свете прожекторов' },
      { src: '/images/how-it-was/8.jpg', alt: 'Взрослый на коньках наклоняется к ребёнку в розовом комбинезоне' },
      { src: '/images/how-it-was/9.jpg', alt: 'Фигуристка поднимает руки во время снегопада' },
      { src: '/images/how-it-was/10.jpg', alt: 'Трое участников держатся за руки на льду' },
      { src: '/images/how-it-was/11.jpg', alt: 'Взрослый и ребёнок раскинули руки на катке' },
      { src: '/images/how-it-was/12.jpg', alt: 'Общий вид катка с участниками фестиваля и большим экраном' },
      { src: '/images/how-it-was/13.jpg', alt: 'Групповая фотография участников на вечернем катке' },
      { src: '/images/how-it-was/14.jpg', alt: 'Фигуристка выступает перед зрителями на льду' },
      { src: '/images/how-it-was/15.jpg', alt: 'Фигуристка в красном ведёт групповое упражнение на льду' },
    ],
  },
  organizers: {
    title: 'Организаторы',
    logos: [
      { src: '/images/logos/major.svg', alt: 'Проект Мэра Москвы', href: 'https://www.mos.ru/', width: 123, height: 60 },
      { src: '/images/logos/winter.svg', alt: 'Зима в Москве', href: 'https://zima.mos.ru/', width: 127, height: 50 },
      { src: '/images/logos/dep.svg', alt: 'Департамент спорта города Москвы', href: 'https://www.mos.ru/moskomsport/', width: 175, height: 60 },
      { src: '/images/logos/mossport.svg', alt: 'Московский спорт', href: 'https://sport.mos.ru/', width: 166, height: 50 },
    ],
  },
  faq: {
    title: 'Вопросы и ответы',
    images: {
      decorLeft: '/images/faq/decor-left.svg',
      decorRight: '/images/faq/decor-right.svg',
      arrowDown: '/images/faq/arrow-down.svg',
      arrowUp: '/images/faq/arrow-up.svg',
    },
    items: [
      {
        question: 'Как одеться и что взять с собой?',
        answer: 'Одевайтесь тепло и по погоде: куртка, шапка, перчатки и спортивные штаны — в джинсах на льду холодно и неудобно. Для детей обязательно берите шлем.',
      },
      {
        question: 'Можно прийти без коньков?',
        answer: 'Да, на территории есть прокат. Но коньков может не хватить, а нужного размера не оказаться. Поэтому лучше брать свои — так надежнее.',
      },
      {
        question: 'Где переодеться и оставить вещи?',
        answer: 'Переодеться и оставить личные вещи можно в здании проката — там предусмотрены локеры для хранения. Обратите внимание, что количество локеров ограничено.',
      },
      {
        question: 'У меня нет опыта, я справлюсь?',
        answer: 'Тренировки и мастер-классы рассчитаны на разные уровни подготовки, включая новичков. В основном вас ждут базовые движения, а рядом всегда будет инструктор.',
      },
      {
        question: 'Есть ли ограничения по возрасту?',
        answer: 'Возрастных ограничений для участия нет. Дети до 14 лет могут выходить на лед только в сопровождении родителя, который должен оставаться рядом с ребенком на протяжении всей программы. С 14 лет можно кататься самостоятельно. Регистрация необходима и для ребенка, и для сопровождающего взрослого.',
      },
      {
        question: 'Как узнать свою группу?',
        answer: 'Списки вывешиваем на входе. Группы собраны по алфавиту — ищите свою фамилию.',
      },
      {
        question: 'Можно попасть на оба мастер-класса?',
        answer: 'Можно, мастер-классы идут друг за другом, поэтому можно записаться на оба. Регистрация отдельная на каждого тренера — на входе ищите свою фамилию в двух списках.',
      },
    ],
  },
}
