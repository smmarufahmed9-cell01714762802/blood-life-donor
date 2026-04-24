import AboutSection from "../components/AboutSection";
import ActivitiesSection from "../components/ActivitiesSection";
import ContactSection from "../components/ContactSection";
import HeroSection from "../components/HeroSection";
import Layout from "../components/Layout";
import MissionSection from "../components/MissionSection";

export default function HomePage() {
  return (
    <Layout>
      <HeroSection />
      <AboutSection />
      <MissionSection />
      <ActivitiesSection />
      <ContactSection />
    </Layout>
  );
}
