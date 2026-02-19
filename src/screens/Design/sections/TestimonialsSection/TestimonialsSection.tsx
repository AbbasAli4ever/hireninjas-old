"use client";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { CalendarIcon, PhoneIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { motion } from "framer-motion";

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

export const TestimonialsSection = () => {
  return (
    <section className="flex  flex-col lg:flex-row justify-center max-w-[1440px] mx-auto gap-[20px] lg:gap-[23px] px-[24px] lg:px-[40px] pb-[60px] lg:pb-[150px] pt-[40px] lg:pt-[87px] overflow-hidden">
      <motion.div
        initial={{ opacity: 0, x: -100 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 1.5 }}
        className="w-full lg:max-w-[548px]"
      >
        <Card
          className="w-full max-sm:min-h-[400px] lg:max-w-[548px] bg-[#FFFFFF] rounded-[20px] border-0"
          style={{ boxShadow: "0px 4px 55px 0px rgba(0,0,0,0.05)" }}
        >
          <CardContent className="flex flex-col  items-start gap-6 lg:gap-6 px-4 py-6 lg:p-6 lg:!pb-[85px] ">
            <h2 className="[font-family:'Inter_Display-Bold',Helvetica] font-bold text-style text-[18px] lg:text-2xl tracking-[0] leading-[24px] lg:leading-[28.8px]">
              <span className="text-[#170206]">Common </span>
              <span className="text-[#e7000b]">Problems</span>
              <span className="text-[#170206]"> We Eliminate</span>
            </h2>

            <div className="flex flex-col items-start gap-2 lg:gap-3 w-full">
              {problems.map((problem, index) => (
                <Badge
                  key={index}
                  variant="secondary"
                  className="flex items-center gap-2 max-sm:min-h-[22px] p-4 lg:p-4 w-full bg-[#ffe5ea] rounded-lg hover:bg-[#ffe5ea]"
                >
                  <Image
                    className="w-[18px] h-[18px] lg:w-[22px] lg:h-[22px] flex-shrink-0"
                    alt="Problem indicator"
                    src="/frame-2147224702.svg"
                    width={22}
                    height={22}
                  />
                  <span className="text-style text-[12px] lg:text-sm leading-[14px] [font-family:'Satoshi-Bold',Helvetica] font-bold tracking-[0]">
                    {problem}
                  </span>
                </Badge>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: 100 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 1.5 }}
        className="w-full lg:max-w-[548px]"
      >
        <Card
          className="w-full max-sm:min-h-[400px] lg:max-w-[548px] bg-white rounded-[20px] border-0"
          style={{
            boxShadow:
              "-14px 9px 37px 0px rgba(0,0,0,0.05), -56px 37px 67px 0px rgba(0,0,0,0.04), -125px 84px 91px 0px rgba(0,0,0,0.03), -223px 150px 107px 0px rgba(0,0,0,0.01), -348px 234px 117px 0px rgba(0,0,0,0.00)",
          }}
        >
          <CardContent className="flex flex-col items-start gap-6 lg:gap-6 p-4 lg:p-6">
            <h2 className="font-inter font-bold text-style text-[18px] lg:text-2xl tracking-[0] leading-[24px] lg:leading-[28.8px] text-[#170206]">
              Hireninjas replaces uncertainty with a proven hiring system{" "}
              <span className="inline-flex items-center gap-1">
                fast
                <Image
                  src="/fast.svg"
                  alt="fast icon"
                  width={18}
                  height={18}
                  className="w-[16px] h-[16px] lg:w-[20px] lg:h-[20px]"
                />
              </span>{" "}
              <span className="inline-flex items-center gap-1">
                flexible
                <Image
                  src="/flexible.svg"
                  alt="flexible icon"
                  width={18}
                  height={18}
                  className="w-[16px] h-[16px] lg:w-[20px] lg:h-[20px]"
                />
              </span>{" "}
              and <span className="text-[#03A740]">risk-free</span>
              <span className="text-[#170206]">.</span>
            </h2>

            <div className="flex flex-col items-start gap-2 lg:gap-3 w-full">
              {solutions.map((solution, index) => (
                <Badge
                  key={index}
                  variant="secondary"
                  className="flex items-center gap-2 p-3 lg:p-4 w-full bg-[#F4F4F4] rounded-lg hover:bg-[#F4F4F4]"
                >
                  <Image
                    className="w-[18px] h-[18px] lg:w-[22px] lg:h-[22px] flex-shrink-0"
                    alt="Solution indicator"
                    src="/green-tick.svg"
                    width={22}
                    height={22}
                  />
                  <span className="text-style text-[12px] lg:text-sm leading-[14px] [font-family:'Satoshi-Bold',Helvetica] font-bold tracking-[0]">
                    {solution}
                  </span>
                </Badge>
              ))}
            </div>
            <div className="flex w-full justify-end">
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
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </section>
  );
};
