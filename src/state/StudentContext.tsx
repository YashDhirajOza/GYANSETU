import React, { createContext, useContext, useState, useEffect } from 'react';
import { LanguageCode, StudentMasteryState } from '../types';
import { STEM_SKILLS } from '../data/skillGraph';
import { updateMastery, evaluateAttemptStatus, MASTERY_THRESHOLD } from '../engine/bktEngine';

interface StudentContextType {
  studentId: string;
  studentName: string;
  setStudentName: (name: string) => void;
  currentLanguage: LanguageCode;
  setLanguage: (lang: LanguageCode) => void;
  masteryMap: Record<string, StudentMasteryState>;
  submitAttempt: (skillId: string, correct: boolean) => void;
  viewMode: 'student' | 'teacher';
  setViewMode: (mode: 'student' | 'teacher') => void;
  resetProgress: () => void;
  justMasteredSkillId: string | null;
  clearMasteredNotification: () => void;
}

const StudentContext = createContext<StudentContextType | undefined>(undefined);

const LOCAL_STORAGE_KEY  = 'gyansetu_mastery_state_v2';
const LANG_STORAGE_KEY   = 'gyansetu_pref_lang_v1';
const NAME_STORAGE_KEY   = 'gyansetu_student_name_v1';

function buildInitialMastery(): Record<string, StudentMasteryState> {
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
}

export const StudentProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [studentId] = useState<string>('student-pilot-01');

  const [studentName, setStudentNameState] = useState<string>(() =>
    localStorage.getItem(NAME_STORAGE_KEY) || ''
  );

  const [currentLanguage, setCurrentLanguageState] = useState<LanguageCode>(() => {
    return (localStorage.getItem(LANG_STORAGE_KEY) as LanguageCode) || 'hi';
  });

  const [viewMode, setViewMode] = useState<'student' | 'teacher'>('student');
  const [justMasteredSkillId, setJustMasteredSkillId] = useState<string | null>(null);

  const [masteryMap, setMasteryMap] = useState<Record<string, StudentMasteryState>>(() => {
    const saved = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (saved) {
      try { return JSON.parse(saved); } catch {}
    }
    return buildInitialMastery();
  });

  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(masteryMap));
  }, [masteryMap]);

  const setLanguage = (lang: LanguageCode) => {
    setCurrentLanguageState(lang);
    localStorage.setItem(LANG_STORAGE_KEY, lang);
  };

  const setStudentName = (name: string) => {
    setStudentNameState(name);
    localStorage.setItem(NAME_STORAGE_KEY, name);
  };

  const submitAttempt = (skillId: string, correct: boolean) => {
    setMasteryMap((prev) => {
      const current = prev[skillId] || {
        pMastery: 0.30,
        attemptsCount: 0,
        lastUpdated: new Date().toISOString(),
        status: 'progressing' as const,
      };

      const skillDef  = STEM_SKILLS.find((s) => s.id === skillId);
      const params    = skillDef?.bktParams || { pT: 0.15, pG: 0.25, pS: 0.10 };
      const newMastery = updateMastery(current.pMastery, correct, params);
      const newAttempts = current.attemptsCount + 1;
      const newStatus  = evaluateAttemptStatus(newMastery, newAttempts);

      // Fire confetti if just crossed mastery threshold
      const wasMastered = current.pMastery >= MASTERY_THRESHOLD;
      const nowMastered = newMastery >= MASTERY_THRESHOLD;
      if (!wasMastered && nowMastered) {
        setJustMasteredSkillId(skillId);
      }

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

    // Background sync with FastAPI backend (fire-and-forget, offline-safe)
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
    }).catch(() => { /* offline graceful degradation */ });
  };

  const resetProgress = () => {
    setMasteryMap(buildInitialMastery());
  };

  const clearMasteredNotification = () => setJustMasteredSkillId(null);

  return (
    <StudentContext.Provider
      value={{
        studentId,
        studentName,
        setStudentName,
        currentLanguage,
        setLanguage,
        masteryMap,
        submitAttempt,
        viewMode,
        setViewMode,
        resetProgress,
        justMasteredSkillId,
        clearMasteredNotification,
      }}
    >
      {children}
    </StudentContext.Provider>
  );
};

export const useStudent = () => {
  const ctx = useContext(StudentContext);
  if (!ctx) throw new Error('useStudent must be used within StudentProvider');
  return ctx;
};
