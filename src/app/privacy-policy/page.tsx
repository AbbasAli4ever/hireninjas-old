import { FooterSection } from "@/screens/Design/sections/FooterSection/FooterSection";
import { NavBarSection } from "@/screens/Design/sections/NavBarSection/NavBarSection";
import { PrivacySection } from "@/screens/Design/sections/PrivacySection/PrivacySection";


export default function PrivacyPage() {
  return (
    <div className="bg-white min-h-screen">
      <NavBarSection />
      <PrivacySection />
      <FooterSection />
    </div>
  );
}
