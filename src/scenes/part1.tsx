import React from 'react';
import {Easing, Img, interpolate, staticFile} from 'remotion';
import {Bg, Cam, Cut, Shaker, TopShade, bob, clamp, ease, iv, pop, useScene, ANTON, HAND} from '../components/common';
import {Caption} from '../components/Caption';
import {Clock, FlipCounter, PaperCard, Person, Stamp} from '../components/widgets';

/* 0:00 – 0:05.2  HOOK: not in a lab, in a camp */
export const S01: React.FC = () => {
  const {f} = useScene();
  const t0 = 58;
  const t1 = 86;
  const edge = iv(f, [t0, t1], [-80, 2040], Easing.inOut(Easing.cubic));
  const pts: string[] = [];
  for (let i = 0; i <= 18; i++) {
    const x = i * 60;
    const jag = ((i * 37) % 5) * 16 - 32;
    pts.push(`${x}px ${edge + jag}px`);
  }
  const poly = `polygon(0px 0px, 1080px 0px, ${pts.reverse().join(', ')})`;
  const flash = interpolate(f, [t0, t0 + 2, t0 + 9], [0, 0.85, 0], clamp);
  const crowd = pop(f, 96, 13, 120);
  return (
    <Shaker ats={[t0]} amp={18}>
      <Bg id="B1" from={1.0} to={1.12} dur={t1} />
      <div style={{position: 'absolute', inset: 0, clipPath: poly}}>
        <Bg id="B2" from={1.12} to={1.03} dur={100} style={{}} />
      </div>
      {f > t0 && f < t1 + 6 ? (
        <Img
          src={staticFile('img/B10.jpg')}
          style={{
            position: 'absolute',
            left: -220,
            top: edge - 384,
            width: 1520,
            mixBlendMode: 'screen',
            opacity: 0.95,
          }}
        />
      ) : null}
      <TopShade strength={0.6} />
      <Cut
        id="C22"
        w={1020}
        outline
        style={{left: 30, bottom: 70 - (1 - crowd) * 700, opacity: interpolate(f, [96, 102], [0, 1], clamp)}}
      />
      <div style={{position: 'absolute', inset: 0, background: '#fff', opacity: flash}} />
      <Caption l1="GREATEST DISCOVERY" l2="IN A REFUGEE CAMP" color="gold" t1={5} t2={22} />
    </Shaker>
  );
};

/* 0:05.2 – 0:10.4  Already in your home */
export const S02: React.FC = () => {
  const {f} = useScene();
  const rise = iv(f, [8, 34], [900, 0], ease);
  const glow = 0.55 + 0.25 * Math.sin(f * 0.18);
  const ring = interpolate((f - 20) % 46, [0, 46], [0.6, 1.9]);
  const ringO = interpolate((f - 20) % 46, [0, 46], [0.6, 0]);
  return (
    <>
      <Bg id="A1" from={1.0} to={1.08} px={-18} />
      <PaperCard
        rot={-2}
        style={{left: 70, top: 980, width: 940, height: 640, opacity: iv(f, [0, 12], [0, 1])}}
      >
        {Array.from({length: 9}).map((_, i) => (
          <div key={i} style={{position: 'absolute', left: 0, right: 0, top: 110 + i * 62, height: 2, background: 'rgba(60,90,160,0.28)'}} />
        ))}
        <div style={{position: 'absolute', left: 92, top: 0, bottom: 0, width: 3, background: 'rgba(200,60,60,0.35)'}} />
        <div style={{position: 'absolute', left: 610, top: 18, fontFamily: HAND, fontSize: 66, color: 'rgba(43,43,107,0.6)', lineHeight: 1}}>ORS sachet</div>
      </PaperCard>
      <div
        style={{
          position: 'absolute',
          left: 540 - 330,
          top: 1010,
          width: 660,
          height: 660,
          borderRadius: '50%',
          background: `radial-gradient(circle, rgba(255,245,190,${glow}) 0%, rgba(255,210,90,0.25) 45%, rgba(255,210,90,0) 70%)`,
          opacity: iv(f, [20, 40], [0, 1]),
        }}
      />
      {f > 20 ? (
        <div
          style={{
            position: 'absolute',
            left: 540 - 190,
            top: 1090,
            width: 380,
            height: 380,
            borderRadius: '50%',
            border: '8px solid rgba(255,255,255,0.9)',
            transform: `scale(${ring})`,
            opacity: ringO,
          }}
        />
      ) : null}
      <Cut id="C1" h={1180} style={{left: 540 - 201, bottom: -60 - rise + bob(f, 6, 0.08)}} />
      <Caption l1="PROBABLY RIGHT NOW" l2="IN YOUR HOME" color="coral" t1={6} t2={20} />
    </>
  );
};

