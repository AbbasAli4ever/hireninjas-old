import { Button } from "@/components/ui/button";
import Image from "next/image";

export const NavBarSection=()=>{

    return(
        <header className="w-full bg-[#170206] fixed">
            <div className="flex lg:px-[160px] px-[24px] py-[10px] justify-between items-center bg-[#170206] gap-auto"> 
                {/* LOGO */}
                <div className="flex flex-row max-w-[179px] justify-end lg:items-start items-center lg:gap-[6px] gap-[8px] shrink-0">
                     <Image
                        src="/nav.svg"
                        alt="Three lines"
                        width={32}
                        height={32}
                        className="lg:hidden block"/>
                    <Image
                        src="/logo.svg"
                        alt="Hire Ninja logo"
                        width={102}
                        height={40}
                        priority
                        className="lg:w-[102px] lg:h-[40px] w-[58.827px] h-[23.415px]"/>
                </div>
                {/* OPTIONS */}
                <div className="lg:flex flex-row gap-[32px] items-center hidden">
                    <p className="text-[#FFFFFF] font-satoshi text-[16px] font-[700px] leading-normal tracking-[-0.32px]">Home</p>
                    <p className="text-[#FFFFFF] font-satoshi text-[16px] font-[700px] leading-normal tracking-[-0.32px]">Why Us</p>
                    <p className="text-[#FFFFFF] font-satoshi text-[16px] font-[700px] leading-normal tracking-[-0.32px]">Our Service</p>
                    <p className="text-[#FFFFFF] font-satoshi text-[16px] font-[700px] leading-normal tracking-[-0.32px]">FAQ</p>
                </div>
                {/* BUTTON */}
                <div className="p-[1px] rounded-[8px] bg-[radial-gradient(120%_120%_at_top_left,#FFFFFFCC_0%,#FFFFFF4D_40%,#FFFFFF2B_70%,#FFFFFF00_75%)]">
                    <Button className="flex items-center gap-[8px] lg:px-[26px] px-[21.7px] lg:py-[14px] py-[11.67px] rounded-[7px] bg-[#BF344E] text-white  hover:bg-[#D76F83]">
                        <div className="flex items-center gap-[8px]">
                            <Image
                                src="/calender.svg"
                                alt="Calender icon"
                                width={20}
                                height={20}
                                className="lg:w-[20px] lg:h-[20px] w-[16.667px] h-[16.667px]"/>
                            <p className="text-[#FFFFFF] font-satoshi text-[14px] lg:text-[16px] font-[700px] leading-[14px] lg:leading-[16px] tracking-[-0.28px] lg:tracking-[-0.32px]">Hire Talent Now</p>
                        </div>
                    </Button>
                </div>
            </div>
        </header>
    );
}