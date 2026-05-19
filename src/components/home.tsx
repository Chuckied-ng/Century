import Navigation from "@/components/century/Navigation";
import HeroSection from "@/components/century/HeroSection";
import InfoStrip from "@/components/century/InfoStrip";
import AtAGlance from "@/components/century/AtAGlance";
import WhyPartner from "@/components/century/WhyPartner";
import OurBusiness from "@/components/century/OurBusiness";
import OperationsMap from "@/components/century/OperationsMap";
import FpsoFleet from "@/components/century/FpsoFleet";
import AboutUsSection from "@/components/century/AboutUsSection";
import StrategicPriorities from "@/components/century/StrategicPriorities";
import KeyFocusAreas from "@/components/century/KeyFocusAreas";
import OurClients from "@/components/century/OurClients";
import CtaBanner from "@/components/century/CtaBanner";
import ContinueReading from "@/components/century/ContinueReading";
import Footer from "@/components/century/Footer";

function Home() {
  return (
    <div className="min-h-screen" style={{ fontFamily: "'Manrope', sans-serif" }}>
      <Navigation />
      <main>
        <HeroSection />
        <InfoStrip />
        <AtAGlance />
        <WhyPartner />
        <OurBusiness />
        <OperationsMap />
        <FpsoFleet />
        <AboutUsSection />
        <StrategicPriorities />
        <KeyFocusAreas />
        <OurClients />
        <CtaBanner />
        <ContinueReading />
      </main>
      <Footer />
    </div>
  );
}

export default Home;
