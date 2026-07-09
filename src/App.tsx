import React, { useState } from 'react';
import { StudentProvider, useStudent } from './state/StudentContext';
import { LanguageSwitcher } from './components/LanguageSwitcher';
import { MasteryBar } from './components/MasteryBar';
import { ModuleCard } from './components/ModuleCard';
import { AITutorDrawer } from './components/AITutorDrawer';
import { TeacherDashboard } from './components/TeacherDashboard';
import { CURRICULUM_MODULES } from './data/curriculum';
import { STEM_SKILLS } from './data/skillGraph';
import { BookOpen, Zap, PieChart } from 'lucide-react';
import './styles/theme.css';

const MainLearningHub: React.FC = () => {
  const { viewMode, masteryMap } = useStudent();
  const [activeModuleId, setActiveModuleId] = useState<string>('mod-newton2-remedial');

  const activeModule =
    CURRICULUM_MODULES.find((m) => m.id === activeModuleId) || CURRICULUM_MODULES[0];

  const activeSkill =
    STEM_SKILLS.find((s) => s.id === activeModule.skillId) || STEM_SKILLS[0];

  const activeMastery = masteryMap[activeSkill.id] || {
    pMastery: activeSkill.bktParams.pL0,
    attemptsCount: 0,
    status: 'progressing',
  };

  return (
    <div className="gyansetu-app-shell">
      <LanguageSwitcher />

      {viewMode === 'teacher' ? (
        <main className="main-content">
          <TeacherDashboard />
        </main>
      ) : (
        <main className="main-content">
          {/* STEM Unit Navigation Tabs */}
          <div className="unit-tabs-row">
            <button
              onClick={() => setActiveModuleId('mod-newton2-remedial')}
              className={`unit-tab-btn ${
                activeModuleId === 'mod-newton2-remedial' ? 'tab-active' : ''
              }`}
            >
              <BookOpen className="icon-xs" />
              <span>Unit 1: Newton's Second Law (Physics G9)</span>
            </button>
            <button
              onClick={() => setActiveModuleId('mod-ohm-circuit')}
              className={`unit-tab-btn ${
                activeModuleId === 'mod-ohm-circuit' ? 'tab-active' : ''
              }`}
            >
              <Zap className="icon-xs" />
              <span>Unit 2: Ohm's Law & Electric Current (Physics G10)</span>
            </button>
            <button
              onClick={() => setActiveModuleId('mod-fraction-partition')}
              className={`unit-tab-btn ${
                activeModuleId === 'mod-fraction-partition' ? 'tab-active' : ''
              }`}
            >
              <PieChart className="icon-xs" />
              <span>Unit 3: Fractions & Visual Partitioning (Math G7)</span>
            </button>
          </div>

          {/* Real-Time Bayesian Knowledge Tracing Mastery Bar */}
          <MasteryBar
            skillName={activeSkill.name.en}
            pMastery={activeMastery.pMastery}
            status={activeMastery.status}
            attemptsCount={activeMastery.attemptsCount}
          />

          {/* Core Adaptive Vernacular Micro-Module */}
          <ModuleCard module={activeModule} />
        </main>
      )}

      {/* Floating Vernacular AI Tutor Drawer */}
      <AITutorDrawer />
    </div>
  );
};

export default function App() {
  return (
    <StudentProvider>
      <MainLearningHub />
    </StudentProvider>
  );
}
