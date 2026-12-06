import React from 'react';
import {Easing, interpolate} from 'remotion';
import {ANTON, Bg, Breathe, Cam, Cut, Shaker, TopShade, bob, clamp, ease, iv, pop, useScene} from '../components/common';
import {Caption} from '../components/Caption';
import {Balance, BigX, PaperCard, Stamp, Tick} from '../components/widgets';

/* 1:26.2 – 1:37.5  Cola, juice & nimbu-pani are NOT ORS */
export const S11: React.FC = () => {
  const {f} = useScene();
  const items = [
    {id: 'C10', h: 430, left: 140, at: 18},
    {id: 'C11', h: 360, left: 430, at: 32},
    {id: 'C12', h: 390, left: 700, at: 46},
  ];
  const SHELF = 1560;
  const pile = pop(f, 56, 9, 120);
  const xAt = 104;
  return (
    <Shaker ats={[xAt]} amp={22}>
      <Bg id="A2" from={1.0} to={1.07} />
      <Cam to={1.06}>
      <div style={{position: 'absolute', left: 60, top: SHELF, width: 960, height: 36, borderRadius: 6, background: 'linear-gradient(180deg,#B07A45,#6F4521)', boxShadow: '0 22px 30px rgba(0,0,0,0.5)', opacity: iv(f, [8, 18], [0, 1])}} />
      <Breathe>
      {items.map((it) => {
        const s = iv(f, [it.at, it.at + 22], [900, 0], ease);
        return f >= it.at ? <Cut key={it.id} id={it.id} h={it.h} style={{left: it.left + s, top: SHELF - it.h + 8}} /> : null;
      })}
      <Cut id="C13" w={560} style={{left: 260, top: 560, transformOrigin: '50% 100%', transform: `scaleY(${0.15 + 0.85 * pile})`, opacity: iv(f, [56, 62], [0, 1])}} />
      </Breathe>
      <PaperCard rot={-5} style={{left: 40, top: 700, padding: '8px 26px', opacity: iv(f, [66, 74], [0, 1])}}>
        <div style={{fontFamily: ANTON, fontSize: 58, letterSpacing: 3, color: '#C4121F'}}>HIGH SUGAR ▲</div>
      </PaperCard>
      <PaperCard rot={4} style={{left: 650, top: 900, padding: '8px 26px', opacity: iv(f, [80, 88], [0, 1])}}>
        <div style={{fontFamily: ANTON, fontSize: 58, letterSpacing: 3, color: '#1E2A5A'}}>LOW SALT ▼</div>
      </PaperCard>
      <BigX at={xAt} size={820} style={{left: 130, top: 1000}} />
      </Cam>
      <Caption
        beats={[
          {at: 0, l1: 'MOST IMPORTANT', l2: 'WARNING', color: 'gold'},
          {at: 52, l1: 'NOT A REPLACEMENT', l2: 'COLA & JUICE FAIL', color: 'gold'},
          {at: 207, l1: 'TOO MUCH SUGAR', l2: 'TOO LITTLE SALT', color: 'coral'},
          {at: 288, l1: 'HOMEMADE MIX?', l2: "DON'T GUESS", color: 'mint'},
        ]}
      />
    </Shaker>
  );
};

/* 1:37.5 – 1:41.6  Don't guess the homemade mix */
export const S12: React.FC = () => {
  const {f} = useScene();
  const sh = Math.sin(f * 0.9) * 6;
  return (
    <Shaker ats={[62]} amp={14}>
      <Bg id="A4" from={1.0} to={1.08} />
      <Cam to={1.06}>
      <Cut id="C4" w={800} style={{left: 140, top: 600, transformOrigin: '90% 10%', transform: `rotate(${sh}deg)`, opacity: iv(f, [0, 8], [0, 1])}} />
      <Balance at={30} style={{left: 160, top: 1250}} />
      <Stamp text="DANGER" at={62} rot={-7} size={120} style={{left: 330, top: 1010, mixBlendMode: 'normal', background: 'rgba(255,238,230,0.94)', filter: 'drop-shadow(0 0 22px rgba(255,40,60,0.7))'}} />
      </Cam>
      <Caption l1="NEVER GUESS" l2="WRONG RATIO HARMS" color="coral" />
    </Shaker>
  );
};

