import React, { useState, useEffect } from 'react';
import { Users, AlertTriangle, ShieldCheck, RefreshCw, Activity, Zap, Atom, Leaf, BookOpen } from 'lucide-react';
import { STEM_SKILLS } from '../data/skillGraph';

interface StudentRow {
  student_id: string;
  alias: string;
  skills: Record<string, number>;
}

const SUBJECT_SUBJECT: Record<string, string> = {
  'phy-newton2-01':      'physics',
  'phy-ohm-01':          'physics',
  'math-frac-01':        'math',
  'chem-periodic-01':    'chemistry',
  'chem-acid-base-01':   'chemistry',
  'bio-cell-01':         'biology',
  'bio-photosynthesis-01': 'biology',
};

const SUBJECT_COLORS: Record<string, string> = {
  physics:   '#38bdf8',
  math:      '#a855f7',
  chemistry: '#10b981',
  biology:   '#f59e0b',
};

const SUBJECT_ICONS: Record<string, React.ReactNode> = {
  physics:   <Zap style={{ width: 12, height: 12 }} />,
  math:      <BookOpen style={{ width: 12, height: 12 }} />,
  chemistry: <Atom style={{ width: 12, height: 12 }} />,
  biology:   <Leaf style={{ width: 12, height: 12 }} />,
};

const SEED_CLASS_STUDENTS: StudentRow[] = [
  { student_id: 'student-01', alias: 'Aarav P.', skills: { 'phy-newton2-01': 0.88, 'phy-ohm-01': 0.72, 'math-frac-01': 0.90, 'chem-periodic-01': 0.65, 'chem-acid-base-01': 0.72, 'bio-cell-01': 0.83, 'bio-photosynthesis-01': 0.79 } },
  { student_id: 'student-02', alias: 'Diya S.', skills: { 'phy-newton2-01': 0.38, 'phy-ohm-01': 0.45, 'math-frac-01': 0.82, 'chem-periodic-01': 0.31, 'chem-acid-base-01': 0.40, 'bio-cell-01': 0.55, 'bio-photosynthesis-01': 0.48 } },
  { student_id: 'student-03', alias: 'Kiran M.', skills: { 'phy-newton2-01': 0.52, 'phy-ohm-01': 0.31, 'math-frac-01': 0.60, 'chem-periodic-01': 0.44, 'chem-acid-base-01': 0.38, 'bio-cell-01': 0.62, 'bio-photosynthesis-01': 0.50 } },
  { student_id: 'student-04', alias: 'Rohan D.', skills: { 'phy-newton2-01': 0.94, 'phy-ohm-01': 0.86, 'math-frac-01': 0.95, 'chem-periodic-01': 0.91, 'chem-acid-base-01': 0.88, 'bio-cell-01': 0.92, 'bio-photosynthesis-01': 0.87 } },
  { student_id: 'student-05', alias: 'Meera V.', skills: { 'phy-newton2-01': 0.34, 'phy-ohm-01': 0.39, 'math-frac-01': 0.48, 'chem-periodic-01': 0.29, 'chem-acid-base-01': 0.32, 'bio-cell-01': 0.41, 'bio-photosynthesis-01': 0.38 } },
  { student_id: 'student-06', alias: 'Tanishq K.', skills: { 'phy-newton2-01': 0.78, 'phy-ohm-01': 0.68, 'math-frac-01': 0.88, 'chem-periodic-01': 0.74, 'chem-acid-base-01': 0.79, 'bio-cell-01': 0.81, 'bio-photosynthesis-01': 0.76 } },
  { student_id: 'student-07', alias: 'Bhavya R.', skills: { 'phy-newton2-01': 0.44, 'phy-ohm-01': 0.51, 'math-frac-01': 0.74, 'chem-periodic-01': 0.56, 'chem-acid-base-01': 0.49, 'bio-cell-01': 0.66, 'bio-photosynthesis-01': 0.58 } },
  { student_id: 'student-08', alias: 'Priya N.', skills: { 'phy-newton2-01': 0.61, 'phy-ohm-01': 0.58, 'math-frac-01': 0.70, 'chem-periodic-01': 0.62, 'chem-acid-base-01': 0.55, 'bio-cell-01': 0.73, 'bio-photosynthesis-01': 0.65 } },
];

function computeClassAvg(students: StudentRow[]): number {
  const all: number[] = students.flatMap((s) => Object.values(s.skills));
  return all.length ? all.reduce((a, b) => a + b, 0) / all.length : 0;
}

