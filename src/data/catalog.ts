import type { Category } from "../types";

export const WHATSAPP_NUMBER = "79181234567";
export const PHONE_DISPLAY = "8 (918) 123-45-67";

/** Фото с Unsplash (нужен интернет). Короткий URL стабильнее длинного query. */
const su = (photoId: string) =>
  `https://images.unsplash.com/photo-${photoId}?auto=format&w=1200&q=82&fm=jpg`;

export const initialCatalog: Category[] = [
  {
    id: "cat1",
    name: "Мягкая мебель",
    icon: "🛋️",
    items: [
      {
        id: 101,
        name: 'Диван "Лотос"',
        price: 28500,
        desc: "Велюр, механизм трансформации Еврокнижка.",
        img: su("1555041469-a586c61ea9bc"),
      },
      {
        id: 102,
        name: 'Кресло "Уют"',
        price: 12000,
        desc: "Мягкое кресло с высокой спинкой.",
        img: su("1567538096630-e0c55bd6374c"),
      },
      {
        id: 103,
        name: "Пуф квадратный",
        price: 2500,
        desc: "Компактный пуф для прихожей.",
        img: su("1618220179428-22790b461013"),
      },
    ],
  },
  {
    id: "cat2",
    name: "Кухни",
    icon: "🍳",
    items: [
      {
        id: 201,
        name: 'Кухня "Прованс"',
        price: 45000,
        desc: "Угловой гарнитур, фасады МДФ.",
        img: su("1556911223-e250e334621c"),
      },
      {
        id: 202,
        name: "Стол обеденный",
        price: 8900,
        desc: "Раздвижной стол из массива.",
        img: su("1577140917170-285929fb55b7"),
      },
    ],
  },
  {
    id: "cat3",
    name: "Шкафы-купе",
    icon: "🚪",
    items: [
      {
        id: 301,
        name: "Шкаф 2-х дверный",
        price: 22000,
        desc: "Зеркальное полотно, ширина 140 см.",
        img: su("1595428774223-ef52624120d2"),
      },
    ],
  },
  {
    id: "cat4",
    name: "Детская",
    icon: "🧸",
    items: [
      {
        id: 401,
        name: 'Кровать "Соня"',
        price: 15400,
        desc: "С защитным бортиком и ящиками.",
        img: su("1505693419148-de39736e4b24"),
      },
    ],
  },
  {
    id: "cat5",
    name: "Матрасы",
    icon: "🛏️",
    items: [
      {
        id: 501,
        name: "Ортопед Про",
        price: 18000,
        desc: "Независимый блок пружин, кокос.",
        img: su("1631049307264-da0ec9d70304"),
      },
    ],
  },
  {
    id: "cat6",
    name: "Корпусная",
    icon: "📺",
    items: [
      {
        id: 601,
        name: "ТВ-Тумба",
        price: 5400,
        desc: "Цвет Дуб Сонома, ширина 120см.",
        img: su("1602872030219-336502292084"),
      },
    ],
  },
];
