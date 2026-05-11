export const restaurant = {
  name: "ПИШПЕК",
  tagline: "Место, которое не оставит вас равнодушным",
  taglineKg: "Кылым карыткан салттардын ишке ашышы",
  description:
    "Ресторан традиционной кыргызской кухни в самом сердце Бишкека. Высокая подача, авторские интерпретации и аутентичные рецепты, передающиеся из поколения в поколение.",
  address: "Тоголок Молдо 17/1, Бишкек",
  city: "Бишкек, Кыргызстан",
  postalCode: "720001",
  phone: "+996 557 171 171",
  phoneClean: "+996557171171",
  whatsapp: "https://wa.me/996557171171",
  instagram: "https://instagram.com/pishpek_restaurant",
  instagramHandle: "@pishpek_restaurant",
  hours: "11:00 — 00:00",
  hoursLabel: "Ежедневно",
  ageControl: "21+",
  followers: "27 000+",
  posts: "1 288+",
  // Координаты для встроенной карты (Тоголок Молдо 17/1)
  mapEmbed:
    "https://www.openstreetmap.org/export/embed.html?bbox=74.5910%2C42.8675%2C74.6020%2C42.8740&layer=mapnik&marker=42.87075%2C74.59625",
} as const;

export const navLinks = [
  { label: "Главная", href: "/" },
  { label: "О нас", href: "/#about" },
  { label: "Меню", href: "/menu" },
  { label: "Атмосфера", href: "/#atmosphere" },
  { label: "События", href: "/#events" },
  { label: "Контакты", href: "/#contact" },
] as const;
