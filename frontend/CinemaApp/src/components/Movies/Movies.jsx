import React, { useState } from 'react';
// 1. Importamos SweetAlert2
import Swal from 'sweetalert2';

export default function Movies({ movies, directors, onAddNew, onEdit, onDelete }) {
  // Estados de Filtros
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedGenre, setSelectedGenre] = useState('');
  const [selectedDirector, setSelectedDirector] = useState('');
  const [selectedDate, setSelectedDate] = useState('');

  // Estados de Paginación
  const [currentPage, setCurrentPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(5);

  // --- 2. GÉNEROS DINÁMICOS (Extracción única de la BD/Props) ---
  const uniqueGenres = Array.from(
    new Set(
      movies
        .map(movie => movie.genre ?? movie.Genre)
        .filter(genre => genre && genre.trim() !== '')
    )
  ).sort();

  // --- 3. ELIMINACIÓN CON SWEETALERT (Diseño adaptable al modo oscuro) ---
  const handleDeleteClick = async (movieId, movieName) => {
    const result = await Swal.fire({
      title: '¿Estás seguro?',
      text: `No podrás revertir la eliminación de "${movieName}".`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#ef4444', // Rojo para eliminar
      cancelButtonColor: '#475569',   // Slate/Gris para cancelar
      confirmButtonText: 'Sí, eliminar',
      cancelButtonText: 'Cancelar',
      background: '#1e293b',          // Fondo oscuro para que combine con tu CineApp
      color: '#ffffff',               // Texto blanco
      iconColor: '#ef4444'
    });

    if (result.isConfirmed) {
      try {
        // Ejecutamos la función de eliminar que viene de tus props
        await onDelete(movieId);

        // Notificación de éxito
        Swal.fire({
          title: '¡Eliminado!',
          text: `La película "${movieName}" fue eliminada correctamente.`,
          icon: 'success',
          background: '#1e293b',
          color: '#ffffff',
          timer: 2000,
          showConfirmButton: false
        });
      } catch (error) {
        // Notificación en caso de error en el backend
        Swal.fire({
          title: 'Error',
          text: 'Ocurrió un problema al intentar eliminar el registro.',
          icon: 'error',
          background: '#1e293b',
          color: '#ffffff'
        });
      }
    }
  };

  // --- FORMATEADORES ---
  const formatDuration = (totalMinutes) => {
    if (!totalMinutes) return '0h 00m';
    const hours = Math.floor(totalMinutes / 60);
    const minutes = totalMinutes % 60;
    return `${hours}h ${minutes.toString().padStart(2, '0')}m`;
  };

  const formatDate = (dateString) => {
    if (!dateString || dateString.startsWith('0001-01-01')) return 'N/A';
    const date = new Date(dateString);
    if (isNaN(date.getTime())) return 'N/A';
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      timeZone: 'UTC'
    });
  };

  // --- LÓGICA DE FILTRADO ---
  const filteredMovies = movies.filter(movie => {
    const movieName = movie.name ?? movie.Name ?? '';
    const movieGenre = movie.genre ?? movie.Genre ?? '';
    const movieDirId = movie.directorID ?? movie.directorId ?? movie.DirectorID;
    const movieDate = movie.releaseDate ?? movie.ReleaseDate ?? '';

    const matchesSearch = movieName.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesGenre = selectedGenre === '' || movieGenre === selectedGenre;
    const matchesDirector = selectedDirector === '' || movieDirId?.toString() === selectedDirector;
    const matchesDate = selectedDate === '' || movieDate.startsWith(selectedDate);

    return matchesSearch && matchesGenre && matchesDirector && matchesDate;
  });

  // --- LÓGICA DE PAGINACIÓN ---
  const indexOfLastRow = currentPage * rowsPerPage;
  const indexOfFirstRow = indexOfLastRow - rowsPerPage;
  const currentRows = filteredMovies.slice(indexOfFirstRow, indexOfLastRow);
  const totalPages = Math.ceil(filteredMovies.length / rowsPerPage) || 1;

  const handleClearFilters = () => {
    setSearchTerm('');
    setSelectedGenre('');
    setSelectedDirector('');
    setSelectedDate('');
    setCurrentPage(1);
  };

  return (
    <div style={{ padding: '2rem', color: '#ffffff' }}>
      
      {/* HEADER (Mockup: Title & Add Button) */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <div>
          <h2 style={{ margin: 0, fontSize: '1.75rem', fontWeight: 700 }}>Movies</h2>
          <p style={{ margin: '0.25rem 0 0 0', color: '#94a3b8', fontSize: '0.9rem' }}>List of all registered movies.</p>
        </div>
        <button className="btn btn-primary" style={{ padding: '0.6rem 1.25rem', borderRadius: '8px', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '8px' }} onClick={onAddNew}>
          <span>+</span> New Movie
        </button>
      </div>

      {/* FILTERS PANEL */}
      <div style={{ background: 'var(--bg-surface)', border: '1px solid var(--border)', borderRadius: '12px', padding: '1.25rem', marginBottom: '1.5rem' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr auto', gap: '1rem', alignItems: 'end' }}>
          
          <div>
            <label style={{ fontSize: '0.8rem', fontWeight: 600, color: '#94a3b8', display: 'block', marginBottom: '0.4rem' }}>Search</label>
            <input type="text" className="form-control" placeholder="Search by title..." value={searchTerm} onChange={e => { setSearchTerm(e.target.value); setCurrentPage(1); }} />
          </div>

          {/* Selector de género dinámico */}
          <div>
            <label style={{ fontSize: '0.8rem', fontWeight: 600, color: '#94a3b8', display: 'block', marginBottom: '0.4rem' }}>Genre</label>
            <select className="form-control" value={selectedGenre} onChange={e => { setSelectedGenre(e.target.value); setCurrentPage(1); }}>
              <option value="">All</option>
              {uniqueGenres.map(genre => (
                <option key={genre} value={genre}>{genre}</option>
              ))}
            </select>
          </div>

          <div>
            <label style={{ fontSize: '0.8rem', fontWeight: 600, color: '#94a3b8', display: 'block', marginBottom: '0.4rem' }}>Director</label>
            <select className="form-control" value={selectedDirector} onChange={e => { setSelectedDirector(e.target.value); setCurrentPage(1); }}>
              <option value="">All</option>
              {directors.map(dir => {
                const id = dir.directorID ?? dir.id;
                return <option key={id} value={id}>{dir.name}</option>;
              })}
            </select>
          </div>

          <div>
            <label style={{ fontSize: '0.8rem', fontWeight: 600, color: '#94a3b8', display: 'block', marginBottom: '0.4rem' }}>Release Date</label>
            <input type="date" className="form-control" value={selectedDate} onChange={e => { setSelectedDate(e.target.value); setCurrentPage(1); }} />
          </div>

          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <button className="btn btn-secondary" style={{ height: '38px', padding: '0 1rem', display: 'flex', alignItems: 'center', gap: '6px' }}>
              🔍 Filters
            </button>
            <button className="btn btn-secondary" style={{ height: '38px', padding: '0 1rem', background: 'transparent', border: '1px solid #475569' }} onClick={handleClearFilters}>
              Clear
            </button>
          </div>

        </div>
      </div>

      {/* MOVIES TABLE */}
      <div style={{ background: 'var(--bg-surface)', border: '1px solid var(--border)', borderRadius: '12px', overflow: 'hidden' }}>
        <table className="table" style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.9rem' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid var(--border)', background: 'rgba(255,255,255,0.02)' }}>
              <th style={{ padding: '1rem' }}>Title</th>
              <th style={{ padding: '1rem' }}>Genre</th>
              <th style={{ padding: '1rem' }}>Release Date</th>
              <th style={{ padding: '1rem' }}>Duration</th>
              <th style={{ padding: '1rem' }}>Director</th>
              <th style={{ padding: '1rem', textAlign: 'center' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {currentRows.length > 0 ? (
              currentRows.map((movie) => {
                const mId = movie.movieID ?? movie.id;
                const mName = movie.name ?? movie.Name;
                const mGenre = movie.genre ?? movie.Genre;
                const mDate = movie.releaseDate ?? movie.ReleaseDate;
                const mTime = movie.runningTime ?? movie.RunningTime;
                
                const matchedDir = directors.find(d => (d.directorID ?? d.id) === (movie.directorID ?? movie.directorId));
                const directorName = movie.director?.name ?? matchedDir?.name ?? 'Unknown';

                return (
                  <tr key={mId} style={{ borderBottom: '1px solid var(--border)', transition: 'background 0.2s' }} onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.01)'} onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                    <td style={{ padding: '1rem', fontWeight: 500 }}>{mName}</td>
                    <td style={{ padding: '1rem', color: '#94a3b8' }}>{mGenre}</td>
                    <td style={{ padding: '1rem', color: '#94a3b8' }}>{formatDate(mDate)}</td>
                    <td style={{ padding: '1rem', color: '#94a3b8' }}>{formatDuration(mTime)}</td>
                    <td style={{ padding: '1rem', color: '#94a3b8' }}>{directorName}</td>
                    <td style={{ padding: '1rem', textAlign: 'center' }}>
                      <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'center' }}>
                        <button style={{ background: 'rgba(59, 130, 246, 0.1)', border: 'none', color: '#3b82f6', padding: '6px 10px', borderRadius: '6px', cursor: 'pointer' }} onClick={() => onEdit(movie)}>
                          ✏️
                        </button>
                        {/* Ahora llama a handleDeleteClick con SweetAlert */}
                        <button style={{ background: 'rgba(239, 68, 68, 0.1)', border: 'none', color: '#ef4444', padding: '6px 10px', borderRadius: '6px', cursor: 'pointer' }} onClick={() => handleDeleteClick(mId, mName)}>
                          🗑️
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })
            ) : (
              <tr>
                <td colSpan="6" style={{ padding: '3rem', textAlign: 'center', color: '#64748b' }}>
                  No movies found matching your criteria.
                </td>
              </tr>
            )}
          </tbody>
        </table>

        {/* PAGINATION FOOTER */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1rem', borderTop: '1px solid var(--border)', background: 'rgba(0,0,0,0.05)', fontSize: '0.85rem', color: '#94a3b8' }}>
          <div>
            Showing {filteredMovies.length === 0 ? 0 : indexOfFirstRow + 1} to {Math.min(indexOfLastRow, filteredMovies.length)} of {filteredMovies.length} results
          </div>
          
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div style={{ display: 'flex', gap: '4px' }}>
              <button disabled={currentPage === 1} style={{ background: 'var(--bg-surface)', border: '1px solid var(--border)', color: '#fff', padding: '5px 10px', borderRadius: '6px', cursor: currentPage === 1 ? 'not-allowed' : 'pointer', opacity: currentPage === 1 ? 0.4 : 1 }} onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}>
                &laquo;
              </button>
              {Array.from({ length: totalPages }, (_, idx) => (
                <button key={idx + 1} style={{ background: currentPage === idx + 1 ? '#3b82f6' : 'var(--bg-surface)', border: '1px solid var(--border)', color: '#fff', padding: '5px 10px', borderRadius: '6px', cursor: 'pointer', fontWeight: currentPage === idx + 1 ? '700' : '400' }} onClick={() => setCurrentPage(idx + 1)}>
                  {idx + 1}
                </button>
              ))}
              <button disabled={currentPage === totalPages} style={{ background: 'var(--bg-surface)', border: '1px solid var(--border)', color: '#fff', padding: '5px 10px', borderRadius: '6px', cursor: currentPage === totalPages ? 'not-allowed' : 'pointer', opacity: currentPage === totalPages ? 0.4 : 1 }} onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}>
                &raquo;
              </button>
            </div>

            <select style={{ background: 'var(--bg-surface)', border: '1px solid var(--border)', color: '#fff', padding: '4px 8px', borderRadius: '6px', cursor: 'pointer' }} value={rowsPerPage} onChange={e => { setRowsPerPage(parseInt(e.target.value, 10)); setCurrentPage(1); }}>
              <option value={5}>5</option>
              <option value={10}>10</option>
              <option value={25}>25</option>
            </select>
          </div>
        </div>
      </div>

    </div>
  );
}