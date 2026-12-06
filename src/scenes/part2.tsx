import React from 'react';
import {Easing, interpolate} from 'remotion';
import {ANTON, Bg, Breathe, Cam, Cut, Shaker, TopShade, bob, clamp, ease, iv, pop, useScene} from '../components/common';
import {Caption} from '../components/Caption';
import {BigX, Drop, FlipCounter, HandLabel, PaperCard, Stamp} from '../components/widgets';

/* 0:31.9 – 0:43.6  Dr. Mahalanabis's choice — big realistic pose pair, then shrinks into the card scene */
export const S06: React.FC = () => {
  const {f} = useScene();
  const OFF = 230; // keeps his head below the caption
  const dissolve = iv(f, [46, 88], [0, 1], Easing.inOut(Easing.quad));
  const shrink = iv(f, [112, 150], [0, 1], Easing.inOut(Easing.cubic));
  const push = 1 + 0.06 * interpolate(f, [0, 112], [0, 1], clamp);
  const sc = (1 - 0.58 * shrink) * (shrink > 0 ? 1 : push);
  const ty = OFF * (1 - shrink);
  const enter = iv(f, [0, 8], [0, 1]);
  const docFade = iv(f, [232, 248], [1, 0]);
  const sway = Math.sin(f / 18) * 3;
  const cardL = iv(f, [100, 126], [-640, 0], ease);
  const cardR = iv(f, [112, 138], [700, 0], ease);
  const strike = iv(f, [140, 158], [0, 1]);
  const stampAt = 160;
  const outAt = 214;
  const pushOut = iv(f, [outAt, outAt + 22], [0, 1100], Easing.in(Easing.cubic));
  const handLeft = f < outAt ? iv(f, [186, outAt], [-1500, -430], ease) : -430 + pushOut;
  const glow = iv(f, [outAt + 22, outAt + 40], [0, 1]);
  const objs = [
    {id: 'C7', w: 215, left: 100, at: 252},
    {id: 'C8', w: 330, left: 360, at: 266},
    {id: 'C9', w: 400, left: 640, at: 280},
  ];
  return (
    <Shaker ats={[stampAt]} amp={20}>
      <Bg id="A1" from={1.0} to={1.08} px={16} />
      <div style={{position: 'absolute', left: 0, top: -15, width: 1080, height: 1935, transformOrigin: '50% 100%', transform: `translateY(${ty + sway}px) scale(${sc})`, opacity: enter * docFade, filter: 'drop-shadow(0 22px 28px rgba(0,0,0,0.35))'}}>
        <Cut id="PB2" w={1080} shadow={false} style={{left: 0, top: 0}} />
        <Cut id="PB1" w={1080} shadow={false} style={{left: 0, top: 0, opacity: 1 - dissolve}} />
      </div>
      {/* left card: do nothing */}
      <PaperCard rot={-3} style={{left: 50 + cardL, top: 640, width: 470, height: 400, opacity: 1 - 0.55 * strike}}>
        <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', fontFamily: ANTON, fontSize: 96, lineHeight: 1.02, color: '#1E2A5A', letterSpacing: 2}}>
          DO
          <br />
          NOTHING
        </div>
        <svg width="470" height="400" style={{position: 'absolute', left: 0, top: 0}}>
          <path d="M40 330 L430 70" stroke="#D3202C" strokeWidth="14" strokeLinecap="round" strokeDasharray="520" strokeDashoffset={520 * (1 - strike)} />
        </svg>
      </PaperCard>
      {/* right card: water + salt + sugar */}
      <PaperCard rot={3} style={{left: 560 + cardR, top: 640, width: 470, height: 400, boxShadow: `0 26px 44px rgba(0,0,0,0.5), 0 0 ${60 * glow}px ${10 * glow}px rgba(60,255,150,${0.85 * glow})`}}>
        <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', fontFamily: ANTON, fontSize: 82, lineHeight: 1.05, color: '#0F6B45', letterSpacing: 2, paddingBottom: 70}}>
          WATER
          <br />+ SALT
          <br />+ SUGAR
        </div>
      </PaperCard>
      <Stamp text="SECOND CLASS" at={stampAt} rot={-9} size={46} out={outAt} style={{left: 640, top: 985}} />
      {f >= 186 && f < outAt + 36 ? <Cut id="C6L" w={2194} style={{left: handLeft - 1094, top: 945}} /> : null}
      {objs.map((o) => {
        const s = pop(f, o.at, 10, 170);
        return f >= o.at ? <Cut key={o.id} id={o.id} w={o.w} style={{left: o.left, top: 1180 + (1 - s) * 400 + bob(f, 5, 0.07, o.at), opacity: iv(f, [o.at, o.at + 4], [0, 1])}} /> : null;
      })}
      {f >= 258 ? (
        <>
          <div style={{position: 'absolute', left: 320, top: 1230, fontFamily: ANTON, fontSize: 110, color: '#fff', textShadow: '0 4px 10px rgba(0,0,0,0.5)'}}>+</div>
          <div style={{position: 'absolute', left: 595, top: 1230, fontFamily: ANTON, fontSize: 110, color: '#fff', textShadow: '0 4px 10px rgba(0,0,0,0.5)', opacity: iv(f, [272, 278], [0, 1])}}>+</div>
        </>
      ) : null}
      <Caption
        beats={[
          {at: 0, l1: 'DR. MAHALANABIS', l2: 'THE BOLD CHOICE', color: 'gold'},
          {at: 78, l1: 'TWO CHOICES', l2: 'ONE DECISION', color: 'coral'},
          {at: 129, l1: 'DOCTORS CALLED IT', l2: 'SECOND CLASS', color: 'gold'},
          {at: 246, l1: 'WATER + SALT + SUGAR', l2: 'STRAIGHT BY MOUTH', color: 'mint'},
        ]}
      />
    </Shaker>
  );
};

