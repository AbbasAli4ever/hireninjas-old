"use client";

import React from "react";

export const TermsAndConditionsSection = () => {
  return (
    <section className="relative lg:max-w-[1440px] mx-auto min-h-screen bg-white overflow-hidden z-0 py-[100px] px-6 lg:px-24">
      {/* Heading */}
      <div className="flex flex-col gap-4">
        <h1 className="text-[#bf344e] font-dela text-[28px] lg:text-[40px] font-normal leading-[33px] lg:leading-[55px] tracking-[-0.56px] lg:tracking-[-0.8px]">
          Terms & Conditions
        </h1>
      </div>

      {/* Content Sections */}
      <div className="mt-8 flex flex-col gap-8 text-[#170206] font-satoshi text-[14px] lg:text-[16px] leading-[24px] lg:leading-[28px]">
        {/* Terms & Conditions */}
        <div>
          <ul className="list-disc ml-5 mt-2 flex flex-col gap-2">
            <li>Use of Services: HireNinjas provides global recruitment, payroll, EOR, and workforce management services for lawful business use.</li>
            <li>No Hiring Guarantee: We do not guarantee employment outcomes or hiring results. Final hiring decisions rest with the client.</li>
            <li>Responsibilities: Clients and candidates must provide accurate information and comply with applicable laws.</li>
            <li>Fees: Fees apply only as agreed in written proposals or service agreements.</li>
            <li>Confidentiality: All shared business and candidate information must remain confidential.</li>
            <li>Intellectual Property: All website content and branding belong to Hireninjas and may not be used without permission.</li>
            <li>Limitation of Liability: HireNinjas is not liable for indirect or consequential losses arising from use of the platform.</li>
            <li>Updates & Governing Law: We may update these Terms at any time. Continued use constitutes acceptance. Applicable law will be defined in service agreements.</li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h2 className="font-dela text-[20px] lg:text-[28px] font-normal leading-[28px] lg:leading-[36px] mt-8">
            Contact Us
          </h2>
          <p className="mt-2">
            Questions? Reach us at <a href="mailto:hello@hireninjas.io" className="underline text-[#bf344e]">hello@hireninjas.io</a>
          </p>
          <p className="mt-1 font-bold">HireNinjas — Global Hiring. Simplified.</p>
        </div>

      </div>
    </section>
  );
};
