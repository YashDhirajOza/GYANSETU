import React, { useState } from 'react';
import { Users, Filter, AlertTriangle, ShieldCheck } from 'lucide-react';
import { STEM_SKILLS } from '../data/skillGraph';

interface StudentRow {
  student_id: string;
  alias: string;
  skills: Record<string, number>;
}

const SAMPLE_CLASS_STUDENTS: StudentRow[] = [
  { student_id: 'student-01', alias: 'Aarav P. (Grade 9)', skills: { 'phy-newton2-01': 0.88, 'phy-ohm-01': 0.72, 'math-frac-01': 0.90 } },
  { student_id: 'student-02', alias: 'Diya S. (Grade 9)', skills: { 'phy-newton2-01': 0.38, 'phy-ohm-01': 0.45, 'math-frac-01': 0.82 } },
  { student_id: 'student-03', alias: 'Kiran M. (Grade 9)', skills: { 'phy-newton2-01': 0.52, 'phy-ohm-01': 0.31, 'math-frac-01': 0.60 } },
  { student_id: 'student-04', alias: 'Rohan D. (Grade 9)', skills: { 'phy-newton2-01': 0.94, 'phy-ohm-01': 0.86, 'math-frac-01': 0.95 } },
  { student_id: 'student-05', alias: 'Meera V. (Grade 9)', skills: { 'phy-newton2-01': 0.34, 'phy-ohm-01': 0.39, 'math-frac-01': 0.48 } },
  { student_id: 'student-06', alias: 'Tanishq K. (Grade 9)', skills: { 'phy-newton2-01': 0.78, 'phy-ohm-01': 0.68, 'math-frac-01': 0.88 } },
  { student_id: 'student-07', alias: 'Bhavya R. (Grade 9)', skills: { 'phy-newton2-01': 0.44, 'phy-ohm-01': 0.51, 'math-frac-01': 0.74 } },
];

export const TeacherDashboard: React.FC = () => {
  const [filterInterventionOnly, setFilterInterventionOnly] = useState<boolean>(false);
  const [selectedSkillId, setSelectedSkillId] = useState<string>('all');

  const filteredStudents = SAMPLE_CLASS_STUDENTS.filter((s) => {
    if (!filterInterventionOnly) return true;
    return Object.values(s.skills).some((prob) => prob < 0.40);
  });

  const getCellClass = (prob: number) => {
    if (prob >= 0.80) return 'cell-mastered';
    if (prob < 0.40) return 'cell-intervention';
    return 'cell-progressing';
  };

  return (
    <div className="tarl-dashboard-wrapper">
      <div className="tarl-top-banner">
        <div className="tarl-title">
          <Users className="icon-md text-cyan" />
          <div>
            <h2>Teaching at the Right Level (TaRL) Class Heatmap</h2>
            <p>Real-Time Bayesian Mastery Matrix — Pratham / NEP 2020 Actionable Pedagogy</p>
          </div>
        </div>

        <div className="tarl-filters">
          <button
            onClick={() => setFilterInterventionOnly(!filterInterventionOnly)}
            className={`filter-btn ${filterInterventionOnly ? 'filter-active' : ''}`}
          >
            <AlertTriangle className="icon-xs" />
            <span>Show Intervention Cases Only (P(L) &lt; 40%)</span>
          </button>
        </div>
      </div>

      {/* KPI Overview Cards */}
      <div className="tarl-kpi-grid">
        <div className="kpi-card">
          <span className="kpi-label">Class Enrollment</span>
          <span className="kpi-number">{SAMPLE_CLASS_STUDENTS.length} Learners</span>
        </div>
        <div className="kpi-card kpi-alert">
          <span className="kpi-label">Targeted TaRL Intervention Alerts</span>
          <span className="kpi-number text-rose">
            {SAMPLE_CLASS_STUDENTS.filter((s) => Object.values(s.skills).some((p) => p < 0.40)).length} Students
          </span>
        </div>
        <div className="kpi-card kpi-success">
          <span className="kpi-label">Class Average BKT Mastery</span>
          <span className="kpi-number text-emerald">67.4%</span>
        </div>
      </div>

      {/* Heatmap Grid */}
      <div className="heatmap-table-container">
        <table className="heatmap-table">
          <thead>
            <tr>
              <th className="th-student">Student Alias (Anonymized)</th>
              {STEM_SKILLS.map((skill) => (
                <th key={skill.id} className="th-skill">
                  <span>{skill.name.en}</span>
                </th>
              ))}
              <th className="th-action">Recommended TaRL Action</th>
            </tr>
          </thead>
          <tbody>
            {filteredStudents.map((student) => {
              const lowestSkillProb = Math.min(...Object.values(student.skills));
              const needsHelp = lowestSkillProb < 0.40;

              return (
                <tr key={student.student_id} className="heatmap-row">
                  <td className="td-student">
                    <span className="student-name">{student.alias}</span>
                  </td>
                  {STEM_SKILLS.map((skill) => {
                    const prob = student.skills[skill.id] || 0.3;
                    return (
                      <td key={skill.id} className={`td-cell ${getCellClass(prob)}`}>
                        <div className="cell-content">
                          <span className="cell-prob">{Math.round(prob * 100)}%</span>
                        </div>
                      </td>
                    );
                  })}
                  <td className="td-action">
                    {needsHelp ? (
                      <span className="action-tag action-remedial">
                        <AlertTriangle className="icon-xs" />
                        <span>Deploy 1:1 Vernacular Visual Sandbox</span>
                      </span>
                    ) : (
                      <span className="action-tag action-ok">
                        <ShieldCheck className="icon-xs" />
                        <span>On Track for Grade-Level Synthesis</span>
                      </span>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};
