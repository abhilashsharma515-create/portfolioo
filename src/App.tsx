import {useState} from 'react';
import {CredentialsSection} from './components/CredentialsSection';
import {EducationSection} from './components/EducationSection';
import {Footer} from './components/Footer';
import {Hero} from './components/Hero';
import {Navbar} from './components/Navbar';
import {ProjectsSection} from './components/ProjectsSection';
import {ResumeContactSection} from './components/ResumeContactSection';
import {SkillsSection} from './components/SkillsSection';
import {downloadResumeFile, printResume} from './utils/resumeDownload';

export default function App() {
  const [selectedSkill, setSelectedSkill] = useState<string | null>(null);

  const handleResumeNavClick = () => {
    const resumeEl = document.getElementById('resume');
    if (resumeEl) {
      resumeEl.scrollIntoView({behavior: 'smooth'});
    }
  };

  return (
    <div className="min-h-screen bg-[#0F172A] text-slate-100">
      <Navbar onResumeClick={handleResumeNavClick} />
      <main>
        <Hero onDownloadResume={downloadResumeFile} />
        <EducationSection />
        <SkillsSection selectedSkill={selectedSkill} onSelectSkill={setSelectedSkill} />
        <ProjectsSection
          selectedSkill={selectedSkill}
          onClearSkill={() => setSelectedSkill(null)}
        />
        <CredentialsSection />
        <ResumeContactSection
          onDownloadResume={downloadResumeFile}
          onPrintResume={printResume}
        />
      </main>
      <Footer />
    </div>
  );
}
