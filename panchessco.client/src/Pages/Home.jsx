import { useState, useEffect } from 'react'
function Home() {
  // declaraciones
  const [name, setName] = useState("");
  const names = ["Marco?", "Juan?", "Kyu?", "Jorge?", "Julio?", "Taco?", "Fabrizio?", "Serafín?"];

  function randomName() {
    let out = names[~~(Math.random() * names.length)];
    if (out == name) return randomName();
    setName(out);
  }

  // funciones de inicialización.
  useEffect(() => {
    randomName();
  }, []);


  return (
    <>
      <h1>Bienvenido, {name}!</h1>
      <div className="card">
        <button onClick={() => randomName()}>
          Ese no soy
        </button>
      </div>
    </>
  );
}

export default Home;