export type MenuItem = {
  id: string;
  name: string;
  nameKg?: string;
  description: string;
  price: number;
  weight?: string;
  image: string;
  tags?: ("hit" | "new" | "chef" | "spicy" | "vegan")[];
};

export type MenuCategory = {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  items: MenuItem[];
};

/**
 * Демо-меню. Изображения временно с Unsplash —
 * легко заменить на финальные фото от заказчика.
 */
export const menu: MenuCategory[] = [
  {
    id: "starters",
    title: "Закуски",
    subtitle: "На разогрев",
    description: "Лёгкие блюда, чтобы открыть аппетит и подготовить вкус к главному.",
    items: [
      {
        id: "achichuk",
        name: "Ачичук",
        nameKg: "Ачычук",
        description:
          "Свежие томаты, сладкий лук, острый перец и кинза с домашним кунжутным маслом.",
        price: 280,
        weight: "220 г",
        image:
          "https://images.unsplash.com/photo-1518133683791-0b9de5a055f0?auto=format&fit=crop&w=1200&q=80",
        tags: ["vegan"],
      },
      {
        id: "kuurdak-salat",
        name: "Куурдак-салат",
        description:
          "Тёплый салат из томлёной баранины с печёным перцем, луком-фри и горчичной заправкой.",
        price: 420,
        weight: "240 г",
        image:
          "https://images.unsplash.com/photo-1614597135007-b25cf837af2b?auto=format&fit=crop&w=1200&q=80",
        tags: ["chef"],
      },
    ],
  },
  {
    id: "soups",
    title: "Первые блюда",
    subtitle: "Аш-каана",
    description: "Бульоны и супы по рецептам, которые передаются из поколения в поколение.",
    items: [
      {
        id: "shorpo",
        name: "Шорпо",
        nameKg: "Шорпо",
        description:
          "Прозрачный бульон из выдержанной баранины с молодой картошкой, морковью и душистыми травами.",
        price: 380,
        weight: "400 мл",
        image:
          "https://images.unsplash.com/photo-1590579670545-bfbb5b038f86?auto=format&fit=crop&w=1200&q=80",
        tags: ["hit"],
      },
      {
        id: "lagman",
        name: "Лагман домашний",
        nameKg: "Лагман",
        description:
          "Тянутая лапша ручной работы, нежная говядина и овощи в насыщенной подливе.",
        price: 460,
        weight: "450 г",
        image:
          "https://images.unsplash.com/photo-1612927601601-6638404737ce?auto=format&fit=crop&w=1200&q=80",
        tags: ["hit"],
      },
    ],
  },
  {
    id: "mains",
    title: "Главные блюда",
    subtitle: "Жүрөк ашы",
    description: "Сердце нашего меню — то, ради чего гости возвращаются снова и снова.",
    items: [
      {
        id: "beshbarmak",
        name: "Бешбармак",
        nameKg: "Бешбармак",
        description:
          "Молодая баранина, домашнее тесто чузма, насыщенный бульон туздук и свежий лук. Подаётся по традиции.",
        price: 980,
        weight: "650 г",
        image:
          "https://images.unsplash.com/photo-1544378730-5977b137f929?auto=format&fit=crop&w=1200&q=80",
        tags: ["chef", "hit"],
      },
      {
        id: "kuurdak",
        name: "Куурдак",
        nameKg: "Куурдак",
        description:
          "Томлёная в казане баранина с молодой картошкой, луком и горным тимьяном.",
        price: 720,
        weight: "380 г",
        image:
          "https://images.unsplash.com/photo-1689860892307-7db54ab276ba?auto=format&fit=crop&w=1200&q=80",
      },
      {
        id: "manty",
        name: "Манты с бараниной",
        nameKg: "Манты",
        description:
          "Тонкое паровое тесто, рубленая баранина с курдюком, лук и горный перец. Подаётся со сметаной.",
        price: 540,
        weight: "5 шт / 380 г",
        image:
          "https://images.unsplash.com/photo-1676899060873-0166b110e5ce?auto=format&fit=crop&w=1200&q=80",
        tags: ["hit"],
      },
      {
        id: "shashlyk",
        name: "Шашлык из ягнёнка",
        nameKg: "Шашлык",
        description:
          "Молодая баранина с курдюком на углях саксаула. Подаётся с маринованным луком и лепёшкой.",
        price: 680,
        weight: "220 г",
        image:
          "https://images.unsplash.com/photo-1706468238857-f5f2bba667da?auto=format&fit=crop&w=1200&q=80",
      },
    ],
  },
  {
    id: "desserts",
    title: "Десерты",
    subtitle: "Татымы",
    description: "Завершите вечер на сладкой ноте.",
    items: [
      {
        id: "boorsok-honey",
        name: "Боорсоки с горным мёдом",
        nameKg: "Боорсок",
        description:
          "Воздушные ромбы из дрожжевого теста и густой мёд тянь-шаньских пасечников.",
        price: 240,
        weight: "180 г",
        image:
          "https://images.unsplash.com/photo-1760263215713-a866691b58b2?auto=format&fit=crop&w=1200&q=80",
        tags: ["new"],
      },
      {
        id: "chak-chak",
        name: "Чак-чак",
        description:
          "Хрустящее тесто в карамели с миндалём и нотами кардамона.",
        price: 280,
        weight: "150 г",
        image:
          "https://images.unsplash.com/photo-1761828122856-8703baac8e86?auto=format&fit=crop&w=1200&q=80",
      },
    ],
  },
  {
    id: "drinks",
    title: "Напитки и бар",
    subtitle: "Ичимдик",
    description: "От традиционного максыма до авторских коктейлей шеф-бара.",
    items: [
      {
        id: "maksym",
        name: "Максым домашний",
        nameKg: "Максым",
        description: "Традиционный кыргызский напиток из обжаренных злаков. Освежает и тонизирует.",
        price: 180,
        weight: "300 мл",
        image:
          "https://images.unsplash.com/photo-1588527803089-8d4e1b17e99d?auto=format&fit=crop&w=1200&q=80",
        tags: ["new"],
      },
      {
        id: "tien-shan-tea",
        name: "Чай тянь-шаньских трав",
        description: "Душица, чабрец, горная мята и веточки облепихи. Подаётся в чайнике.",
        price: 220,
        weight: "600 мл",
        image:
          "https://images.unsplash.com/photo-1749105862005-6e0409c8c55a?auto=format&fit=crop&w=1200&q=80",
      },
    ],
  },
];

/** Подборка для главной страницы */
export const featuredItems = [
  menu[2].items[0], // Бешбармак
  menu[2].items[2], // Манты
  menu[1].items[1], // Лагман
] as const;
