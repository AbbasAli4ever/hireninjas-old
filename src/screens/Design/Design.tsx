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
      <HeroSection />
      <SliderSection/>
      <HowItWorksSection />
      <WhyChooseUsSection />
      <FeaturesHighlightSection/>
      <TestimonialsSection />
      <HeroBannerSection />
      <StatisticsSection />
      <HeroContentSection />
      <FAQSection />
      <OrbitCandidates/>
      <FooterSection />
      
    </div>
  );
};
