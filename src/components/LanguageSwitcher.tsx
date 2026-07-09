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
  const { currentLanguage, setLanguage, viewMode, setViewMode, resetProgress } = useStudent();

  return (
    <header className="app-header-simple">
      <div className="header-brand-wrap">
        <div className="brand-logo-circle">GS</div>
        <div>
          <h1 className="brand-title-simple">
            GyanSetu <span className="brand-lang-badge">ज्ञानसेतु</span>
          </h1>
          <p className="brand-subtitle-simple">Adaptive Vernacular STEM Platform</p>
        </div>
      </div>

      <div className="header-actions-wrap">
        {/* Language Pills */}
        <div className="lang-pill-container">
          <Globe className="icon-xs" style={{ color: '#38bdf8' }} />
          {LANGUAGES.map((lang) => (
            <button
              key={lang.code}
              onClick={() => setLanguage(lang.code)}
              className={`lang-pill-btn ${currentLanguage === lang.code ? 'lang-pill-active' : ''}`}
            >
              {lang.native}
            </button>
          ))}
        </div>

        {/* View Mode Toggle */}
        <div className="mode-toggle-pills">
          <button
            onClick={() => setViewMode('student')}
            className={`mode-pill-btn ${viewMode === 'student' ? 'mode-pill-active' : ''}`}
          >
            <BookOpen className="icon-xs" />
            <span>Learner</span>
          </button>
          <button
            onClick={() => setViewMode('teacher')}
            className={`mode-pill-btn ${viewMode === 'teacher' ? 'mode-pill-active' : ''}`}
          >
            <Users className="icon-xs" />
            <span>Teacher TaRL</span>
          </button>
        </div>

        {/* Reset button */}
        <button
          onClick={resetProgress}
          className="reset-icon-btn"
          title="Reset Progress"
        >
          <RotateCcw className="icon-xs" />
        </button>
      </div>
    </header>
  );
};
