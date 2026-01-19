import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";

const featureCards = [
  {
    icon: "/uil-share.svg",
    title: "Share Your Requirements",
    description:
      "Tell us who you need. Skills, experience, location — we align instantly.",
  },
  {
    icon: "/proicons-branch-compare.svg",
    title: "Talent\nMatching",
    description:
      "Our recruiters source and screen top talent using technical interviews and assessments.",
  },
  {
    icon: "/frame.svg",
    title: "Interview &\nSelect",
    description:
      "You interview only the best-matched candidates. We handle scheduling and coordination.",
    iconWidth: "w-[51px]",
  },
  {
    icon: "/hugeicons-computer-user.svg",
    title: "Hire &\nOnboard",
    description:
      "Our recruiters source and screen top talent using technical interviews and assessments.",
  },
];

export const HeroBannerSection = (): JSX.Element => {
  return (
    <section className="relative w-full bg-white py-[100px]">
      <Image
        className="absolute inset-0 w-full h-full object-cover"
        alt="Background"
        src="/bg.png"
        fill
      />

      <div className="relative flex flex-col max-w-[1120px] mx-auto items-center gap-12 px-4">
        <header className="flex flex-col items-center gap-4">
          <h2 className="[font-family:'Dela_Gothic_One',Helvetica] font-normal text-style text-[40px] text-center tracking-[-0.40px] leading-[44px]">
            How Hireninjas Works
          </h2>

          <p className="max-w-[772px] opacity-70 [font-family:'Satoshi-Medium',Helvetica] font-medium text-style text-lg text-center tracking-[-0.18px] leading-[22px]">
            Unlike traditional EORs, Hireninjas operates with
            <br />
            fully managed systems and dedicated teams.
          </p>
        </header>

        <div className="flex flex-col items-start gap-6 w-full">
          <div className="flex items-center gap-6 w-full">
            <Image
              className="flex-1 h-[299px] rounded-2xl object-cover"
              alt="Team collaboration"
              src="/rectangle-188.png"
              width={540}
              height={299}
            />

            {featureCards.slice(0, 2).map((card, index) => (
              <Card
                key={index}
                className="w-[270px] h-[299px] bg-[#ffffff99] rounded-2xl border-none backdrop-blur-[2.0px] backdrop-brightness-[110%] [-webkit-backdrop-filter:blur(2.0px)_brightness(110%)] shadow-[inset_0_1px_0_rgba(255,255,255,0.40),inset_1px_0_0_rgba(255,255,255,0.32),inset_0_-1px_1px_rgba(0,0,0,0.13),inset_-1px_0_1px_rgba(0,0,0,0.11)] before:content-[''] before:absolute before:inset-0 before:p-0.5 before:rounded-2xl before:[background:linear-gradient(180deg,rgba(255,255,255,1)_0%,rgba(239,210,210,0.5)_100%)] before:[-webkit-mask:linear-gradient(#fff_0_0)_content-box,linear-gradient(#fff_0_0)] before:[-webkit-mask-composite:xor] before:[mask-composite:exclude] before:z-[1] before:pointer-events-none"
              >
                <CardContent className="flex flex-col h-full items-start justify-between p-6">
                  <Image
                    className={`${card.iconWidth || "w-12"} h-12`}
                    alt={card.title}
                    src={card.icon}
                    width={48}
                    height={48}
                  />

                  <div className="flex flex-col items-start gap-2 w-full">
                    <h3 className="[font-family:'Satoshi-Bold',Helvetica] font-bold text-style text-2xl tracking-[0] leading-7 whitespace-pre-line">
                      {card.title}
                    </h3>

                    <p className="[font-family:'Satoshi-Regular',Helvetica] font-normal text-[#333333] text-sm tracking-[0] leading-[19.6px]">
                      {card.description}
                    </p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="flex items-center gap-6 w-full">
            {featureCards.slice(2, 4).map((card, index) => (
              <Card
                key={index}
                className="w-[270px] h-[299px] bg-[#ffffff99] rounded-2xl border-none backdrop-blur-[2.0px] backdrop-brightness-[110%] [-webkit-backdrop-filter:blur(2.0px)_brightness(110%)] shadow-[inset_0_1px_0_rgba(255,255,255,0.40),inset_1px_0_0_rgba(255,255,255,0.32),inset_0_-1px_1px_rgba(0,0,0,0.13),inset_-1px_0_1px_rgba(0,0,0,0.11)] before:content-[''] before:absolute before:inset-0 before:p-0.5 before:rounded-2xl before:[background:linear-gradient(180deg,rgba(255,255,255,1)_0%,rgba(239,210,210,0.5)_100%)] before:[-webkit-mask:linear-gradient(#fff_0_0)_content-box,linear-gradient(#fff_0_0)] before:[-webkit-mask-composite:xor] before:[mask-composite:exclude] before:z-[1] before:pointer-events-none"
              >
                <CardContent className="flex flex-col h-full items-start justify-between p-6">
                  <Image
                    className={`${card.iconWidth || "w-12"} h-12`}
                    alt={card.title}
                    src={card.icon}
                    width={48}
                    height={48}
                  />

                  <div className="flex flex-col items-start gap-2 w-full">
                    <h3 className="[font-family:'Satoshi-Bold',Helvetica] font-bold text-style text-2xl tracking-[0] leading-7 whitespace-pre-line">
                      {card.title}
                    </h3>

                    <p className="[font-family:'Satoshi-Regular',Helvetica] font-normal text-[#333333] text-sm tracking-[0] leading-[19.6px]">
                      {card.description}
                    </p>
                  </div>
                </CardContent>
              </Card>
            ))}

            <Image
              className="flex-1 h-[299px] rounded-2xl object-cover"
              alt="Professional workspace"
              src="/rectangle-188-1.png"
              width={540}
              height={299}
            />
          </div>
        </div>
      </div>
    </section>
  );
};
