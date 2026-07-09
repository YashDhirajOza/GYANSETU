import React, { useState } from 'react';
import { Microscope } from 'lucide-react';
import { LanguageCode } from '../../types';

interface Props { lang: LanguageCode; }

type CellView = 'animal' | 'plant';

interface Organelle {
  id: string;
  label: Record<LanguageCode, string>;
  description: Record<LanguageCode, string>;
  cx: number;
  cy: number;
  rx: number;
  ry: number;
  color: string;
  isPlantOnly?: boolean;
}

const ORGANELLES: Organelle[] = [
  {
    id: 'nucleus',
    label: { en: 'Nucleus', hi: 'केंद्रक', gu: 'કેન્દ્રક', ta: 'உட்கரு' },
    description: {
      en: 'The control centre of the cell. Contains DNA and controls cell activities.',
      hi: 'कोशिका का नियंत्रण केंद्र। इसमें DNA होता है और यह कोशिका की गतिविधियों को नियंत्रित करता है।',
      gu: 'કોષનું નિયંત્રણ કેન્દ્ર. DNA ધારણ કરે છે.',
      ta: 'செல்லின் கட்டுப்பாட்டு மையம். DNA கொண்டுள்ளது.',
    },
    cx: 200, cy: 130, rx: 40, ry: 30, color: '#818cf8',
  },
  {
    id: 'mitochondria',
    label: { en: 'Mitochondria', hi: 'माइटोकॉन्ड्रिया', gu: 'મિટોકૉન્ડ્રિયા', ta: 'மைட்டோகாண்ட்ரியா' },
    description: {
      en: 'The powerhouse of the cell. Produces ATP (energy) through cellular respiration.',
      hi: 'कोशिका का ऊर्जा केंद्र। कोशिकीय श्वसन द्वारा ATP (ऊर्जा) उत्पन्न करता है।',
      gu: 'કોષ ऊर्जानો સ્ત्रोत. ATP ઉત્પન્ન કરે છે.',
      ta: 'செல்லின் சக்தி நிலையம். ATP உற்பத்தி செய்கிறது.',
    },
    cx: 310, cy: 90, rx: 28, ry: 18, color: '#f97316',
  },
  {
    id: 'cell-membrane',
    label: { en: 'Cell Membrane', hi: 'कोशिका झिल्ली', gu: 'કોષ પટ', ta: 'செல் சவ்வு' },
    description: {
      en: 'A thin, flexible barrier that surrounds the cell. Controls what enters and exits.',
      hi: 'एक पतली, लचीली परत जो कोशिका को घेरती है। यह नियंत्रित करती है कि क्या अंदर और बाहर जाता है।',
      gu: 'પાતળો, મxible અવरोध. प्रवेश-निकास नियंत्रित करे.',
      ta: 'மெல்லிய சவ்வு. செல்லின் உள்ளே/வெளியே செல்வதை கட்டுப்படுத்துகிறது.',
    },
    cx: 220, cy: 180, rx: 180, ry: 140, color: '#38bdf8',
  },
  {
    id: 'vacuole',
    label: { en: 'Vacuole', hi: 'रिक्तिका', gu: 'રસધાની', ta: 'வெற்றிடம்' },
    description: {
      en: 'Stores water, nutrients, and waste. Large central vacuole in plant cells provides rigidity.',
      hi: 'जल, पोषक तत्व और अपशिष्ट का भंडारण करती है। पौधे की कोशिका में केंद्रीय रिक्तिका कठोरता प्रदान करती है।',
      gu: 'જળ, પોષક, કચरो સg्रह करे. वनस्पति कोशामा मोटो होय.',
      ta: 'தண்ணீர், ஊட்டம் சேமிக்கிறது.',
    },
    cx: 130, cy: 130, rx: 32, ry: 26, color: '#22c55e',
  },
  {
    id: 'er',
    label: { en: 'Endoplasmic Reticulum', hi: 'अंतः द्रव्यजालिका', gu: 'એન્ડોplasmik रेटिकुलम', ta: 'உட்புற வலை' },
    description: {
      en: 'A network of membranes. Rough ER has ribosomes (protein synthesis). Smooth ER processes lipids.',
      hi: 'झिल्लियों का एक नेटवर्क। खुरदरा ER राइबोसोम से युक्त होता है (प्रोटीन संश्लेषण)।',
      gu: 'ઝિल્લીઓنો जाल. प्रोटीन संश्लेषण.',
      ta: 'சவ்வு வலை. புரத தொகுப்பு.',
    },
    cx: 300, cy: 155, rx: 35, ry: 20, color: '#a78bfa',
  },
  {
    id: 'chloroplast',
    label: { en: 'Chloroplast', hi: 'हरित लवक', gu: 'ક્લોરોprast', ta: 'பச்சையம்' },
    description: {
      en: 'Found ONLY in plant cells. Contains chlorophyll. Performs photosynthesis to make food.',
      hi: 'केवल पौधे की कोशिका में पाया जाता है। क्लोरोफिल युक्त। प्रकाश संश्लेषण करता है।',
      gu: 'ફક્ત वनस्पति कोशामा. क्लोरोफिल धरावे.',
      ta: 'தாவர செல்களில் மட்டும். ஒளிச்சேர்க்கை செய்கிறது.',
    },
    cx: 100, cy: 70, rx: 30, ry: 20, color: '#4ade80',
    isPlantOnly: true,
  },
  {
    id: 'cell-wall',
    label: { en: 'Cell Wall', hi: 'कोशिका भित्ति', gu: 'કોષ ભીत', ta: 'செல் சுவர்' },
    description: {
      en: 'Found ONLY in plant cells. Made of cellulose. Provides rigidity and shape to the plant cell.',
      hi: 'केवल पौधे की कोशिका में पाई जाती है। सेल्यूलोज से बनी होती है।',
      gu: 'ફક्त वनस्पति कोशामा. सेलुलोजनी बनेली, कठोरता देव.',
      ta: 'தாவர செல்களில் மட்டும். செல்லுலோஸால் ஆனது.',
    },
    cx: 220, cy: 180, rx: 195, ry: 155, color: '#86efac',
    isPlantOnly: true,
  },
];

