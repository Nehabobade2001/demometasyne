import React, { useState } from "react";
import MetaHeader from "../../components/Screen/Landing/MetaHeader";
import Hero from "../../components/Screen/Landing/Hero";
import TrustPositioning from "../../components/Screen/Landing/TrustPositioning";
import AboutPreview from "../../components/Screen/Landing/AboutPreview";
import CoreFramework from "../../components/Screen/Landing/CoreFramework";
import DualIntelligence from "../../components/Screen/Landing/DualIntelligence";
import RiskGovernance from "../../components/Screen/Landing/RiskGovernance";
import CapitalParticipation from "../../components/Screen/Landing/CapitalParticipation";
import CorporateGrowth from "../../components/Screen/Landing/CorporateGrowth";
import FounderVision from "../../components/Screen/Landing/FounderVision";
import FinalCTA from "../../components/Screen/Landing/FinalCTA";
import Footer from "../../components/Screen/Landing/Footer";
// import DocSlideFinal from "../../components/Screen/Landing/DocSlideFinal";
// import School from "../../components/Screen/Landing/School";
// import Convenient from "../../components/Screen/Landing/Convenient";
// import Partners1 from "../../components/Screen/Landing/Partners1";
// import Technology1 from "../../components/Screen/Landing/Technology1";
// import Faq1 from "../../components/Screen/Landing/Faq1";
// import CountdownTimer from "../../components/Screen/Landing/CountdownTimer";

const LandingPage = () => {
  return (
    <>
      <div className="min-h-screen bg-[#020B1E] text-white">
        <MetaHeader />
        <div>
          <Hero />
          <TrustPositioning />
          <AboutPreview />
          <CoreFramework />
          <DualIntelligence />
          <RiskGovernance />
          <CapitalParticipation />
          <CorporateGrowth />
          <FounderVision />
          <FinalCTA />
          <Footer />
          {/* <CountdownTimer /> */}
          {/* <div className="px-4 lg:px-0">
            <DocSlideFinal />
            <Partners1 />
            <Technology1 />
            <Convenient />
            <Faq1 />
          </div> */}
        </div>
        {/* <Footer /> */}
      </div>
      {/* {isClicked && <Login handleClick={handleClick} />} */}
    </>
  );
};

export default LandingPage;
