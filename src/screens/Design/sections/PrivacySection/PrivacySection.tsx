"use client";

import React from "react";

export const PrivacySection = () => {
  return (
    <section className="relative lg:max-w-[1440px] mx-auto min-h-screen bg-white overflow-hidden z-0 py-[100px] px-6 lg:px-24">
      {/* Heading */}
      <div className="flex flex-col gap-4">
        <h1 className="text-[#bf344e] font-dela text-[28px] lg:text-[40px] font-normal leading-[33px] lg:leading-[55px] tracking-[-0.56px] lg:tracking-[-0.8px]">
          Privacy Policy
        </h1>
        <p className="font-satoshi font-normal text-[#170206] text-[14px] lg:text-[16px] leading-[22px] lg:leading-[28px] opacity-80">
          At HireNinjas, we respect your privacy and are committed to protecting your information. 
          This policy explains how we collect and use data when you use our website or services.
        </p>
      </div>

      {/* Content Sections */}
      <div className="mt-8 flex flex-col gap-8 text-[#170206] font-satoshi text-[14px] lg:text-[16px] leading-[24px] lg:leading-[28px]">
        
        {/* Information We Collect */}
        <div>
          <h2 className="font-dela text-[20px] lg:text-[28px] font-normal leading-[28px] lg:leading-[36px]">
            Information We Collect
          </h2>
          <ul className="list-disc ml-5 mt-2">
            <li>Personal and business details you provide (name, email, company, role)</li>
            <li>Hiring and role-related information shared for recruitment purposes</li>
            <li>Candidate data submitted with consent (CVs, verification details)</li>
            <li>Basic technical data for website performance and security</li>
          </ul>
        </div>

        {/* How We Use Information */}
        <div>
          <h2 className="font-dela text-[20px] lg:text-[28px] font-normal leading-[28px] lg:leading-[36px]">
            How We Use Information
          </h2>
          <p className="mt-2">
            We use your data to deliver hiring, payroll, EOR, and workforce services, communicate with you, ensure compliance, and improve our platform.
          </p>
        </div>

        {/* Data Sharing */}
        <div>
          <h2 className="font-dela text-[20px] lg:text-[28px] font-normal leading-[28px] lg:leading-[36px]">
            Data Sharing
          </h2>
          <p className="mt-2">
            We never sell your data. Information is shared only with trusted partners involved in hiring, compliance, payroll, or when legally required.
          </p>
        </div>

        {/* Data Protection */}
        <div>
          <h2 className="font-dela text-[20px] lg:text-[28px] font-normal leading-[28px] lg:leading-[36px]">
            Data Protection
          </h2>
          <p className="mt-2">
            We use industry-standard security measures to protect your information.
          </p>
        </div>

        {/* Your Rights */}
        <div>
          <h2 className="font-dela text-[20px] lg:text-[28px] font-normal leading-[28px] lg:leading-[36px]">
            Your Rights
          </h2>
          <p className="mt-2">
            You may request access, correction, or deletion of your data by contacting <a href="mailto:hello@hireninjas.io" className="underline text-[#bf344e]">hello@hireninjas.io</a>.
          </p>
        </div>

        {/* Updates */}
        <div>
          <h2 className="font-dela text-[20px] lg:text-[28px] font-normal leading-[28px] lg:leading-[36px]">
            Updates
          </h2>
          <p className="mt-2">
            This policy may be updated from time to time. Changes will be posted on this page.
          </p>
        </div>

        {/* Terms & Conditions */}
        <div>
          <h1 className="text-[#bf344e] font-dela text-[28px] lg:text-[40px] font-normal leading-[33px] lg:leading-[55px] tracking-[-0.56px] lg:tracking-[-0.8px] mt-12">
            Terms & Conditions
          </h1>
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