/* 0:10.4 – 0:16.4  1971 Bongaon camp & cholera */
export const S03: React.FC = () => {
  const {f} = useScene();
  const reveal = iv(f, [50, 120], [1080, 330], Easing.inOut(Easing.cubic));
  const pinS = pop(f, 66, 9, 170);
  const pulse = (k: number) => {
    const t = ((f - 80 - k * 20) % 60 + 60) % 60;
    return {r: interpolate(t, [0, 60], [14, 150]), o: interpolate(t, [0, 60], [0.8, 0])};
  };
  const BX = 470;
  const BY = 1190;
  const dash = -f * 2.4;
  return (
    <>
      <Bg id="B3" from={1.0} to={1.1} />
      <TopShade strength={0.62} />
      {/* flip calendar */}
      <PaperCard style={{left: 600, top: 590, width: 400, height: 230, padding: 0, opacity: iv(f, [0, 10], [0, 1])}} rot={3}>
        <div style={{position: 'absolute', top: 0, left: 0, right: 0, height: 52, background: '#C4121F', borderRadius: '16px 16px 0 0'}} />
        {[90, 310].map((x) => (
          <div key={x} style={{position: 'absolute', top: -16, left: x - 40, width: 22, height: 46, borderRadius: 11, background: '#333'}} />
        ))}
        <FlipCounter value={1971} from={4} to={44} start={1940} commas={false} digitW={78} digitH={110} blue={false} style={{left: 24, top: 80, padding: 8, borderRadius: 14, boxShadow: 'none', background: 'transparent'}} />
      </PaperCard>
      {/* migration arrows */}
      <svg width="1080" height="1920" style={{position: 'absolute', left: 0, top: 0}}>
        <defs>
          <clipPath id="reveal">
            <rect x={reveal} y="0" width={1080 - reveal + 40} height="1920" />
          </clipPath>
        </defs>
        <g clipPath="url(#reveal)" fill="none" stroke="#C4121F" strokeWidth="11" strokeLinecap="round" strokeDasharray="26 16" strokeDashoffset={dash}>
          <path d="M900 1380 C 780 1380, 640 1330, 520 1215" />
          <path d="M880 1130 C 780 1130, 640 1150, 530 1180" />
          <path d="M960 1260 C 800 1300, 650 1290, 540 1205" />
        </g>
      </svg>
      {[0, 1, 2].map((k) => {
        const p = pulse(k);
        return f > 78 ? (
          <div key={k} style={{position: 'absolute', left: BX - p.r, top: BY - p.r, width: p.r * 2, height: p.r * 2, borderRadius: '50%', border: '6px solid #E5172A', opacity: p.o}} />
        ) : null;
      })}
      <div style={{position: 'absolute', left: BX - 34, top: BY - 112, transform: `scale(${pinS})`, transformOrigin: '50% 100%'}}>
        <svg width="68" height="112" viewBox="0 0 68 112">
          <path d="M34 4 C14 4 4 20 4 34 C4 58 34 106 34 106 C34 106 64 58 64 34 C64 20 54 4 34 4Z" fill="#E5172A" stroke="#fff" strokeWidth="5" />
          <circle cx="34" cy="34" r="12" fill="#fff" />
        </svg>
      </div>
      <PaperCard style={{left: BX - 140, top: BY + 26, padding: '6px 22px', opacity: iv(f, [70, 78], [0, 1])}} rot={-3}>
        <div style={{fontFamily: ANTON, fontSize: 52, letterSpacing: 3, color: '#B50F1D'}}>BONGAON</div>
      </PaperCard>
      <Caption l1="1971: BONGAON" l2="CHOLERA OUTBREAK" color="coral" />
    </>
  );
};

