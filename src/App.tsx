import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, NavLink } from 'react-router-dom';
import { StudentProvider, useStudent } from './state/StudentContext';
import { LanguageSwitcher } from './components/LanguageSwitcher';
import { MasteryBar } from './components/MasteryBar';
import { ModuleCard } from './components/ModuleCard';
import { AITutorDrawer } from './components/AITutorDrawer';
import { TeacherDashboard } from './components/TeacherDashboard';
import { ProgressPage } from './components/ProgressPage';
import { CURRICULUM_MODULES } from './data/curriculum';
import { STEM_SKILLS } from './data/skillGraph';
import { checkPrerequisitesMastered } from './engine/prerequisiteGraph';
import { DiagnosticScreenerModal } from './components/DiagnosticScreenerModal';
import { FSRSReviewWidget } from './components/FSRSReviewWidget';
import { BookOpen, Zap, PieChart, Atom, Leaf, BarChart2, CheckCircle2, Lock } from 'lucide-react';
import './styles/theme.css';

interface UnitConfig {
  id: string;
  subject: 'physics' | 'math' | 'chemistry' | 'biology';
  icon: React.ReactNode;
  title: Record<string, string>;
  skillId: string;
  color: string;
}

const UNITS: UnitConfig[] = [
  {
    id: 'mod-newton2-remedial',
    subject: 'physics',
    icon: <Zap className="icon-sm" />,
    title: { en: "Newton's 2nd Law (F=ma)", hi: "न्यूटन का गति का दूसरा नियम", gu: "ન્યૂટનનો ગતિનો બીજો નિયમ", ta: "நியூட்டனின் இரண்டாம் விதி" },
    skillId: 'phy-newton2-01',
    color: '#38bdf8',
  },
  {
    id: 'mod-ohm-circuit',
    subject: 'physics',
    icon: <Zap className="icon-sm" />,
    title: { en: "Ohm's Law & Electric Circuits", hi: "ओम का नियम एवं विद्युत परिपथ", gu: "ઓહ્મનો નિયમ અને વિદ્યુત પરિપથ", ta: "ஓமின் விதி & மின்சுற்று" },
    skillId: 'phy-ohm-01',
    color: '#38bdf8',
  },
  {
    id: 'mod-fraction-partition',
    subject: 'math',
    icon: <PieChart className="icon-sm" />,
    title: { en: "Fractions & Ratios Visualized", hi: "भिन्न और अनुपात की समझ", gu: "અપૂર્ણાંક અને ગુણોત્તરની સમજ", ta: "பின்னங்கள் மற்றும் விகிதங்கள்" },
    skillId: 'math-frac-01',
    color: '#a855f7',
  },
  {
    id: 'mod-periodic-table',
    subject: 'chemistry',
    icon: <Atom className="icon-sm" />,
    title: { en: "Periodic Table & Atomic Trends", hi: "आवर्त सारणी एवं परमाणु गुण", gu: "આવર્ત કોષ્ટક અને પરમાણુ ગુણો", ta: "ஆவர்த்தன அட்டவணை" },
    skillId: 'chem-periodic-01',
    color: '#10b981',
  },
  {
    id: 'mod-acid-base',
    subject: 'chemistry',
    icon: <Atom className="icon-sm" />,
    title: { en: "Acids, Bases & the pH Scale", hi: "अम्ल, क्षार एवं pH स्केल", gu: "એસિડ, બેઇઝ અને pH સ્કેલ", ta: "அமிலங்கள், காரம் & pH" },
    skillId: 'chem-acid-base-01',
    color: '#10b981',
  },
  {
    id: 'mod-cell-structure',
    subject: 'biology',
    icon: <Leaf className="icon-sm" />,
    title: { en: "Cell Structure & Organelles", hi: "कोशिका संरचना एवं अंगक", gu: "કોષ રચના અને અંગિકાઓ", ta: "செல் அமைப்பு & உறுப்புகள்" },
    skillId: 'bio-cell-01',
    color: '#f59e0b',
  },
  {
    id: 'mod-photosynthesis',
    subject: 'biology',
    icon: <Leaf className="icon-sm" />,
    title: { en: "Photosynthesis & Limiting Factors", hi: "प्रकाश संश्लेषण एवं सीमित कारक", gu: "પ્રકાશસંશ્લેષણ અને પરિબળો", ta: "ஒளிச்சேர்க்கை & காரணிகள்" },
    skillId: 'bio-photosynthesis-01',
    color: '#f59e0b',
  },
];

