import React, { useState } from 'react';
import { PieChart } from 'lucide-react';
import { LanguageCode } from '../../types';

interface SandboxProps {
  lang: LanguageCode;
}

export const FractionPartitionSandbox: React.FC<SandboxProps> = ({ lang }) => {
  const [totalSlices, setTotalSlices] = useState<number>(8); // denominator
  const [shadedSlices, setShadedSlices] = useState<number>(3); // numerator

  const fractionVal = Number((shadedSlices / totalSlices).toFixed(2));

  return (
    <div className="sandbox-card">
      <div className="sandbox-header">
        <div className="sandbox-title">
          <PieChart className="icon-sm text-purple" />
          <h4>
            {lang === 'hi'
              ? 'भिन्न और अनुपात विज़ुअलाइज़र'
              : lang === 'gu'
              ? 'અપૂર્ણાંક અને ગુણોત્તર વિઝ્યુઅલાઈઝર'
              : lang === 'ta'
              ? 'பின்னங்கள் காட்சி மாதிரி'
              : 'Interactive Visual Fraction Partitioning'}
          </h4>
        </div>
      </div>

      <div className="simulation-viewport fraction-viewport">
        <svg viewBox="0 0 200 200" className="fraction-svg">
          {Array.from({ length: totalSlices }).map((_, index) => {
            const angleStep = 360 / totalSlices;
            const startAngle = index * angleStep;
            const endAngle = (index + 1) * angleStep;

            const isShaded = index < shadedSlices;

            const radStart = ((startAngle - 90) * Math.PI) / 180;
            const radEnd = ((endAngle - 90) * Math.PI) / 180;

            const x1 = 100 + 80 * Math.cos(radStart);
            const y1 = 100 + 80 * Math.sin(radStart);
            const x2 = 100 + 80 * Math.cos(radEnd);
            const y2 = 100 + 80 * Math.sin(radEnd);

            const largeArc = angleStep > 180 ? 1 : 0;

            const d = `M 100 100 L ${x1} ${y1} A 80 80 0 ${largeArc} 1 ${x2} ${y2} Z`;

            return (
              <path
                key={index}
                d={d}
                fill={isShaded ? '#a855f7' : '#1e293b'}
                stroke="#38bdf8"
                strokeWidth="1.5"
                className="slice-path"
              />
            );
          })}
        </svg>
      </div>

      <div className="sandbox-sliders">
        <div className="slider-item">
          <label className="slider-label">
            <span>Total Equal Slices (Denominator b)</span>
            <span className="slider-val">{totalSlices}</span>
          </label>
          <input
            type="range"
            min="2"
            max="12"
            step="1"
            value={totalSlices}
            onChange={(e) => {
              const val = Number(e.target.value);
              setTotalSlices(val);
              if (shadedSlices > val) setShadedSlices(val);
            }}
            className="custom-range range-purple"
          />
        </div>

        <div className="slider-item">
          <label className="slider-label">
            <span>Shaded Slices (Numerator a)</span>
            <span className="slider-val">{shadedSlices}</span>
          </label>
          <input
            type="range"
            min="0"
            max={totalSlices}
            step="1"
            value={shadedSlices}
            onChange={(e) => setShadedSlices(Number(e.target.value))}
            className="custom-range range-cyan"
          />
        </div>

        <div className="accel-display">
          <span className="accel-title">Resulting Fraction</span>
          <div className="accel-value text-purple">
            <span className="number">
              {shadedSlices} / {totalSlices}
            </span>
            <span className="unit">= {fractionVal}</span>
          </div>
        </div>
      </div>
    </div>
  );
};
