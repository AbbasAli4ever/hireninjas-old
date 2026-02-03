"use client";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import Link from "next/link";

const navigationLinks = [
  { label: "About", url:"/#about" },
  { label: "Why Us", url:"/#whyus" },
  { label: "Our Service", url:"/#ourservice" },
  { label: "Support", url:"/#support" },
];

const contactInfo = [
  {
    icon: "/phone.svg",
    text: "+44 7445 320131",
    alt: "Phone",
    url:"https://wa.me/message/2VBXBTVBF4V7O1"
  },
  {
    icon: "/icon.svg",
    text: "hello@hireninjas.io",
    alt: "Email",
    url:"mailto:hello@hireninjas.io"
  },
];

const socialLinks = [
  { src: "/link.svg", alt: "Social Link 1", link:"https://www.linkedin.com/showcase/hire-ninjas/" },
  { src: "/insta.svg", alt: "Social Link 2", link:"https://www.instagram.com/hireninjas.ai?igsh=MXVqYzExeXVjZ3hiOA==" },
];

export const FooterSection = () => {
  return (
    <footer className="xl:max-w-[1400px] lg:max-w-[1000px] w-auto lg:mx-auto mx-[12px] relative bg-style rounded-[20px] lg:rounded-[30px] overflow-hidden py-8 lg:py-12 px-6 lg:px-8 mb-[21px] lg:mb-[62px]">
      <div className="flex flex-col max-w-[1120px] mx-auto items-center gap-[16px] lg:gap-[22px]">
        <Image className="w-[90px] lg:w-[122px] h-[35px] lg:h-12" alt="Company Logo" src="/logo.svg" width={122} height={48} />

        <div className="flex flex-col items-center gap-4 lg:gap-6 w-full">
          <nav className="flex flex-wrap items-center justify-center gap-4 lg:gap-10">
            {navigationLinks.map((link, index) => (
              <Link key={index} href={link.url}>
              <Button
                key={index}
                variant="ghost"
                className="[font-family:'Satoshi-Bold',Helvetica] !cursor-pointer font-bold text-white text-[14px] lg:text-[22px] tracking-[0] leading-[20px] lg:leading-[30px] hover:bg-transparent hover:text-white/80 p-0 h-auto"
              >
                {link.label}
              </Button></Link>
            ))}
          </nav>

          <div className="flex flex-col lg:flex-row items-center gap-3 lg:gap-4 w-full lg:w-auto">
            <div className="flex flex-col lg:flex-row items-center gap-3 lg:gap-4">
              {contactInfo.map((contact, index) => (
                <Link key={index} href={contact.url} target="_blank">
                <div key={index} className="inline-flex items-center gap-2">
                  <Image className="w-[18px] lg:w-5 h-[18px] lg:h-5" alt={contact.alt} src={contact.icon} width={20} height={20} />
                  <span className="[font-family:'Satoshi-Bold',Helvetica] font-bold text-white text-[14px] lg:text-base tracking-[0] leading-4">
                    {contact.text}
                  </span>
                </div></Link>
              ))}
            </div>

            <div className="flex items-center gap-2 lg:gap-[10px] cursor-pointer">
              {socialLinks.map((social, index) => (
              
                <Button
                  onClick={() => window.open(social.link, "_blank")}
                  key={index}
                  variant="ghost"
                  size="icon"
                  className="w-[36px] lg:w-10 h-[36px] lg:h-10 p-0 hover:bg-transparent"
                >
                  <Image className="w-[36px] lg:w-10 h-[36px] lg:h-10" alt={social.alt} src={social.src} width={40} height={40} />
                </Button>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-col items-start gap-[20px] lg:gap-[33px] w-full">
          <Separator className="w-full bg-white/20" />

          <div className="flex flex-col lg:flex-row items-center lg:items-center justify-between gap-4 lg:gap-0 w-full">
            <p className="[font-family:'Satoshi-Regular',Helvetica] font-normal text-white text-[12px] lg:text-sm tracking-[0] leading-[20px] lg:leading-[26px] text-center lg:text-left">
              © Copyright 2022, All Rights Reserved
            </p>

            <p className="[font-family:'Satoshi-Regular',Helvetica] font-normal text-white text-[12px] lg:text-sm text-center lg:text-right tracking-[0] leading-[20px] lg:leading-[26px]">
              <Link href="/privacy-policy" className="hover:underline cursor-pointer">
                Privacy Policy
              </Link >
              
              &nbsp;&nbsp;&nbsp;&nbsp;
              
              <Link href="/terms-and-conditions" className="hover:underline cursor-pointer" >Terms &amp; Conditions</Link>
            </p>
          </div>
        </div>
      </div>

      <Image
        className="absolute left-1/2 -translate-x-1/2 bottom-0 w-full max-w-[1374px] h-auto hidden lg:block z-0 pointer-events-none"
        alt="Decorative footer pills"
        src="/650aacaf7a4c369432c24135-footer-img-pills-svg.svg"
        width={1374}
        height={200}
      />
    </footer>
  );
};
