import React, { useEffect } from "react";
import vasi from "../asset/vasi.jpg";

export default function Valentine() {

  useEffect(() => {
    const zone = document.getElementById("zone");
    const yesBtn = document.getElementById("yesBtn");
    const noBtn = document.getElementById("noBtn");
    const result = document.getElementById("result");
    const hint = document.getElementById("hint");

    // Confetti setup (safe)
    const confettiCanvas = document.getElementById("confettiCanvas");
    confettiCanvas.style.width = "100vw";
    confettiCanvas.style.height = "100vh";
    const confettiInstance = window.confetti.create(confettiCanvas, {
      resize: true,
      useWorker: false, // disabled to avoid script errors
    });

    function fullScreenConfetti() {
      const end = Date.now() + 1600;
      (function frame() {
        confettiInstance({
          particleCount: 12,
          spread: 90,
          startVelocity: 45,
          ticks: 180,
          origin: { x: Math.random(), y: Math.random() * 0.3 },
        });
        if (Date.now() < end) requestAnimationFrame(frame);
      })();

      setTimeout(() => {
        confettiInstance({
          particleCount: 300,
          spread: 140,
          startVelocity: 60,
          ticks: 220,
          origin: { x: 0.5, y: 0.55 },
        });
      }, 300);
    }

    let yesScale = 1;
    function growYes() {
      yesScale = Math.min(2.2, yesScale + 0.1);
      yesBtn.style.transform = `translateY(-50%) scale(${yesScale})`;
    }

    function clamp(n, min, max) {
      return Math.max(min, Math.min(max, n));
    }

    function moveNo(px, py) {
      const z = zone.getBoundingClientRect();
      const b = noBtn.getBoundingClientRect();

      let dx = b.left + b.width / 2 - px;
      let dy = b.top + b.height / 2 - py;
      let mag = Math.hypot(dx, dy) || 1;
      dx /= mag;
      dy /= mag;

      let newLeft = b.left - z.left + dx * 150;
      let newTop = b.top - z.top + dy * 150;

      newLeft = clamp(newLeft, 0, z.width - b.width);
      newTop = clamp(newTop, 0, z.height - b.height);

      noBtn.style.left = newLeft + "px";
      noBtn.style.top = newTop + "px";
      noBtn.style.transform = "none";

      growYes();
    }

    zone.addEventListener("pointermove", (e) => {
      const b = noBtn.getBoundingClientRect();
      const d = Math.hypot(
        b.left + b.width / 2 - e.clientX,
        b.top + b.height / 2 - e.clientY
      );
      if (d < 140) moveNo(e.clientX, e.clientY);
    });

    noBtn.addEventListener("click", (e) => e.preventDefault());

    yesBtn.addEventListener("click", () => {
      zone.style.display = "none";
      hint.style.display = "none";
      result.style.display = "block";
      fullScreenConfetti();
    });
  }, []);

  return (
    <>
      <style>{`
        :root {
          --bg1: #ffd6e7;
          --bg2: #ffeef6;
          --card: #ffffffcc;
          --yes: #ff3b7a;
          --yesHover: #ff1f68;
        }
        * { box-sizing: border-box; }
        body {
          margin: 0;
          min-height: 100svh;
          display: grid;
          place-items: center;
          background: radial-gradient(circle at top, var(--bg2), var(--bg1));
          font-family: system-ui, sans-serif;
          overflow: hidden;
          padding: 16px;
        }
        #confettiCanvas {
          position: fixed;
          inset: 0;
          width: 100vw;
          height: 100vh;
          pointer-events: none;
          z-index: 9999;
        }
        .card {
          width: min(720px, 92vw);
          padding: 26px 22px;
          background: var(--card);
          backdrop-filter: blur(10px);
          border-radius: 22px;
          text-align: center;
          box-shadow: 0 18px 60px rgba(0,0,0,.15);
        }
        .fireworks {
          width: min(320px, 85vw);
          margin: 10px auto 0;
          display: block;
          border-radius: 18px;
          box-shadow: 0 18px 60px rgba(0,0,0,.12);
        }
        .art {
          width: min(260px, 80vw);
          margin: 0 auto 10px;
          display: block;
        }
        h1 { font-size: clamp(26px, 4vw, 44px); }
        .button-zone {
          position: relative;
          width: min(520px, 92%);
          height: 150px;
          margin: 0 auto;
        }
        button {
          position: absolute;
          top: 50%;
          transform: translateY(-50%);
          padding: 16px 24px;
          font-size: 18px;
          font-weight: 800;
          border-radius: 999px;
          border: none;
          cursor: pointer;
        }
        #yesBtn { left: 18%; background: var(--yes); color: #fff; }
        #noBtn { left: 62%; background: #e5e7eb; }
        .result { display: none; }
        .video {
          width: min(560px, 92vw);
          aspect-ratio: 16 / 9;
          border-radius: 16px;
          overflow: hidden;
          margin: 10px auto 0;
          box-shadow: 0 18px 60px rgba(0,0,0,.18);
        }
        .video iframe {
          width: 100%;
          height: 100%;
          border: 0;
          display: block;
        }
      `}</style>

      <canvas id="confettiCanvas"></canvas>

      <main className="card">
        <h1>Nadhi will you be my valentine?</h1>

        <section className="button-zone" id="zone">
          <button id="yesBtn">Yes</button>
          <button id="noBtn">No</button>
        </section>

        <div className="hint" id="hint">
          “No” seems a bit shy 😈
        </div>

        <section className="result" id="result">
          <h2>YAY! 🎉</h2>
          <img
            className="fireworks"
            src={vasi}
            alt="Fireworks"
            style={{ cursor: "pointer" }}
            onClick={() => window.open('https://youtu.be/ckwRhLE9_LY?si=Upt9IMrs8XZ9SKAe', '_blank')}
          />
        </section>
      </main>
    </>
  );
}
