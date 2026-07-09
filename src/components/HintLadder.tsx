import React, { useState } from 'react';
import { HelpCircle, ChevronRight, Eye, CheckCircle2 } from 'lucide-react';
import { LanguageCode } from '../types';

interface HintLadderProps {
  hints: Record<LanguageCode, [string, string, string]>;
  lang: LanguageCode;
  onHintUsed?: (step: number) => void;
}

export const HintLadder: React.FC<HintLadderProps> = ({ hints, lang, onHintUsed }) => {
  const [unlockedStep, setUnlockedStep] = useState<number>(0);
  const currentHints = hints[lang] || hints.en;

  const handleNextHint = () => {
    if (unlockedStep < 3) {
      const nextStep = unlockedStep + 1;
      setUnlockedStep(nextStep);
      if (onHintUsed) onHintUsed(nextStep);
    }
  };

  return (
    <div className="hint-ladder-container">
      <div className="hint-ladder-header">
        <div className="hint-title">
          <HelpCircle className="icon-sm text-amber" />
          <span>Need Guidance? 3-Step Scaffolded Hint Ladder</span>
        </div>
        {unlockedStep < 3 ? (
          <button onClick={handleNextHint} className="hint-unlock-btn">
            <span>Unlock Hint {unlockedStep + 1} of 3</span>
            <ChevronRight className="icon-xs" />
          </button>
        ) : (
          <span className="all-hints-badge">
            <CheckCircle2 className="icon-xs text-green" />
            <span>Full Solution Revealed</span>
          </span>
        )}
      </div>

      {unlockedStep > 0 && (
        <div className="hint-steps-list">
          {unlockedStep >= 1 && (
            <div className="hint-card step-nudge">
              <span className="hint-step-badge badge-1">Step 1: Conceptual Nudge</span>
              <p className="hint-text">{currentHints[0]}</p>
            </div>
          )}
          {unlockedStep >= 2 && (
            <div className="hint-card step-partial">
              <span className="hint-step-badge badge-2">Step 2: Partial Worked Formula</span>
              <p className="hint-text">{currentHints[1]}</p>
            </div>
          )}
          {unlockedStep >= 3 && (
            <div className="hint-card step-full">
              <span className="hint-step-badge badge-3">Step 3: Complete Vernacular Solution</span>
              <p className="hint-text">{currentHints[2]}</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
