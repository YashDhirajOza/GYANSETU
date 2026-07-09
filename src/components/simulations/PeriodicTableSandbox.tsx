import React, { useState } from 'react';
import { Atom } from 'lucide-react';
import { LanguageCode } from '../../types';

interface Props { lang: LanguageCode; }

const PERIODS = [1, 2, 3, 4, 5, 6, 7];

// Simplified periodic table data (first 36 elements)
const ELEMENTS = [
  { n: 1,  sym: 'H',  name: 'Hydrogen',   cat: 'nonmetal',   period: 1, group: 1 },
  { n: 2,  sym: 'He', name: 'Helium',      cat: 'noble',      period: 1, group: 18 },
  { n: 3,  sym: 'Li', name: 'Lithium',     cat: 'alkali',     period: 2, group: 1 },
  { n: 4,  sym: 'Be', name: 'Beryllium',   cat: 'alkaline',   period: 2, group: 2 },
  { n: 5,  sym: 'B',  name: 'Boron',       cat: 'metalloid',  period: 2, group: 13 },
  { n: 6,  sym: 'C',  name: 'Carbon',      cat: 'nonmetal',   period: 2, group: 14 },
  { n: 7,  sym: 'N',  name: 'Nitrogen',    cat: 'nonmetal',   period: 2, group: 15 },
  { n: 8,  sym: 'O',  name: 'Oxygen',      cat: 'nonmetal',   period: 2, group: 16 },
  { n: 9,  sym: 'F',  name: 'Fluorine',    cat: 'halogen',    period: 2, group: 17 },
  { n: 10, sym: 'Ne', name: 'Neon',        cat: 'noble',      period: 2, group: 18 },
  { n: 11, sym: 'Na', name: 'Sodium',      cat: 'alkali',     period: 3, group: 1 },
  { n: 12, sym: 'Mg', name: 'Magnesium',   cat: 'alkaline',   period: 3, group: 2 },
  { n: 13, sym: 'Al', name: 'Aluminium',   cat: 'metal',      period: 3, group: 13 },
  { n: 14, sym: 'Si', name: 'Silicon',     cat: 'metalloid',  period: 3, group: 14 },
  { n: 15, sym: 'P',  name: 'Phosphorus',  cat: 'nonmetal',   period: 3, group: 15 },
  { n: 16, sym: 'S',  name: 'Sulfur',      cat: 'nonmetal',   period: 3, group: 16 },
  { n: 17, sym: 'Cl', name: 'Chlorine',    cat: 'halogen',    period: 3, group: 17 },
  { n: 18, sym: 'Ar', name: 'Argon',       cat: 'noble',      period: 3, group: 18 },
  { n: 19, sym: 'K',  name: 'Potassium',   cat: 'alkali',     period: 4, group: 1 },
  { n: 20, sym: 'Ca', name: 'Calcium',     cat: 'alkaline',   period: 4, group: 2 },
];

const CAT_COLORS: Record<string, string> = {
  alkali:    '#ef4444',
  alkaline:  '#f97316',
  noble:     '#8b5cf6',
  nonmetal:  '#22c55e',
  halogen:   '#06b6d4',
  metalloid: '#eab308',
  metal:     '#64748b',
};

const HINDI_NAMES: Record<string, string> = {
  Hydrogen: 'हाइड्रोजन', Helium: 'हीलियम', Lithium: 'लिथियम', Carbon: 'कार्बन',
  Nitrogen: 'नाइट्रोजन', Oxygen: 'ऑक्सीजन', Sodium: 'सोडियम', Chlorine: 'क्लोरीन',
  Calcium: 'कैल्शियम', Potassium: 'पोटैशियम', Fluorine: 'फ्लोरीन', Neon: 'नियॉन',
  Sulfur: 'सल्फर', Silicon: 'सिलिकॉन', Argon: 'आर्गन', Beryllium: 'बेरीलियम',
  Boron: 'बोरॉन', Phosphorus: 'फॉस्फोरस', Aluminium: 'एल्युमिनियम', Magnesium: 'मैग्नीशियम',
};

export const PeriodicTableSandbox: React.FC<Props> = ({ lang }) => {
  const [selectedElement, setSelectedElement] = useState<typeof ELEMENTS[0] | null>(null);

  const getName = (el: typeof ELEMENTS[0]) => {
    if (lang === 'hi' && HINDI_NAMES[el.name]) return HINDI_NAMES[el.name];
    return el.name;
  };

  return (
    <div className="sandbox-card">
      <div className="sandbox-header">
        <div className="sandbox-title">
          <Atom className="icon-sm text-emerald" />
          <h4>
            {lang === 'hi' ? 'आवर्त सारणी: इंटरेक्टिव तत्व खोजकर्ता'
              : lang === 'gu' ? 'આવર્ત કોષ્ટક: ઇન્ટરેક્ટિવ તત્વ શોધ'
              : lang === 'ta' ? 'ஆவர்த்தன அட்டவணை மாதிரி'
              : 'Interactive Periodic Table — Click an Element to Explore'}
          </h4>
        </div>
      </div>

      {/* Legend */}
      <div className="pt-legend">
        {Object.entries(CAT_COLORS).map(([cat, color]) => (
          <span key={cat} className="pt-legend-item" style={{ borderColor: color }}>
            <span className="pt-legend-dot" style={{ background: color }} />
            {cat}
          </span>
        ))}
      </div>

      {/* Element Grid */}
      <div className="pt-grid">
        {ELEMENTS.map((el) => (
          <button
            key={el.n}
            onClick={() => setSelectedElement(el)}
            className={`pt-element-btn ${selectedElement?.n === el.n ? 'pt-selected' : ''}`}
            style={{ borderColor: CAT_COLORS[el.cat] ?? '#64748b' }}
            title={getName(el)}
          >
            <span className="pt-atomic-num">{el.n}</span>
            <span className="pt-symbol">{el.sym}</span>
            <span className="pt-name-short">{el.sym}</span>
          </button>
        ))}
      </div>

      {/* Selected Element Details */}
      {selectedElement && (
        <div className="pt-detail-card" style={{ borderColor: CAT_COLORS[selectedElement.cat] }}>
          <div className="pt-detail-header">
            <span className="pt-detail-symbol" style={{ color: CAT_COLORS[selectedElement.cat] }}>
              {selectedElement.sym}
            </span>
            <div>
              <p className="pt-detail-name">{getName(selectedElement)}</p>
              <p className="pt-detail-en">{selectedElement.name}</p>
            </div>
          </div>
          <div className="pt-detail-grid">
            <div className="pt-detail-item">
              <span className="pt-detail-label">Atomic Number (Z)</span>
              <span className="pt-detail-val">{selectedElement.n}</span>
            </div>
            <div className="pt-detail-item">
              <span className="pt-detail-label">Group</span>
              <span className="pt-detail-val">{selectedElement.group}</span>
            </div>
            <div className="pt-detail-item">
              <span className="pt-detail-label">Period</span>
              <span className="pt-detail-val">{selectedElement.period}</span>
            </div>
            <div className="pt-detail-item">
              <span className="pt-detail-label">Category</span>
              <span className="pt-detail-val" style={{ color: CAT_COLORS[selectedElement.cat] }}>
                {selectedElement.cat}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
