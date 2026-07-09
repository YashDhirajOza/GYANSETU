import React, { useState } from 'react';
import { Droplets } from 'lucide-react';
import { LanguageCode } from '../../types';

interface Props { lang: LanguageCode; }

interface Substance {
  name: string;
  nameHi: string;
  nameGu: string;
  nameTa: string;
  ph: number;
  type: 'strong_acid' | 'weak_acid' | 'neutral' | 'weak_base' | 'strong_base';
}

const SUBSTANCES: Substance[] = [
  { name: 'Battery Acid (H₂SO₄)',  nameHi: 'सल्फ्यूरिक अम्ल',   nameGu: 'સલ્ફ્યુરિક એસિડ', nameTa: 'சல்பூரிக் அமிலம்', ph: 0.5,  type: 'strong_acid' },
  { name: 'Lemon Juice',            nameHi: 'नींबू का रस',         nameGu: 'લીંબુ રસ',          nameTa: 'எலுமிச்சை சாறு', ph: 2.2,  type: 'strong_acid' },
  { name: 'Vinegar (Acetic Acid)',  nameHi: 'सिरका (एसिटिक अम्ल)', nameGu: 'સરકો',              nameTa: 'வினிகர்',          ph: 3.0,  type: 'weak_acid'   },
  { name: 'Tomato Juice',           nameHi: 'टमाटर का रस',         nameGu: 'ટામેટાનો રસ',       nameTa: 'தக்காளி சாறு',   ph: 4.1,  type: 'weak_acid'   },
  { name: 'Black Coffee',           nameHi: 'कॉफी',                nameGu: 'કોફી',               nameTa: 'காபி',            ph: 5.0,  type: 'weak_acid'   },
  { name: 'Pure Water',             nameHi: 'शुद्ध जल',             nameGu: 'શુદ્ધ પાણી',         nameTa: 'தூய நீர்',        ph: 7.0,  type: 'neutral'     },
  { name: 'Baking Soda',            nameHi: 'खाने का सोडा',         nameGu: 'બેકિંગ સોડા',       nameTa: 'சமையல் சோடா',    ph: 8.3,  type: 'weak_base'   },
  { name: 'Sea Water',              nameHi: 'समुद्री जल',           nameGu: 'દરિયાઈ પાણી',       nameTa: 'கடல் நீர்',       ph: 8.0,  type: 'weak_base'   },
  { name: 'Milk of Magnesia',       nameHi: 'मैग्नीशिया दूध',       nameGu: 'માગ્નેશિયા દૂધ',    nameTa: 'மக்னீஷியா பால்', ph: 10.5, type: 'strong_base'  },
  { name: 'Ammonia Solution',       nameHi: 'अमोनिया विलयन',        nameGu: 'એમોનિયા',           nameTa: 'அம்மோனியா',       ph: 11.0, type: 'strong_base'  },
  { name: 'Bleach (NaOCl)',         nameHi: 'ब्लीचिंग पाउडर',       nameGu: 'બ્લીચ',              nameTa: 'பிளீச்',           ph: 12.5, type: 'strong_base'  },
  { name: 'NaOH Solution',         nameHi: 'सोडियम हाइड्रॉक्साइड', nameGu: 'સોડિયમ હાઇડ્રોક્સાઇડ', nameTa: 'சோடியம் ஹைட்ராக்சைடு', ph: 13.5, type: 'strong_base' },
];

function phToColor(ph: number): string {
  if (ph <= 2)  return '#dc2626';
  if (ph <= 4)  return '#f97316';
  if (ph <= 6)  return '#eab308';
  if (ph <= 8)  return '#22c55e';
  if (ph <= 10) return '#3b82f6';
  return '#8b5cf6';
}

function phToIndicator(ph: number): string {
  if (ph < 7) return '🟥 Acidic — turns blue litmus red';
  if (ph > 7) return '🟦 Basic — turns red litmus blue';
  return '🟩 Neutral';
}

