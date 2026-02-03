"use client";
import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import { useState } from "react";

const industries = [
  {
    title: "SaaS & Tech Startups",
    bgImage: "url(..//frame-2147224383.png)",
    isWide: false,
    textPosition: "left-[-97px] bottom-[116px]",
    rotation: "-rotate-90",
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

export const StatisticsSection = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  return (
    <section className="relative w-full bg-[#fffafb] py-12 lg:py-32 overflow-hidden">
      <div className="container mx-auto max-w-[1221px] px-[24px] lg:px-4">
        <div className="flex flex-col items-start lg:items-center justify-center gap-2 lg:gap-4 mb-8 lg:mb-12">
          <h2 className="text-left lg:text-center [font-family:'Dela_Gothic_One',Helvetica] font-normal text-style text-[28px] lg:text-[40px] tracking-[-0.28px] lg:tracking-[-0.40px] leading-[32px] lg:leading-[44px]">
            Industries We Serve
          </h2>

          <p className="text-left lg:text-center opacity-70 [font-family:'Satoshi-Medium',Helvetica] font-medium text-style text-[14px] lg:text-lg tracking-[-0.14px] lg:tracking-[-0.18px] leading-[20px] lg:leading-[22px] max-w-[1121px]">
            Specialized hiring solutions for digital-first, growth-driven companies.
          </p>
        </div>

        <div className="flex items-stretch gap-3 lg:gap-6 overflow-x-auto lg:overflow-hidden pb-4 scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-transparent">

          {industries.map((industry, index) => (
            <Card
              key={index}
              onMouseEnter={() => setActiveIndex(index)}
              onClick={() => setActiveIndex(index)}
              className={`relative h-[250px] lg:h-[315px] rounded-2xl overflow-hidden border-0 bg-transparent
                transition-[flex-basis] duration-500 ease-in-out flex-shrink-0
                ${activeIndex === index ? "basis-[280px] lg:basis-[420px]" : "basis-[100px] lg:basis-[120px]"}`}
              style={{
                background: `linear-gradient(270deg,rgba(0,0,0,0) 53%,rgba(0,0,0,1) 100%),${industry.bgImage} 50% 50% / cover`,
              }}
            >


              <CardContent className="relative w-full h-full p-0">
                <div
                  className={`
                    absolute
                    transition-all duration-500 ease-in-out
                    [font-family:'Inter_Display-Bold',Helvetica]
                    font-bold text-white text-[18px] lg:text-2xl whitespace-nowrap

                    ${activeIndex === index
                                      ? "left-4 lg:left-6 bottom-4 lg:bottom-6 rotate-0"
                                      : `${industry.textPosition} ${industry.rotation}`
                                    }
                  `}
                >
                  {industry.title}
                </div>


                <Image
                  className="absolute w-full left-0 bottom-[-156px] h-[11px] hidden lg:block"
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
        className="absolute top-[calc(50.00%_-_336px)] left-[calc(50.00%_-_720px)] w-[1440px] h-[673px] pointer-events-none hidden lg:block"
        alt="Frame"
        src="/frame-1618872093.svg"
        width={1440}
        height={673}
      />

      {/* <div className="absolute top-[-33px] left-[calc(50.00%_-_978px)] w-[1956px] h-[65px] bg-white rounded-[978px/32.5px] hidden lg:block" /> */}
    </section>
  );
};
