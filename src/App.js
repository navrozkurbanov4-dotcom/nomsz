import React, { useState } from "react";
import "./App.css";

function MatnKomponent() {
  const [matn, setMatn] = useState("Assalomu Aleykum");

  function matnniAlmashtir() {
    setMatn(matn === "Assalomu Aleykum" ? "Xush kelibsiz" : "Assalomu Aleykum");
  }

  return (
    <div>
      <h1>{matn}</h1>
      <button onClick={matnniAlmashtir}>Matni Almashtirish</button>
    </div>
  );
}

function RangKomponent() {
  const [rang, setRang] = useState("blue");

  function rangniAlmashtir() {
    setRang(rang === "blue" ? "red" : "blue");
  }

  return (
    <div style={{ backgroundColor: rang, padding: "40px", marginTop: "20px" }}>
      <h1>Fon rangi: {rang}</h1>
      <button onClick={rangniAlmashtir}>Rangni almashtir</button>
    </div>
  );
}

function JobChanger() {
  const [text, setText] = useState("Frontend dasturchi");

  return (
    <div style={{ padding: '20px', border: '1px solid #ccc', margin: '10px' }}>
      <h3>3. Kasbni o'zgartirish</h3>
      <p>{text}</p>
      <button onClick={() => setText("React developer")}>
        React developer
      </button>
      <button onClick={() => setText("JavaScript developer")} style={{ marginLeft: '10px' }}>
        JavaScript developer
      </button>
    </div>  
  );
}

function App() {
  return (
    <div className="App">
      <MatnKomponent />
      <RangKomponent />
      <JobChanger />
    </div>
  );
}

export default App;
