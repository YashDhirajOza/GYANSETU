import React, { useState } from 'react';
import { useStudent } from '../state/StudentContext';
import { STEM_SKILLS } from '../data/skillGraph';
import { MASTERY_THRESHOLD, REMEDIAL_THRESHOLD } from '../engine/bktEngine';
import { FSRSCard, createFSRSCard, getDueCards, daysUntilDue } from '../engine/fsrsEngine';
import { Trophy, Clock, BookOpen, Star, TrendingUp, Zap, Atom, Leaf, FlaskConical } from 'lucide-react';

const SUBJECT_ICONS: Record<string, React.ReactNode> = {
  physics: <Zap className="icon-xs" />,
  math: <BookOpen className="icon-xs" />,
  chemistry: <Atom className="icon-xs" />,
  biology: <Leaf className="icon-xs" />,
};

const SUBJECT_COLORS: Record<string, string> = {
  physics:   '#38bdf8',
  math:      '#a855f7',
  chemistry: '#10b981',
  biology:   '#f59e0b',
};

// Seed FSRS cards from localStorage or default state
function getSavedFSRSCards(): FSRSCard[] {
  try {
    const raw = localStorage.getItem('gyansetu_fsrs_v1');
    if (raw) {
      const parsed = JSON.parse(raw);
      return parsed.map((c: any) => ({
        ...c,
        due: new Date(c.due),
        lastReview: new Date(c.lastReview),
      }));
    }
  } catch {}
  return STEM_SKILLS.map((s) => createFSRSCard(s.id));
}

export const ProgressPage: React.FC = () => {
  const { masteryMap, studentName } = useStudent();
  const [fsrsCards] = useState<FSRSCard[]>(getSavedFSRSCards);

  const dueCards = getDueCards(fsrsCards);
  const totalMastered = Object.values(masteryMap).filter((m) => m.pMastery >= MASTERY_THRESHOLD).length;
  const totalSkills = STEM_SKILLS.length;

  // Group skills by subject
  const skillsBySubject = STEM_SKILLS.reduce((acc, skill) => {
    (acc[skill.subject] = acc[skill.subject] || []).push(skill);
    return acc;
  }, {} as Record<string, typeof STEM_SKILLS>);

  return (
    <div className="progress-page-wrapper">
      {/* Hero KPI Banner */}
      <div className="progress-hero">
        <div className="progress-hero-inner">
          <div className="progress-avatar">
            {studentName.charAt(0).toUpperCase()}
          </div>
          <div>
            <h2 className="progress-name">{studentName}</h2>
            <p className="progress-subtitle">Personal Learning Progress Dashboard</p>
          </div>
        </div>

        <div className="progress-kpi-row">
          <div className="progress-kpi-card">
            <Trophy className="icon-md" style={{ color: '#facc15' }} />
            <span className="kpi-number">{totalMastered}/{totalSkills}</span>
            <span className="kpi-label">Skills Mastered</span>
          </div>
          <div className="progress-kpi-card">
            <Clock className="icon-md" style={{ color: '#38bdf8' }} />
            <span className="kpi-number">{dueCards.length}</span>
            <span className="kpi-label">Reviews Due Today</span>
          </div>
          <div className="progress-kpi-card">
            <TrendingUp className="icon-md" style={{ color: '#10b981' }} />
            <span className="kpi-number">
              {Math.round(Object.values(masteryMap).reduce((s, m) => s + m.pMastery, 0) / Math.max(Object.keys(masteryMap).length, 1) * 100)}%
            </span>
            <span className="kpi-label">Average Mastery P(L)</span>
          </div>
          <div className="progress-kpi-card">
            <Star className="icon-md" style={{ color: '#f97316' }} />
            <span className="kpi-number">
              {Object.values(masteryMap).reduce((s, m) => s + m.attemptsCount, 0)}
            </span>
            <span className="kpi-label">Total Attempts</span>
          </div>
        </div>
      </div>

      {/* Skill Mastery by Subject */}
      <div className="progress-subjects-grid">
        {Object.entries(skillsBySubject).map(([subject, skills]) => (
          <div key={subject} className="subject-mastery-card" style={{ borderColor: SUBJECT_COLORS[subject] + '55' }}>
            <div className="subject-header" style={{ color: SUBJECT_COLORS[subject] }}>
              {SUBJECT_ICONS[subject]}
              <h3>{subject.charAt(0).toUpperCase() + subject.slice(1)}</h3>
            </div>

            <div className="skills-list">
              {skills.map((skill) => {
                const mastery = masteryMap[skill.id];
                const p = mastery?.pMastery ?? skill.bktParams.pL0;
                const status = mastery?.status ?? 'progressing';
                const pct = Math.round(p * 100);
                const isMastered = p >= MASTERY_THRESHOLD;
                const isRemedial = p < REMEDIAL_THRESHOLD;
                const fsrsCard = fsrsCards.find((c) => c.skillId === skill.id);
                const daysUntil = fsrsCard ? daysUntilDue(fsrsCard) : 0;

                return (
                  <div key={skill.id} className="skill-progress-row">
                    <div className="skill-progress-header">
                      <span className="skill-progress-name">{skill.name.en}</span>
                      <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                        {isMastered && <span className="badge-mastered status-badge" style={{ fontSize: '0.7rem' }}>✓ Mastered</span>}
                        {isRemedial && <span className="badge-remedial status-badge" style={{ fontSize: '0.7rem' }}>Needs Practice</span>}
                        <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.85rem', color: SUBJECT_COLORS[subject] }}>{pct}%</span>
                      </div>
                    </div>
                    <div className="mastery-track">
                      <div
                        className="mastery-fill"
                        style={{
                          width: `${pct}%`,
                          backgroundColor: isMastered ? '#10b981' : isRemedial ? '#f59e0b' : SUBJECT_COLORS[subject],
                        }}
                      />
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.72rem', color: '#64748b', marginTop: '0.25rem' }}>
                      <span>{mastery?.attemptsCount ?? 0} attempts</span>
                      <span>
                        {daysUntil === 0
                          ? <span style={{ color: '#f59e0b' }}>📚 Due for FSRS Review</span>
                          : <span>Next review in {daysUntil}d</span>
                        }
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {/* FSRS Review Queue */}
      {dueCards.length > 0 && (
        <div className="review-queue-card">
          <div className="review-queue-header">
            <Clock className="icon-sm text-amber" />
            <h3>FSRS Spaced Repetition — Skills Due for Review Today</h3>
          </div>
          <p style={{ color: '#94a3b8', fontSize: '0.9rem', marginBottom: '1rem' }}>
            These skills are scheduled for review based on the FSRS-5 retention algorithm. Reviewing them now maximises long-term memory retention.
          </p>
          <div className="review-due-chips">
            {dueCards.map((card) => {
              const skill = STEM_SKILLS.find((s) => s.id === card.skillId);
              return (
                <div key={card.skillId} className="review-chip" style={{ borderColor: SUBJECT_COLORS[skill?.subject ?? 'physics'] }}>
                  {SUBJECT_ICONS[skill?.subject ?? 'physics']}
                  <span>{skill?.name.en ?? card.skillId}</span>
                  <span className="review-chip-state">{card.state}</span>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
