import type { Metadata } from "next";
import { MenuPage } from "@/components/sections/MenuPage";

export const metadata: Metadata = {
  title: "Меню — ПИШПЕК | Кыргызская кухня в Бишкеке",
  description:
    "Полное меню ресторана ПИШПЕК: бешбармак, лагман, манты, шашлык, авторские десерты и напитки. Цены в KGS.",
};

export default function Menu() {
  return <MenuPage />;
}