const SUBJECTS = [
  { key: 'physics' as const, label: { en: 'Physics', hi: 'भौतिक विज्ञान', gu: 'ભૌતિકશાસ્ત્ર', ta: 'இயற்பியல்' }, icon: <Zap className="icon-xs" />, color: '#38bdf8' },
  { key: 'math' as const, label: { en: 'Mathematics', hi: 'गणित', gu: 'ગણિત', ta: 'கணிதம்' }, icon: <PieChart className="icon-xs" />, color: '#a855f7' },
  { key: 'chemistry' as const, label: { en: 'Chemistry', hi: 'रसायन विज्ञान', gu: 'રસાયણશાસ્ત્ર', ta: 'வேதியியல்' }, icon: <Atom className="icon-xs" />, color: '#10b981' },
  { key: 'biology' as const, label: { en: 'Biology', hi: 'जीव विज्ञान', gu: 'જીવવિજ્ઞાન', ta: 'உயிரியல்' }, icon: <Leaf className="icon-xs" />, color: '#f59e0b' },
];

const LearnerView: React.FC = () => {
  const { masteryMap, currentLanguage } = useStudent();
  const [activeSubject, setActiveSubject] = useState<'physics' | 'math' | 'chemistry' | 'biology'>('physics');
  const [activeModuleId, setActiveModuleId] = useState<string>('mod-newton2-remedial');

  const activeModule = CURRICULUM_MODULES.find((m) => m.id === activeModuleId) || CURRICULUM_MODULES[0];
  const activeSkill = STEM_SKILLS.find((s) => s.id === activeModule.skillId) || STEM_SKILLS[0];
  const activeMastery = masteryMap[activeSkill.id] || {
    pMastery: activeSkill.bktParams.pL0,
    attemptsCount: 0,
    status: 'progressing' as const,
    lastUpdated: new Date().toISOString(),
  };

  const subjectUnits = UNITS.filter((u) => u.subject === activeSubject);

  return (
    <div className="clean-learner-container">
      {/* Subject Choice Bar + Diagnostic Screener */}
      <div className="flex items-center justify-between flex-wrap gap-4 mb-4">
        <div className="subject-pills-bar !mb-0">
          {SUBJECTS.map((subj) => {
            const isSelected = activeSubject === subj.key;
            return (
              <button
                key={subj.key}
                onClick={() => {
                  setActiveSubject(subj.key);
                  const firstUnit = UNITS.find((u) => u.subject === subj.key);
                  if (firstUnit) setActiveModuleId(firstUnit.id);
                }}
                className={`subject-pill ${isSelected ? 'subject-pill-active' : ''}`}
                style={{
                  borderColor: isSelected ? subj.color : 'rgba(255,255,255,0.1)',
                  background: isSelected ? `${subj.color}15` : 'rgba(15,23,42,0.6)',
                }}
              >
                <span style={{ color: subj.color }}>{subj.icon}</span>
                <span>{subj.label[currentLanguage] ?? subj.label.en}</span>
              </button>
            );
          })}
        </div>

        <DiagnosticScreenerModal />
      </div>

      {/* Unit Selector Cards for active subject */}
      <div className="unit-cards-bar">
        {subjectUnits.map((unit) => {
          const m = masteryMap[unit.skillId];
          const prob = m?.pMastery ?? 0.3;
          const pct = Math.round(prob * 100);
          const isSelected = activeModuleId === unit.id;
          const prereqStatus = checkPrerequisitesMastered(unit.skillId, masteryMap);

          return (
            <div
              key={unit.id}
              onClick={() => setActiveModuleId(unit.id)}
              className={`unit-choice-card ${isSelected ? 'unit-choice-active' : ''}`}
              style={{
                borderColor: isSelected ? unit.color : 'rgba(255,255,255,0.08)',
                opacity: !prereqStatus.unlocked ? 0.85 : 1,
              }}
            >
              <div className="unit-card-top">
                <span style={{ color: unit.color }}>{unit.icon}</span>
                <div className="flex items-center gap-2">
                  {!prereqStatus.unlocked && (
                    <span className="unit-mastery-badge" style={{ background: 'rgba(245,158,11,0.2)', color: '#fbbf24' }}>
                      <Lock className="icon-xs inline mr-1" /> Prereq Needed
                    </span>
                  )}
                  <span className="unit-mastery-badge" style={{
                    background: prob >= 0.80 ? 'rgba(16,185,129,0.2)' : prob < 0.40 ? 'rgba(239,68,68,0.2)' : 'rgba(56,189,248,0.15)',
                    color: prob >= 0.80 ? '#34d399' : prob < 0.40 ? '#f87171' : '#38bdf8',
                  }}>
                    {prob >= 0.80 ? <CheckCircle2 className="icon-xs inline mr-1" /> : null}
                    {pct}% Mastered
                  </span>
                </div>
              </div>
              <h4 className="unit-card-title">
                {unit.title[currentLanguage] ?? unit.title.en}
              </h4>
            </div>
          );
        })}
      </div>

      {/* Agent 5: FSRS Spaced Repetition Due Widget */}
      <FSRSReviewWidget />

      {/* Prerequisite DAG Foundation Warning Banner */}
      {(() => {
        const prereqCheck = checkPrerequisitesMastered(activeModule.skillId, masteryMap);
        if (!prereqCheck.unlocked && prereqCheck.missingPrereqs.length > 0) {
          return (
            <div style={{
              background: 'linear-gradient(135deg, rgba(245,158,11,0.15), rgba(234,88,12,0.18))',
              border: '1px solid rgba(245,158,11,0.4)',
              borderRadius: '12px',
              padding: '14px 18px',
              margin: '0 0 16px 0',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '12px'
            }}>
              <div>
                <strong style={{ color: '#fbbf24', fontSize: '0.95rem' }}>
                  🔒 Prerequisite Foundation Required
                </strong>
                <p style={{ color: '#cbd5e1', fontSize: '0.85rem', margin: '4px 0 0 0' }}>
                  To study <b>{activeSkill.name[currentLanguage] ?? activeSkill.name.en}</b>, BKT Prerequisite Graph recommends first mastering: {' '}
                  <span style={{ color: '#38bdf8' }}>
                    {prereqCheck.missingPrereqs.map(p => p.skill.name[currentLanguage] ?? p.skill.name.en).join(', ')}
                  </span>{' '}
                  (Requires P(L) ≥ 70%).
                </p>
              </div>
            </div>
          );
        }
        return null;
      })()}

      {/* Main Module Content */}
      <div className="module-content-area">
        <MasteryBar
          skillName={activeSkill.name[currentLanguage] ?? activeSkill.name.en}
          pMastery={activeMastery.pMastery}
          status={activeMastery.status}
          attemptsCount={activeMastery.attemptsCount}
        />
        <ModuleCard module={activeModule} />
      </div>
    </div>
  );
};

