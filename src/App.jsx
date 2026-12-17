
import { useEffect, useRef } from 'react';
import './App.css';

function App() {
  const canvasRef = useRef(null);
  const scratching = useRef(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    const width = canvas.clientWidth;
    const height = canvas.clientHeight;

    canvas.width = width;
    canvas.height = height;

    const gradient = ctx.createLinearGradient(0, 0, width, height);
    gradient.addColorStop(0, '#b91c2b');
    gradient.addColorStop(0.5, '#176b45');
    gradient.addColorStop(1, '#b91c2b');

    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, width, height);

    ctx.fillStyle = '#f9df91';
    ctx.textAlign = 'center';
    ctx.font = 'bold 24px Georgia';
    ctx.fillText('SECRET SURPRISE', width / 2, 55);

    ctx.font = 'bold 19px Arial';
    ctx.fillText('Scratch here to reveal!', width / 2, 105);

    ctx.font = '30px Arial';
    ctx.fillText('✨  🎁  ✨', width / 2, 155);
  }, []);

  function scratch(event) {
    const canvas = canvasRef.current;

    if (!scratching.current || !canvas) return;

    const rect = canvas.getBoundingClientRect();
    const ctx = canvas.getContext('2d');

    ctx.globalCompositeOperation = 'destination-out';
    ctx.beginPath();
    ctx.arc(
      event.clientX - rect.left,
      event.clientY - rect.top,
      25,
      0,
      Math.PI * 2
    );
    ctx.fill();
  }

  function startScratch(event) {
    scratching.current = true;
    event.currentTarget.setPointerCapture(event.pointerId);
    scratch(event);
  }

  function stopScratch() {
    scratching.current = false;
  }

  return (
    <main className="page">
      <div className="snow snow-one">❄</div>
      <div className="snow snow-two">✦</div>

      <section className="card">
        <div className="holly">✦ 🎄 ✦</div>

        <p className="eyebrow">A LITTLE MAGIC, JUST FOR YOU</p>

        <h1>Secret Santa</h1>

        <p className="intro">
          Someone special is waiting to be revealed!
        </p>

        <div className="gift-icon">🎅 🎁 🎄</div>

        <div className="reveal-box">
          <p className="reveal-label">YOUR SECRET SANTA IS</p>

          <h2>Your Secret Santa</h2>

          <p className="hint">
            Scratch the card above to reveal the surprise!
          </p>

          <canvas
            ref={canvasRef}
            className="scratch-canvas"
            onPointerDown={startScratch}
            onPointerMove={scratch}
            onPointerUp={stopScratch}
            onPointerCancel={stopScratch}
          />
        </div>

        <div className="details">
          <div className="detail-row">
            <span>🎁</span>
            <div>
              <small>GIFT BUDGET</small>
              <strong>₹500/-</strong>
            </div>
          </div>

          <div className="detail-row">
            <span>📅</span>
            <div>
              <small>GIFT DATE</small>
              <strong>22 December 2026</strong>
            </div>
          </div>

          <div className="detail-row">
            <span>📍</span>
            <div>
              <small>VENUE</small>
              <strong>All Hands</strong>
            </div>
          </div>
        </div>

        <p className="footer">
          Spread joy. Share the magic. ❤️
        </p>
      </section>
    </main>
  );
}

export default App;
