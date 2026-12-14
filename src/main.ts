const app = document.querySelector<HTMLDivElement>('#app')!;

let opened = false;
let index = 0;

const FLOWERS = [
  {
    name: "Lily",
    emoji: "💖",
    punch: "Tumhe dekh ke lagta hai, beautiful hona bhi ek talent hai.",
    msg: "Pehla phool tumhare liye, kyuki tumhari smile sabse pehle yaad aati hai."
  },
  {
    name: "Jasmine",
    emoji: "🌸",
    punch: "Tumhari smile ka ek hi rule hai - dekhte hi mood fresh.",
    msg: "Jasmine jaisi, halki si khushboo, par yaad lambi wali."
  },
  {
    name: "Sunflower",
    emoji: "🌻",
    punch: "Tum jahan khadi ho jati ho, wahi jagah best lagne lagti hai.",
    msg: "Sunflower hamesha Suraj ki taraf dekhta hai, waise hi nazar tumhari taraf chali jati hai."
  },
  {
    name: "Tulip",
    emoji: "🌷",
    punch: "Cutie ho, par vibe toh bilkul alag level wali hai.",
    msg: "Simple si, pyari si, aur sabse alag."
  },
  {
    name: "Gulab",
    emoji: "🌹",
    punch: "Ye Gulab bhi tumhare saamne thoda sharma gaya.",
    msg: "Aakhri phool, sabse special. Kyuki tum special ho, cutie."
  },
];

