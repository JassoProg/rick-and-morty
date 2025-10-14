import React, { useState, useEffect } from "react";
import imagenRickMorty from "./img/rick-morty.png";
import "./App.css";
import Characters from "./components/Characters";

const BASE = "https://rickandmortyapi.com/api/character";

const App = () => {
  const [characters, setCharacters] = useState([]);
  const [info, setInfo] = useState(null);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchCharacters = async (page = 1, name = "") => {
    try {
      setLoading(true);
      setError(null);
      const url = `${BASE}?page=${page}${name ? `&name=${encodeURIComponent(name)}` : ""}`;
      const res = await fetch(url);
      if (!res.ok) {
        if (res.status === 404) {
          setCharacters([]);
          setInfo(null);
          setLoading(false);
          return;
        }
        throw new Error(`API error: ${res.status}`);
      }
      const data = await res.json();
      setCharacters(data.results);
      setInfo(data.info);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Cargar la primera página al montar si el usuario hace click (managed from Characters)
  useEffect(() => {}, []);

  const handlePrev = () => {
    if (!info || !info.prev) return;
    const prevPage = page - 1;
    setPage(prevPage);
    fetchCharacters(prevPage);
  };

  const handleNext = () => {
    if (!info || !info.next) return;
    const nextPage = page + 1;
    setPage(nextPage);
    fetchCharacters(nextPage);
  };

  const reset = () => {
    setCharacters([]);
    setInfo(null);
    setPage(1);
    setError(null);
  };

  return (
    <div className="App">
      <header>
        <h1 className="title">Rick & Morty</h1>
        {characters && characters.length > 0 ? (
          <Characters
            characters={characters}
            onPrev={handlePrev}
            onNext={handleNext}
            info={info}
            resetCharacters={reset}
            page={page}
            onSearch={(name) => { setPage(1); fetchCharacters(1, name); }}
            onLoadPage={(p) => { setPage(p); fetchCharacters(p); }}
          />
        ) : (
          <>
            <img src={imagenRickMorty} alt="Rick&Morty" className="img-home" />
            <br />
            <div style={{ marginTop: 12 }}>
              <button onClick={() => fetchCharacters(1)} className="btn-search">
                Buscar Personajes
              </button>
            </div>
            {loading && <p>Cargando...</p>}
            {error && <p style={{ color: 'red' }}>{error}</p>}
          </>
        )}
      </header>
    </div>
  );
};

export default App;