import { useEffect } from 'react';
import Navbar from './components/Navbar';
import "./App.css"
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import ServicesPage from './Pages/ServicesPage';
import ContactPage from './Pages/ContactPage';
import Home from './Home';
import Footer from './components/Footer'
import ScrollToTop from './ScrollToTop';
import QuestionnaireDevelopmentPage from './Pages/ServicesPages/QuestionnaireDevelopmentPage';
import SurveyProgrammingPage from './Pages/ServicesPages/SurveyProgrammingPage';
import FieldingDataCollectionPage from './Pages/ServicesPages/FieldingDataCollectionPage';
import DataAnalysisPage from './Pages/ServicesPages/DataAnalysisPage';
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import OurApproachPage from './Pages/OurApproachPage';
import Platform from './Pages/Platform';
import Solutions from './Pages/Solutions';
import Company from './Pages/Company.JSX';
import DataTable from './Pages/DataTable.JSX';
import TermsOfUse from './Pages/TermsOfUse';
import PrivacyPolicy from './Pages/PrivacyPolicy';
import InsightsPage from './Pages/InsightsTablePage/InsightsPage';
import HeroBg from "./assets/imgs/hero-bg2.png";



function App() {
  useEffect(() => {
    // Create background particles
    const createParticles = () => {
      const container = document.getElementById('particles-container');
      if (!container) return;

     const particleCount = 20; // fewer particles

for (let i = 0; i < particleCount; i++) {
  const particle = document.createElement('div');
  particle.className = 'particle';
  const size = Math.random() * 4 + 1; // smaller
  particle.style.width = particle.style.height = `${size}px`;
  particle.style.left = `${Math.random() * 100}%`;
  particle.style.top = `${Math.random() * 100}%`;
  const colors = ['rgba(0,102,255,0.3)','rgba(0,212,170,0.3)','rgba(157,78,221,0.2)','rgba(255,255,255,0.2)'];
  particle.style.backgroundColor = colors[Math.floor(Math.random()*colors.length)];
  const duration = Math.random()*20 + 10;
  const delay = Math.random()*5;
  particle.style.animation = `particle-float ${duration}s linear ${delay}s infinite`;
  container.appendChild(particle);
}

    };

    createParticles();
  }, []);

  return (
    <div>

<div  className="relative w-full overflow-hidden "
      style={{
        backgroundImage: `radial-gradient(circle at 20% 20%, rgba(0,150,255,0.15), transparent 40%), 
                          radial-gradient(circle at 80% 60%, rgba(0,255,200,0.12), transparent 45%), 
                          url(${HeroBg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}>

</div>


      {/* Main Content */}
       <BrowserRouter>
       <ScrollToTop />
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/services" element={<ServicesPage />} />
          <Route path="/services/questionnaire-development" element={<QuestionnaireDevelopmentPage />} />
            <Route path="/services/survey-programming" element={<SurveyProgrammingPage />} />
            <Route path="/services/fielding-data-collection" element={<FieldingDataCollectionPage />} />
            <Route path="/services/data-analysis" element={<DataAnalysisPage />} />
            <Route path="/approach" element={<OurApproachPage />} />
            <Route path="/platform" element={<Platform />} />
            <Route path="/solutions" element={<Solutions />} />
            <Route path="/company" element={<Company />} />
            {/* <Route path="/data-table" element={<DataTable />} /> */}
            <Route path="/country-net-rep-data-table" element={<InsightsPage />} />
            <Route path="/terms" element={<TermsOfUse />} />
            <Route path="/privacy-policy" element={<PrivacyPolicy />} />


      </Routes>
      <Footer />
    </BrowserRouter>
    </div>
  );
}

export default App;
