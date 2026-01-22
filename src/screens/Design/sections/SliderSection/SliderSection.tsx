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
    <section className="relative lg:max-w-[1440px] bg-white overflow-hidden z-0 lg:py-[64px] lg:pl-[115px] pl-[14px] py-[48px]  mx-auto">
        <div className="flex lg:flex-row flex-col justify-between">
            <div className="flex flex-col max-w-[491px] w-full gap-2 lg:py-0 py-[24px]">
                <div className="flex items-center gap-2">
                    <span className="font-satoshi font-bold text-style text-[16px] lg:text-2xl leading-[17.6px] lg:leading-[26.4px] whitespace-nowrap">
                        Tech companies across
                    </span>
                    {/* Slider */}
                    <div className="relative lg:min-w-[180px] min-w-[111px] lg:h-[36px] h-[15.7px] overflow-hidden">
                        <div
                        className="flex flex-col animate-marquee-vertical">
                        {[...regions, ...regions].map((region, index) => (
                            <span
                            key={index}
                            className="h-[36px] flex items-center font-bold text-[#bf344e] text-[16px] lg:text-2xl leading-[17.6px] lg:leading-[26.4px] whitespace-nowrap">
                            {region}
                            </span>
                        ))}
                        </div>
                    </div>
                    <span className="font-satoshi font-bold text-style text-[16px] lg:text-2xl leading-[17.6px] lg:leading-[26.4px] whitespace-nowrap">
                        trust
                    </span>
                </div>

                <p className="font-satoshi font-bold text-style text-[16px] lg:text-2xl leading-[17.6px] lg:leading-[26.4px] text-left">
                Hireninjas to build high-performing teams
                </p>
            </div>
            <div className="flex flex-col gap-[34px]">
                <div className="relative max-w-[700px] overflow-hidden group">
                    {/* Left Fade */}
                    <div className="pointer-events-none absolute left-0 top-0 z-10 h-full w-[93px] lg:w-[447px] bg-gradient-to-r from-white to-transparent" />
                    {/* Right Fade */}
                    <div className="pointer-events-none absolute right-0 top-0 z-10 h-full w-[93px] lg:w-[139px] bg-gradient-to-l from-white to-transparent" />
                    <div
                        className="flex items-center gap-[31.589px] w-max animate-scroll group-hover:[animation-play-state:paused]">
                        {[...logos1, ...logos1].map((src, index) => (
                        <div
                            key={index}
                            className="relative lg:w-[110px] lg:h-[29.3px] w-[98.833px] h-[22px] flex-shrink-0"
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
                <div className="relative max-w-[700px] overflow-hidden group px-20">
                    {/* Left Fade */}
                    <div className="pointer-events-none absolute left-0 top-0 z-10 h-full w-[93px] lg:w-[447px] bg-gradient-to-r from-white to-transparent" />
                    {/* Right Fade */}
                    <div className="pointer-events-none absolute right-0 top-0 z-10 h-full w-[93px] lg:w-[139px] bg-gradient-to-l from-white to-transparent" />
                    {/* <div
                        className="flex items-center gap-[31.589px] w-max animate-scroll group-hover:[animation-play-state:paused]">
                        {[...logos1, ...logos1].map((src, index) => (
                        <div
                            key={index}
                            className="relative lg:w-[110px] lg:h-[29.3px] w-[60px] h-[25px] flex-shrink-0"
                        >
                            <Image
                            src={src}
                            alt="Partner logo"
                            fill
                            className="object-contain"
                            />
                        </div>
                        ))}
                    </div> */}
                    <div className="flex items-center gap-[30px] w-max animate-scroll-reverse group-hover:[animation-play-state:paused]">
                        <Badge className="inline-flex lg:py-[4px] py-[1px] px-[8px] lg:px-[11px] items-center gap-[4px] rounded-[555px] bg-[#CAD9DF]">
                            <Image src="/dev.svg"
                                alt="Dev logo"
                                width={18}
                                height={20.8}
                                className="w-[13.7px] h-[13.7px] lg:w-[22.1px] lg:h-[20.8px]"
                            />
                            <span className="font-satoshi text-[13.714px] lg:text-[17px] font-[700px] leading-[26.4px] text-[#333]">Developers</span>
                        </Badge>
                        <Badge className="inline-flex  lg:py-[4px] py-[1px] px-[8px] lg:px-[11px] items-center gap-[4px] rounded-[555px] bg-[#D3EEDD]">
                            <Image src="/copywritter.svg"
                                alt="Dev logo"
                                width={22.1}
                                height={20.8}
                                className="w-[13.7px] h-[13.7px] lg:w-[22.1px] lg:h-[20.8px]"
                            />
                            <span className="font-satoshi text-[13.714px] lg:text-[17px] font-[700px] leading-[26.4px] text-[#1C4A2D]">Copy Writer</span>
                        </Badge>
                        <Badge className="inline-flex  lg:py-[4px] py-[1px] px-[8px] lg:px-[11px] items-center gap-[4px] rounded-[555px] bg-[#ECECEC]">
                            <Image src="/designer.svg"
                                alt="Dev logo"
                                width={22.1}
                                height={20.8}
                                className="w-[13.7px] h-[13.7px] lg:w-[22.1px] lg:h-[20.8px]"
                            />
                            <span className="font-satoshi text-[13.714px] lg:text-[17px] font-[700px] leading-[26.4px] text-[#333]">Designer</span>
                        </Badge>
                        <Badge className="inline-flex  lg:py-[4px] py-[1px] px-[8px] lg:px-[11px] items-center gap-[4px] rounded-[555px] bg-[#EAD5E1]">
                            <Image src="/User.svg"
                                alt="Dev logo"
                                width={22.1}
                                height={20.8}
                                className="w-[13.7px] h-[13.7px] lg:w-[22.1px] lg:h-[20.8px]"
                            />
                            <span className="font-satoshi text-[13.714px] lg:text-[17px] font-[700px] leading-[26.4px] text-[#442235]">Product Manager</span>
                        </Badge>
                        
                    </div>
                </div>
            </div>
        </div>

    </section>
  );
};
