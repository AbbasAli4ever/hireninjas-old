import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";

const industries = [
  {
    title: "SaaS & Tech Startups",
    bgImage: "url(..//frame-2147224383.png)",
    isWide: true,
    textPosition: "left-5 bottom-5",
    rotation: "",
    featuresImage: "/features-2.svg",
  },
  {
    title: "Fintech",
    bgImage: "url(..//frame-2147224710.png)",
    isWide: false,
    textPosition: "-left-4 bottom-9",
    rotation: "-rotate-90",
    featuresImage: "/features.svg",
  },
  {
    title: "HealthTech",
    bgImage: "url(..//frame-2147224715.png)",
    isWide: false,
    textPosition: "-left-9 bottom-14",
    rotation: "-rotate-90",
    featuresImage: "/features.svg",
  },
  {
    title: "E-commerce",
    bgImage: "url(..//frame-2147224716.png)",
    isWide: false,
    textPosition: "left-[-47px] bottom-[67px]",
    rotation: "-rotate-90",
    featuresImage: "/features.svg",
  },
  {
    title: "AI & Web3",
    bgImage: "url(..//frame-2147224717.png)",
    isWide: false,
    textPosition: "-left-8 bottom-[52px]",
    rotation: "-rotate-90",
    featuresImage: "/features.svg",
  },
  {
    title: "Enterprises",
    bgImage: "url(..//frame-2147224718.png)",
    isWide: false,
    textPosition: "left-[-38px] bottom-[58px]",
    rotation: "-rotate-90",
    featuresImage: "/features.svg",
  },
];

export const StatisticsSection = (): JSX.Element => {
  return (
    <section className="relative w-full bg-[#fffafb] py-24 overflow-hidden">
      <div className="container mx-auto px-4 max-w-[1121px]">
        <div className="flex flex-col items-center justify-center gap-4 mb-12">
          <h2 className="text-center [font-family:'Dela_Gothic_One',Helvetica] font-normal text-style text-[40px] tracking-[-0.40px] leading-[44px]">
            Industries We Serve
          </h2>

          <p className="text-center opacity-70 [font-family:'Satoshi-Medium',Helvetica] font-medium text-style text-lg tracking-[-0.18px] leading-[22px] max-w-[1121px]">
            Specialized hiring solutions for digital-first, growth-driven
            companies.
          </p>
        </div>

        <div className="flex items-center gap-6">
          {industries.map((industry, index) => (
            <Card
              key={index}
              className={`relative ${
                industry.isWide ? "flex-1" : "w-[120px]"
              } h-[315px] rounded-2xl overflow-hidden border-0 bg-transparent`}
              style={{
                background: `linear-gradient(270deg,rgba(0,0,0,0) 53%,rgba(0,0,0,1) 100%),${industry.bgImage} 50% 50% / cover,linear-gradient(0deg,rgba(255,255,255,1) 0%,rgba(255,255,255,1) 100%)`,
              }}
            >
              <CardContent className="relative w-full h-full p-0">
                <div
                  className={`absolute ${industry.textPosition} ${industry.rotation} [font-family:'Inter_Display-Bold',Helvetica] font-bold text-white text-2xl tracking-[0] leading-[31.2px] whitespace-nowrap`}
                >
                  {industry.title}
                </div>

                <Image
                  className="absolute w-full left-0 bottom-[-156px] h-[11px]"
                  alt="Features"
                  src={industry.featuresImage}
                  width={1440}
                  height={11}
                />
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      <Image
        className="absolute top-[calc(50.00%_-_336px)] left-[calc(50.00%_-_720px)] w-[1440px] h-[673px] pointer-events-none"
        alt="Frame"
        src="/frame-1618872093.svg"
        width={1440}
        height={673}
      />

      <div className="absolute top-[-33px] left-[calc(50.00%_-_978px)] w-[1956px] h-[65px] bg-white rounded-[978px/32.5px]" />
    </section>
  );
};
