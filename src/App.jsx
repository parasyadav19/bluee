import { useState } from "react";
import "./App.css";

const FLOWERS = [
  { emoji: "🌸", name: "Lily", msg: "Pehla phool, teri tarah hi pretty aur special." },
  { emoji: "🌼", name: "Jasmine", msg: "Iski khushboo teri yaadon jaisi." },
  { emoji: "🌻", name: "Sunflower", msg: "Jaise ye Suraj ko dekhta hai, waise main tujhe." },
  { emoji: "🌷", name: "Tulip", msg: "Simple si, pyari si, teri smile jaisi." },
  { emoji: "🌹", name: "Gulab", msg: "Aakhri wala, sabse special. Sirf tumhare liye." },
];

function App() {
  const [opened, setOpened] = useState(false);
  const [index, setIndex] = useState(0);

  if (!opened) {
    return (
      <div className="landing">
        <h1>Ek Pyari Si Cutie<br />Ke Liye<br />Pyara Sa Gift 🎁</h1>
        <p>Maine tere liye kuch banaya hai...</p>
        <div className="gift" onClick={() => setOpened(true)}>🎁</div>
        <button onClick={() => setOpened(true)}>Gift Kholo</button>
      </div>
    );
  }

  const f = FLOWERS[index];

  return (
    <div className="gallery">
      <p>For My Cutie 💖 - {index + 1} / 5</p>
      <div className="big-flower">{f.emoji}</div>
      <h2>{f.name}</h2>
      <p>{f.msg}</p>
      <div className="btns">
        <button disabled={index === 0} onClick={() => setIndex(index - 1)}>⬅️ Pehle</button>
        <button onClick={() => setIndex((index + 1) % 5)}>Agla ➡️</button>
      </div>
      {index === 4 && <h3>I Love You Cutie 💖</h3>}
    </div>
  );
}

export default App;