/* 0:16.4 – 0:23.6  Rapid dehydration & shock — real body -> cyan scan-line -> X-ray with draining water */
export const S04: React.FC = () => {
  const {f} = useScene();
  const OFF = 340; // push the figure down so the caption never covers the face
  const H = 1935;
  const scanY = iv(f, [22, 150], [300, 1930], Easing.inOut(Easing.cubic));
  const scanning = f >= 22;
  const level = iv(f, [70, 190], [1, 0.07], Easing.inOut(Easing.quad));
  const waterTop = 1650 - level * 950;
  const scanO = interpolate(f, [150, 162], [1, 0], clamp);
  const shock = f > 165;
  const pulse = shock ? 0.5 + 0.5 * Math.sin((f - 165) * 0.55) : 0;
  const txtS = pop(f, 166, 8, 200);
  const enter = iv(f, [0, 10], [0, 1]);
  const mask = `url(${staticFile('img/PA2.png')})`;
  return (
    <>
      <Bg id="A4" from={1.0} to={1.08} px={14} />
      <div style={{position: 'absolute', inset: 0, background: `radial-gradient(ellipse at 50% 55%, rgba(255,30,50,${0.22 * pulse}) 0%, rgba(255,30,50,0) 65%)`}} />
      <Cam to={1.08} pan={-12}>
        <div style={{position: 'absolute', left: 0, top: -15 + OFF, width: 1080, height: H, opacity: enter, filter: 'drop-shadow(0 22px 28px rgba(0,0,0,0.4))'}}>
          <Cut id="PA1" w={1080} shadow={false} style={{left: 0, top: 0}} />
          {scanning ? (
            <div style={{position: 'absolute', inset: 0, clipPath: `inset(0px 0px ${Math.max(0, H - scanY)}px 0px)`}}>
              <Cut id="PA2" w={1080} shadow={false} style={{left: 0, top: 0}} />
              <div style={{position: 'absolute', left: 0, top: waterTop, width: 1080, height: Math.max(0, 1700 - waterTop), overflow: 'hidden', borderTop: '4px solid rgba(200,245,255,0.95)'}}>
                <div
                  style={{
                    position: 'absolute',
                    left: 0,
                    top: -waterTop - 4,
                    width: 1080,
                    height: H,
                    WebkitMaskImage: mask,
                    maskImage: mask,
                    WebkitMaskSize: '1080px 1935px',
                    maskSize: '1080px 1935px',
                    background: 'linear-gradient(180deg, rgba(120,215,255,0.75), rgba(20,110,235,0.75))',
                  }}
                />
              </div>
            </div>
          ) : null}
          {scanning ? (
            <div
              style={{
                position: 'absolute',
                left: 0,
                top: scanY - 4,
                width: 1080,
                height: 8,
                opacity: scanO,
                background: 'linear-gradient(90deg, rgba(92,225,230,0) 0%, #8CF6FF 18%, #FFFFFF 50%, #8CF6FF 82%, rgba(92,225,230,0) 100%)',
                boxShadow: '0 0 34px 12px rgba(92,225,230,0.85), 0 -70px 90px 10px rgba(92,225,230,0.28)',
              }}
            />
          ) : null}
        </div>
      </Cam>
      <Clock size={210} speed={16} style={{left: 810, top: 520, opacity: iv(f, [14, 26], [0, 1])}} />
      <div style={{position: 'absolute', left: 790, top: 742, width: 250, textAlign: 'center', fontFamily: ANTON, fontSize: 58, letterSpacing: 6, color: '#fff', textShadow: '0 4px 10px rgba(0,0,0,0.6)', opacity: iv(f, [20, 30], [0, 1])}}>
        HOURS
      </div>
      {shock ? (
        <div
          style={{
            position: 'absolute',
            left: 50,
            top: 1500,
            fontFamily: ANTON,
            fontSize: 170,
            letterSpacing: 6,
            color: '#FF2B3D',
            transform: `scale(${0.5 + 0.5 * txtS + 0.06 * pulse}) rotate(-4deg)`,
            transformOrigin: 'left center',
            textShadow: `0 0 ${20 + 30 * pulse}px rgba(255,40,60,0.9), 0 6px 0 rgba(0,0,0,0.35)`,
          }}
        >
          "SHOCK"
        </div>
      ) : null}
      <Caption l1="WITHIN HOURS" l2="SEVERE DEHYDRATION" color="cyan" />
    </>
  );
};