const AppNav: React.FC = () => {
  return (
    <nav className="app-nav-pills">
      <NavLink to="/" end className={({ isActive }) => `nav-pill-link ${isActive ? 'nav-pill-active' : ''}`}>
        <BookOpen className="icon-xs" /><span>Learn</span>
      </NavLink>
      <NavLink to="/progress" className={({ isActive }) => `nav-pill-link ${isActive ? 'nav-pill-active' : ''}`}>
        <BarChart2 className="icon-xs" /><span>My Progress</span>
      </NavLink>
      <NavLink to="/teacher" className={({ isActive }) => `nav-pill-link ${isActive ? 'nav-pill-active' : ''}`}>
        <Atom className="icon-xs" /><span>Teacher Dashboard</span>
      </NavLink>
    </nav>
  );
};

const AppShell: React.FC = () => {
  const { justMasteredSkillId, clearMasteredNotification } = useStudent();
  const masteredSkill = STEM_SKILLS.find((s) => s.id === justMasteredSkillId);

  return (
    <div className="gyansetu-app-shell">
      <LanguageSwitcher />
      <AppNav />

      {justMasteredSkillId && masteredSkill && (
        <div className="mastery-banner-pop">
          <div className="banner-left">
            <span className="banner-emoji">🎉</span>
            <div>
              <strong>Grade-Level Mastery Achieved: {masteredSkill.name.en}!</strong>
              <p>BKT Probability P(L) ≥ 80%. Spaced repetition review scheduled.</p>
            </div>
          </div>
          <button onClick={clearMasteredNotification} className="banner-dismiss-btn">
            Awesome! ✓
          </button>
        </div>
      )}

      <main className="main-content-wrapper">
        <Routes>
          <Route path="/" element={<LearnerView />} />
          <Route path="/progress" element={<ProgressPage />} />
          <Route path="/teacher" element={<TeacherDashboard />} />
        </Routes>
      </main>
      <AITutorDrawer />
    </div>
  );
};

export default function App() {
  return (
    <BrowserRouter>
      <StudentProvider>
        <AppShell />
      </StudentProvider>
    </BrowserRouter>
  );
}
