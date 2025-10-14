import React from 'react'

const Characters = ({ characters = [], onPrev, onNext, info, resetCharacters, page = 1, onSearch, onLoadPage }) => {
  const [name, setName] = React.useState("");

  const handleSearch = () => {
    if (onSearch) onSearch(name.trim());
  };

  const goToPage = (p) => {
    if (onLoadPage) onLoadPage(p);
  };

  const getPageList = () => {
    if (!info || !info.pages) return [];
    const total = info.pages;
    const current = page;
    const maxButtons = 7;
    const pages = [];

    if (total <= maxButtons) {
      for (let i = 1; i <= total; i++) pages.push(i);
      return pages;
    }

    pages.push(1);
    let start = Math.max(2, current - 2);
    let end = Math.min(total - 1, current + 2);

    if (start > 2) pages.push('...');
    for (let i = start; i <= end; i++) pages.push(i);
    if (end < total - 1) pages.push('...');
    pages.push(total);
    return pages;
  };
  return (
    <div className='characters'>
      <h1>Characters</h1>

      <div className='card controls-card' style={{ marginBottom: 12, padding: 12 }}>
  <div className='top-row' style={{ marginBottom: 10 }}>
          <div>
            <button onClick={onPrev} disabled={!info || !info.prev} className='btn-page'>
              &lt; Anterior
            </button>
          </div>
          <div>
            <button onClick={onNext} disabled={!info || !info.next} className='btn-page'>
              Siguiente &gt;
            </button>
          </div>
        </div>

        {}
  <div className='search-row'>
          <label style={{ marginRight: 6 }}>Nombre:</label>
          <input
            value={name}
            onChange={(e) => {
              const v = e.target.value;
              setName(v);
              if (v.trim() === '') {
                if (onSearch) onSearch('');
              }
            }}
            onKeyDown={(e) => { if (e.key === 'Enter') handleSearch(); }}
            placeholder='Buscar por nombre'
          />
          <button onClick={handleSearch} className='btn-search'>Buscar</button>
        </div>
      </div>

      {characters.length === 0 ? (
        <div style={{ padding: 20 }}>
          <p>No se encontraron personajes.</p>
          <button className='btn-search' onClick={resetCharacters}>Volver al Inicio</button>
        </div>
      ) : (
        <>
          <span className='back-home' onClick={resetCharacters}>Volver al Inicio</span>
          <div className='container-characters'>
            {
              characters.map((character) => (
                <div className='character-container' key={character.id}>
                  <div>
                    <img src={character.image} alt={character.name}/>
                  </div>
                  
                  <div>
                    <h3>{character.name}</h3>
                    <h6>
                      {character.status === 'Alive' && (
                        <>
                          <span className='alive'></span> Alive
                        </>
                      )}
                      {character.status === 'Dead' && (
                        <>
                          <span className='dead'></span> Dead
                        </>
                      )}
                      {character.status === 'unknown' && (
                        <>
                          <span className='unknown'></span> Unknown
                        </>
                      )}
                    </h6>

                    <p><strong>Species:</strong> {character.species}</p>
                    <p><strong>Origin:</strong> {character.origin.name}</p>
                    <p><strong>Location:</strong> {character.location.name}</p>
                  </div>
                </div>
              ))
            }
            </div>
          <span className='back-home' onClick={resetCharacters}>Volver al Inicio</span>

          <div className='card pagination-card' style={{ marginTop: 12, padding: 12 }}>
            <div style={{ display: 'flex', gap: 8, alignItems: 'center', justifyContent: 'center', flexWrap: 'wrap' }}>
              <button onClick={onPrev} disabled={!info || !info.prev} className='btn-page'>Anterior</button>
              {getPageList().map((p, idx) => (
                p === '...' ? (
                  <span key={`e-${idx}`} style={{ padding: '6px 10px' }}>...</span>
                ) : (
                  <button key={p} onClick={() => goToPage(p)} className={"btn-page" + (p === page ? ' active' : '')} style={{ fontWeight: p === page ? '700' : '400' }}>{p}</button>
                )
              ))}
              <button onClick={onNext} disabled={!info || !info.next} className='btn-page'>Siguiente</button>
            </div>
          </div>
        </>
      )}

  </div>
  )
}

export default Characters
