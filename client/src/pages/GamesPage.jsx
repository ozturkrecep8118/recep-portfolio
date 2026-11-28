import React, { useEffect, useRef, useState } from 'react';
import { Gamepad2, RotateCcw } from 'lucide-react';

export default function GamesPage() {
  const canvasRef = useRef(null);
  const [score, setScore] = useState(0);

  useEffect(() => {
    const c = canvasRef.current;
    const ctx = c.getContext('2d');
    const size = 20;
    const cells = c.width / size;
    const s = { snake: [{ x: 8, y: 8 }, { x: 7, y: 8 }, { x: 6, y: 8 }], dir: { x: 1, y: 0 }, next: { x: 1, y: 0 }, food: { x: 12, y: 10 }, over: false, score: 0 };
    const placeFood = () => { let f; do { f = { x: Math.floor(Math.random() * cells), y: Math.floor(Math.random() * cells) }; } while (s.snake.some((p) => p.x === f.x && p.y === f.y)); s.food = f; };
    const reset = () => { s.snake = [{ x: 8, y: 8 }, { x: 7, y: 8 }, { x: 6, y: 8 }]; s.dir = { x: 1, y: 0 }; s.next = { x: 1, y: 0 }; s.over = false; s.score = 0; setScore(0); placeFood(); };
    c.resetGame = reset;
    const onKey = (e) => {
      const k = e.key.toLowerCase(); const d = s.dir;
      if ((k === 'arrowup' || k === 'w') && d.y !== 1) s.next = { x: 0, y: -1 };
      if ((k === 'arrowdown' || k === 's') && d.y !== -1) s.next = { x: 0, y: 1 };
      if ((k === 'arrowleft' || k === 'a') && d.x !== 1) s.next = { x: -1, y: 0 };
      if ((k === 'arrowright' || k === 'd') && d.x !== -1) s.next = { x: 1, y: 0 };
    };
    window.addEventListener('keydown', onKey);
    const draw = () => {
      ctx.fillStyle = '#050811'; ctx.fillRect(0, 0, c.width, c.height);
      ctx.strokeStyle = 'rgba(255,255,255,.04)';
      for (let i = 0; i <= cells; i++) { ctx.beginPath(); ctx.moveTo(i * size, 0); ctx.lineTo(i * size, c.height); ctx.stroke(); ctx.beginPath(); ctx.moveTo(0, i * size); ctx.lineTo(c.width, i * size); ctx.stroke(); }
      ctx.fillStyle = '#FFB86B'; ctx.fillRect(s.food.x * size + 3, s.food.y * size + 3, size - 6, size - 6);
      s.snake.forEach((p, i) => { ctx.fillStyle = i === 0 ? '#7CFFB2' : '#5BE7FF'; ctx.fillRect(p.x * size + 2, p.y * size + 2, size - 4, size - 4); });
      if (s.over) { ctx.fillStyle = 'rgba(0,0,0,.55)'; ctx.fillRect(0, 0, c.width, c.height); ctx.fillStyle = '#fff'; ctx.font = 'bold 28px Sora'; ctx.textAlign = 'center'; ctx.fillText('Oyun Bitti', c.width / 2, c.height / 2 - 8); ctx.font = '16px Space Grotesk'; ctx.fillText('Yeniden başlat butonuna bas', c.width / 2, c.height / 2 + 24); }
    };
    const tick = () => {
      if (s.over) { draw(); return; }
      s.dir = s.next;
      const head = { x: s.snake[0].x + s.dir.x, y: s.snake[0].y + s.dir.y };
      if (head.x < 0 || head.y < 0 || head.x >= cells || head.y >= cells || s.snake.some((p) => p.x === head.x && p.y === head.y)) { s.over = true; draw(); return; }
      s.snake.unshift(head);
      if (head.x === s.food.x && head.y === s.food.y) { s.score += 10; setScore(s.score); placeFood(); } else s.snake.pop();
      draw();
    };
    draw();
    const timer = setInterval(tick, 120);
    return () => { clearInterval(timer); window.removeEventListener('keydown', onKey); };
  }, []);

  return (
    <div className="page">
      <section className="panel glass">
        <div className="eyebrow"><Gamepad2 size={14} /> Oyun Alanı</div>
        <h1>Sadece bakma, <span className="gradient-text">etkileşime gir.</span></h1>
        <p className="lead">Klasik Snake oyunu. Ok tuşları veya W/A/S/D ile oynanır.</p>
      </section>
      <section className="game-wrap">
        <div className="panel glass canvas-box">
          <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%', maxWidth: 480, alignItems: 'center' }}>
            <div><strong>Skor:</strong> <span style={{ color: 'var(--accent)', fontSize: '1.3rem', fontFamily: 'Sora' }}>{score}</span></div>
            <button className="btn" onClick={() => canvasRef.current?.resetGame()}><RotateCcw size={15} /> Yeniden Başlat</button>
          </div>
          <canvas ref={canvasRef} className="game-canvas" width="480" height="480" />
        </div>
        <div className="panel glass">
          <h2>Nasıl oynanır?</h2>
          <p className="muted">Yılanı yönlendir, turuncu hedefi topla, duvarlara veya kendine çarpma.</p>
          <div className="card" style={{ marginTop: 14 }}>
            <p><span className="kbd">W</span> <span className="kbd">A</span> <span className="kbd">S</span> <span className="kbd">D</span> veya ok tuşları ile hareket et.</p>
            <p>Her yem <strong style={{ color: 'var(--warn)' }}>+10 puan</strong>.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
