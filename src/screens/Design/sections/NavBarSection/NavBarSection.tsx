"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";

export const NavBarSection=()=>{
    const [open, setOpen] = useState(false);
    const [activeSection, setActiveSection] = useState<string>("");


    useEffect(() => {
        if (open) {
        document.body.classList.add("overflow-hidden");
        } else {
        document.body.classList.remove("overflow-hidden");
        }

        // Cleanup on unmount
        return () => {
        document.body.classList.remove("overflow-hidden");
        };
    }, [open]);

   useEffect(() => {
    const sections: string[] = ["about", "whyus", "ourservice", "faq"];

    const observer = new IntersectionObserver(
        (entries: IntersectionObserverEntry[]) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
            }
        });
        },
        {
        rootMargin: "-50% 0px -50% 0px",
        }
    );

    sections.forEach((id) => {
        const el = document.getElementById(id);

        if (el) {
        observer.observe(el);
        }
    });

    return () => observer.disconnect();
    }, []);


    const getMobileLinkClass = (id: string): string => {
    const base =
        "text-[#FFFFFF] font-satoshi text-[16px] font-[700px] leading-normal tracking-[-0.32px] p-[10px] rounded-[8px] transition";

    if (open && activeSection === id) {
        return `${base} bg-[#BF344E]/30`;
    }

    return base;
    };





    return(
        <>
            {/* NAV BAR */}
            <header className="w-full bg-[#170206] fixed z-20">
                <div className="flex lg:px-[160px] px-[24px] py-[10px] justify-between items-center bg-[#170206] gap-auto z-100"> 
                    {/* LOGO */}
                    <div className="flex flex-row lg:max-w-[179px] w-full justify-between lg:items-start items-center lg:gap-[6px] shrink-0">
                        <Image
                            src="/logo.svg"
                            alt="Hire Ninja logo"
                            width={102}
                            height={40}
                            priority
                            className="lg:w-[102px] lg:h-[40px] w-[58.827px] h-[23.415px]"/>
                        <button onClick={() => setOpen(true)} className="cursor-pointer">
                            <Image
                                src="/nav.svg"
                                alt="Three lines"
                                width={32}
                                height={32}
                                className="lg:hidden block"/>
                        </button>
                    </div>
                    {/* OPTIONS */}
                    <div className="lg:flex flex-row gap-[32px] items-center hidden">
                        <Link href="/#about" className="text-[#FFFFFF] font-satoshi text-[16px] font-[700px] leading-normal tracking-[-0.32px]">Home</Link>
                        <Link href="/#whyus" className="text-[#FFFFFF] font-satoshi text-[16px] font-[700px] leading-normal tracking-[-0.32px]">Why Us</Link>
                        <Link href="/#ourservice" className="text-[#FFFFFF] font-satoshi text-[16px] font-[700px] leading-normal tracking-[-0.32px]">Our Service</Link>
                        <Link href="/#faq" className="text-[#FFFFFF] font-satoshi text-[16px] font-[700px] leading-normal tracking-[-0.32px]">FAQ</Link>
                    </div>
                    {/* BUTTON */}
                    <div className="p-[1px] rounded-[8px] bg-[radial-gradient(120%_120%_at_top_left,#FFFFFFCC_0%,#FFFFFF4D_40%,#FFFFFF2B_70%,#FFFFFF00_75%)] lg:block hidden">
                        <Button onClick={() => window.open("https://wa.me/message/2VBXBTVBF4V7O1", "_blank")} className="flex items-center gap-[8px] lg:px-[26px] px-[21.7px] lg:py-[14px] py-[11.67px] rounded-[7px] bg-[#BF344E] text-white  hover:bg-[#D76F83]">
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

            {/* OPTIONS */}
            {open && (
            <div className="fixed inset-0 z-40" onClick={() => setOpen(false)}/>)}
            <aside className={`fixed top-0 right-0 h-screen w-[75%] bg-[#170206]/95 transition-transform duration-300 ease-in-out z-50 lg:hidden ${open ? "translate-x-0" : "translate-x-full"}`} aria-hidden={!open}>
                <button onClick={() => setOpen(false)}
                    aria-label="Close menu"
                    className="absolute top-[11px] right-6 text-white text-xl">
                    <Image
                    src="/read-icon.png"
                    alt="cross"
                    width={30}
                    height={30}
                    />
                </button>

                <div className="flex flex-col px-6 mt-[80px] gap-[32px]">
                    <div className="flex flex-col gap-[18px] ">
                        {/* <Link href="#about" onClick={() => setOpen(false)}  className="text-[#FFFFFF] font-satoshi text-[16px] font-[700px] leading-normal tracking-[-0.32px] bg-[#BF344E]/30 p-[10px] rounded-[8px]">Home</Link>
                        <Link href="#whyus" onClick={() => setOpen(false)} className="text-[#FFFFFF] font-satoshi text-[16px] font-[700px] leading-normal tracking-[-0.32px] bg-[#BF344E]/30 p-[10px] rounded-[8px]">Why Us</Link>
                        <Link href="#ourservice" onClick={() => setOpen(false)} className="text-[#FFFFFF] font-satoshi text-[16px] font-[700px] leading-normal tracking-[-0.32px] bg-[#BF344E]/30 p-[10px] rounded-[8px]">Our Service</Link>
                        <Link href="#faq" onClick={() => setOpen(false)} className="text-[#FFFFFF] font-satoshi text-[16px] font-[700px] leading-normal tracking-[-0.32px] bg-[#BF344E]/30 p-[10px] rounded-[8px]">FAQ</Link> */}
                        <Link
                            href="/#about"
                            onClick={() => setOpen(false)}
                            className={getMobileLinkClass("about")}
                            >
                            Home
                        </Link>

                        <Link
                            href="/#whyus"
                            onClick={() => setOpen(false)}
                            className={getMobileLinkClass("whyus")}
                            >
                            Why Us
                        </Link>

                        <Link
                            href="/#ourservice"
                            onClick={() => setOpen(false)}
                            className={getMobileLinkClass("ourservice")}
                            >
                            Our Service
                        </Link>

                        <Link
                            href="/#faq"
                            onClick={() => setOpen(false)}
                            className={getMobileLinkClass("faq")}
                            >
                            FAQ
                        </Link>

                    </div>
                    <div className="p-[1px] rounded-[8px] w-full overflow-hidden bg-[radial-gradient(90%_90%_at_top_left,#FFFFFFCC_0%,#FFFFFF4D_40%,#FFFFFF2B_70%,#FFFFFF00_75%)]">
                        <Button onClick={() => window.open("https://wa.me/message/2VBXBTVBF4V7O1", "_blank")} className="flex items-center w-full gap-[8px] lg:px-[26px] px-[21.7px] lg:py-[14px] py-[11.67px] rounded-[7px] bg-[#BF344E] text-white  hover:bg-[#D76F83]">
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
            </aside>
        </>
    );
}