import { Routes, Route, useLocation } from "react-router-dom";
import Header from "./components/Header/Header";
import Footer from "./components/Footer/Footer";
import MobileCallBar from "./components/MobileCallBar/MobileCallBar";
import HorizonDivider from "./components/HorizonDivider/HorizonDivider";
import Hero from "./components/Hero/Hero";
import Services from "./components/Services/Services";
import BeforeAfter from "./components/BeforeAfter/BeforeAfter";
import Pricing from "./components/Pricing/Pricing";
import About from "./components/About/About";
import CTA from "./components/CTA/CTA";
import GetEstimate from "./pages/GetEstimate/GetEstimate";

function HomePage() {
  return (
    <>
      <Hero />
      <Services />
      <HorizonDivider tone={0.35} />
      <BeforeAfter />
      <HorizonDivider tone={0.55} flip />
      <Pricing />
      <HorizonDivider tone={0.8} />
      <About />
      <CTA />
    </>
  );
}

export default function App() {
  const location = useLocation();
  const isEstimateRoute = location.pathname.startsWith("/get-estimate");

  return (
    <>
      {!isEstimateRoute && <Header />}
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/get-estimate" element={<GetEstimate />} />
      </Routes>
      {!isEstimateRoute && <Footer />}
      {!isEstimateRoute && <MobileCallBar />}
    </>
  );
}
