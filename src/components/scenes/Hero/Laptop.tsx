import type { Dictionary } from '@/i18n/get-dictionary';
import { CODE_LINES } from './screenCode';

const WAVE_AREA =
  'M0 210 Q40 180 80 196 T160 160 T240 130 T320 96 T400 60 L400 300 L0 300 Z;M0 200 Q40 190 80 188 T160 152 T240 124 T320 92 T400 56 L400 300 L0 300 Z;M0 218 Q40 172 80 204 T160 168 T240 138 T320 100 T400 64 L400 300 L0 300 Z;M0 210 Q40 180 80 196 T160 160 T240 130 T320 96 T400 60 L400 300 L0 300 Z';
const WAVE_LINE =
  'M0 210 Q40 180 80 196 T160 160 T240 130 T320 96 T400 60;M0 200 Q40 190 80 188 T160 152 T240 124 T320 92 T400 56;M0 218 Q40 172 80 204 T160 168 T240 138 T320 100 T400 64;M0 210 Q40 180 80 196 T160 160 T240 130 T320 96 T400 60';

export const BULB_PATHS = [
  'M32 3v6M13 10l4 4M51 10l-4 4M6 26h6M58 26h-6',
  'M24 45c0-6-7-9-7-18a15 15 0 0 1 30 0c0 9-7 12-7 18z',
  'M28 44v-8q4-5 8 0v8',
  'M25 49h14M26 53h12M29 57h6',
];

export function Bulb({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 64 64" aria-hidden="true">
      <g className="rays"><path d={BULB_PATHS[0]} /></g>
      <path className="glass" d={BULB_PATHS[1]} />
      <path className="fil" d={BULB_PATHS[2]} />
      <path d={BULB_PATHS[3]} />
    </svg>
  );
}

/** The CSS laptop from the source site. It is the fallback when WebGL is off, and the zoom target at the end of the stage. */
export function Laptop({ hero }: { hero: Dictionary['hero'] }) {
  return (
    <div className="lid">
      <div className="lid-back" />
      <div className="cam"><span className="led" /></div>
      <div className="bezel">
        <div className="screen" data-on="false" data-mode="wave">
          <div className="screen-power">
            <div className="scr-bulb" aria-hidden="true"><Bulb /></div>
            <div className="scr scr-wave">
              <div className="scr-lbl top"><span>{hero.waveTop}</span><span className="g">LCP 0.9 s</span></div>
              <div className="grid" />
              <svg viewBox="0 0 400 300" preserveAspectRatio="none">
                <defs>
                  <linearGradient id="waveGlow" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#FF8A3D" stopOpacity=".4" />
                    <stop offset="100%" stopColor="#FF8A3D" stopOpacity="0" />
                  </linearGradient>
                  <filter id="glow">
                    <feGaussianBlur stdDeviation="2" result="b" />
                    <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
                  </filter>
                </defs>
                <path d={WAVE_AREA.split(';')[0]} fill="url(#waveGlow)" opacity=".6">
                  <animate attributeName="d" dur="4s" repeatCount="indefinite" values={WAVE_AREA} />
                </path>
                <path className="wave-line" pathLength={1} d={WAVE_LINE.split(';')[0]} stroke="#FF8A3D" strokeWidth="2.5" fill="none" filter="url(#glow)">
                  <animate attributeName="d" dur="4s" repeatCount="indefinite" values={WAVE_LINE} />
                </path>
                <circle cx="400" cy="60" r="4" fill="#FFD9BF" filter="url(#glow)">
                  <animate attributeName="r" dur="1.2s" repeatCount="indefinite" values="3;5;3" />
                </circle>
              </svg>
              <div className="scr-lbl bot"><span>{hero.waveBottomLeft}</span><span>{hero.waveBottomRight}</span></div>
            </div>

            <div className="scr scr-photo">
              {/* eslint-disable-next-line @next/next/no-img-element -- decorative image inside a CSS 3D transform */}
              <img src="/images/paulo-terno.webp" alt="" width={500} height={500} loading="lazy" decoding="async" />
              <div className="scr-lbl top"><span className="rec">REC</span><span className="g">paulo.cam</span></div>
              <div className="scr-lbl bot"><span>{hero.photoBottomLeft}</span><span>{hero.photoBottomRight}</span></div>
            </div>

            <div className="scr scr-code">
              <pre>
                {CODE_LINES.map((line, i) => (
                  <span key={i}>
                    {line.map(([text, cls], j) => (cls ? <span key={j} className={cls}>{text}</span> : text))}
                    {'\n'}
                  </span>
                ))}
              </pre>
            </div>

            <div className="scr scr-build"><pre /></div>
          </div>
          <div className="screen-fx" />
          <div className="screen-glare" />
        </div>
      </div>
      <div className="lid-chin"><b>PAULO</b></div>
    </div>
  );
}

export function LaptopBase() {
  return (
    <>
      <div className="deck"><div className="keys" /><div className="pad" /></div>
      <div className="lip"><i /></div>
    </>
  );
}
