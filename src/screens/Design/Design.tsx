import Image from "next/image";
import { CalendarIcon } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { FeaturesHighlightSection } from "./sections/FeaturesHighlightSection";
import { HeaderSection } from "./sections/HeaderSection/HeaderSection";
import { HeroBannerSection } from "./sections/HeroBannerSection";
import { HeroContentSection } from "./sections/HeroContentSection";
import { HowItWorksSection } from "./sections/HowItWorksSection";
import { StatisticsSection } from "./sections/StatisticsSection";
import { TestimonialsSection } from "./sections/TestimonialsSection";
import { WhyChooseUsSection } from "./sections/WhyChooseUsSection";
import { NavBarSection } from "./sections/NavBarSection/NavBarSection";
import { HeroSection } from "./sections/HeroSection/HeroSection";
import { SliderSection } from "./sections/SliderSection/SliderSection";
import { FAQSection } from "./sections/FAQSection/FAQSection";
import { FooterSection } from "./sections/FooterSection/FooterSection";
import OrbitCandidates from "./sections/OrbitCandidates/OrbitCandidates";

export const Design = (): JSX.Element => {
  return (
    <div className="bg-white w-full min-h-screen relative">
      <NavBarSection />
      <div>
        {" "}
        <div className="w-full opacity-5 inline-flex justify-start items-start flex-wrap content-start absolute">
          {Array.from({ length: 100 }).map((_, index) => (
            <div
              key={index}
              className="w-36 h-36 bg-violet-900/20 outline outline-1 outline-offset-[-0.51px] outline-rose-400"
            />
          ))}
        </div>{" "}
        <HeroSection />
      </div>

      <SliderSection />
      <HowItWorksSection />
      <WhyChooseUsSection />
      <FeaturesHighlightSection />

      <div className="relative bg-[#fffafb]">
        <div className="absolute top-0 left-0 right-0 h-20 bg-gradient-to-b from-white to-transparent pointer-events-none" />
        <TestimonialsSection />
        <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-white to-transparent pointer-events-none" />
      </div>
      <HeroBannerSection />
      <StatisticsSection />
      <HeroContentSection />
      <FAQSection />
      <OrbitCandidates />
      <FooterSection />
    </div>
  );
};