/* 0:23.6 – 0:31.9  IV saline shortage, 3 in 10 dying */
export const S05: React.FC = () => {
  const {f} = useScene();
  const STRIPS = 10;
  const sw = 1080 / STRIPS;
  const startAt = (i: number) => 14 + i * 7;
  const left = Math.max(2, 24 - Math.floor(Math.max(0, f - 14) / 3.2));
  const split = 124;
  const people = Array.from({length: 10});
  return (
    <>
      {f < split + 6 ? (
        <>
          <Bg id="B4" from={1.0} to={1.08} dur={split} />
          {Array.from({length: STRIPS}).map((_, i) => (
            <div key={i} style={{position: 'absolute', left: i * sw, top: 0, width: sw, height: 1920, overflow: 'hidden', opacity: iv(f, [startAt(i), startAt(i) + 4], [0, 1])}}>
              <div style={{position: 'absolute', left: -i * sw, top: 0, width: 1080, height: 1920}}>
                <Bg id="B5" from={1.0} to={1.08} dur={split} />
              </div>
            </div>
          ))}
          <TopShade strength={0.7} />
          <PaperCard rot={-3} style={{left: 90, top: 1560, padding: '10px 30px', opacity: iv(f, [8, 16], [0, 1])}}>
            <div style={{fontFamily: ANTON, fontSize: 40, letterSpacing: 3, color: '#444'}}>SALINE BOTTLES LEFT</div>
            <div style={{fontFamily: ANTON, fontSize: 120, lineHeight: 1, color: left <= 4 ? '#D3202C' : '#222'}}>{left}</div>
          </PaperCard>
        </>
      ) : (
        <>
          <Bg id="A4" from={1.0} to={1.08} dur={190} />
          {people.map((_, i) => {
            const bad = i >= 7;
            const p = pop(f, split + 8 + i * 3, 11, 150);
            const turn = bad ? iv(f, [split + 62 + (i - 7) * 14, split + 70 + (i - 7) * 14], [0, 1]) : 0;
            const w = 92;
            return (
              <div key={i} style={{position: 'absolute', left: 54 + i * 100, top: 800 + (1 - p) * 120, opacity: p, transform: `scale(${0.7 + 0.3 * p})`}}>
                <Person w={w} fill={turn > 0.5 ? '#8F1D2C' : '#CFE6FF'} stroke={turn > 0.5 ? '#fff' : undefined} />
              </div>
            );
          })}
          <div style={{position: 'absolute', left: 0, width: '100%', top: 1160, textAlign: 'center', fontFamily: ANTON, fontSize: 220, color: '#FF4B55', textShadow: '0 0 36px rgba(255,75,85,0.7), 0 8px 0 rgba(0,0,0,0.3)', opacity: iv(f, [split + 100, split + 110], [0, 1]), transform: `scale(${0.7 + 0.3 * pop(f, split + 100, 9, 180)})`}}>
            30%
          </div>
          <div style={{position: 'absolute', left: 0, width: '100%', top: 1450, textAlign: 'center', fontFamily: ANTON, fontSize: 70, letterSpacing: 6, color: '#fff', opacity: iv(f, [split + 108, split + 118], [0, 1])}}>
            3 OUT OF 10 PATIENTS
          </div>
        </>
      )}
      <Caption l1="SALINE RAN OUT" l2="3 IN 10 DIED" color="coral" />
    </>
  );
};
