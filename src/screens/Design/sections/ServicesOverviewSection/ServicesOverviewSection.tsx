import Image from "next/image";
import { CalendarIcon } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const features = [
  { text: "Pre-vetted Top 1% Talent" },
  { text: "Hire In 3-5 Days" },
  { text: "Complete Compliance & Payroll" },
  { text: "Dedicated Support Team" },
];

export const ServicesOverviewSection = (): JSX.Element => {
  return (
    <Card className="relative w-full max-w-[548px] bg-white rounded-[20px] shadow-[-14px_9px_37px_#0000000d,-56px_37px_67px_#0000000a,-125px_84px_91px_#00000008,-223px_150px_107px_#00000003,-348px_234px_117px_transparent]">
      <CardContent className="flex flex-col gap-6 p-6">
        <div className="relative">
          <h2 className="[font-family:'Inter_Display-Bold',Helvetica] font-bold text-style text-2xl tracking-[0] leading-[28.8px]">
            <span className="text-[#170206]">
              Hireninjas replaces uncertainty with a proven hiring system fast
            </span>
            <Image
              className="inline-block w-5 h-5 mx-1 align-middle"
              alt="Fast"
              src="/fasrt.svg"
              width={20}
              height={20}
            />
            <span className="text-[#170206]">flexible</span>
            <Image
              className="inline-block w-4 h-4 mx-1 align-middle"
              alt="Flexible"
              src="/flexable.svg"
              width={16}
              height={16}
            />
            <span className="text-[#170206]">and </span>
            <span className="text-[#03a740]">risk-free</span>
            <span className="text-[#170206]">.</span>
          </h2>
        </div>

        <div className="flex flex-col gap-3">
          {features.map((feature, index) => (
            <Badge
              key={index}
              variant="secondary"
              className="flex items-center gap-2 p-4 bg-[#f3f3f3] rounded-lg hover:bg-[#f3f3f3] h-auto justify-start"
            >
              <Image
                className="flex-shrink-0"
                alt="Check"
                src="/frame-2147224702-1.svg"
                width={22}
                height={22}
              />
              <span className="[font-family:'Satoshi-Bold',Helvetica] font-bold text-style text-sm tracking-[0] leading-[14px] whitespace-nowrap">
                {feature.text}
              </span>
            </Badge>
          ))}
        </div>

        <Button className="w-fit bg-[#bf344e] hover:bg-[#a02d42] rounded-lg px-[26px] py-3.5 h-11">
          <CalendarIcon className="w-5 h-5" />
          <span className="[font-family:'Satoshi-Bold',Helvetica] font-bold text-white text-base tracking-[-0.32px] leading-4">
            Hire Talent Now
          </span>
        </Button>
      </CardContent>
    </Card>
  );
};
