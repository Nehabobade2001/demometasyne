import React, { useEffect } from "react";
import { Routes, Route, Navigate, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import LandingLayout from "../../layout/LandingLayout";
import Home from "../../screens/landing/Home";
import { LandingRouters, AuthenticatedAdminRouters, AuthenticatedUserRouters } from "../../constants/routes";
import Blocks from "../../screens/landing/Blockchain/Blocks";
import Transactions from "../../screens/landing/Blockchain/Transactions";
import Transfers from "../../screens/landing/Blockchain/Transfers";
import Accounts from "../../screens/landing/Blockchain/Accounts";
import Contracts from "../../screens/landing/Blockchain/Contracts";
import SuperRepresentatives from "../../screens/landing/Governance/SuperRepresentatives";
import Votes from "../../screens/landing/Governance/Votes";
import YumStackingGovernance from "../../screens/landing/Governance/YumStackingGovernance";
import RegisterPage from "../../screens/landing/RegisterPage";
import LoginPage from "../../screens/landing/LoginPage";
import AdminLogin from "../../screens/landing/AdminLogin";
import LoginLayout from "../../layout/LoginLayout";
import LandingPage from "../../screens/landing/LandingPage";
import About from "../../screens/landing/About";
import Leadership from "../../screens/landing/Leadership";
import CapitalPlans from "../../screens/landing/CapitalPlans";
import HowItWorks from "../../screens/landing/HowItWorks";
import RiskGovernancePage from "../../screens/landing/RiskGovernancePage";
import GrowthNetwork from "../../screens/landing/GrowthNetwork";
import Insights from "../../screens/landing/Insights";
import Faq from "../../screens/landing/Faq";
import ContactUs from "../../screens/landing/ContactUs";
import CorporateCareers from "../../screens/landing/CorporateCareers";
import RiskDisclosure from "../../screens/landing/RiskDisclosure";
import TermsConditions from "../../screens/landing/TermsConditions";
import PrivacyPolicy from "../../screens/landing/PrivacyPolicy";
import CorporateProfile from "../../screens/landing/CorporateProfile";

const Auth = () => {
  const navigate = useNavigate();
  const isLoggedIn = useSelector((state) => state?.isLoggedUser?.isLoggedIn);
  const role = useSelector((state) => state?.isLoggedUser?.role);
  
  // Redirect logged-in users to appropriate dashboard
  useEffect(() => {
    if (isLoggedIn) {
      const isAdmin = role && (role === "ADMIN" || role === "SUPER-ADMIN" || role === "MANAGER" || role === "STAFF");
      if (isAdmin) {
        navigate(AuthenticatedAdminRouters.ADMIN_DASHBOARD, { replace: true });
      } else {
        navigate(AuthenticatedUserRouters.DASHBOARD, { replace: true });
      }
    }
  }, [isLoggedIn, role, navigate]);

  return (
    <Routes>
      <Route
        path={LandingRouters.USER_REGISTER}
        element={<LoginLayout inner={<RegisterPage />} />}
      />
      <Route
        path={LandingRouters.USER_LOGIN}
        element={<LoginLayout inner={<LoginPage />} />}
      />
      <Route path={LandingRouters.ADMIN_LOGIN} element={<AdminLogin />} />

      <Route
        path={LandingRouters.DASHBOARD}
        element={<LandingLayout inner={<LandingPage />} />}
      />
      <Route
        path={LandingRouters.ABOUT}
        element={<LandingLayout inner={<About />} />}
      />
      <Route
        path={LandingRouters.LEADERSHIP}
        element={<LandingLayout inner={<Leadership />} />}
      />
      <Route
        path={LandingRouters.CAPITAL_PLANS}
        element={<LandingLayout inner={<CapitalPlans />} />}
      />
      <Route
        path={LandingRouters.HOW_IT_WORKS}
        element={<LandingLayout inner={<HowItWorks />} />}
      />
      <Route
        path={LandingRouters.RISK_GOVERNANCE}
        element={<LandingLayout inner={<RiskGovernancePage />} />}
      />
      <Route
        path={LandingRouters.GROWTH_NETWORK}
        element={<LandingLayout inner={<GrowthNetwork />} />}
      />
      <Route
        path={LandingRouters.INSIGHTS}
        element={<LandingLayout inner={<Insights />} />}
      />
      <Route
        path={LandingRouters.FAQ}
        element={<LandingLayout inner={<Faq />} />}
      />
      <Route
        path={LandingRouters.CONTACT}
        element={<LandingLayout inner={<ContactUs />} />}
      />
      <Route
        path={LandingRouters.CAREERS}
        element={<LandingLayout inner={<CorporateCareers />} />}
      />
      <Route
        path={LandingRouters.RISK_DISCLOSURE}
        element={<LandingLayout inner={<RiskDisclosure />} />}
      />
      <Route
        path={LandingRouters.TERMS_CONDITIONS}
        element={<LandingLayout inner={<TermsConditions />} />}
      />
      <Route
        path={LandingRouters.PRIVACY_POLICY}
        element={<LandingLayout inner={<PrivacyPolicy />} />}
      />
      <Route
        path={LandingRouters.CORPORATE_PROFILE}
        element={<LandingLayout inner={<CorporateProfile />} />}
      />

      {/* ============BLOCKCHAIN ROUTES============== */}

      {/* <Route
        path={LandingRouters.BLOCKS}
        element={<LandingLayout inner={<Blocks />} />}
      />
      <Route
        path={LandingRouters.TRANSACTIONS}
        element={<LandingLayout inner={<Transactions />} />}
      />
      <Route
        path={LandingRouters.TRANSFERS}
        element={<LandingLayout inner={<Transfers />} />}
      />
      <Route
        path={LandingRouters.ACCOUNTS}
        element={<LandingLayout inner={<Accounts />} />}
      />
      <Route
        path={LandingRouters.CONTRACTS}
        element={<LandingLayout inner={<Contracts />} />}
      /> */}

      {/* ============GOVERNANCE ROUTES============== */}

      {/* <Route
        path={LandingRouters.SUPER_REPRESENTATIVES}
        element={<LandingLayout inner={<SuperRepresentatives />} />}
      />
      <Route
        path={LandingRouters.VOTES}
        element={<LandingLayout inner={<Votes />} />}
      />
      <Route
        path={LandingRouters.YUM_STACKING_GOVERNANCE}
        element={<LandingLayout inner={<YumStackingGovernance />} />}
      /> */}
      <Route
        path="*"
        element={<Navigate replace to={LandingRouters.DASHBOARD} />}
      />
    </Routes>
  );
};

export default Auth;
