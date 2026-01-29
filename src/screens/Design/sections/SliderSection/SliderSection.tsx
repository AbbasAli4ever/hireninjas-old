import { Badge } from "@/components/ui/badge";
import Image from "next/image";

export const SliderSection = () => {

  const regions = ["North America", "Europe", "MENA", "Asia"];
  const logos1: string[] = [
    "/logos/logo1.svg",
    "/logos/logo2.svg",
    "/logos/logo3.svg",
    "/logos/logo4.svg",
    "/logos/logo5.svg",
  ]


  return (
    <section className="relative lg:max-w-[1440px] bg-white overflow-hidden z-0 py-[32px] lg:py-[64px] px-[24px] lg:pl-[115px] lg:pr-[40px] mx-auto">
        <div className="flex lg:flex-row flex-col justify-between gap-8 lg:gap-12">
            <div className="flex flex-col max-w-full lg:max-w-[491px] w-full gap-2">
                <div className="flex items-center gap-2 flex-wrap lg:flex-nowrap">
                    <span className="font-satoshi font-bold text-style text-[14px] lg:text-2xl leading-[17.6px] lg:leading-[26.4px] whitespace-nowrap">
                        Tech companies across
                    </span>
                    {/* Slider */}
                    <div className="relative min-w-[90px] lg:min-w-[180px] h-[18px] lg:h-[36px] overflow-hidden">
                        <div
                        className="flex flex-col animate-marquee-vertical">
                        {[...regions, ...regions].map((region, index) => (
                            <span
                            key={index}
                            className="h-[18px] lg:h-[36px] flex items-center font-bold text-[#bf344e] text-[14px] lg:text-2xl leading-[17.6px] lg:leading-[26.4px] whitespace-nowrap">
                            {region}
                            </span>
                        ))}
                        </div>
                    </div>
                    <span className="font-satoshi font-bold text-style text-[14px] lg:text-2xl leading-[17.6px] lg:leading-[26.4px] whitespace-nowrap">
                        trust
                    </span>
                </div>

                <p className="font-satoshi font-bold text-style text-[14px] lg:text-2xl leading-[17.6px] lg:leading-[26.4px] text-left">
                Hireninjas to build high-performing teams
                </p>
            </div>
            <div className="flex flex-col gap-[20px] lg:gap-[34px] w-full lg:w-auto overflow-hidden">
                <div className="relative w-full lg:max-w-[700px] overflow-hidden group">
                    {/* Left Fade */}
                    <div className="pointer-events-none absolute left-0 top-0 z-10 h-full w-[50px] lg:w-[200px] bg-gradient-to-r from-white to-transparent" />
                    {/* Right Fade */}
                    <div className="pointer-events-none absolute right-0 top-0 z-10 h-full w-[50px] lg:w-[139px] bg-gradient-to-l from-white to-transparent" />
                    <div
                        className="flex items-center gap-[20px] lg:gap-[31.589px] w-max animate-scroll group-hover:[animation-play-state:paused]">
                        {[...logos1, ...logos1].map((src, index) => (
                        <div
                            key={index}
                            className="relative w-[80px] lg:w-[110px] h-[20px] lg:h-[29.3px] flex-shrink-0"
                        >
                            <Image
                            src={src}
                            alt="Partner logo"
                            fill
                            className="object-contain"
                            />
                        </div>
                        ))}
                    </div>
                </div>
                <div className="relative w-full lg:max-w-[700px] overflow-hidden group">
                    {/* Left Fade */}
                    <div className="pointer-events-none absolute left-0 top-0 z-10 h-full w-[50px] lg:w-[200px] bg-gradient-to-r from-white to-transparent" />
                    {/* Right Fade */}
                    <div className="pointer-events-none absolute right-0 top-0 z-10 h-full w-[50px] lg:w-[139px] bg-gradient-to-l from-white to-transparent" />
                    <div className="flex items-center gap-[16px] lg:gap-[30px] w-max animate-scroll-reverse group-hover:[animation-play-state:paused]">
                        <Badge className="inline-flex py-[6px] lg:py-[8px] px-[10px] lg:px-[14px] items-center gap-[6px] lg:gap-[8px] rounded-[555px] bg-[#CAD9DF] hover:bg-[#CAD9DF]">
                            <Image src="/dev.svg"
                                alt="Dev logo"
                                width={18}
                                height={20.8}
                                className="w-[16px] h-[16px] lg:w-[22.1px] lg:h-[20.8px]"
                            />
                            <span className="font-satoshi text-[12px] lg:text-[17px] font-[700px] leading-normal text-[#333]">Developers</span>
                        </Badge>
                        <Badge className="inline-flex py-[6px] lg:py-[8px] px-[10px] lg:px-[14px] items-center gap-[6px] lg:gap-[8px] rounded-[555px] bg-[#D3EEDD] hover:bg-[#D3EEDD]">
                            <Image src="/copywritter.svg"
                                alt="Copywriter logo"
                                width={22.1}
                                height={20.8}
                                className="w-[16px] h-[16px] lg:w-[22.1px] lg:h-[20.8px]"
                            />
                            <span className="font-satoshi text-[12px] lg:text-[17px] font-[700px] leading-normal text-[#1C4A2D]">Copy Writer</span>
                        </Badge>
                        <Badge className="inline-flex py-[6px] lg:py-[8px] px-[10px] lg:px-[14px] items-center gap-[6px] lg:gap-[8px] rounded-[555px] bg-[#ECECEC] hover:bg-[#ECECEC]">
                            <Image src="/designer.svg"
                                alt="Designer logo"
                                width={22.1}
                                height={20.8}
                                className="w-[16px] h-[16px] lg:w-[22.1px] lg:h-[20.8px]"
                            />
                            <span className="font-satoshi text-[12px] lg:text-[17px] font-[700px] leading-normal text-[#333]">Designer</span>
                        </Badge>
                        <Badge className="inline-flex py-[6px] lg:py-[8px] px-[10px] lg:px-[14px] items-center gap-[6px] lg:gap-[8px] rounded-[555px] bg-[#EAD5E1] hover:bg-[#EAD5E1]">
                            <Image src="/user.svg"
                                alt="Product Manager logo"
                                width={22.1}
                                height={20.8}
                                className="w-[16px] h-[16px] lg:w-[22.1px] lg:h-[20.8px]"
                            />
                            <span className="font-satoshi text-[12px] lg:text-[17px] font-[700px] leading-normal text-[#442235]">Product Manager</span>
                        </Badge>

                    </div>
                </div>
            </div>
        </div>

    </section>
  );
};
