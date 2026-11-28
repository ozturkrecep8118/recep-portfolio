import React, { useEffect, useRef, useState } from 'react';
import { Gamepad2, Pause, Play, RotateCcw } from 'lucide-react';

const SIZE = 20;
const CELL = 20;
const W = SIZE * CELL;
const H = SIZE * CELL;
const rnd = () => ({ x: Math.floor(Math.random() * SIZE), y: Math.floor(Math.random() * SIZE) });

export default function GamesPage() {
  const canvas = useRef(null);
  const [snake, setSnake] = useState([{ x: 8, y: 10 }, { x: 7, y: 10 }, { x: 6, y: 10 }]);
  const [dir, setDir] = useState({ x: 1, y: 0 });
  const [food, setFood] = useState(rnd());
  const [run, setRun] = useState(true);
  const [score, setScore] = useState(0);
  const [over, setOver] = useState(false);

  useEffect(() => {
    const onKey = (e) => {
      const k = e.key.toLowerCase();
      if (['arrowup','w'].includes(k) && dir.y !== 1) setDir({ x: 0, y: -1 });
      if (['arrowdown','s'].includes(k) && dir.y !== -1) setDir({ x: 0, y: 1 });
      if (['arrowleft','a'].includes(k) && dir.x !== 1) setDir({ x: -1, y: 0 });
      if (['arrowright','d'].includes(k) && dir.x !== -1) setDir({ x: 1, y: 0 });
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [dir]);

  useEffect(() => {
    if (!run || over) return;
    const t = setInterval(() => {
      setSnake((prev) => {
        const head = { x: (prev[0].x + dir.x + SIZE) % SIZE, y: (prev[0].y + dir.y + SIZE) % SIZE };
        if (prev.some((p) => p.x === head.x && p.y === head.y)) { setOver(true); setRun(false); return prev; }
        const next = [head, ...prev];
        if (head.x === food.x && head.y === food.y) { setScore((s) => s + 10); setFood(rnd()); }
        else next.pop();
        return next;
      });
    }, 120);
    return () => clearInterval(t);
  }, [dir, food, run, over]);

  useEffect(() => {
    const ctx = canvas.current?.getContext('2d');
    if (!ctx) return;
    ctx.fillStyle = '#08090C'; ctx.fillRect(0, 0, W, H);
    ctx.strokeStyle = 'rgba(255,255,255,0.03)';
    for (let i = 0; i <= SIZE; i++) { ctx.beginPath(); ctx.moveTo(i * CELL, 0); ctx.lineTo(i * CELL, H); ctx.stroke(); ctx.beginPath(); ctx.moveTo(0, i * CELL); ctx.lineTo(W, i * CELL); ctx.stroke(); }
    ctx.fillStyle = '#FFB46A'; ctx.beginPath(); ctx.roundRect(food.x * CELL + 3, food.y * CELL + 3, CELL - 6, CELL - 6, 4); ctx.fill();
    snake.forEach((p, i) => { ctx.fillStyle = i === 0 ? '#D5FF5F' : 'rgba(213,255,95,0.45)'; ctx.beginPath(); ctx.roundRect(p.x * CELL + 2, p.y * CELL + 2, CELL - 4, CELL - 4, i === 0 ? 5 : 4); ctx.fill(); });
  }, [snake, food]);

  const reset = () => { setSnake([{ x: 8, y: 10 }, { x: 7, y: 10 }, { x: 6, y: 10 }]); setDir({ x: 1, y: 0 }); setFood(rnd()); setScore(0); setOver(false); setRun(true); };

  return (
    <div className="page">
      <section className="section">
        <div className="eyebrow">Oyun Alanı</div>
        <div className="section-head">
          <div><h1>Kod arasında<br/><span className="gradient-text">kısa mola.</span></h1></div>
          <p>Snake oyna, skoru yükselt. Ok tuşları veya WASD ile kontrol et.</p>
        </div>
        <div className="game-wrap">
          <div className="panel canvas-box">
            <canvas ref={canvas} width={W} height={H} className="game-canvas" />
            <div style={{ display: 'flex', gap: 10 }}>
              <button className="btn primary" onClick={() => setRun(r => !r)}>{run ? <><Pause size={16}/> Duraklat</> : <><Play size={16}/> Devam</>}</button>
              <button className="btn" onClick={reset}><RotateCcw size={16}/> Sıfırla</button>
            </div>
          </div>
          <div className="panel panel-pad">
            <div className="icon" style={{width:44,height:44,borderRadius:12,display:'grid',placeItems:'center',background:'var(--accent-soft)',color:'var(--accent)'}}><Gamepad2 size={20} /></div>
            <h3 style={{ fontSize: '2rem', marginTop: 16, fontFamily:'Bricolage Grotesque,sans-serif' }}>Skor: {score}</h3>
            <p className="muted" style={{ marginTop: 12 }}>{over ? 'Oyun bitti. Sıfırla ve tekrar dene.' : run ? 'Oyun devam ediyor. Yemi yakala, kendine çarpma.' : 'Oyun duraklatıldı.'}</p>
            <div className="tag-row" style={{ marginTop: 24 }}>
              <span className="kbd">W</span><span className="kbd">A</span><span className="kbd">S</span><span className="kbd">D</span>
              <span className="muted" style={{ fontSize: '.8rem', alignSelf: 'center' }}>veya ok tuşları</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