export const CellStructureSandbox: React.FC<Props> = ({ lang }) => {
  const [view, setView] = useState<CellView>('animal');
  const [activeOrganelle, setActiveOrganelle] = useState<Organelle | null>(null);

  const visibleOrganelles = ORGANELLES.filter((o) => view === 'plant' || !o.isPlantOnly);

  return (
    <div className="sandbox-card">
      <div className="sandbox-header">
        <div className="sandbox-title">
          <Microscope className="icon-sm text-purple" />
          <h4>
            {lang === 'hi' ? 'कोशिका संरचना इंटरेक्टिव माइक्रोस्कोप'
              : lang === 'gu' ? 'કોષ સંरचना ઇन्टरेक्टिव'
              : lang === 'ta' ? 'செல் அமைப்பு தொடர்பு நுண்ணோக்கி'
              : 'Interactive Cell Structure Microscope Lab'}
          </h4>
        </div>
        <div className="cell-toggle">
          <button onClick={() => setView('animal')} className={`mode-btn ${view === 'animal' ? 'mode-btn-active' : ''}`}>
            🐾 Animal Cell
          </button>
          <button onClick={() => setView('plant')} className={`mode-btn ${view === 'plant' ? 'mode-btn-active' : ''}`}>
            🌿 Plant Cell
          </button>
        </div>
      </div>

      <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap' }}>
        {/* Cell SVG Diagram */}
        <svg
          viewBox="0 0 440 300"
          style={{ flex: '1', minWidth: '260px', height: '220px', background: '#090e17', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.07)' }}
        >
          {visibleOrganelles.map((org) => (
            <ellipse
              key={org.id}
              cx={org.cx}
              cy={org.cy}
              rx={org.rx}
              ry={org.ry}
              fill={`${org.color}22`}
              stroke={activeOrganelle?.id === org.id ? org.color : `${org.color}88`}
              strokeWidth={activeOrganelle?.id === org.id ? 3 : 1.5}
              style={{ cursor: 'pointer', transition: 'stroke-width 0.2s' }}
              onClick={() => setActiveOrganelle(activeOrganelle?.id === org.id ? null : org)}
            />
          ))}
          {visibleOrganelles.map((org) => (
            <text
              key={`label-${org.id}`}
              x={org.cx}
              y={org.cy + 4}
              textAnchor="middle"
              fontSize="9"
              fill={org.color}
              style={{ pointerEvents: 'none', userSelect: 'none', fontWeight: 600 }}
            >
              {org.label[lang] ?? org.label.en}
            </text>
          ))}
        </svg>

        {/* Detail Panel */}
        <div style={{ flex: '1', minWidth: '200px' }}>
          {activeOrganelle ? (
            <div className="pt-detail-card" style={{ borderColor: activeOrganelle.color }}>
              <div className="pt-detail-header">
                <span style={{ fontSize: '1.4rem', color: activeOrganelle.color }}>◉</span>
                <div>
                  <p className="pt-detail-name">{activeOrganelle.label[lang] ?? activeOrganelle.label.en}</p>
                  <p className="pt-detail-en">{activeOrganelle.label.en}</p>
                </div>
              </div>
              <p style={{ fontSize: '0.92rem', color: '#cbd5e1', lineHeight: 1.6 }}>
                {activeOrganelle.description[lang] ?? activeOrganelle.description.en}
              </p>
              {activeOrganelle.isPlantOnly && (
                <span className="badge-progressing status-badge" style={{ marginTop: '0.6rem', display: 'inline-flex' }}>
                  🌿 Plant Cell Only
                </span>
              )}
            </div>
          ) : (
            <div className="pt-detail-card">
              <p style={{ color: '#64748b', fontSize: '0.95rem' }}>
                {lang === 'hi' ? '← किसी अंगक पर क्लिक करें उसकी जानकारी देखने के लिए'
                  : lang === 'gu' ? '← ઓर્ганेल पर क्लिक करो'
                  : '← Click an organelle in the diagram to learn about it'}
              </p>
            </div>
          )}
          <div className="substance-grid" style={{ marginTop: '1rem' }}>
            {visibleOrganelles.slice(0, 6).map((o) => (
              <button
                key={o.id}
                onClick={() => setActiveOrganelle(o)}
                className={`substance-btn ${activeOrganelle?.id === o.id ? 'substance-active' : ''}`}
                style={{ borderColor: o.color, fontSize: '0.78rem' }}
              >
                <span className="substance-dot" style={{ background: o.color }} />
                {o.label[lang] ?? o.label.en}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