/* 0:43.6 – 0:54.6  Why plain water fails */
export const S07: React.FC = () => {
  const {f} = useScene();
  const swap = iv(f, [96, 112], [0, 1]);
  const flash = interpolate(f, [94, 100, 118], [0, 0.55, 0], clamp);
  const gates = [260, 540, 820];
  const GY = 1244;
  const drops: React.ReactNode[] = [];
  for (let g = 0; g < 3; g++) {
    for (let k = 0; k < 3; k++) {
      const phase = ((((f - 120 - g * 13 - k * 19) % 62) + 62) % 62) / 62;
      const dir = g === 2 ? 1 : g === 0 ? -1 : k % 2 ? 1 : -1;
      let x = gates[g] + (k - 1) * 22;
      let y: number;
      let o = 1;
      if (phase < 0.55) {
        const p = phase / 0.55;
        y = 780 + (GY - 40 - 780) * p * p;
      } else {
        const p = (phase - 0.55) / 0.45;
        y = GY - 40 - Math.sin(p * Math.PI) * 120 + p * p * 260;
        x += dir * p * 330;
        o = 1 - p * 0.9;
      }
      if (f > 120) drops.push(<Drop key={`${g}-${k}`} x={x} y={y} s={1.1} o={o} />);
    }
  }
  return (
    <>
      <Bg id="B6" from={1.0} to={1.12} dur={112} />
      <div style={{opacity: swap}}>
        <Bg id="B7" from={1.0} to={1.08} />
      </div>
      <TopShade strength={0.6} />
      {gates.map((gx, i) => {
        const pulse = 0.65 + 0.35 * Math.sin(f * 0.25 + i);
        return f > 110 ? (
          <div key={i} style={{position: 'absolute', left: gx - 90, top: GY - 90, width: 180, height: 180, borderRadius: '50%', background: `radial-gradient(circle, rgba(120,255,60,${0.55 * pulse}) 0%, rgba(120,255,60,0) 70%)`}} />
        ) : null;
      })}
      {drops}
      {gates.map((gx, i) => (f > 150 + i * 10 ? <BigX key={i} at={150 + i * 10} size={120} style={{left: gx - 60, top: GY - 200}} /> : null))}
      <HandLabel text="SALT GATES BLOCKED!" at={190} size={74} rot={-3} top={1500} />
      <div style={{position: 'absolute', inset: 0, background: '#fff', opacity: flash}} />
      <Caption
        beats={[
          {at: 0, l1: 'PLAIN WATER FAILS', l2: 'TOXIN BLOCKS SALT', color: 'coral'},
          {at: 84, l1: 'SALT CAN\'T ENTER', l2: 'GATES BLOCKED', color: 'coral'},
          {at: 183, l1: 'NO SALT, NO WATER', l2: 'FLUSHED OUT', color: 'cyan'},
          {at: 273, l1: 'BUT ONE DOOR', l2: 'STAYS OPEN', color: 'gold'},
        ]}
      />
    </>
  );
};

