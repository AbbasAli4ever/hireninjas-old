import Image from "next/image";
import { CalendarIcon, PhoneIcon } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const backgroundSquares = Array.from({ length: 70 }, (_, i) => i);

export const HeroSection = ()=> {
  return (
    <section className="relative lg:max-w-[1440px] mx-auto min-h-[888px] bg-white overflow-hidden z-0">
        <Image
            src="/Ellipse 7.svg"
            alt=""
            width={418}
            height={515}
            priority
            className="object-contain absolute top-[194px] left-[287px] lg:block hidden"
        />  
        <Image
            src="/Ellipse 6.svg"
            alt=""
            width={521}
            height={572}
            priority
            className="object-contain absolute top-[258px] lg:block hidden"
        />
        <div className="flex lg:flex-row flex-col relative justify-between items-center lg:mt-[120px] lg:ml-[120px] mx-[24px]">
          <div className="flex flex-col lg:max-w-[532px] items-start gap-8 mt-[74px] lg:mt-0">
            <div className="flex flex-col items-start lg:gap-4 gap-[24px] w-full">
              <Badge className="mt-[10px] inline-flex items-center justify-center gap-2.5 px-[20px] py-[10px] bg-[#f9e4d1] rounded-[555px] border-2 border-solid border-[#e27f2433] hover:bg-[#f9e4d1]">
                <span className="text-[#E38025] font-satoshi text-[16px] font-bold uppercase leading-none">EVERY HIRE A IS NINJAS MOVE</span>
              </Badge>
              <div className="relative w-full max-w-[587px]  overflow-hidden">
                <div className="flex flex-col w-full items-start gap-[60px]">
                  <div className="w-full overflow-hidden">
                    <div className="flex flex-col max-w-[520px] items-start gap-1">
                      <h1 className="text-[#170206] font-dela text-[25px] lg:text-[40px] font-normal lg:leading-[100%] leading-normal lg:tracking-[-0.8px] tracking-[-0.4px]">
                        <span>The Global</span>
                        <br />
                        <span className="text-[#bf344e] text-4xl lg:text-6xl lg:tracking-[-0.72px] tracking-[-0.6px] lg:leading-[60px] leading-[30px]">
                          Hiring Partner
                        </span>
                      </h1>

                      <h2 className="w-full lg:mt-0 mt-[-6px] font-dela font-normal text-style text-[25px] lg:text-[40px] lg:tracking-[-0.8px] tracking-[-0.4px] leading-normal">
                        For High-Growth
                      </h2>
                    </div>
                  </div>
                </div>
              </div>
              <div className="w-full h-[87px] mb-[24px]">
                <p className="max-w-[520px] opacity-70 font-satoshi font-medium text-style text-[16px] lg:text-lg lg:tracking-[-0.18px] tracking-[-0.16px] leading-[22px]">
                  Hireninjas helps companies worldwide hire, manage, and scale teams
                  effortlessly. From sourcing elite professionals to payroll,
                  compliance, and workforce management, we handle it all
                </p>
              </div>
              <div className="flex w-full lg:w-auto lg:flex-row flex-col gap-3">
                <Button className="h-12 px-[26px] py-3.5 bg-[#bf344e] hover:bg-[#D76F83] rounded-lg ">
                  <CalendarIcon className="w-5 h-5" />
                  <span className="[font-family:'Satoshi-Bold',Helvetica] font-bold text-white text-base tracking-[-0.32px] leading-4 whitespace-nowrap">
                    Hire Talent Now
                  </span>
                </Button>
              
                <Button
                  variant="outline"
                  className="group h-12 px-[26px] py-3.5 border-[#170206] border-2 rounded-lg hover:bg-[#170206]">
                  <PhoneIcon className="w-5 h-5" />
                  <span className="font-satoshi font-bold text-black text-base tracking-[-0.32px] leading-4 whitespace-nowrap group-hover:text-white transition-colors">
                    Talk to an Expert
                  </span>
                </Button>
              </div>
            </div>
          </div>
          <div>
            <video
            className="object-cover"
            autoPlay
            muted
            loop
            playsInline
            width={718}
            height={718}>
              <source src="/comp.mp4" type="video/mp4" /></video>
          </div>
          
        </div>  
      

      
    </section>
  );
};
