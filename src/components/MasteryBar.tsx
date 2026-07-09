import React from 'react';
import { ShieldCheck, AlertTriangle, TrendingUp } from 'lucide-react';

interface MasteryBarProps {
  skillName: string;
  pMastery: number;
  status: 'progressing' | 'remedial' | 'mastered' | 'needs_intervention';
  attemptsCount: number;
}

export const MasteryBar: React.FC<MasteryBarProps> = ({
  skillName,
  pMastery,
  status,
  attemptsCount,
}) => {
  const percentage = Math.round(pMastery * 100);

  const getStatusConfig = () => {
    switch (status) {
      case 'mastered':
        return {
          label: 'Mastered (P(L) ≥ 80%)',
          badgeClass: 'badge-mastered',
          icon: <ShieldCheck className="icon-xs" />,
          barColor: '#10b981',
        };
      case 'needs_intervention':
        return {
          label: 'Needs TaRL Teacher Intervention',
          badgeClass: 'badge-intervention',
          icon: <AlertTriangle className="icon-xs" />,
          barColor: '#ef4444',
        };
      case 'remedial':
        return {
          label: 'Remedial Sandbox Active',
          badgeClass: 'badge-remedial',
          icon: <TrendingUp className="icon-xs" />,
          barColor: '#f59e0b',
        };
      default:
        return {
          label: 'In Progress',
          badgeClass: 'badge-progressing',
          icon: <TrendingUp className="icon-xs" />,
          barColor: '#3b82f6',
        };
    }
  };

  const config = getStatusConfig();

  return (
    <div className="mastery-card">
      <div className="mastery-header">
        <div className="mastery-title-row">
          <span className="skill-tag">Active STEM Skill</span>
          <h3 className="skill-name">{skillName}</h3>
        </div>
        <div className="mastery-stats">
          <span className={`status-badge ${config.badgeClass}`}>
            {config.icon}
            <span>{config.label}</span>
          </span>
          <div className="prob-pill" title="Corbett & Anderson Bayesian Posterior Probability P(L)">
            P(L) = <strong>{percentage}%</strong>
          </div>
        </div>
      </div>

      <div className="mastery-progress-wrapper">
        <div className="mastery-track">
          <div
            className="mastery-fill"
            style={{
              width: `${percentage}%`,
              backgroundColor: config.barColor,
            }}
          />
        </div>
        <div className="mastery-footer">
          <span className="attempts-text">
            Logged Responses: <strong>{attemptsCount}</strong>
          </span>
          <span className="formula-hint">
            Updated via Real-time Bayesian Knowledge Tracing equation
          </span>
        </div>
      </div>
    </div>
  );
};
