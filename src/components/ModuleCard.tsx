import React, { useState } from 'react';
import { useStudent } from '../state/StudentContext';
import { MicroModule } from '../types';
import { Volume2, VolumeX, BookOpen, HelpCircle, CheckCircle, XCircle } from 'lucide-react';
import { speakText, stopSpeaking } from '../engine/speechEngine';
import { HintLadder } from './HintLadder';
import { NewtonSecondLawSandbox } from './simulations/NewtonSecondLawSandbox';
import { OhmsLawCircuitSandbox } from './simulations/OhmsLawCircuitSandbox';
import { FractionPartitionSandbox } from './simulations/FractionPartitionSandbox';
import { PeriodicTableSandbox } from './simulations/PeriodicTableSandbox';
import { AcidBaseSandbox } from './simulations/AcidBaseSandbox';
import { CellStructureSandbox } from './simulations/CellStructureSandbox';
import { PhotosynthesisSandbox } from './simulations/PhotosynthesisSandbox';

interface ModuleCardProps {
  module: MicroModule;
}

export const ModuleCard: React.FC<ModuleCardProps> = ({ module }) => {
  const { currentLanguage, submitAttempt } = useStudent();
  const [isSpeaking, setIsSpeaking] = useState<boolean>(false);
  const [selectedOptionIndex, setSelectedOptionIndex] = useState<number | null>(null);
  const [numericInput, setNumericInput] = useState<string>('');
  const [feedback, setFeedback] = useState<'none' | 'correct' | 'incorrect'>('none');

  const activeItem = module.items[0];
  const explainerContent = module.explainer[currentLanguage] || module.explainer.en;
  const itemPrompt = activeItem.prompt[currentLanguage] || activeItem.prompt.en;
  const itemOptions = activeItem.options?.[currentLanguage] || activeItem.options?.en;
  const glossaryTerms = module.glossary[currentLanguage] || module.glossary.en;

  const handleSpeak = () => {
    if (isSpeaking) {
      stopSpeaking();
      setIsSpeaking(false);
    } else {
      setIsSpeaking(true);
      speakText(explainerContent.text, currentLanguage, () => setIsSpeaking(false));
    }
  };

  const handleQuizSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (activeItem.type === 'mcq') {
      if (selectedOptionIndex === null) return;
      const isCorrect = selectedOptionIndex === activeItem.correctAnswerIndex;
      setFeedback(isCorrect ? 'correct' : 'incorrect');
      submitAttempt(module.skillId, isCorrect);
    } else if (activeItem.type === 'numeric') {
      const parsed = Number(numericInput);
      const isCorrect = parsed === activeItem.correctAnswerNumeric;
      setFeedback(isCorrect ? 'correct' : 'incorrect');
      submitAttempt(module.skillId, isCorrect);
    }
  };

  const resetQuizItem = () => {
    setSelectedOptionIndex(null);
    setNumericInput('');
    setFeedback('none');
  };

  return (
    <div className="module-card-wrapper">
      {/* Top Banner */}
      <div className="module-title-banner">
        <div className="module-tag-row">
          <span className="difficulty-badge">Level {module.difficulty} Micro-Module</span>
          <button onClick={handleSpeak} className="read-aloud-btn" title="Free native vernacular TTS Read Aloud">
            {isSpeaking ? <VolumeX className="icon-xs" /> : <Volume2 className="icon-xs" />}
            <span>{isSpeaking ? 'Stop Audio' : 'Listen in Regional Voice'}</span>
          </button>
        </div>
        <h2 className="module-main-title">{module.title[currentLanguage] || module.title.en}</h2>
      </div>

      {/* Main Explainer Box */}
      <div className="explainer-section">
        <p className="explainer-text">{explainerContent.text}</p>
        {explainerContent.latex && (
          <div className="latex-box">
            <span className="latex-badge">Formula Reference</span>
            <code className="latex-code">{explainerContent.latex}</code>
          </div>
        )}
      </div>

      {/* Bilingual Technical Glossary Cards */}
      {glossaryTerms && glossaryTerms.length > 0 && (
        <div className="glossary-section">
          <div className="glossary-header">
            <BookOpen className="icon-xs text-amber" />
            <span>Vernacular STEM Technical Glossary</span>
          </div>
          <div className="glossary-grid">
            {glossaryTerms.map((g, idx) => (
              <div key={idx} className="glossary-card">
                <div className="glossary-term">
                  <span className="vernacular">{g.term_vernacular}</span>
                  <span className="english">({g.term_en})</span>
                </div>
                <p className="glossary-def">{g.definition}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Interactive Simulation Sandbox Embed */}
      <div className="module-sandbox-wrapper">
        {module.simulation === 'newton-second-law' && (
          <NewtonSecondLawSandbox lang={currentLanguage} />
        )}
        {module.simulation === 'ohms-law' && (
          <OhmsLawCircuitSandbox lang={currentLanguage} />
        )}
        {module.simulation === 'fraction-partition' && (
          <FractionPartitionSandbox lang={currentLanguage} />
        )}
        {(module.simulation as string) === 'periodic-table' && (
          <PeriodicTableSandbox lang={currentLanguage} />
        )}
        {(module.simulation as string) === 'acid-base' && (
          <AcidBaseSandbox lang={currentLanguage} />
        )}
        {(module.simulation as string) === 'cell-structure' && (
          <CellStructureSandbox lang={currentLanguage} />
        )}
        {(module.simulation as string) === 'photosynthesis' && (
          <PhotosynthesisSandbox lang={currentLanguage} />
        )}
      </div>

      {/* Adaptive Practice Checkpoint */}
      <div className="quiz-section">
        <div className="quiz-header">
          <HelpCircle className="icon-sm text-cyan" />
          <h3>Real-Time Adaptive Assessment Checkpoint</h3>
        </div>
        <p className="quiz-prompt">{itemPrompt}</p>

        <form onSubmit={handleQuizSubmit} className="quiz-form">
          {activeItem.type === 'mcq' && itemOptions && (
            <div className="options-grid">
              {itemOptions.map((opt, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => {
                    setSelectedOptionIndex(idx);
                    setFeedback('none');
                  }}
                  className={`option-btn ${
                    selectedOptionIndex === idx ? 'option-selected' : ''
                  }`}
                >
                  <span className="option-letter">
                    {String.fromCharCode(65 + idx)}
                  </span>
                  <span className="option-text">{opt}</span>
                </button>
              ))}
            </div>
          )}

          {activeItem.type === 'numeric' && (
            <div className="numeric-input-wrap">
              <input
                type="number"
                value={numericInput}
                onChange={(e) => {
                  setNumericInput(e.target.value);
                  setFeedback('none');
                }}
                placeholder="Enter numerical answer..."
                className="numeric-input"
              />
            </div>
          )}

          <div className="quiz-actions">
            <button type="submit" className="quiz-submit-btn">
              Submit Answer & Update BKT Mastery
            </button>
            {feedback !== 'none' && (
              <button type="button" onClick={resetQuizItem} className="quiz-retry-btn">
                Retry Item
              </button>
            )}
          </div>
        </form>

        {/* Instant Feedback Alert */}
        {feedback === 'correct' && (
          <div className="feedback-alert feedback-correct">
            <CheckCircle className="icon-sm" />
            <div>
              <strong>Correct! Well done.</strong>
              <p>Your Bayesian Posterior Mastery P(L) has increased. Keep up the momentum!</p>
            </div>
          </div>
        )}
        {feedback === 'incorrect' && (
          <div className="feedback-alert feedback-incorrect">
            <XCircle className="icon-sm" />
            <div>
              <strong>Not quite right!</strong>
              <p>Don't worry — BKT will dynamically adjust and provide scaffolded hints below.</p>
            </div>
          </div>
        )}

        {/* Interactive 3-Stage Hint Ladder */}
        <HintLadder hints={activeItem.hints} lang={currentLanguage} />
      </div>
    </div>
  );
};
