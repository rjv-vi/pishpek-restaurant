import { Hero } from "@/components/sections/Hero";
import { Story } from "@/components/sections/Story";
import { MenuPreview } from "@/components/sections/MenuPreview";
import { Gallery } from "@/components/sections/Gallery";
import { Events } from "@/components/sections/Events";
import { Reviews } from "@/components/sections/Reviews";
import { Contact } from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <Hero />
      <Story />
      <MenuPreview />
      <Gallery />
      <Events />
      <Reviews />
      <Contact />
    </>
  );
}
