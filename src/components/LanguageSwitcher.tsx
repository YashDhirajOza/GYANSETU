import React from 'react';
import { useStudent } from '../state/StudentContext';
import { LanguageCode } from '../types';
import { Globe, Users, BookOpen, RotateCcw } from 'lucide-react';

const LANGUAGES: { code: LanguageCode; label: string; native: string }[] = [
  { code: 'hi', label: 'Hindi', native: 'हिन्दी' },
  { code: 'gu', label: 'Gujarati', native: 'ગુજરાતી' },
  { code: 'ta', label: 'Tamil', native: 'தமிழ்' },
  { code: 'en', label: 'English', native: 'English' },
];

export const LanguageSwitcher: React.FC = () => {
  const { currentLanguage, setLanguage, viewMode, setViewMode, resetProgress, studentName } = useStudent();

  return (
    <header className="app-header">
      <div className="header-brand">
        <div className="brand-logo">
          <span className="logo-badge">GS</span>
        </div>
        <div className="brand-title-wrap">
          <h1 className="brand-title">GyanSetu <span className="brand-tag">ज्ञानसेતુ</span></h1>
          <p className="brand-subtitle">Real-Time Adaptive Vernacular STEM Learning</p>
        </div>
      </div>

      <div className="header-controls">
        <div className="language-selector">
          <Globe className="icon-sm text-accent" />
          <div className="lang-buttons">
            {LANGUAGES.map((lang) => (
              <button
                key={lang.code}
                onClick={() => setLanguage(lang.code)}
                className={`lang-btn ${currentLanguage === lang.code ? 'lang-btn-active' : ''}`}
                title={`${lang.label} (${lang.native})`}
              >
                {lang.native}
              </button>
            ))}
          </div>
        </div>

        <div className="mode-toggle">
          <button
            onClick={() => setViewMode('student')}
            className={`mode-btn ${viewMode === 'student' ? 'mode-btn-active' : ''}`}
          >
            <BookOpen className="icon-xs" />
            <span>Learner Mode</span>
          </button>
          <button
            onClick={() => setViewMode('teacher')}
            className={`mode-btn ${viewMode === 'teacher' ? 'mode-btn-active' : ''}`}
          >
            <Users className="icon-xs" />
            <span>Teacher TaRL Heatmap</span>
          </button>
        </div>

        <button
          onClick={resetProgress}
          className="reset-btn"
          title="Reset Demo BKT Progress"
        >
          <RotateCcw className="icon-xs" />
          <span>Reset BKT</span>
        </button>
      </div>
    </header>
  );
};
