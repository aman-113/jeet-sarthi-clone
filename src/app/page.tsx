import Navbar from "./Component/Navbar";
import Herosection from "./Component/Home";
import WhyChooseSection from "./Component/WhyChooseSection";
import ExperienceSection from "./Component/ExperienceSection";
import HowItWorks from "./Component/HowItWorks";
import BenefitsSection from "./Component/BenefitsSection";
import SuccessStories from "./Component/SuccessStories";
import SuccessFormSection from "./Component/SuccessFormSection";

export default function Home() {
  return (
    <>
      <Navbar />
      <Herosection />
      <WhyChooseSection />
      <ExperienceSection />
      <HowItWorks />
      <BenefitsSection />
      <SuccessStories />
      <SuccessFormSection />
    </>
  );
}
