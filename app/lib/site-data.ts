export type Lang = "ru" | "ce";
export type CityKey =
  | "auto"
  | "Moscow"
  | "Kazan"
  | "Makhachkala"
  | "Grozny"
  | "Ufa"
  | "Almaty"
  | "Bishkek"
  | "Tashkent"
  | "Istanbul"
  | "Dubai";

export type PrayerKey = "Fajr" | "Sunrise" | "Dhuhr" | "Asr" | "Maghrib" | "Isha";

export const prayerOrder: PrayerKey[] = ["Fajr", "Sunrise", "Dhuhr", "Asr", "Maghrib", "Isha"];
export const countdownPrayerOrder: PrayerKey[] = ["Fajr", "Dhuhr", "Asr", "Maghrib", "Isha"];

export const translations = {
  ru: {
    appTitle: "Намаз и Сунна",
    appLead:
      "Пересобранный Next.js-сайт на основе старых файлов: время намаза, тасбих, аяты и дуа в одном мобильном интерфейсе.",
    navPrayer: "Намаз",
    navTasbih: "Тасбих",
    navKnowledge: "Знания",
    nextPrayer: "До следующего намаза",
    loading: "Загрузка...",
    locating: "Определение местоположения...",
    hijriFallback: "Исламский календарь",
    errGeo: "Не удалось определить местоположение. Используется Москва.",
    errCalc: "Не удалось рассчитать время намаза.",
    cityAuto: "Текущее место",
    methodLabel: "Метод для Грозного",
    methodDum: "ДУМ ЧР",
    methodMwl: "Всемирная исламская лига",
    tasbihTitle: "Тасбих",
    tasbihHint: "Нажимайте на круг, чтобы вести счет.",
    inspirationTitle: "Вдохновение",
    ayatBadge: "Аят дня",
    duaBadge: "Дуа",
    scheduleTitle: "Сегодняшнее расписание",
    weekTitle: "7 дней вперед",
    desktopTitle: "Полноценный сайт на компьютере",
    desktopText:
      "На широком экране приложение раскрывается как полноценный сайт: отдельная колонка с обзором, крупные карточки и удобная навигация.",
    currentTime: "Текущее время",
    settingsTitle: "Настройки",
    navSettings: "Настройки",
    vibrationLabel: "Вибрация на тасбихе",
    notificationsLabel: "Уведомление о следующем намазе",
    notificationsReady: "Уведомление будет показано перед следующим намазом, пока сайт открыт.",
    notificationsDenied: "Браузер заблокировал уведомления.",
    notificationsUnsupported: "Этот браузер не поддерживает уведомления.",
    installTitle: "Установка",
    installText: "Сайт можно добавить на главный экран и использовать как приложение.",
    offlineTitle: "Офлайн",
    offlineText: "Базовые экраны и данные кэшируются, чтобы интерфейс открывался даже без сети.",
    requestPermission: "Разрешить",
    weekDays: ["Вс", "Пн", "Вт", "Ср", "Чт", "Пт", "Сб"],
    phrases: ["Субханаллах", "Альхамдулиллях", "Аллаху Акбар", "Ля иляха илляллах"],
    prayerNames: {
      Fajr: "Фаджр",
      Sunrise: "Восход",
      Dhuhr: "Зухр",
      Asr: "Аср",
      Maghrib: "Магриб",
      Isha: "Иша",
    },
  },
  ce: {
    appTitle: "Ламаз а, Сунна а",
    appLead:
      "Кхин Next.js сайт: ламазан хан, тасбих, аятш, дуаьш цхьа мобильни интерфейсехь.",
    navPrayer: "Ламаз",
    navTasbih: "Тасбихь",
    navKnowledge: "Хетам",
    nextPrayer: "ТӀедогӀу ламаз",
    loading: "Чуйолуш ю...",
    locating: "Меттиг лоцу...",
    hijriFallback: "Исламски календарь",
    errGeo: "Меттиг ца гучуделира. Москва йоьшур ю.",
    errCalc: "Ламазан хан хьесап дан ца лелла.",
    cityAuto: "ХӀинца меттиг",
    methodLabel: "Соьлжа-ГӀала метод",
    methodDum: "ДУМ ЧР",
    methodMwl: "Всемирни исламски лига",
    tasbihTitle: "Тасбихь",
    tasbihHint: "ГӀом тӀетаӀе, счет йахьа.",
    inspirationTitle: "Хетам",
    ayatBadge: "Денан аят",
    duaBadge: "Дуа",
    scheduleTitle: "Денна ханаш",
    weekTitle: "7 де ахь",
    desktopTitle: "Компьютеран версия",
    desktopText:
      "Йоккха экран тӀехь сайт лардаран кепара дӀахӀотт: колонкаш, йоккха карточкаш а, навигаци а.",
    currentTime: "ХӀинца хан",
    settingsTitle: "Нисдарш",
    navSettings: "Нисдарш",
    vibrationLabel: "Тасбихь вибраци",
    notificationsLabel: "ТӀедогӀу ламазан уведомлени",
    notificationsReady: "Сайт ела йолуш, тӀедогӀу ламаз хьалха уведомлени хир ю.",
    notificationsDenied: "Браузер уведомлениш лорадеш ю.",
    notificationsUnsupported: "ХӀокху браузерх уведомлениш йоцу.",
    installTitle: "ТӀеоттае",
    installText: "Сайт главный экран тӀе тӀеоттае мега, приложени санна.",
    offlineTitle: "Интернет доцуш",
    offlineText: "Базови экранш а, коьрта датарш а кэшехь йиса ю.",
    requestPermission: "Лаьцна",
    weekDays: ["КӀи", "Ор", "Ши", "Кха", "Еа", "ПӀе", "Ша"],
    phrases: ["Субханаллах", "Альхамдулиллях", "Аллаху Акбар", "Ля иляха илляллах"],
    prayerNames: {
      Fajr: "БӀаьстана",
      Sunrise: "Малхбалал",
      Dhuhr: "Делкъа",
      Asr: "Бесана",
      Maghrib: "Малхбуза",
      Isha: "Пхьуьйсана",
    },
  },
} as const;