/* 0:54.6 – 1:04.8  The secret bypass */
export const S08: React.FC = () => {
  const {f} = useScene();
  const GX = 545;
  const GY = 1300;
  const arrive = 96;
  const kp = ease(interpolate(f, [18, arrive], [0, 1], clamp));
  const keyW = 520;
  const keyH = (keyW * 589) / 681;
  const kx = GX - 30 + (1 - kp) * 520;
  const ky = GY - keyH + 55 - (1 - kp) * 1100;
  const rot = (1 - kp) * 24 + (f > arrive ? Math.sin((f - arrive) * 0.9) * 4 * Math.exp(-(f - arrive) / 10) : 0);
  const burst = interpolate(f, [arrive, arrive + 24], [0, 1], clamp);
  const flow = f > arrive + 6;
  const parts: React.ReactNode[] = [];
  if (flow) {
    for (let k = 0; k < 8; k++) {
      const phase = ((((f - arrive - k * 7) % 56) + 56) % 56) / 56;
      const y = 800 + (1560 - 800) * phase;
      const x = GX + Math.sin(phase * 6 + k) * 40 + (phase > 0.5 ? (k - 4) * (phase - 0.5) * 60 : 0);
      const o = phase < 0.1 ? phase * 10 : phase > 0.85 ? (1 - phase) * 6.6 : 1;
      parts.push(<Drop key={`d${k}`} x={x} y={y} s={1.05} o={o} />);
      if (k % 2 === 0) {
        parts.push(
          <div key={`n${k}`} style={{position: 'absolute', left: x - 70, top: y - 20, width: 34, height: 34, borderRadius: '50%', opacity: o, background: 'radial-gradient(circle at 35% 30%, #fff, #C9D2E8 60%, #8A97B8)', fontFamily: ANTON, fontSize: 18, lineHeight: '34px', textAlign: 'center', color: '#234'}}>Na</div>,
          <div key={`g${k}`} style={{position: 'absolute', left: x + 38, top: y - 18, width: 34, height: 34, borderRadius: '50%', opacity: o, background: 'radial-gradient(circle at 35% 30%, #FFE9A8, #FFA726 65%, #E07800)', fontFamily: ANTON, fontSize: 20, lineHeight: '34px', textAlign: 'center', color: '#5a2d00'}}>G</div>,
        );
      }
    }
  }
  return (
    <>
      <Bg id="B8" from={1.0} to={1.1} />
      <TopShade strength={0.6} />
      <div style={{position: 'absolute', left: GX - 260, top: GY - 260, width: 520, height: 520, borderRadius: '50%', background: `radial-gradient(circle, rgba(255,215,90,${0.75 * burst}) 0%, rgba(255,190,60,0) 68%)`, transform: `scale(${0.6 + 0.6 * burst})`}} />
      {parts}
      <Cut id="C16" w={keyW} shadow style={{left: kx, top: ky, transform: `rotate(${rot}deg)`, filter: 'drop-shadow(0 0 22px rgba(255,210,90,0.8)) drop-shadow(0 16px 24px rgba(0,0,0,0.5))'}} />
      <HandLabel text="GLUCOSE + SODIUM" at={50} size={78} rot={-3} top={640} />
      <Caption l1="SUGAR + SALT" l2="THE SECRET KEY" color="gold" />
    </>
  );
};

