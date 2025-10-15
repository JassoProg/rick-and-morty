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
      <h1>Personajes del Multiverso</h1>

      <div className='controls-card'>
        <div className='top-row'>
          <button onClick={onPrev} disabled={!info || !info.prev} className='btn-page'>
            Anterior
          </button>
          <div style={{ color: '#6c757d', fontWeight: '500' }}>
            {info && `Página ${page} de ${info.pages}`}
          </div>
          <button onClick={onNext} disabled={!info || !info.next} className='btn-page'>
            Siguiente
          </button>
        </div>

        <div className='search-row'>
          <label>Buscar personaje:</label>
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
            placeholder='Ingresa el nombre del personaje...'
          />
          <button onClick={handleSearch} className='btn-search'>
            Buscar
          </button>
        </div>
      </div>

      {characters.length === 0 ? (
        <div style={{ 
          padding: '3rem', 
          textAlign: 'center',
          background: '#ffffff',
          borderRadius: '0.5rem',
          margin: '2rem 0',
          border: '1px solid #dee2e6'
        }}>
          <h3 style={{ color: '#6c757d', marginBottom: '1rem' }}>
            No se encontraron personajes
          </h3>
          <p style={{ color: '#6c757d', marginBottom: '2rem' }}>
            Intenta con otro nombre o explora todos los personajes
          </p>
          <button className='btn-search' onClick={resetCharacters}>
            Volver al Inicio
          </button>
        </div>
      ) : (
        <>
          <span className='back-home' onClick={resetCharacters}>
            Volver al Inicio
          </span>
          
          <div style={{ 
            color: '#495057', 
            textAlign: 'center', 
            margin: '1rem 0',
            fontSize: '1.1rem',
            fontWeight: '500'
          }}>
            Mostrando {characters.length} personajes
          </div>

          <div className='container-characters'>
            {characters.map((character) => (
              <div className='character-container' key={character.id}>
                <img src={character.image} alt={character.name}/>
                
                <h3>{character.name}</h3>
                <h6>
                  {character.status === 'Alive' && (
                    <>
                      <span className='alive'></span> 
                      <span style={{ color: '#28a745' }}>Vivo</span>
                    </>
                  )}
                  {character.status === 'Dead' && (
                    <>
                      <span className='dead'></span> 
                      <span style={{ color: '#dc3545' }}>Muerto</span>
                    </>
                  )}
                  {character.status === 'unknown' && (
                    <>
                      <span className='unknown'></span> 
                      <span style={{ color: '#6c757d' }}>Desconocido</span>
                    </>
                  )}
                </h6>

                <p><strong>Especie:</strong> {character.species}</p>
                <p><strong>Origen:</strong> {character.origin.name}</p>
                <p><strong>Ubicación:</strong> {character.location.name}</p>
              </div>
            ))}
          </div>
          
          <span className='back-home' onClick={resetCharacters}>
            Volver al Inicio
          </span>

          <div className='pagination-card'>
            <div>
              <button onClick={onPrev} disabled={!info || !info.prev} className='btn-page'>
                Anterior
              </button>
              {getPageList().map((p, idx) => (
                p === '...' ? (
                  <span key={`e-${idx}`}>...</span>
                ) : (
                  <button 
                    key={p} 
                    onClick={() => goToPage(p)} 
                    className={`btn-page${p === page ? ' active' : ''}`}
                  >
                    {p}
                  </button>
                )
              ))}
              <button onClick={onNext} disabled={!info || !info.next} className='btn-page'>
                Siguiente
              </button>
            </div>
          </div>
        </>
      )}

  </div>
  )
}

export default Characters
