import React, { useState } from 'react';
import { Zap, Activity } from 'lucide-react';
import { LanguageCode } from '../../types';

interface SandboxProps {
  lang: LanguageCode;
}

export const OhmsLawCircuitSandbox: React.FC<SandboxProps> = ({ lang }) => {
  const [voltage, setVoltage] = useState<number>(12); // V
  const [resistance, setResistance] = useState<number>(6); // Ω

  const current = Number((voltage / resistance).toFixed(2)); // I = V / R

  // Brightness scale 0.2 to 1.0 based on current
  const bulbBrightness = Math.min(Math.max(current / 4, 0.2), 1.0);

  return (
    <div className="sandbox-card">
      <div className="sandbox-header">
        <div className="sandbox-title">
          <Zap className="icon-sm text-yellow" />
          <h4>
            {lang === 'hi'
              ? 'ओम का नियम: लाइव विद्युत परिपथ सिमुलेशन'
              : lang === 'gu'
              ? 'ઓહ્મનો નિયમ: જીવંત વિદ્યુત પરિપથ પ્રયોગ'
              : lang === 'ta'
              ? 'ஓம் விதி மின்சுற்று மாதிரி'
              : 'Ohm\'s Law Interactive Electric Circuit'}
          </h4>
        </div>
      </div>

      <div className="simulation-viewport circuit-viewport">
        {/* SVG Interactive Circuit Schematic */}
        <svg viewBox="0 0 420 180" className="circuit-svg">
          {/* Main Loop Wires */}
          <path
            d="M 60 40 L 360 40 L 360 140 L 60 140 Z"
            fill="none"
            stroke="#475569"
            strokeWidth="6"
            strokeLinejoin="round"
          />

          {/* Animated Electrons Flowing */}
          <circle r="5" fill="#38bdf8">
            <animateMotion
              path="M 60 40 L 360 40 L 360 140 L 60 140 Z"
              dur={`${Math.max(0.6, 5 / (current + 0.5))}s`}
              repeatCount="indefinite"
            />
          </circle>
          <circle r="5" fill="#38bdf8">
            <animateMotion
              path="M 60 40 L 360 40 L 360 140 L 60 140 Z"
              dur={`${Math.max(0.6, 5 / (current + 0.5))}s`}
              begin="0.5s"
              repeatCount="indefinite"
            />
          </circle>
          <circle r="5" fill="#38bdf8">
            <animateMotion
              path="M 60 40 L 360 40 L 360 140 L 60 140 Z"
              dur={`${Math.max(0.6, 5 / (current + 0.5))}s`}
              begin="1s"
              repeatCount="indefinite"
            />
          </circle>

          {/* Battery Component (Top) */}
          <rect x="180" y="25" width="60" height="30" rx="4" fill="#1e293b" stroke="#38bdf8" strokeWidth="2" />
          <text x="210" y="45" fill="#f8fafc" fontSize="13" fontWeight="bold" textAnchor="middle">
            {voltage} V
          </text>

          {/* Resistor Component (Bottom) */}
          <rect x="180" y="125" width="60" height="30" rx="4" fill="#334155" stroke="#f59e0b" strokeWidth="2" />
          <text x="210" y="145" fill="#f8fafc" fontSize="13" fontWeight="bold" textAnchor="middle">
            {resistance} Ω
          </text>

          {/* Glowing Light Bulb Component (Right) */}
          <circle
            cx="360"
            cy="90"
            r="24"
            fill="rgba(250, 204, 21, 0.2)"
            stroke="#facc15"
            strokeWidth="3"
            style={{
              filter: `drop-shadow(0 0 ${bulbBrightness * 24}px #facc15)`,
            }}
          />
          <text x="360" y="94" fill="#facc15" fontSize="12" fontWeight="bold" textAnchor="middle">
            Bulb
          </text>

          {/* Ammeter Current Display (Left) */}
          <circle cx="60" cy="90" r="22" fill="#0f172a" stroke="#10b981" strokeWidth="2" />
          <text x="60" y="87" fill="#10b981" fontSize="11" textAnchor="middle">
            Current
          </text>
          <text x="60" y="100" fill="#f8fafc" fontSize="11" fontWeight="bold" textAnchor="middle">
            {current} A
          </text>
        </svg>
      </div>

      <div className="sandbox-sliders">
        <div className="slider-item">
          <label className="slider-label">
            <span>Battery Voltage (V)</span>
            <span className="slider-val">{voltage} V</span>
          </label>
          <input
            type="range"
            min="2"
            max="24"
            step="1"
            value={voltage}
            onChange={(e) => setVoltage(Number(e.target.value))}
            className="custom-range range-cyan"
          />
        </div>

        <div className="slider-item">
          <label className="slider-label">
            <span>Circuit Resistance (R)</span>
            <span className="slider-val">{resistance} Ω</span>
          </label>
          <input
            type="range"
            min="2"
            max="20"
            step="1"
            value={resistance}
            onChange={(e) => setResistance(Number(e.target.value))}
            className="custom-range range-amber"
          />
        </div>

        <div className="accel-display">
          <span className="accel-title">Measured Current (I = V/R)</span>
          <div className="accel-value text-emerald">
            <span className="number">{current}</span>
            <span className="unit">Amp (A)</span>
          </div>
        </div>
      </div>
    </div>
  );
};
