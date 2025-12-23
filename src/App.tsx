import { useEffect } from 'react';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import ClientContext from './components/ClientContext';
import RootCauseAnalysis from './components/RootCauseAnalysis';
import Objectives from './components/Objectives';
import RetreatConcept from './components/RetreatConcept';
import Venue from './components/Venue';
import ProgrammeOverview from './components/ProgrammeOverview';
import DaySchedule, { day1Schedule, day2Schedule } from './components/DaySchedule';
import ProjectTimeline from './components/ProjectTimeline';
import RisksMitigation from './components/RisksMitigation';
import ExpectedOutcomes from './components/ExpectedOutcomes';
import TeamSelection from './components/TeamSelection';
import Communication from './components/Communication';
import SkillsDevelopment from './components/SkillsDevelopment';
import CPDGoals from './components/CPDGoals';
import Conclusion from './components/Conclusion';

function App() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-in');
          } else {
            entry.target.classList.remove('animate-in');
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px',
      }
    );

    const sections = document.querySelectorAll('section');
    sections.forEach((section) => {
      section.classList.add('animate-fade-slide');
      observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      <Hero />
      <TeamSelection />
      <ClientContext />
      <RootCauseAnalysis />
      <Objectives />
      <RetreatConcept />
      <Venue />
      <ProgrammeOverview />
      <DaySchedule day={1} schedule={day1Schedule} id="day1" />
      <DaySchedule day={2} schedule={day2Schedule} id="day2" />
      <ProjectTimeline />
      <RisksMitigation />
      <ExpectedOutcomes />
      <Communication />
      <SkillsDevelopment />
      <CPDGoals />
      <Conclusion />
    </div>
  );
}

export default App;