export const AcidBaseSandbox: React.FC<Props> = ({ lang }) => {
  const [customPh, setCustomPh] = useState<number>(7.0);
  const [selectedSubstance, setSelectedSubstance] = useState<Substance | null>(null);
  const activePh = selectedSubstance ? selectedSubstance.ph : customPh;

  const getSubName = (s: Substance) => {
    if (lang === 'hi') return s.nameHi;
    if (lang === 'gu') return s.nameGu;
    if (lang === 'ta') return s.nameTa;
    return s.name;
  };

  const title = {
    en: 'Interactive pH Scale & Acid-Base Indicator',
    hi: 'इंटरेक्टिव pH पैमाना और अम्ल-क्षार संकेतक',
    gu: 'ઇન્ટરેક્ટિવ pH સ્કેલ અને એસિડ-બેઝ સૂચક',
    ta: 'ஊடாடும் pH அளவுகோல் மற்றும் அமில-காரம் காட்டி',
  }[lang] ?? 'Interactive pH Scale & Acid-Base Indicator';

  return (
    <div className="sandbox-card">
      <div className="sandbox-header">
        <div className="sandbox-title">
          <Droplets className="icon-sm text-cyan" />
          <h4>{title}</h4>
        </div>
      </div>

      {/* pH Colour Scale Bar */}
      <div className="ph-scale-wrapper">
        <div className="ph-scale-bar">
          <div className="ph-gradient-bar" />
          <div
            className="ph-indicator-needle"
            style={{ left: `${(activePh / 14) * 100}%`, background: phToColor(activePh) }}
          >
            <span className="ph-needle-label">{activePh.toFixed(1)}</span>
          </div>
        </div>
        <div className="ph-scale-labels">
          {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14].map((v) => (
            <span key={v}>{v}</span>
          ))}
        </div>
        <div className="ph-axis-labels">
          <span style={{ color: '#dc2626' }}>← More Acidic</span>
          <span style={{ color: '#22c55e' }}>NEUTRAL</span>
          <span style={{ color: '#8b5cf6' }}>More Basic →</span>
        </div>
      </div>

      {/* pH Display */}
      <div className="ph-result-box" style={{ borderColor: phToColor(activePh) }}>
        <div className="ph-value-display">
          <span className="ph-num" style={{ color: phToColor(activePh) }}>pH = {activePh.toFixed(1)}</span>
          <span className="ph-h-conc">
            [H⁺] = 10<sup>{-activePh.toFixed(0)}</sup> mol/L
          </span>
        </div>
        <p className="ph-indicator-text">{phToIndicator(activePh)}</p>
      </div>

      {/* Custom pH Slider */}
      <div className="sandbox-sliders">
        <div className="slider-item" style={{ gridColumn: '1 / -1' }}>
          <label className="slider-label">
            <span>Manual pH Adjuster</span>
            <span className="slider-val" style={{ color: phToColor(customPh) }}>pH {customPh.toFixed(1)}</span>
          </label>
          <input
            type="range"
            min="0"
            max="14"
            step="0.1"
            value={customPh}
            onChange={(e) => { setCustomPh(Number(e.target.value)); setSelectedSubstance(null); }}
            className="custom-range range-cyan"
          />
        </div>
      </div>

      {/* Substance Buttons */}
      <div className="substance-grid">
        <p className="substance-header">Click a real substance to see its pH:</p>
        {SUBSTANCES.map((s) => (
          <button
            key={s.name}
            onClick={() => { setSelectedSubstance(s); setCustomPh(s.ph); }}
            className={`substance-btn ${selectedSubstance?.name === s.name ? 'substance-active' : ''}`}
            style={{ borderColor: phToColor(s.ph) }}
          >
            <span className="substance-dot" style={{ background: phToColor(s.ph) }} />
            <span>{getSubName(s)}</span>
          </button>
        ))}
      </div>
    </div>
  );
};
