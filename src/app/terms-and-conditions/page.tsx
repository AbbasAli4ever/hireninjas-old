import { FooterSection } from "@/screens/Design/sections/FooterSection/FooterSection";
import { NavBarSection } from "@/screens/Design/sections/NavBarSection/NavBarSection";
import { TermsAndConditionsSection } from "@/screens/Design/sections/TermsAndConditionsSection/TermsAndConditionsSection";



export default function PrivacyPage() {
  return (
    <div className="bg-white min-h-screen">
      <NavBarSection />
      <TermsAndConditionsSection />
      <FooterSection />
    </div>
  );
}
