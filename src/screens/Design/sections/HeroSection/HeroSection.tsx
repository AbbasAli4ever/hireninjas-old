"use client";
import Image from "next/image";
import { CalendarIcon, PhoneIcon } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export const HeroSection = () => {
  return (
    <section
      id="about"
      className="flex relative max-sm:bg-[#f4f2fa] lg:max-w-[1440px] mx-auto h-screen bg-white overflow-hidden z-0 items-center pt-[60px] lg:pt-0"
    >
      <Image
        src="/Ellipse 7.svg"
        alt=""
        width={418}
        height={515}
        priority
        className="object-contain absolute top-[194px] left-[267px] lg:block hidden"
      />
      <Image
        src="/Ellipse 6.svg"
        alt=""
        width={521}
        height={572}
        priority
        className="object-contain absolute top-[258px] lg:block hidden"
      />
      <div className="flex lg:flex-row flex-col relative justify-between items-center lg:ml-[120px] lg:mr-[40px] mx-[24px] animate-fadeInUp">
        <div className="flex flex-col lg:max-w-[532px] items-start gap-6 lg:gap-8 lg:mt-0 w-full lg:w-auto">
          <div className="flex flex-col items-start gap-[16px] lg:gap-4 w-full">
            <Badge className="mt-[10px] inline-flex items-center justify-center gap-2.5 px-[16px] lg:px-[20px] py-[8px] lg:py-[10px] bg-[#f9e4d1] rounded-[555px] border-2 border-solid border-[#e27f2433] hover:bg-[#f9e4d1]">
              <span className="text-[#E38025] font-satoshi text-[12px] lg:text-[16px] font-bold uppercase leading-none">
                EVERY HIRE A IS NINJAS MOVE
              </span>
            </Badge>
            <div className="relative w-full overflow-hidden">
              <div className="flex flex-col w-full items-start">
                <div className="w-full overflow-hidden">
                  <div className="flex flex-col items-start gap-1">
                    <h1 className="text-[#170206] font-dela text-[28px] lg:text-[40px] font-normal leading-[32px] lg:leading-[40px] tracking-[-0.56px] lg:tracking-[-0.8px]">
                      <span>The Global</span>
                      <br />
                      <span className="text-[#bf344e] text-[36px] lg:text-6xl tracking-[-0.72px] leading-[40px] lg:leading-[60px]">
                        Hiring Partner
                      </span>
                    </h1>

                    <h2 className="w-full mt-[-4px] lg:mt-0 font-dela font-normal text-style text-[28px] lg:text-[40px] tracking-[-0.56px] lg:tracking-[-0.8px] leading-[40px] lg:leading-[55px]">
                      For High-Growth
                    </h2>
                  </div>
                </div>
              </div>
            </div>
            <div className="w-full mb-[16px] lg:mb-[24px]">
              <p className="opacity-70 font-satoshi font-medium text-style text-[14px] lg:text-lg tracking-[-0.14px] lg:tracking-[-0.18px] leading-[20px] lg:leading-[22px]">
                Hireninjas helps companies worldwide hire, manage, and scale
                teams effortlessly. From sourcing elite professionals to
                payroll, compliance, and workforce management, we handle it all
              </p>
            </div>
            <div className="flex w-full lg:w-auto lg:flex-row flex-col gap-3">
              <Button
                onClick={() =>
                  window.open("https://wa.me/message/2VBXBTVBF4V7O1", "_blank")
                }
                className="h-[44px] lg:h-12 px-[20px] lg:px-[26px] py-[12px] lg:py-3.5 bg-[#bf344e] hover:bg-[#D76F83] rounded-lg"
              >
                <CalendarIcon className="w-[18px] lg:w-5 h-[18px] lg:h-5" />
                <span className="[font-family:'Satoshi-Bold',Helvetica] font-bold text-white text-[14px] lg:text-base tracking-[-0.28px] lg:tracking-[-0.32px] leading-4 whitespace-nowrap">
                  Hire Talent Now
                </span>
              </Button>

              <Button
                onClick={() =>
                  window.open("https://wa.me/message/2VBXBTVBF4V7O1", "_blank")
                }
                variant="outline"
                className="group h-[44px] lg:h-12 px-[20px] lg:px-[26px] py-[12px] lg:py-3.5 border-[#170206] border-2 rounded-lg hover:bg-[#170206]"
              >
                <PhoneIcon className="w-[18px] lg:w-5 h-[18px] lg:h-5" />
                <span className="font-satoshi font-bold text-black text-[14px] lg:text-base tracking-[-0.28px] lg:tracking-[-0.32px] leading-4 whitespace-nowrap group-hover:text-white transition-colors">
                  Talk to an Expert
                </span>
              </Button>
            </div>
          </div>
        </div>
        <div className="mt-0 lg:mt-0 w-full lg:w-auto flex justify-center lg:justify-end">
          <div className="max-sm:bg-[#f4f2fa] max-sm:rounded-lg">
            <video
              className="object-cover w-full max-w-[220px] md:max-w-[500px] lg:max-w-[718px] h-auto max-sm:mix-blend-multiply"
              autoPlay
              muted
              loop
              playsInline
              width={718}
              height={718}
            >
              <source src="/comp.mp4" type="video/mp4" />
            </video>
          </div>
        </div>
      </div>
    </section>
  );
};