function drawFlower(canvas: HTMLCanvasElement, type: number) {
  const ctx = canvas.getContext("2d")!;
  const W = canvas.width, H = canvas.height;
  ctx.fillStyle = "#0a0a0a";
  ctx.fillRect(0, 0, W, H);
  const cx = W / 2, cy = H / 2 - 10;

  if (type === 0) {
    ctx.strokeStyle = "#1a5d1a"; ctx.lineWidth = 6;
    ctx.beginPath(); ctx.moveTo(cx, H); ctx.lineTo(cx, cy); ctx.stroke();
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      ctx.save(); ctx.translate(cx, cy); ctx.rotate(a);
      const g = ctx.createLinearGradient(0, 0, 0, -170);
      g.addColorStop(0, "#e8ff6a"); g.addColorStop(0.3, "#ffb300"); g.addColorStop(0.6, "#ff2e7e"); g.addColorStop(1, "#ff0a6a");
      ctx.beginPath(); ctx.moveTo(0, 0);
      ctx.bezierCurveTo(-60, -60, -60, -120, 0, -170);
      ctx.bezierCurveTo(60, -120, 60, -60, 0, 0);
      ctx.shadowColor = "white"; ctx.shadowBlur = 12;
      ctx.fillStyle = g; ctx.fill();
      ctx.shadowBlur = 0; ctx.strokeStyle = "rgba(255,255,255,0.9)"; ctx.lineWidth = 2; ctx.stroke();
      ctx.restore();
    }
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      ctx.strokeStyle = "#d4e157"; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.cos(a) * 95, cy + Math.sin(a) * 95); ctx.stroke();
      ctx.fillStyle = "#8d4a00"; ctx.beginPath();
      ctx.ellipse(cx + Math.cos(a) * 105, cy + Math.sin(a) * 105, 12, 5, a, 0, Math.PI * 2); ctx.fill();
    }
  }
  if (type === 1) {
    ctx.strokeStyle = "#2d6a2d"; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.moveTo(cx, H); ctx.quadraticCurveTo(cx - 40, H - 180, cx, cy + 80); ctx.stroke();
    ctx.fillStyle = "#2e7d32";
    const leaves: Array<[number, number, number]> = [[cx - 70, H - 140, 0.6], [cx + 70, H - 220, -0.6]];
    for (const [x, y, r] of leaves) {
      ctx.save(); ctx.translate(x, y); ctx.rotate(r);
      ctx.beginPath(); ctx.ellipse(0, 0, 55, 22, 0, 0, Math.PI * 2); ctx.fill(); ctx.restore();
    }
    for (let i = 0; i < 16; i++) {
      const fx = cx + (Math.random() - 0.5) * 340;
      const fy = cy + (Math.random() - 0.5) * 260 - 20;
      for (let p = 0; p < 5; p++) {
        const a = (p / 5) * Math.PI * 2;
        ctx.fillStyle = "#fff"; ctx.shadowColor = "white"; ctx.shadowBlur = 10;
        ctx.beginPath(); ctx.ellipse(fx + Math.cos(a) * 13, fy + Math.sin(a) * 13, 13, 9, a, 0, Math.PI * 2); ctx.fill();
      }
      ctx.shadowBlur = 0; ctx.fillStyle = "#ffeb3b";
      ctx.beginPath(); ctx.arc(fx, fy, 6, 0, Math.PI * 2); ctx.fill();
    }
  }
  if (type === 2) {
    ctx.strokeStyle = "#2e7d32"; ctx.lineWidth = 8;
    ctx.beginPath(); ctx.moveTo(cx, H); ctx.lineTo(cx, cy); ctx.stroke();
    for (let i = 0; i < 22; i++) {
      const a = (i / 22) * Math.PI * 2;
      ctx.save(); ctx.translate(cx, cy); ctx.rotate(a);
      ctx.fillStyle = "#ffca28"; ctx.shadowColor = "#ffca28"; ctx.shadowBlur = 8;
      ctx.beginPath(); ctx.ellipse(0, -135, 30, 90, 0, 0, Math.PI * 2); ctx.fill(); ctx.restore();
    }
    ctx.shadowBlur = 0; ctx.fillStyle = "#4e342e";
    ctx.beginPath(); ctx.arc(cx, cy, 90, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#ffcc80";
    for (let i = 0; i < 100; i++) {
      ctx.beginPath(); ctx.arc(cx + (Math.random() - 0.5) * 150, cy + (Math.random() - 0.5) * 150, 2.5, 0, Math.PI * 2); ctx.fill();
    }
  }
  if (type === 3) {
    ctx.strokeStyle = "#2e7d32"; ctx.lineWidth = 7;
    ctx.beginPath(); ctx.moveTo(cx, H); ctx.lineTo(cx, cy + 20); ctx.stroke();
    const cols = ["#ff4081", "#f50057", "#ff80ab"];
    cols.forEach((c, i) => {
      ctx.save(); ctx.translate(cx, cy + 20); ctx.rotate((i - 1) * 0.4);
      ctx.fillStyle = c; ctx.shadowColor = c; ctx.shadowBlur = 12;
      ctx.beginPath(); ctx.moveTo(0, 0);
      ctx.bezierCurveTo(-65, -70, -65, -200, 0, -240);
      ctx.bezierCurveTo(65, -200, 65, -70, 0, 0); ctx.fill(); ctx.restore();
    });
  }
  if (type === 4) {
    ctx.strokeStyle = "#1b5e20"; ctx.lineWidth = 8;
    ctx.beginPath(); ctx.moveTo(cx, H); ctx.quadraticCurveTo(cx + 20, H - 180, cx, cy + 70); ctx.stroke();
    for (let layer = 0; layer < 5; layer++) {
      const r = 145 - layer * 26;
      const col = ["#880e4f", "#ad1457", "#c2185b", "#e91e63", "#ff1744"][layer];
      for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2 + layer * 0.5;
        ctx.save(); ctx.translate(cx + Math.cos(a) * 28, cy + Math.sin(a) * 28); ctx.rotate(a);
        ctx.fillStyle = col; ctx.shadowColor = "#ff1744"; ctx.shadowBlur = 10;
        ctx.beginPath(); ctx.ellipse(0, -r / 2, r / 2.2, r / 1.6, 0, 0, Math.PI * 2); ctx.fill(); ctx.restore();
      }
    }
    ctx.strokeStyle = "#fff"; ctx.lineWidth = 2; ctx.globalAlpha = 0.3;
    ctx.beginPath();
    for (let t = 0; t < 25; t++) {
      const r = 55 - t * 1.8; const a = t * 0.6;
      const x = cx + Math.cos(a) * r; const y = cy + Math.sin(a) * r;
      if (t === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.stroke(); ctx.globalAlpha = 1;
    ctx.fillStyle = "#2e7d32";
    ctx.beginPath(); ctx.ellipse(cx - 85, H - 130, 58, 24, -0.5, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(cx + 85, H - 90, 58, 24, 0.5, 0, Math.PI * 2); ctx.fill();
  }
}

function render() {
  if (!opened) {
    app.innerHTML = `
      <div style="min-height:100vh;background:linear-gradient(180deg,#ff9a9e,#fecfef,#fff2f5);display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:20px;font-family:'Segoe UI',sans-serif">
        <div style="font-size:26px">✨ 💖 ✨</div>
        <h1 style="color:#880e4f;font-size:42px;line-height:1.2">Ek Pyari Si Cutie<br>Ke Liye<br><span style="color:#ff1744">Ek Chhota Sa Gift 🎁</span></h1>
        <p style="color:#6a1b4d;font-size:17px;line-height:1.5">Kuch logon ko dekh ke hi<br>din achha lagne lagta hai...</p>
        <div id="gift" style="font-size:110px;cursor:pointer;animation:bounce 1.2s infinite">🎁</div>
        <p style="font-weight:bold;color:#d81b60">Tap Karke Kholna 👆</p>
        <button id="btn" style="background:#ff1744;color:white;border:none;padding:14px 32px;border-radius:30px;font-size:19px;cursor:pointer;box-shadow:0 8px 20px rgba(255,23,68,0.4)">Gift Kholo</button>
        <p style="color:#999;font-size:13px;margin-top:10px">Made with code, only for you ❤️</p>
        <style>@keyframes bounce{0%,100%{transform:translateY(0)}50%{transform:translateY(-12px)}}</style>
      </div>
    `;
    const open = () => { opened = true; render(); };
    document.getElementById("gift")!.onclick = open;
    document.getElementById("btn")!.onclick = open;
    return;
  }

  const f = FLOWERS[index];
  app.innerHTML = `
    <div style="min-height:100vh;background:#000;color:white;display:flex;flex-direction:column;align-items:center;padding:16px;font-family:'Segoe UI',sans-serif">
      <div style="width:100%;max-width:520px;display:flex;justify-content:space-between;font-weight:bold"><span>For My Cutie 💖</span><span>${index + 1} / 5</span></div>
      <canvas id="c" width="520" height="520" style="width:100%;max-width:480px;height:auto;border-radius:20px;margin:14px 0;box-shadow:0 0 30px rgba(255,23,68,0.35)"></canvas>
      <div style="background:#1a1a1a;border:1px solid #ff80ab;border-radius:18px;padding:18px;max-width:520px;text-align:center;width:100%">
        <div style="font-size:28px">${f.emoji} ${f.name}</div>
        <p style="font-size:19px;font-weight:bold;color:#ff80ab;margin-top:8px;line-height:1.4">"${f.punch}"</p>
        <p style="color:#ddd;margin-top:8px;line-height:1.5">${f.msg}</p>
      </div>
      ${index === 4 ? `
      <div style="background:linear-gradient(135deg,#ff1744,#ff80ab);border-radius:18px;padding:20px;max-width:520px;text-align:center;width:100%;margin-top:16px;color:white">
        <div style="font-size:24px">💌 Ek Chhota Sa Note</div>
        <p style="margin-top:10px;line-height:1.6;font-size:16px">
          Hey Cutie,<br><br>
          Ye saare phool maine apne haath se nahi, code se banaye hain.<br>
          Isliye <b>ye phool kabhi bhi murjhayenge nahi,</b><br>
          jaise tumhari smile hamesha aisi hi khilti rahe.<br><br>
          Jab bhi mood off ho, ye page khol lena,<br>
          ye phool fir se khil jayenge, sirf tumhare liye. 🌹✨<br><br>
          <span style="font-size:14px;opacity:0.9">- Tumhara wala 💖</span>
        </p>
      </div>
      ` : ``}
      <div style="display:flex;gap:12px;margin-top:16px;align-items:center">
        <button id="prev" style="background:white;color:black;border:none;padding:10px 18px;border-radius:25px;font-weight:bold;cursor:pointer">⬅️ Pehle</button>
        <span style="letter-spacing:4px">${FLOWERS.map((_, i) => i === index ? "●" : "○").join(" ")}</span>
        <button id="next" style="background:#ff1744;color:white;border:none;padding:10px 18px;border-radius:25px;font-weight:bold;cursor:pointer">${index === 4 ? "Phir Se Dekho 🔁" : "Agla ➡️"}</button>
      </div>
    </div>
  `;
  const canvas = document.getElementById("c") as HTMLCanvasElement;
  drawFlower(canvas, index);
  document.getElementById("prev")!.onclick = () => { if (index > 0) index--; render(); };
  document.getElementById("next")!.onclick = () => { if (index < 4) index++; else index = 0; render(); };
}

render();