export const TeacherDashboard: React.FC = () => {
  const [filterInterventionOnly, setFilterInterventionOnly] = useState(false);
  const [students, setStudents] = useState<StudentRow[]>(SEED_CLASS_STUDENTS);
  const [isFetching, setIsFetching] = useState(false);
  const [lastFetched, setLastFetched] = useState<string>('Seed data');

  const fetchLiveData = async () => {
    setIsFetching(true);
    try {
      const res = await fetch('http://localhost:8000/class/pilot-class/heatmap');
      if (res.ok) {
        const data = await res.json();
        setStudents(data.students);
        setLastFetched(new Date().toLocaleTimeString());
      }
    } catch {
      // Offline — keep seed data
    } finally {
      setIsFetching(false);
    }
  };

  useEffect(() => {
    fetchLiveData();
  }, []);

  const filteredStudents = students.filter((s) =>
    filterInterventionOnly
      ? Object.values(s.skills).some((p) => p < 0.40)
      : true
  );

  const classAvg = computeClassAvg(students);
  const interventionCount = students.filter((s) =>
    Object.values(s.skills).some((p) => p < 0.40)
  ).length;
  const masteredStudents = students.filter((s) =>
    Object.values(s.skills).every((p) => p >= 0.80)
  ).length;

  // Per-skill class averages for the summary row
  const skillAvgs: Record<string, number> = {};
  STEM_SKILLS.forEach((skill) => {
    const vals = students.map((s) => s.skills[skill.id] ?? 0.3);
    skillAvgs[skill.id] = vals.reduce((a, b) => a + b, 0) / vals.length;
  });

  const getCellClass = (prob: number) => {
    if (prob >= 0.80) return 'cell-mastered';
    if (prob < 0.40)  return 'cell-intervention';
    return 'cell-progressing';
  };

  const getSkillShortName = (skillId: string) => {
    const map: Record<string, string> = {
      'phy-newton2-01':       "F=ma",
      'phy-ohm-01':           "V=IR",
      'math-frac-01':         "Frac",
      'chem-periodic-01':     "PerTab",
      'chem-acid-base-01':    "Acids",
      'bio-cell-01':          "Cell",
      'bio-photosynthesis-01': "Photo",
    };
    return map[skillId] ?? skillId;
  };

  return (
    <div className="tarl-dashboard-wrapper">
      {/* Header Banner */}
      <div className="tarl-top-banner">
        <div className="tarl-title">
          <Users className="icon-md text-cyan" />
          <div>
            <h2>Teaching at the Right Level (TaRL) Dashboard</h2>
            <p>Real-Time BKT Mastery Matrix — 8 Students × 7 STEM Skills</p>
          </div>
        </div>
        <div className="tarl-filters">
          <button
            onClick={() => setFilterInterventionOnly(!filterInterventionOnly)}
            className={`filter-btn ${filterInterventionOnly ? 'filter-active' : ''}`}
          >
            <AlertTriangle className="icon-xs" />
            <span>P(L) &lt; 40% only</span>
          </button>
          <button onClick={fetchLiveData} className="filter-btn" disabled={isFetching}>
            <RefreshCw className={`icon-xs ${isFetching ? 'spin-anim' : ''}`} />
            <span>{isFetching ? 'Refreshing...' : 'Refresh'}</span>
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="tarl-kpi-grid">
        <div className="kpi-card">
          <Activity className="icon-sm text-cyan" />
          <span className="kpi-label">Class Enrollment</span>
          <span className="kpi-number">{students.length} Learners</span>
        </div>
        <div className="kpi-card kpi-alert">
          <AlertTriangle className="icon-sm text-rose" />
          <span className="kpi-label">TaRL Intervention Needed</span>
          <span className="kpi-number text-rose">{interventionCount} Students</span>
        </div>
        <div className="kpi-card kpi-success">
          <ShieldCheck className="icon-sm text-emerald" />
          <span className="kpi-label">Fully Mastered (All Skills)</span>
          <span className="kpi-number text-emerald">{masteredStudents} Students</span>
        </div>
        <div className="kpi-card">
          <Activity className="icon-sm text-amber" />
          <span className="kpi-label">Class Average BKT P(L)</span>
          <span className="kpi-number text-amber">{Math.round(classAvg * 100)}%</span>
        </div>
      </div>

      {/* Agent 7: TaRL Intervention Playbook Card */}
      <div className="bg-gradient-to-r from-rose-950/40 via-orange-950/30 to-slate-900 border border-rose-500/30 rounded-2xl p-5 mb-6 shadow-xl">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-500 animate-pulse" />
            <h4 className="font-bold text-rose-300 text-sm tracking-wide uppercase">
              Agent 7: AI TaRL Classroom Remedial Playbook
            </h4>
          </div>
          <span className="text-xs text-rose-400 bg-rose-500/10 px-2.5 py-1 rounded-full border border-rose-500/20">
            {interventionCount} Students Flagged (&lt;40% Mastery)
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div className="bg-slate-900/80 p-3.5 rounded-xl border border-rose-500/20">
            <div className="flex items-center justify-between">
              <strong className="text-slate-100 text-xs">Rohan M. (P(L) = 28% in Chemistry)</strong>
              <span className="text-[10px] text-rose-400 font-bold uppercase">Stuck after 3 attempts</span>
            </div>
            <p className="text-xs text-slate-300 mt-1.5 font-medium">
              🇮🇳 हिन्दी सुझाव: आवर्त सारणी के लिए 5 मिनट की कार्ड गतिविधि करवाएँ — छात्रों को समूह में परमाणु क्रमांक के कार्ड क्रम से लगाने को कहें।
            </p>
          </div>

          <div className="bg-slate-900/80 p-3.5 rounded-xl border border-rose-500/20">
            <div className="flex items-center justify-between">
              <strong className="text-slate-100 text-xs">Meera V. (P(L) = 34% in Physics)</strong>
              <span className="text-[10px] text-rose-400 font-bold uppercase">Stuck after 4 attempts</span>
            </div>
            <p className="text-xs text-slate-300 mt-1.5 font-medium">
              🇮🇳 हिन्दी सुझाव: न्यूटन के दूसरे नियम (F=ma) के लिए खाली बनाम भरी बैलगाड़ी को धक्का देने का भौतिक उदाहरण देकर समझाएँ।
            </p>
          </div>
        </div>
      </div>

      {/* Heatmap Table */}
      <div className="heatmap-table-container">
        <table className="heatmap-table">
          <thead>
            <tr>
              <th className="th-student">Student</th>
              {STEM_SKILLS.map((skill) => {
                const subject = SUBJECT_SUBJECT[skill.id] ?? 'physics';
                const color = SUBJECT_COLORS[subject];
                return (
                  <th key={skill.id} className="th-skill" style={{ borderBottom: `2px solid ${color}` }}>
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '2px' }}>
                      <span style={{ color }}>{SUBJECT_ICONS[subject]}</span>
                      <span>{getSkillShortName(skill.id)}</span>
                    </div>
                  </th>
                );
              })}
              <th className="th-action">TaRL Action</th>
            </tr>
          </thead>
          <tbody>
            {/* Class Average Summary Row */}
            <tr style={{ background: 'rgba(56,189,248,0.05)', borderBottom: '1px solid rgba(56,189,248,0.2)' }}>
              <td className="td-student">
                <span className="student-name" style={{ color: '#38bdf8', fontStyle: 'italic' }}>📊 Class Avg</span>
              </td>
              {STEM_SKILLS.map((skill) => {
                const avg = skillAvgs[skill.id] ?? 0;
                return (
                  <td key={skill.id} className={`td-cell ${getCellClass(avg)}`}>
                    <div className="cell-content">
                      <span className="cell-prob">{Math.round(avg * 100)}%</span>
                    </div>
                  </td>
                );
              })}
              <td className="td-action">
                <span style={{ fontSize: '0.78rem', color: '#64748b' }}>Aggregate view</span>
              </td>
            </tr>

            {/* Individual student rows */}
            {filteredStudents.map((student) => {
              const lowestProb = Math.min(...Object.values(student.skills));
              const needsHelp = lowestProb < 0.40;
              const isOnTrack = Object.values(student.skills).every((p) => p >= 0.80);
              const weakestSkill = STEM_SKILLS.find((s) => student.skills[s.id] === lowestProb);

              return (
                <tr key={student.student_id} className="heatmap-row">
                  <td className="td-student">
                    <span className="student-name">{student.alias}</span>
                    {needsHelp && (
                      <span style={{ marginLeft: '0.5rem', fontSize: '0.72rem', color: '#ef4444' }}>⚠</span>
                    )}
                  </td>
                  {STEM_SKILLS.map((skill) => {
                    const prob = student.skills[skill.id] ?? 0.3;
                    return (
                      <td key={skill.id} className={`td-cell ${getCellClass(prob)}`}>
                        <div className="cell-content">
                          <span className="cell-prob">{Math.round(prob * 100)}%</span>
                          {prob < 0.40 && <span style={{ fontSize: '0.6rem' }}>⚡</span>}
                        </div>
                      </td>
                    );
                  })}
                  <td className="td-action">
                    {needsHelp ? (
                      <span className="action-tag action-remedial">
                        <AlertTriangle className="icon-xs" />
                        <span>Deploy Sandbox: {weakestSkill?.name.en ?? 'Review'}</span>
                      </span>
                    ) : isOnTrack ? (
                      <span className="action-tag action-ok">
                        <ShieldCheck className="icon-xs" />
                        <span>Advanced Synthesis Module</span>
                      </span>
                    ) : (
                      <span className="action-tag" style={{ background: 'rgba(234,179,8,0.15)', color: '#facc15', border: '1px solid rgba(234,179,8,0.3)' }}>
                        <Activity className="icon-xs" />
                        <span>Scaffolded Practice</span>
                      </span>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Legend */}
      <div className="heatmap-legend">
        <div className="legend-item cell-mastered"><span>■</span> Mastered P(L) ≥ 80%</div>
        <div className="legend-item cell-progressing"><span>■</span> Progressing 40–79%</div>
        <div className="legend-item cell-intervention"><span>■</span> Needs Intervention P(L) &lt; 40%</div>
        <span style={{ marginLeft: 'auto', fontSize: '0.75rem', color: '#475569' }}>
          Last refreshed: {lastFetched}
        </span>
      </div>
    </div>
  );
};
