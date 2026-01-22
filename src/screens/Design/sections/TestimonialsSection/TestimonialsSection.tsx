import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { CalendarIcon, PhoneIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const problems = [
  "Expensive Local Hires",
  "Unreliable Freelancers",
  "Endless Interview Cycles",
  "Compliance Risks Across Borders",
  "HR And Payroll Overload",
];

const solutions = [
  "Pre-Vetted Top 1% Talent",
  "Hire in 3-5 Days",
  "Complete Compliance & Payroll",
  "Dedicated Support Team",
];



export const TestimonialsSection = (): JSX.Element => {
  return (
    <section className="flex flex-row justify-center max-w-[1440px] mx-auto gap-[23px] pb-[150px] pt-[87px]">
      <Card className="w-full max-w-[548px] bg-[#FFFFFF] rounded-[20px]">
      <CardContent className="flex flex-col items-start gap-6 p-6">
        <h2 className="[font-family:'Inter_Display-Bold',Helvetica] font-bold text-style text-2xl tracking-[0] leading-[28.8px] whitespace-nowrap">
          <span className="text-[#170206]">Common </span>
          <span className="text-[#e7000b]">Problems</span>
          <span className="text-[#170206]"> We Eliminate</span>
        </h2>

        <div className="flex flex-col items-start gap-3 w-full">
          {problems.map((problem, index) => (
            <Badge
              key={index}
              variant="secondary"
              className="flex items-center gap-2 p-4 w-full bg-[#ffe5ea] rounded-lg hover:bg-[#ffe5ea]"
            >
              <Image
                className="w-[22px] h-[22px]"
                alt="Problem indicator"
                src="/frame-2147224702.svg"
                width={22}
                height={22}
              />
              <span className="text-style text-sm leading-[14px] whitespace-nowrap [font-family:'Satoshi-Bold',Helvetica] font-bold tracking-[0]">
                {problem}
              </span>
            </Badge>
          ))}
        </div>
      </CardContent>
      </Card>
      <Card className="w-full max-w-[548px] bg-white rounded-[20px]">
      <CardContent className="flex flex-col items-start gap-6 p-6">
        <h2 className="font-inter font-bold text-style text-2xl tracking-[0] leading-[28.8px] text-[#170206]">
          Hireninjas replaces uncertainty with a proven hiring system{" "}
          <span className="inline-flex items-center gap-1 whitespace-nowrap">
            fast
            <Image src="/fast.svg" alt="fast icon" width={20} height={20} />
          </span>{" "}
        
          <span className="inline-flex items-center gap-1 whitespace-nowrap">
            flexible
            <Image src="/flexible.svg" alt="flexible icon" width={20} height={20} />
          </span>{" "}
          and{" "}
          <span className="text-[#03A740]">risk-free</span>
          <span className="text-[#170206]">.</span>
        </h2>

        <div className="flex flex-col items-start gap-3 w-full">
          {solutions.map((solution, index) => (
            <Badge
              key={index}
              variant="secondary"
              className="flex items-center gap-2 p-4 w-full bg-[#F4F4F4] rounded-lg hover:bg-[#F4F4F4]">
              <Image
                className="w-[22px] h-[22px]"
                alt="Problem indicator"
                src="/green-tick.svg"
                width={22}
                height={22}
              />
              <span className="text-style text-sm leading-[14px] whitespace-nowrap [font-family:'Satoshi-Bold',Helvetica] font-bold tracking-[0]">
                {solution}
              </span>
            </Badge>
          ))}
        </div>
        <div className="flex w-full justify-end">
          <Button className="h-12 px-[26px] py-3.5 bg-[#bf344e] hover:bg-[#D76F83] rounded-lg ">
            <CalendarIcon className="w-5 h-5" />
            <span className="[font-family:'Satoshi-Bold',Helvetica] font-bold text-white text-base tracking-[-0.32px] leading-4 whitespace-nowrap">
              Hire Talent Now
            </span>
          </Button>
        </div>
      </CardContent>
      </Card>
    </section>
    
  );
};
