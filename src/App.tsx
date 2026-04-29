import AdvantageSection from './components/AdvantageSection';
import AISection from './components/AISection';
import CurriculumDetail from './components/CurriculumDetail';
import Footer from './components/Footer';
import GoalSection from './components/GoalSection';
import Header from './components/Header';
import Hero from './components/Hero';
import PortfolioSection from './components/PortfolioSection';
import Roadmap from './components/Roadmap';
import StudyRoutine from './components/StudyRoutine';
import TargetProfile from './components/TargetProfile';

export default function App() {
  return (
    <div className="min-h-screen bg-white text-kepco-ink">
      <Header />
      <main>
        <Hero />
        <TargetProfile />
        <AdvantageSection />
        <GoalSection />
        <Roadmap />
        <CurriculumDetail />
        <PortfolioSection />
        <AISection />
        <StudyRoutine />
      </main>
      <Footer />
    </div>
  );
}
