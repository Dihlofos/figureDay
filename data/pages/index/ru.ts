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
    title: 'Ближайшие мастер-классы',
    subtitle: 'Регистрация откроется позже. Следите за обновлениями!',
    cards: [
      {
        name: 'Мастер-класс от известного фигуриста',
        photo: '/images/mk/orange-girl.jpg',
        photoAlt: 'Девушка на коньках',
        date: '26 декабря',
        time: '14:00–15:00',
      },
      {
        name: 'Мастер-класс от известного фигуриста',
        photo: '/images/mk/white-boy.jpg',
        photoAlt: 'Мальчик на коньках',
        date: '9 Января',
        time: '14:00–15:00',
      },
      {
        name: 'Мастер-класс от известного фигуриста',
        photo: '/images/mk/chinese-girl.jpg',
        photoAlt: 'Девушка на коньках',
        date: '10 Января',
        time: '14:00–15:00',
      },
    ],
  },
  massTraining: {
    title: 'Массовая тренировка с чемпионами',
    time: '16:30–17:00',
  },
  schedule: {
    title: 'Расписание',
    decor: '/images/schedule/decor.svg',
    items: [
      {
        date: '26 декабря',
        time: '14:00–15:00',
        name: 'Мастер-класс от известного фигуриста',
      },
      {
        date: '9 Января',
        time: '14:00–15:00',
        name: 'Мастер-класс от известного фигуриста',
      },
      {
        date: '10 Января',
        time: '14:00–15:00',
        name: 'Мастер-класс от известного фигуриста',
      },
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
  organizers: {
    title: 'Организаторы',
    logos: [
      { src: '/images/logos/major-white.svg', alt: 'Проект Мэра Москвы', href: 'https://www.mos.ru/', width: 122, height: 60 },
      { src: '/images/logos/winter-white.svg', alt: 'Зима в Москве', href: 'https://zima.mos.ru/', width: 126, height: 50 },
      { src: '/images/logos/dep-white.svg', alt: 'Департамент спорта города Москвы', href: 'https://www.mos.ru/moskomsport/', width: 174, height: 60 },
      { src: '/images/logos/mossport-white.svg', alt: 'Московский спорт', href: 'https://sport.mos.ru/', width: 166, height: 50 },
    ],
  },
  faq: {
    title: 'Вопросы и ответы',
    images: {
      decorRight: '/images/faq/decor.svg',
      arrowDown: '/images/faq/arrow-down.svg',
      arrowUp: '/images/faq/arrow-up.svg',
    },
    items: [
      {
        question: 'Как отменить регистрацию на мастер-класс?',
        answer: 'Если вы хотите отменить свою регистрацию, то сделать это нужно через сервис Timepad.',
      },
      {
        question: 'Есть ли ограничения по возрасту?',
        answer: 'Возрастных ограничений для участия нет. Дети до 14 лет могут выходить на лед только в сопровождении родителя, который должен оставаться рядом с ребенком на протяжении всей программы. С 14 лет можно кататься самостоятельно. Регистрация необходима и для ребенка, и для сопровождающего взрослого.',
      },
      {
        question: 'Нужны ли свои коньки или можно взять на месте?',
        answer: 'Всем зарегистрированным участникам коньки предоставляются бесплатно. Если у вас есть свои коньки, будем признательны, если вы возьмете их с собой.',
      },
      {
        question: 'Мастер-класс проходит в помещении или на улице?',
        answer: 'Все мастер-классы проходят на открытом катке «Южный» на территории ОК «Лужники».',
      },
      {
        question: 'Когда открывается регистрация на мастер-класс?',
        answer: 'Регистрация открывается за неделю до даты мастер-класса. Следите за анонсами в Телеграм-канале «Московский спорт».',
      },
      {
        question: 'Нужно ли покупать билет на каток или достаточно регистрации?',
        answer: 'Для участия нужна только регистрация на мастер-класс.',
      },
      {
        question: 'Нужно ли приходить заранее?',
        answer: 'Да, мы рекомендуем приходить за 30 минут до начала мастер-класса — на входе возможны очереди.',
      },
      {
        question: 'Где взять коньки и воспользоваться камерой хранения?',
        answer: [
          { text: 'Прокат коньков и камеры хранения находятся в пункте проката. Его расположение вы можете посмотреть ' },
          { text: 'на карте', href: '#map' },
          { text: '.' },
        ],
      },
      {
        question: 'Где находятся стойки регистрации на мастер-класс?',
        answer: [
          { text: 'Регистрация проходит в сервисном павильоне по адресу: ' },
          { text: 'ул. Лужники, 24с4В', href: 'https://yandex.ru/maps/-/CLdjrFzM' },
          { text: '.' },
        ],
      },
      {
        question: 'Можно ли перенести запись на другое время?',
        answer: 'Если вы хотите перенести свою запись, сначала вам нужно отменить текущую регистрацию, а затем зарегистрироваться заново на другой мастер-класс. Это можно сделать через сервис Timepad.',
      },
    ],
  },
}
