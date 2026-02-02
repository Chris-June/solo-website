import { Navigation } from "@/components/sections/Navigation";
import { Hero } from "@/components/sections/Hero";
import { Story } from "@/components/sections/Story";
import { Craft } from "@/components/sections/Craft";
import { Work } from "@/components/sections/Work";
import { Pricing } from "@/components/sections/Pricing";
import { Contact } from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <Navigation />
      <Hero />
      <Story />
      <Craft />
      <Work />
      <Pricing />
      <Contact />
    </>
  );
}
