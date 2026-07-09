import React, { createContext, useContext, useState, useEffect } from 'react';
import { LanguageCode, StudentMasteryState } from '../types';
import { STEM_SKILLS } from '../data/skillGraph';
import { updateMastery, evaluateAttemptStatus } from '../engine/bktEngine';

interface StudentContextType {
  studentId: string;
  studentName: string;
  currentLanguage: LanguageCode;
  setLanguage: (lang: LanguageCode) => void;
  masteryMap: Record<string, StudentMasteryState>;
  submitAttempt: (skillId: string, correct: boolean) => void;
  viewMode: 'student' | 'teacher';
  setViewMode: (mode: 'student' | 'teacher') => void;
  resetProgress: () => void;
}

const StudentContext = createContext<StudentContextType | undefined>(undefined);

const LOCAL_STORAGE_KEY = 'gyansetu_mastery_state_v1';
const LANG_STORAGE_KEY = 'gyansetu_pref_lang_v1';

export const StudentProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [studentId] = useState<string>('student-01');
  const [studentName] = useState<string>('Aarav P. (Grade 9)');
  
  const [currentLanguage, setCurrentLanguageState] = useState<LanguageCode>(() => {
    const savedLang = localStorage.getItem(LANG_STORAGE_KEY);
    return (savedLang as LanguageCode) || 'hi';
  });

  const [viewMode, setViewMode] = useState<'student' | 'teacher'>('student');

  const [masteryMap, setMasteryMap] = useState<Record<string, StudentMasteryState>>(() => {
    const saved = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error('Failed to parse saved mastery state', e);
      }
    }
    // Initial seeds from skill graph
    const initial: Record<string, StudentMasteryState> = {};
    STEM_SKILLS.forEach((skill) => {
      initial[skill.id] = {
        pMastery: skill.bktParams.pL0,
        attemptsCount: 0,
        lastUpdated: new Date().toISOString(),
        status: 'progressing',
      };
    });
    return initial;
  });

  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(masteryMap));
  }, [masteryMap]);

  const setLanguage = (lang: LanguageCode) => {
    setCurrentLanguageState(lang);
    localStorage.setItem(LANG_STORAGE_KEY, lang);
  };

  const submitAttempt = (skillId: string, correct: boolean) => {
    setMasteryMap((prev) => {
      const current = prev[skillId] || {
        pMastery: 0.30,
        attemptsCount: 0,
        lastUpdated: new Date().toISOString(),
        status: 'progressing',
      };

      const skillDef = STEM_SKILLS.find((s) => s.id === skillId);
      const params = skillDef?.bktParams || { pT: 0.15, pG: 0.25, pS: 0.10 };

      const newMastery = updateMastery(current.pMastery, correct, params);
      const newAttempts = current.attemptsCount + 1;
      const newStatus = evaluateAttemptStatus(newMastery, newAttempts);

      return {
        ...prev,
        [skillId]: {
          pMastery: newMastery,
          attemptsCount: newAttempts,
          lastUpdated: new Date().toISOString(),
          status: newStatus,
        },
      };
    });

    // Try background sync with FastAPI backend if available
    fetch('http://localhost:8000/attempt', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        student_id: studentId,
        skill_id: skillId,
        module_id: `${skillId}-current`,
        item_id: 'item-1',
        correct,
      }),
    }).catch(() => {
      // Offline mode gracefully handled client-side
    });
  };

  const resetProgress = () => {
    const initial: Record<string, StudentMasteryState> = {};
    STEM_SKILLS.forEach((skill) => {
      initial[skill.id] = {
        pMastery: skill.bktParams.pL0,
        attemptsCount: 0,
        lastUpdated: new Date().toISOString(),
        status: 'progressing',
      };
    });
    setMasteryMap(initial);
  };

  return (
    <StudentContext.Provider
      value={{
        studentId,
        studentName,
        currentLanguage,
        setLanguage,
        masteryMap,
        submitAttempt,
        viewMode,
        setViewMode,
        resetProgress,
      }}
    >
      {children}
    </StudentContext.Provider>
  );
};

export const useStudent = () => {
  const ctx = useContext(StudentContext);
  if (!ctx) throw new Error('useStudent must be used within a StudentProvider');
  return ctx;
};
