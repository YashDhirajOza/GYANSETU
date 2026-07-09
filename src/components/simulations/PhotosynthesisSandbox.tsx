import React, { useState, useEffect } from 'react';
import { Sun, Droplets, Wind } from 'lucide-react';
import { LanguageCode } from '../../types';

interface Props { lang: LanguageCode; }

export const PhotosynthesisSandbox: React.FC<Props> = ({ lang }) => {
  const [lightIntensity, setLightIntensity] = useState(50);    // 0–100
  const [co2Level, setCo2Level] = useState(50);                 // 0–100
  const [waterLevel, setWaterLevel] = useState(70);            // 0–100
  const [glucoseRate, setGlucoseRate] = useState(0);

  useEffect(() => {
    // Limiting factor model: rate = min of all 3 inputs
    const rate = Math.round((Math.min(lightIntensity, co2Level, waterLevel) / 100) * 100);
    setGlucoseRate(rate);
  }, [lightIntensity, co2Level, waterLevel]);

  const leafGreen = `rgba(34, ${80 + Math.round(glucoseRate * 1.2)}, 50, 0.9)`;

  const labels = {
    title: {
      en: 'Photosynthesis Rate Simulator (Limiting Factors Model)',
      hi: 'प्रकाश संश्लेषण दर सिमुलेटर (सीमित कारक मॉडल)',
      gu: 'પ્રકાશ સंश्लेषण दर सिमुलेटर',
      ta: 'ஒளிச்சேர்க்கை வீத மாதிரி',
    },
    light: {
      en: 'Sunlight Intensity',
      hi: 'सूर्य प्रकाश की तीव्रता',
      gu: 'સૂર્ય પ્રकाश',
      ta: 'சூரிய ஒளி தீவிரம்',
    },
    co2: {
      en: 'CO₂ Concentration',
      hi: 'CO₂ सांद्रता',
      gu: 'CO₂ સान्द्रता',
      ta: 'CO₂ செறிவு',
    },
    water: {
      en: 'Water (H₂O) Supply',
      hi: 'जल (H₂O) आपूर्ति',
      gu: 'જળ (H₂O) આpूर्ति',
      ta: 'தண்ணீர் (H₂O) வழங்கல்',
    },
    rate: {
      en: 'Glucose Production Rate',
      hi: 'ग्लूकोज उत्पादन दर',
      gu: 'ग्लुकोझ ઉत्पादन दर',
      ta: 'குளுக்கோஸ் உற்பத்தி வீதம்',
    },
  };

  const l = (k: keyof typeof labels) => labels[k][lang] ?? labels[k].en;

  return (
    <div className="sandbox-card">
      <div className="sandbox-header">
        <div className="sandbox-title">
          <Sun className="icon-sm text-amber" />
          <h4>{l('title')}</h4>
        </div>
      </div>

      {/* Visual Leaf + Sunlight Diagram */}
      <div className="simulation-viewport" style={{ height: '160px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '2rem', padding: '1rem' }}>
        {/* Sun */}
        <div style={{ textAlign: 'center' }}>
          <div style={{
            width: `${50 + lightIntensity}px`,
            height: `${50 + lightIntensity}px`,
            background: `radial-gradient(circle, #fde68a, #f59e0b)`,
            borderRadius: '50%',
            boxShadow: `0 0 ${lightIntensity * 0.8}px ${lightIntensity * 0.3}px rgba(245,158,11,0.6)`,
            transition: 'all 0.3s ease',
          }} />
          <p style={{ color: '#94a3b8', fontSize: '0.72rem', marginTop: '4px' }}>☀ {lightIntensity}%</p>
        </div>

        {/* Animated arrows */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', color: `rgba(34, ${80 + glucoseRate}, 50, 0.8)`, fontSize: '1.5rem' }}>
          →
        </div>

        {/* Leaf */}
        <div style={{ textAlign: 'center' }}>
          <svg width="90" height="90" viewBox="0 0 90 90">
            <ellipse cx="45" cy="50" rx="38" ry="28" fill={leafGreen} />
            <ellipse cx="45" cy="42" rx="28" ry="22" fill={leafGreen} style={{ opacity: 0.7 }} />
            <line x1="45" y1="25" x2="45" y2="78" stroke="#14532d" strokeWidth="2.5" />
            <line x1="25" y1="48" x2="45" y2="42" stroke="#14532d" strokeWidth="1.5" />
            <line x1="65" y1="48" x2="45" y2="42" stroke="#14532d" strokeWidth="1.5" />
          </svg>
          <p style={{ color: '#94a3b8', fontSize: '0.72rem', marginTop: '2px' }}>🌿 Leaf</p>
        </div>

        {/* Outputs */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', color: '#22c55e', fontSize: '1.5rem' }}>
          →
        </div>
        <div style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <div style={{ padding: '6px 12px', background: 'rgba(34, 197, 94, 0.15)', borderRadius: '8px', border: '1px solid rgba(34,197,94,0.3)', color: '#4ade80', fontSize: '0.85rem', fontWeight: 700 }}>
            🍬 Glucose: {glucoseRate}%
          </div>
          <div style={{ padding: '6px 12px', background: 'rgba(56, 189, 248, 0.12)', borderRadius: '8px', border: '1px solid rgba(56,189,248,0.3)', color: '#38bdf8', fontSize: '0.85rem', fontWeight: 700 }}>
            💨 O₂ Released
          </div>
        </div>
      </div>

      {/* Equation Reference */}
      <div className="latex-box" style={{ marginBottom: '1.25rem' }}>
        <span className="latex-badge">Photosynthesis Equation</span>
        <code className="latex-code">6CO₂ + 6H₂O + Light energy → C₆H₁₂O₆ + 6O₂</code>
      </div>

      <div className="sandbox-sliders">
        <div className="slider-item">
          <label className="slider-label">
            <span>{l('light')}</span>
            <span className="slider-val">{lightIntensity}%</span>
          </label>
          <input type="range" min="5" max="100" step="5" value={lightIntensity} onChange={(e) => setLightIntensity(Number(e.target.value))} className="custom-range range-amber" />
        </div>
        <div className="slider-item">
          <label className="slider-label">
            <span>{l('co2')}</span>
            <span className="slider-val">{co2Level}%</span>
          </label>
          <input type="range" min="5" max="100" step="5" value={co2Level} onChange={(e) => setCo2Level(Number(e.target.value))} className="custom-range range-cyan" />
        </div>
        <div className="slider-item">
          <label className="slider-label">
            <span>{l('water')}</span>
            <span className="slider-val">{waterLevel}%</span>
          </label>
          <input type="range" min="5" max="100" step="5" value={waterLevel} onChange={(e) => setWaterLevel(Number(e.target.value))} className="custom-range range-cyan" />
        </div>
        <div className="accel-display">
          <span className="accel-title">{l('rate')}</span>
          <div className="accel-value text-emerald">
            <span className="number">{glucoseRate}</span>
            <span className="unit">%</span>
          </div>
        </div>
      </div>
    </div>
  );
};
