// Wedding Configuration Settings
// Edited for Egor & Daria

const settings = {
  // Theme Configuration (Оставляем цвета по умолчанию, они нейтральные)
  theme: {
    colors: {
      primary: '#d4af37', // Gold
      secondary: '#ff6b6b', // Rose
      accent: '#4a90e2', // Blue
      dark: '#1a1a1a',
      darker: '#0a0a0a',
      light: '#f5f5f5',
      white: '#ffffff',
      overlay: 'rgba(26, 26, 26, 0.95)',
      text: {
        primary: '#ffffff',
        secondary: '#d4af37',
        dark: '#1a1a1a'
      }
    },
    animations: {
      duration: { fast: 0.3, medium: 0.5, slow: 1.0, verySlow: 1.5 },
      easing: 'easeInOut'
    },
    spacing: { section: 'py-20', container: 'px-4 md:px-8' }
  },

  // Couple Information (Ваши имена)
  couple: {
    groom: {
      name: "Егор",
      fullName: "Егор Васильев", // <--- ВПИШИТЕ ФАМИЛИЮ
      email: "nnleviy@gmail.com", 
      phone: "+7 916 539 66 56" 
    },
    bride: {
      name: "Дарья",
      fullName: "Дарья Яковлева", // <--- ВПИШИТЕ ФАМИЛИЮ
      email: "ms.darya.yakovleva@bk.ru", 
      phone: "+7 919 067 61 41" 
    },
    hashtag: "#ЕгорИДарья2027",
    email: "" // Можно оставить пустым
  },

  // Wedding Date & Time (Ваши дата и время)
  wedding: {
    date: "2027-02-22", // Формат: ГГГГ-ММ-ДД
    displayDate: "22 февраля 2027",
    shortDate: "22.02.27",
    day: "Понедельник", // 22 февраля 2027 — это понедельник
    ceremony: {
      time: "15:10",
      displayTime: "15:10",
      duration: "" // Убрали, так как не критично
    },
    reception: {
      time: "16:00",
      displayTime: "16:00",
      endTime: "19:00", // <--- УКАЖИТЕ ВРЕМЯ ОКОНЧАНИЯ БАНКЕТА
      displayEndTime: "19:00"
    }
  },

  // Venue Information (ЗАГС и Ресторан)
  venue: {
    name: "Наша церемония",
    ceremonyLocation: "Церемония: Дворец бракосочетания №1",
    receptionLocation: "Банкет: Ava Bistro", // <--- Впишите название ресторана (если оно другое, поменяйте)
    address: {
      full: "ЗАГС: Малый Харитоньевский пер., 10, стр. 1 | Ресторан: Цветной бул., 2, Москва",
      street: "",
      district: "",
      city: "Москва",
      postalCode: "",
      country: "Россия"
    },
    // Ссылки на Яндекс.Карты для кнопок "Как добраться"
    googleMapsUrl: "https://yandex.ru/maps/?text=Малый%20Харитоньевский%20пер.,%2010,%20стр.%201,%20Москва", // Ссылка для ЗАГСа
    receptionMapUrl: "https://yandex.ru/maps/?text=Цветной%20бул.,%202,%20Москва", // Ссылка для ресторана (Ava Bistro)
    
    coordinates: {
      lat: 0,
      lng: 0
    },
    shareUrl: "",
    parking: "", 
    accommodation: [] 
  },

  // Event Details (Описание событий, без дресс-кода)
  events: {
    ceremony: {
      title: "Торжественная регистрация",
      description: "Приглашаем вас разделить с нами момент, когда мы станем семьей.",
      dressCode: "",
      colors: [],
      notes: ""
    },
    reception: {
      title: "Праздничный ужин",
      description: "Присоединяйтесь к нам за праздничным столом, чтобы отпраздновать это событие.",
      dressCode: "",
      features: [], // Убрали "Open Bar", "Live Band" и т.д.
      menu: "" // Убрали описание меню
    }
  },

  // Gallery Images (Ваши фото)
  gallery: [
    {
      url: "/our-moments/2.jpg", // <--- Прописали точное имя вашего файла
      alt: "Наше фото",
      caption: "" // Можете вписать подпись, если хотите
    },
    {
      url: "/our-moments/1.jpg", // <--- Прописали точное имя вашего файла
      alt: "Наше фото",
      caption: "" // Можете вписать подпись, если хотите
    },
    {
      url: "/our-moments/3.jpg", // <--- Прописали точное имя вашего файла
      alt: "Наше фото",
      caption: "" // Можете вписать подпись, если хотите
    },
    {
      url: "/our-moments/4.jpg", // <--- Прописали точное имя вашего файла
      alt: "Наше фото",
      caption: "" // Можете вписать подпись, если хотите
    },
    {
      url: "/our-moments/5.jpg", // <--- Второе фото
      alt: "Наше фото",
      caption: ""
    },
    {
      url: "/our-moments/6.jpg", // <--- Третье фото
      alt: "Наше фото",
      caption: ""
    }
    // Если вы добавите еще фото (например, 4.jpg), просто скопируйте блок { ... } и поменяйте цифру
  ],

  // Venue Gallery Images (Фото мест - можно оставить заглушки или заменить)
  venueGallery: {
    heroImage: "/botanical-house-bkk/wide_bh.png", // <--- Можно заменить на фото ЗАГСа или общее
    images: [
      {
        url: "https://avatars.mds.yandex.net/get-altay/9830591/2a00000190726cfc1aaa27448c5ef18314f5/XXXL", // <--- Замените на фото ЗАГСа
        alt: "ЗАГС",
        caption: "Дворец бракосочетания №1"
      },
      {
        url: "/botanical-house-bkk/3.jpg", // <--- Замените на фото ресторана
        alt: "Ресторан",
        caption: "Место проведения банкета"
      }
    ]
  },

  // Social Media (Соцсети - можно удалить, если не нужно)
  social: {
    instagram: {
      bride: "",
      groom: "",
      wedding: "",
      hashtag: "#ЕгорИДарья2027"
    },
    facebook: {
      eventPage: ""
    }
  },

  // RSVP Settings (Подтверждение присутствия)
  rsvp: {
    deadline: "2026-12-30", // <--- ДЕДЛАЙН ОТВЕТОВ (за 3 недели до свадьбы)
    displayDeadline: "30 Декабря 2026",
    maxGuests: 5, // Максимум гостей от одного приглашения
    allowPlusOne: true, // Разрешить +1
    collectDietaryInfo: true, // Спрашивать про аллергии
    collectSongRequests: false, // Не спрашивать про песни
    emailNotification: "" // Почта для уведомлений (можно оставить пустой)
  },

  // Registry Information (Подарки - отключаем, так как не просили)
  registry: {
    enabled: false,
    message: "",
    links: []
  },

  // Contact Information (Контакты - можно удалить или оставить пустым)
  contact: {
    weddingPlanner: {
      name: "",
      phone: "",
      email: ""
    },
    photographer: {
      name: "",
      instagram: ""
    }
  },

  // COVID/Health Guidelines (Отключаем)
  guidelines: {
    enabled: false,
    message: "",
    requirements: []
  },

  // Metadata for SEO (Заголовок сайта)
  metadata: {
    title: "Егор и Дарья | 22 февраля 2027",
    description: "Приглашаем вас на нашу свадьбу!",
    keywords: "свадьба, егор, дарья, 2027",
    ogImage: "/og-image.jpg"
  }
};

export default settings;