/* 1:41.6 – 1:47.8  Proper ORS + doctor warning */
export const S13: React.FC = () => {
  const {f} = useScene();
  const p2 = 92;
  const out = iv(f, [p2 - 4, p2 + 10], [0, 1]);
  const stethIn = iv(f, [p2 + 2, p2 + 28], [900, 0], ease);
  const pulse = 1 + 0.06 * Math.sin(f * 0.4);
  return (
    <>
      <Bg id="A3" from={1.0} to={1.07} />
      <Cam to={1.06}>
      <div style={{opacity: 1 - out, transform: `translateX(${-out * 700}px)`}}>
        <Breathe><Cut id="C3" w={860} style={{left: 110, top: 620, opacity: iv(f, [0, 8], [0, 1])}} /></Breathe>
        <Tick at={40} size={230} style={{left: 790, top: 1230}} />
        <PaperCard rot={-3} style={{left: 90, top: 1440, padding: '8px 30px', opacity: iv(f, [30, 40], [0, 1])}}>
          <div style={{fontFamily: ANTON, fontSize: 62, letterSpacing: 3, color: '#0F6B45'}}>1 LITRE CLEAN WATER</div>
        </PaperCard>
      </div>
      {f >= p2 - 4 ? (
        <>
          <Breathe phase={2}><Cut id="C15" w={540} style={{left: 40 + stethIn, top: 760}} /></Breathe>
          <div style={{position: 'absolute', left: 600 + stethIn, top: 800, width: 380, height: 380, borderRadius: '50%', background: 'radial-gradient(circle at 35% 30%, #FF6B75, #D3202C 60%, #8F111B)', border: '10px solid #fff', boxShadow: '0 24px 40px rgba(0,0,0,0.5)', transform: `scale(${pulse})`}}>
            <div style={{position: 'absolute', left: 140, top: 60, width: 100, height: 260, background: '#fff', borderRadius: 14}} />
            <div style={{position: 'absolute', left: 60, top: 140, width: 260, height: 100, background: '#fff', borderRadius: 14}} />
          </div>
          <PaperCard rot={-2} style={{left: 90, top: 1330, width: 900, padding: '20px 20px', textAlign: 'center', opacity: iv(f, [p2 + 18, p2 + 28], [0, 1])}}>
            <div style={{fontFamily: ANTON, fontSize: 68, letterSpacing: 3, color: '#B50F1D', lineHeight: 1.1}}>
              BLOOD / CAN'T DRINK
              <br />→ DOCTOR NOW
            </div>
          </PaperCard>
        </>
      ) : null}
      </Cam>
      {f < p2 ? (
        <Caption l1="CLEAN WATER + ORS" l2="USE PROPER ORS" color="mint" t2={16} />
      ) : (
        <Caption l1="CLEAN WATER + ORS" l2="CALL DOCTOR IF SEVERE" color="coral" t1={-40} t2={p2 + 2} />
      )}
    </>
  );
};

/* 1:47.8 – 1:52.4  No patent */
export const S14: React.FC = () => {
  const {f} = useScene();
  const docIn = iv(f, [2, 26], [1200, 0], ease);
  const outAt = 50;
  const push = iv(f, [outAt, outAt + 24], [0, 1300], Easing.in(Easing.cubic));
  const docLeft = 225 + docIn + push;
  const handLeft = f < outAt ? iv(f, [22, outAt], [-1700, 225 - 1250 + 40], ease) : 225 - 1250 + 40 + push;
  const glow = 0.6 + 0.4 * Math.sin(f * 0.3);
  return (
    <Shaker ats={[88]} amp={20}>
      <Bg id="A1" from={1.0} to={1.08} />
      <Cam to={1.06}>
      <Cut id="C18" h={820} style={{left: docLeft, top: 640, transform: `rotate(${push * 0.01}deg)`}} />
      {f >= 22 && f < outAt + 34 ? <Cut id="C6" w={1250} style={{left: handLeft, top: 880}} /> : null}
      <Stamp
        text="NO PATENT"
        sub="FREE FOR ALL"
        at={88}
        rot={-6}
        size={130}
        color="#0F7B4B"
        style={{left: 150, top: 940, background: 'rgba(255,250,228,0.94)', mixBlendMode: 'normal', filter: `drop-shadow(0 0 ${26 * glow}px rgba(90,255,170,0.95))`}}
      />
      </Cam>
      <Caption l1="ZERO PROFIT" l2="NEVER PATENTED" color="gold" />
    </Shaker>
  );
};