export const cities: Array<{
  key: CityKey;
  label: Record<Lang, string>;
  coords?: { lat: number; lng: number };
}> = [
  { key: "auto", label: { ru: "Текущее место", ce: "ХӀинца меттиг" } },
  { key: "Moscow", label: { ru: "Москва", ce: "Москва" }, coords: { lat: 55.7558, lng: 37.6173 } },
  { key: "Kazan", label: { ru: "Казань", ce: "Казань" }, coords: { lat: 55.8304, lng: 49.0661 } },
  {
    key: "Makhachkala",
    label: { ru: "Махачкала", ce: "Махачкала" },
    coords: { lat: 42.9831, lng: 47.5046 },
  },
  { key: "Grozny", label: { ru: "Грозный", ce: "Соьлжа-ГӀала" }, coords: { lat: 43.3136, lng: 45.6944 } },
  { key: "Ufa", label: { ru: "Уфа", ce: "Уфа" }, coords: { lat: 54.7388, lng: 55.9721 } },
  { key: "Almaty", label: { ru: "Алматы", ce: "Алматы" }, coords: { lat: 43.222, lng: 76.8512 } },
  { key: "Bishkek", label: { ru: "Бишкек", ce: "Бишкек" }, coords: { lat: 42.8746, lng: 74.5698 } },
  { key: "Tashkent", label: { ru: "Ташкент", ce: "Ташкент" }, coords: { lat: 41.2995, lng: 69.2401 } },
  { key: "Istanbul", label: { ru: "Стамбул", ce: "Стамбул" }, coords: { lat: 41.0082, lng: 28.9784 } },
  { key: "Dubai", label: { ru: "Дубай", ce: "Дубай" }, coords: { lat: 25.2048, lng: 55.2708 } },
];

export const inspirationAyats = [
  {
    arabic: "فَإِنَّ مَعَ الْعُسْرِ يُسْرًا",
    translation: "Воистину, за каждой тягостью наступает облегчение.",
    source: "Коран, 94:5",
  },
  {
    arabic: "إِنَّ اللَّهَ مَعَ الصَّابِرِينَ",
    translation: "Воистину, Аллах с терпеливыми.",
    source: "Коран, 2:153",
  },
  {
    arabic: "وَقُلْ رَبِّ زِدْنِي عِلْمًا",
    translation: "Скажи: «Господи, прибавь мне знания».",
    source: "Коран, 20:114",
  },
  {
    arabic: "أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ",
    translation: "Разве не поминанием Аллаха успокаиваются сердца?",
    source: "Коран, 13:28",
  },
  {
    arabic: "لَا تَقْنَطُوا مِنْ رَحْمَةِ اللَّهِ",
    translation: "Не отчаивайтесь в милости Аллаха.",
    source: "Коран, 39:53",
  },
  {
    arabic: "وَهُوَ مَعَكُمْ أَيْنَ مَا كُنْتُمْ",
    translation: "Он с вами, где бы вы ни были.",
    source: "Коран, 57:4",
  },
];

export const inspirationDuas = [
  {
    arabic: "رَبِّ زِدْنِي عِلْمًا",
    translation: "Господи, приумножь мои знания.",
    source: "Коран, 20:114",
  },
  {
    arabic: "رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً",
    translation: "Господь наш, даруй нам благо в этом мире и благо в мире вечном.",
    source: "Коран, 2:201",
  },
  {
    arabic: "رَبِّ اشْرَحْ لِي صَدْرِي",
    translation: "Господи, раскрой мне грудь мою.",
    source: "Коран, 20:25",
  },
  {
    arabic: "حَسْبِيَ اللَّهُ وَنِعْمَ الْوَكِيلُ",
    translation: "Достаточно мне Аллаха, и как прекрасен этот Попечитель.",
    source: "Хадис",
  },
  {
    arabic: "اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَافِيَةَ",
    translation: "О Аллах, прошу у Тебя благополучия.",
    source: "Хадис",
  },
  {
    arabic: "اللَّهُمَّ اغْفِرْ لِي ذَنْبِي كُلَّهُ",
    translation: "О Аллах, прости мне все мои грехи.",
    source: "Хадис",
  },
];
