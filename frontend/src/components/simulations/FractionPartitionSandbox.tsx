import React, { useState } from 'react';
import { PieChart, Grid, RefreshCw } from 'lucide-react';
import { LanguageCode } from '../../types';

interface SandboxProps {
  lang: LanguageCode;
}

export const FractionPartitionSandbox: React.FC<SandboxProps> = ({ lang }) => {
  const [totalSlices, setTotalSlices] = useState<number>(8);
  const [shadedIndices, setShadedIndices] = useState<Set<number>>(new Set([0, 1, 2]));
  const [viewMode, setViewMode] = useState<'circle' | 'grid'>('circle');

  const shadedCount = shadedIndices.size;
  const percentage = Math.round((shadedCount / totalSlices) * 100);

  const toggleSlice = (idx: number) => {
    const next = new Set(shadedIndices);
    if (next.has(idx)) {
      next.delete(idx);
    } else {
      next.add(idx);
    }
    setShadedIndices(next);
  };

  const handleTotalChange = (newTotal: number) => {
    setTotalSlices(newTotal);
    // Keep indices within range
    const next = new Set<number>();
    shadedIndices.forEach((i) => {
      if (i < newTotal) next.add(i);
    });
    setShadedIndices(next);
  };

  return (
    <div className="sandbox-card">
      <div className="sandbox-header flex justify-between items-center">
        <div className="sandbox-title">
          <PieChart className="icon-sm text-purple" />
          <h4>
            {lang === 'hi'
              ? 'इंटरैक्टिव भिन्न विभाजन प्रयोगशाला (Click Slices to Shade)'
              : lang === 'gu'
              ? 'ઇન્ટરેક્ટિવ અપૂર્ણાંક વિભાજન પ્રયોગશાળા'
              : lang === 'ta'
              ? 'பின்னங்கள் நேரடி மாதிரி'
              : 'Interactive Visual Fraction Partitioner (Click Slices to Shade)'}
          </h4>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => setViewMode(viewMode === 'circle' ? 'grid' : 'circle')}
            className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-800 text-purple-400 border border-purple-500/30 hover:bg-purple-500/20 flex items-center gap-1.5"
          >
            {viewMode === 'circle' ? <Grid className="w-3.5 h-3.5" /> : <PieChart className="w-3.5 h-3.5" />}
            <span>{viewMode === 'circle' ? 'Switch to Grid Bar' : 'Switch to Pie Chart'}</span>
          </button>
        </div>
      </div>

      <div className="simulation-viewport fraction-viewport flex flex-col items-center justify-center p-6">
        {viewMode === 'circle' ? (
          <svg viewBox="0 0 200 200" className="w-56 h-56 cursor-pointer drop-shadow-lg">
            {Array.from({ length: totalSlices }).map((_, idx) => {
              const angleStep = 360 / totalSlices;
              const startAngle = idx * angleStep;
              const endAngle = (idx + 1) * angleStep;
              const isShaded = shadedIndices.has(idx);

              const radStart = ((startAngle - 90) * Math.PI) / 180;
              const radEnd = ((endAngle - 90) * Math.PI) / 180;

              const x1 = 100 + 85 * Math.cos(radStart);
              const y1 = 100 + 85 * Math.sin(radStart);
              const x2 = 100 + 85 * Math.cos(radEnd);
              const y2 = 100 + 85 * Math.sin(radEnd);

              const largeArc = angleStep > 180 ? 1 : 0;
              const d = `M 100 100 L ${x1} ${y1} A 85 85 0 ${largeArc} 1 ${x2} ${y2} Z`;

              return (
                <path
                  key={idx}
                  d={d}
                  onClick={() => toggleSlice(idx)}
                  fill={isShaded ? '#a855f7' : '#1e293b'}
                  stroke="#38bdf8"
                  strokeWidth="2"
                  className="transition-colors duration-200 hover:opacity-80"
                >
                  <title>Click to {isShaded ? 'unshade' : 'shade'} slice #{idx + 1}</title>
                </path>
              );
            })}
          </svg>
        ) : (
          <div
            className="grid gap-2 w-full max-w-sm py-8"
            style={{
              gridTemplateColumns: `repeat(${Math.min(totalSlices, 6)}, minmax(0, 1fr))`
            }}
          >
            {Array.from({ length: totalSlices }).map((_, idx) => {
              const isShaded = shadedIndices.has(idx);
              return (
                <div
                  key={idx}
                  onClick={() => toggleSlice(idx)}
                  className={`h-16 rounded-xl cursor-pointer border-2 transition-all flex items-center justify-center font-bold text-sm ${
                    isShaded
                      ? 'bg-purple-600 border-purple-400 text-white shadow-lg shadow-purple-500/30'
                      : 'bg-slate-800 border-slate-700 text-slate-400 hover:border-slate-500'
                  }`}
                >
                  1/{totalSlices}
                </div>
              );
            })}
          </div>
        )}

        <div className="mt-4 flex items-center gap-6 bg-slate-900/80 px-5 py-2.5 rounded-xl border border-slate-800">
          <div className="text-center">
            <span className="text-xs text-slate-400 block uppercase font-semibold">Fraction</span>
            <span className="text-xl font-extrabold text-purple-400">
              {shadedCount} / {totalSlices}
            </span>
          </div>
          <div className="h-8 w-px bg-slate-800" />
          <div className="text-center">
            <span className="text-xs text-slate-400 block uppercase font-semibold">Equivalent %</span>
            <span className="text-xl font-extrabold text-cyan-400">{percentage}%</span>
          </div>
          <div className="h-8 w-px bg-slate-800" />
          <div className="text-center">
            <span className="text-xs text-slate-400 block uppercase font-semibold">Decimal</span>
            <span className="text-xl font-extrabold text-emerald-400">
              {(shadedCount / totalSlices).toFixed(3)}
            </span>
          </div>
        </div>
      </div>

      <div className="sandbox-sliders">
        <div className="slider-item">
          <label className="slider-label">
            <span>Total Partitions (Denominator b)</span>
            <span className="slider-val">{totalSlices}</span>
          </label>
          <input
            type="range"
            min="2"
            max="12"
            step="1"
            value={totalSlices}
            onChange={(e) => handleTotalChange(Number(e.target.value))}
            className="range-input"
          />
        </div>
      </div>
    </div>
  );
};
