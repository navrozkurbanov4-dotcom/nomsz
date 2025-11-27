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
    <div style={{ padding: "20px", border: "1px solid #ccc", margin: "10px" }}>
      <h3>3. Kasbni o'zgartirish</h3>
      <p>{text}</p>
      <button onClick={() => setText("React developer")}>React developer</button>
      <button onClick={() => setText("JavaScript developer")} style={{ marginLeft: "10px" }}>
        JavaScript developer
      </button>
    </div>
  );
}

function App() {
  const [salom, setSalom] = useState([
    { title: "salomlar", id: 1 },
    { title: "salomlar", id: 2 },
    { title: "salomlar", id: 3 }
  ]);

  const handleDelete = (id) => {
    setSalom((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <div className="App">
      <MatnKomponent />
      <RangKomponent />
      <JobChanger />

      <div>
        <h1>Ro'yxat:</h1>
        {salom.map((sat) => (
          <div key={sat.id}>
            <h3>{sat.title}</h3>
            <button onClick={() => handleDelete(sat.id)}>O'chirish</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
