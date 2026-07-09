import React, { useState } from 'react';
import { Play, Pause, RotateCcw, Sliders } from 'lucide-react';
import { LanguageCode } from '../../types';

interface SandboxProps {
  lang: LanguageCode;
}

export const NewtonSecondLawSandbox: React.FC<SandboxProps> = ({ lang }) => {
  const [mass, setMass] = useState<number>(4); // kg
  const [force, setForce] = useState<number>(20); // N
  const [isRunning, setIsRunning] = useState<boolean>(false);
  const [position, setPosition] = useState<number>(20); // px

  const acceleration = Number((force / mass).toFixed(2)); // a = F / m

  React.useEffect(() => {
    let animationFrame: number;
    if (isRunning) {
      const startTime = performance.now();
      const initialPos = position;

      const animate = (time: number) => {
        const elapsedSec = (time - startTime) / 1000;
        // s = u*t + 0.5*a*t^2 scaled for visual viewport
        const newPos = initialPos + 0.5 * acceleration * elapsedSec * elapsedSec * 35;
        if (newPos > 460) {
          setIsRunning(false);
          setPosition(460);
        } else {
          setPosition(newPos);
          animationFrame = requestAnimationFrame(animate);
        }
      };
      animationFrame = requestAnimationFrame(animate);
    }
    return () => cancelAnimationFrame(animationFrame);
  }, [isRunning, acceleration]);

  const resetSim = () => {
    setIsRunning(false);
    setPosition(20);
  };

  const labels = {
    title: {
      en: 'Interactive Newton\'s Second Law Physics Sandbox',
      hi: 'न्यूटन का गति का दूसरा नियम: इंटरैक्टिव सिमुलेशन',
      gu: 'ન્યૂટનનો બીજો નિયમ: ઇન્ટરેક્ટિવ પ્રયોગશાળા',
      ta: 'நியூட்டனின் இரண்டாம் விதி இயற்பியல் மாதிரி',
    },
    massLbl: {
      en: 'Cart Mass (m)',
      hi: 'गाड़ी का द्रव्यमान (m)',
      gu: 'ગાડીનું દળ (m)',
      ta: 'வண்டியின் நிறை (m)',
    },
    forceLbl: {
      en: 'Applied Force (F)',
      hi: 'लगाया गया बल (F)',
      gu: 'લગાવેલ બળ (F)',
      ta: 'செலுத்தப்பட்ட விசை (F)',
    },
    accelLbl: {
      en: 'Resultant Acceleration (a = F/m)',
      hi: 'परिणामी त्वरण (a = F/m)',
      gu: 'પરિણામી પ્રવેગ (a = F/m)',
      ta: 'முடுக்கம் (a = F/m)',
    },
  };

  const l = (key: keyof typeof labels) => labels[key][lang] || labels[key].en;

  return (
    <div className="sandbox-card">
      <div className="sandbox-header">
        <div className="sandbox-title">
          <Sliders className="icon-sm text-cyan" />
          <h4>{l('title')}</h4>
        </div>
        <div className="sandbox-controls">
          <button
            onClick={() => setIsRunning(!isRunning)}
            className="sim-btn sim-btn-primary"
          >
            {isRunning ? <Pause className="icon-xs" /> : <Play className="icon-xs" />}
            <span>{isRunning ? 'Pause' : 'Apply Force'}</span>
          </button>
          <button onClick={resetSim} className="sim-btn sim-btn-secondary">
            <RotateCcw className="icon-xs" />
            <span>Reset Track</span>
          </button>
        </div>
      </div>

      <div className="simulation-viewport">
        {/* Track / Floor */}
        <div className="sim-track">
          <div className="track-markings">
            <span>0m</span>
            <span>2m</span>
            <span>4m</span>
            <span>6m</span>
            <span>8m</span>
            <span>10m</span>
          </div>
        </div>

        {/* Animated Cart */}
        <div
          className="animated-cart"
          style={{
            transform: `translateX(${position}px)`,
            width: `${55 + mass * 5}px`,
            height: `${45 + mass * 3}px`,
          }}
        >
          <div className="cart-body">
            <span className="cart-mass-tag">{mass} kg</span>
          </div>
          <div className="cart-wheels">
            <div className="wheel" />
            <div className="wheel" />
          </div>

          {/* Applied Force Vector Arrow */}
          <div className="force-vector" style={{ width: `${force * 3}px` }}>
            <span className="vector-label">F = {force} N</span>
          </div>
        </div>
      </div>

      <div className="sandbox-sliders">
        <div className="slider-item">
          <label className="slider-label">
            <span>{l('massLbl')}</span>
            <span className="slider-val">{mass} kg</span>
          </label>
          <input
            type="range"
            min="1"
            max="15"
            step="1"
            value={mass}
            onChange={(e) => {
              setMass(Number(e.target.value));
              resetSim();
            }}
            className="custom-range range-cyan"
          />
        </div>

        <div className="slider-item">
          <label className="slider-label">
            <span>{l('forceLbl')}</span>
            <span className="slider-val">{force} N</span>
          </label>
          <input
            type="range"
            min="5"
            max="60"
            step="5"
            value={force}
            onChange={(e) => {
              setForce(Number(e.target.value));
              resetSim();
            }}
            className="custom-range range-emerald"
          />
        </div>

        <div className="accel-display">
          <span className="accel-title">{l('accelLbl')}</span>
          <div className="accel-value">
            <span className="number">{acceleration}</span>
            <span className="unit">m/s²</span>
          </div>
        </div>
      </div>
    </div>
  );
};
