import { Card, CardContent } from "@/components/ui/card";

const statsData = [
  {
    id: 1,
    value: "14+",
    label: "Countries Covered",
    gradient:
      "bg-[linear-gradient(153deg,rgba(133,34,51,1)_0%,rgba(139,26,46,1)_100%)]",
    shadow:
      "shadow-[5px_2px_12px_#0000001a,20px_8px_22px_#00000017,45px_19px_29px_#0000000d,80px_34px_35px_#00000003,125px_53px_38px_transparent]",
    hasOpacity: true,
  },
  {
    id: 2,
    value: "K5+",
    label: "Talent Network",
    gradient:
      "bg-[linear-gradient(153deg,rgba(133,34,51,1)_0%,rgba(139,26,46,1)_100%)]",
    shadow: "",
    hasOpacity: true,
  },
  {
    id: 3,
    value: "1+",
    label: "Years Of Excellence",
    gradient:
      "bg-[linear-gradient(153deg,rgba(133,34,51,1)_0%,rgba(139,26,46,1)_100%)]",
    shadow:
      "shadow-[5px_2px_12px_#0000001a,20px_8px_22px_#00000017,45px_19px_29px_#0000000d,80px_34px_35px_#00000003,125px_53px_38px_transparent]",
    hasOpacity: true,
  },
  {
    id: 4,
    value: "$1445+",
    label: "Successful Placements",
    gradient:
      "bg-[linear-gradient(0deg,rgba(133,34,51,1)_0%,rgba(133,34,51,1)_100%),linear-gradient(145deg,rgba(123,20,37,1)_0%,rgba(138,39,56,1)_100%)]",
    shadow: "",
    hasOpacity: true,
  },
  {
    id: 5,
    value: "1DAYS",
    label: "Avg. Hiring Time",
    gradient:
      "bg-[linear-gradient(145deg,rgba(123,20,37,1)_0%,rgba(138,39,56,1)_100%)]",
    shadow: "",
    hasOpacity: false,
  },
];

export const WhyChooseUsSection = (): JSX.Element => {
  return (
    <section className="flex flex-col w-full items-center gap-12 py-12 px-4 md:px-40 relative">
      <div className="flex flex-wrap items-start justify-center gap-6 w-full">
        {statsData.map((stat) => (
          <Card
            key={stat.id}
            className={`${stat.gradient} ${stat.shadow} flex flex-col items-start gap-2 p-6 flex-1 min-w-[200px] rounded-2xl overflow-hidden border-0`}
          >
            <div
              className={`absolute top-[-49px] right-[-76px] w-[189px] h-[189px] bg-[#771123] rounded-[94.5px] ${stat.hasOpacity ? "opacity-20" : ""}`}
            />
            <CardContent className="p-0 flex flex-col gap-2 relative z-10">
              <div className="inline-flex items-center">
                <span className="[font-family:'Satoshi-Bold',Helvetica] font-bold text-white text-[44px] tracking-[0] leading-[52px] whitespace-nowrap">
                  {stat.value}
                </span>
              </div>
              <p className="[font-family:'Satoshi-Bold',Helvetica] font-bold text-white text-base tracking-[0] leading-[19.2px]">
                {stat.label}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
};
