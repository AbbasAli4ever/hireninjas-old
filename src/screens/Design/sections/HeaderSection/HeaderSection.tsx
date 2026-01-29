"use client";
import Image from "next/image";
import { CalendarIcon, PhoneIcon } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const backgroundSquares = Array.from({ length: 70 }, (_, i) => i);

export const HeaderSection = (): JSX.Element => {
  return (
    <section className="relative w-full min-h-[888px] bg-white overflow-hidden">
      <div className="flex flex-wrap w-full items-start gap-0 absolute top-px left-0 opacity-5">
        {backgroundSquares.map((index) => (
          <div
            key={`bg-square-${index}`}
            className="relative w-[146.03px] h-[146.03px] bg-[#29039b]"
          />
        ))}
      </div>

      <div className="absolute top-[409px] left-[91px] w-[782px] h-[424px] rounded-[391.1px/212.1px] blur-[35px] [background:radial-gradient(50%_50%_at_50%_50%,rgba(178,40,201,1)_0%,rgba(178,40,201,0)_100%)] opacity-10" />

      <div className="absolute top-[364px] left-[522px] w-[628px] h-[382px] rounded-[314px/191px] blur-[35px] [background:radial-gradient(50%_50%_at_50%_50%,rgba(227,128,37,1)_0%,rgba(229,68,114,0)_100%)] opacity-10" />

      <div className="flex flex-col max-w-[532px] items-start gap-8 absolute top-[calc(50.00%_-_200px)] left-[calc(50.00%_-_560px)]">
        <div className="flex flex-col items-start gap-4 w-full">
          <Badge className="inline-flex items-center justify-center gap-2.5 px-5 py-2.5 bg-[#f9e4d1] rounded-[555px] border-2 border-solid border-[#e27f2433] hover:bg-[#f9e4d1]">
            <span className="[font-family:'Satoshi-Bold',Helvetica] font-bold text-[#e27f24] text-base tracking-[0] leading-[normal] whitespace-nowrap">
              EVERY HIRE A IS NINJAS MOVE
            </span>
          </Badge>

          <div className="relative w-full max-w-[587px] h-[168px] overflow-hidden">
            <div className="flex flex-col w-full items-start gap-[60px]">
              <div className="w-full h-[197px] overflow-hidden">
                <div className="flex flex-col max-w-[520px] items-start gap-1">
                  <h1 className="w-full [font-family:'Dela_Gothic_One',Helvetica] font-normal text-style text-[40px] tracking-[-0.80px] leading-10">
                    <span className="text-[#170206] tracking-[-0.32px] leading-[0.1px]">
                      The Global
                    </span>
                    <span className="[font-family:'Inter_Display-Bold',Helvetica] font-bold text-[#170206] tracking-[-0.32px] leading-[0.1px]">
                      {" "}
                      <br />
                    </span>
                    <span className="text-[#bf344e] text-6xl tracking-[-0.72px] leading-[60px]">
                      Hiring Partner
                    </span>
                  </h1>

                  <h2 className="w-full [font-family:'Dela_Gothic_One',Helvetica] font-normal text-style text-[40px] tracking-[-0.80px] leading-[normal]">
                    For High-growth Companies
                  </h2>
                </div>
              </div>

              <div className="flex flex-col h-[197px] items-start justify-between w-full opacity-0">
                <div className="w-full [font-family:'Inter_Display-Bold',Helvetica] font-bold text-style text-[40px] tracking-[-0.80px] leading-10">
                  Find the top
                </div>

                <div className="w-full [font-family:'Inter_Display-Bold',Helvetica] font-bold text-[#bf344e] text-7xl tracking-[-1.44px] leading-[72px]">
                  1% global talent
                </div>

                <div className="w-full [font-family:'Inter_Display-Bold',Helvetica] font-bold text-style text-[40px] tracking-[-0.80px] leading-[normal]">
                  Without The Hiring Chaos
                </div>
              </div>
            </div>
          </div>

          <div className="w-full h-[87px]">
            <p className="max-w-[520px] opacity-70 [font-family:'Satoshi-Medium',Helvetica] font-medium text-style text-lg tracking-[-0.18px] leading-[22px]">
              Hireninjas helps companies worldwide hire, manage, and scale teams
              effortlessly. From sourcing elite professionals to payroll,
              compliance, and workforce management, we handle it all
            </p>
          </div>
        </div>

        <div className="inline-flex items-center gap-2">
          <Button onClick={() => window.open("https://wa.me/message/2VBXBTVBF4V7O1", "_blank")} className="h-12 px-[26px] py-3.5 bg-[#bf344e] hover:bg-[#a02d42] rounded-lg">
            <CalendarIcon className="w-5 h-5" />
            <span className="[font-family:'Satoshi-Bold',Helvetica] font-bold text-white text-base tracking-[-0.32px] leading-4 whitespace-nowrap">
              Hire Talent Now
            </span>
          </Button>

          <Button
          onClick={() => window.open("https://wa.me/message/2VBXBTVBF4V7O1", "_blank")}
            variant="outline"
            className="h-12 px-[26px] py-3.5 border-[#170206] border-2 rounded-lg hover:bg-[#170206] hover:text-white"
          >
            <PhoneIcon className="w-5 h-5" />
            <span className="[font-family:'Satoshi-Bold',Helvetica] font-bold text-style text-base tracking-[-0.32px] leading-4 whitespace-nowrap">
              Talk to an Expert
            </span>
          </Button>
        </div>
      </div>

      <Image
        className="absolute top-[calc(50.00%_-_359px)] right-0 object-cover"
        alt="Hiring illustration"
        src="/u7731838554-httpss-mj-runtqb9d1tjmxe---ar-11---bs-1---video-1-f7.png"
        width={718}
        height={718}
      />
    </section>
  );
};
