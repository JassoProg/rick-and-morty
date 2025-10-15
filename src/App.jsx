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
        <p style={{ color: '#6c757d', fontSize: '1.1rem', marginBottom: '2rem' }}>
          Explora el multiverso de Rick y Morty
        </p>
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
          <div style={{ textAlign: 'center' }}>
            <img src={imagenRickMorty} alt="Rick&Morty" className="img-home" />
            <div style={{ marginTop: '2rem' }}>
              <button onClick={() => fetchCharacters(1)} className="btn-search">
                Explorar Personajes
              </button>
            </div>
            {loading && (
              <div style={{ marginTop: '2rem' }}>
                <div style={{ 
                  display: 'inline-block', 
                  padding: '1rem 2rem', 
                  background: 'rgba(255, 255, 255, 0.9)', 
                  borderRadius: '0.5rem',
                  color: '#667eea',
                  fontWeight: '500' 
                }}>
                  Cargando personajes...
                </div>
              </div>
            )}
            {error && (
              <div style={{ 
                marginTop: '2rem',
                padding: '1rem 2rem',
                background: 'rgba(220, 53, 69, 0.1)',
                border: '1px solid rgba(220, 53, 69, 0.3)',
                borderRadius: '0.5rem',
                color: '#dc3545',
                fontWeight: '500'
              }}>
                Error: {error}
              </div>
            )}
          </div>
        )}
      </header>
    </div>
  );
};

export default App;