/* 1:04.8 – 1:15.4  Oral saline in the camp */
export const S09: React.FC = () => {
  const {f} = useScene();
  const rise = iv(f, [4, 30], [0, 1], ease);
  const dissolve = iv(f, [100, 146], [0, 1], Easing.inOut(Easing.quad));
  return (
    <>
      <Bg id="B2" from={1.0} to={1.12} filter="blur(7px) brightness(0.55) saturate(0.9)" />
      <TopShade strength={0.6} />
      <Cam to={1.08} pan={-16}>
        <div style={{position: 'absolute', left: 0, top: -15 + (1 - rise) * 700, width: 1080, height: 1935, opacity: rise, transform: `translateY(${Math.sin(f / 18) * 4}px)`, filter: 'drop-shadow(0 22px 28px rgba(0,0,0,0.4))'}}>
          <Cut id="PC2" w={1080} shadow={false} style={{left: 0, top: 0}} />
          <Cut id="PC1" w={1080} shadow={false} style={{left: 0, top: 0, opacity: 1 - dissolve}} />
        </div>
        <HandLabel text={'"ORAL SALINE"'} at={204} size={60} rot={-4} top={530} dx={250} />
      </Cam>
      <Caption
        beats={[
          {at: 0, l1: 'SEVERE CASES: IV', l2: 'THE REST: BY MOUTH', color: 'coral'},
          {at: 78, l1: 'PARENTS TAUGHT', l2: 'TO FEED THEM', color: 'mint'},
          {at: 204, l1: 'GIVEN BY FAMILY', l2: '"ORAL SALINE"', color: 'mint'},
        ]}
      />
    </>
  );
};

/* 1:15.4 – 1:26.2  The miracle result */
export const S10: React.FC = () => {
  const {f} = useScene();
  const tealP = iv(f, [18, 60], [0, 1], Easing.inOut(Easing.cubic));
  const barPct = interpolate(f, [120, 240], [30, 3.6], {...clamp, easing: Easing.inOut(Easing.cubic)});
  const barH = Math.max(18, barPct * 17);
  const lbl = `${barPct.toFixed(1)}%`;
  const done = f >= 240;
  const pulse = done ? 1 + 0.05 * Math.sin((f - 240) * 0.35) : 1;
  return (
    <>
      <Bg id="A2" from={1.0} to={1.08} px={-16} />
      <div style={{position: 'absolute', inset: 0, clipPath: `polygon(0 ${100 - 52 * tealP}%, 100% ${100 - 62 * tealP}%, 100% 100%, 0 100%)`}}>
        <Bg id="A3" from={1.0} to={1.08} />
      </div>
      <div style={{position: 'absolute', left: 0, top: 600, width: 1080, display: 'flex', justifyContent: 'center'}}>
        <FlipCounter value={3703} from={14} to={110} start={0} digitW={112} digitH={156} style={{position: 'relative'}} />
      </div>
      <div style={{position: 'absolute', left: 0, top: 830, width: 1080, textAlign: 'center', fontFamily: ANTON, fontSize: 72, letterSpacing: 8, color: '#fff', textShadow: '0 4px 12px rgba(0,0,0,0.5)', opacity: iv(f, [60, 72], [0, 1])}}>PATIENTS</div>
      {/* bar */}
      <div style={{position: 'absolute', left: 350, top: 1700 - barH, width: 380, height: barH, borderRadius: '14px 14px 0 0', background: done ? 'linear-gradient(180deg,#52F0B5,#12A56E)' : 'linear-gradient(180deg,#FF6A73,#B5121F)', boxShadow: '0 20px 30px rgba(0,0,0,0.4)', opacity: iv(f, [96, 110], [0, 1])}} />
      <div style={{position: 'absolute', left: 350, width: 380, textAlign: 'center', top: 1700 - barH - 150, fontFamily: ANTON, fontSize: 130, color: '#fff', textShadow: '0 6px 14px rgba(0,0,0,0.55)', transform: `scale(${pulse})`, opacity: iv(f, [96, 110], [0, 1])}}>{lbl}</div>
      <div style={{position: 'absolute', left: 300, width: 480, top: 1716, textAlign: 'center', fontFamily: ANTON, fontSize: 48, letterSpacing: 6, color: '#fff', opacity: iv(f, [96, 110], [0, 1])}}>DEATHS</div>
      <Caption l1="DEATH RATE DROPPED" l2="30% → 3.6%" color="cyan" />
    </>
  );
};
