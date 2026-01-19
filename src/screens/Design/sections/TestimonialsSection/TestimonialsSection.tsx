import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";

const problems = [
  "Expensive Local Hires",
  "Unreliable Freelancers",
  "Endless Interview Cycles",
  "Compliance Risks Across Borders",
  "Hr And Payroll Overload",
];

export const TestimonialsSection = (): JSX.Element => {
  return (
    <Card className="w-full max-w-[548px] bg-white rounded-[20px]">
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
  );
};