/* 1:52.4 – 2:01.73  Outro */
export const S15: React.FC = () => {
  const {f} = useScene();
  const rise = iv(f, [8, 40], [1000, 0], ease);
  const glow = 0.7 + 0.2 * Math.sin(f * 0.12);
  const bub = pop(f, 64, 9, 150);
  const badge = pop(f, 80, 10, 150);
  return (
    <>
      <Bg id="B9" from={1.0} to={1.16} px={-20} />
      <div style={{position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 50% 38%, rgba(0,0,0,0) 20%, rgba(0,0,0,0.6) 85%)'}} />
      <div style={{position: 'absolute', left: 540 - 420, top: 430, width: 840, height: 1100, background: `radial-gradient(ellipse at 50% 30%, rgba(255,235,170,${0.5 * glow}) 0%, rgba(255,215,120,0) 70%)`, opacity: iv(f, [20, 50], [0, 1])}} />
      <TopShade strength={0.5} />
      <Cut id="C2" h={1150} style={{left: 540 - 165, bottom: -60 - rise + bob(f, 5, 0.08)}} />
      <div style={{position: 'absolute', left: 70, top: 540, width: 560, transform: `scale(${0.4 + 0.6 * bub}) rotate(-3deg)`, transformOrigin: '90% 100%', opacity: iv(f, [64, 70], [0, 1])}}>
        <div style={{background: '#fff', borderRadius: 38, padding: '26px 34px', boxShadow: '0 22px 40px rgba(0,0,0,0.5)', fontFamily: ANTON, fontSize: 84, lineHeight: 1.06, color: '#1B1B1B', letterSpacing: 2, textAlign: 'center'}}>
          DO YOU HAVE
          <br />
          <span style={{color: '#D3202C'}}>ORS?</span>
        </div>
        <div style={{position: 'absolute', right: 40, bottom: -44, width: 0, height: 0, borderLeft: '30px solid transparent', borderRight: '30px solid transparent', borderTop: '58px solid #fff', filter: 'drop-shadow(0 10px 8px rgba(0,0,0,0.3))'}} />
      </div>
      <div style={{position: 'absolute', left: 60, top: 1410, transform: `scale(${0.3 + 0.7 * badge}) rotate(-5deg)`, transformOrigin: 'left center', opacity: iv(f, [80, 86], [0, 1])}}>
        <div style={{background: 'linear-gradient(180deg,#E5172A,#A50F1D)', border: '6px solid #fff', borderRadius: 22, padding: '12px 36px 16px', boxShadow: '0 20px 34px rgba(0,0,0,0.5)', textAlign: 'center'}}>
          <div style={{fontFamily: ANTON, fontSize: 70, letterSpacing: 4, color: '#fff'}}>@UntoldNazara</div>
          <div style={{fontFamily: ANTON, fontSize: 34, letterSpacing: 8, color: '#FFE9A8'}}>FOLLOW FOR MORE</div>
        </div>
      </div>
      <Caption
        beats={[
          {at: 0, l1: 'COMMENT BELOW', l2: 'ORS AT HOME?', color: 'mint'},
          {at: 111, l1: 'LIFE VS DEATH', l2: 'JUST ONE PACKET', color: 'coral'},
        ]}
      />
    </>
  );
};
