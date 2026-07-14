import React, { useState, useEffect } from 'react';
import Home from './components/Home';
import Dashboard from './components/Dashboard';
import DirectorForm from './components/Directors/DirectorForm';
import MovieForm from './components/Movies/MovieForm';
import Directors from './components/Directors/Directors';
import Sidebar from './components/Sidebar';
import Movies from './components/Movies/Movies';
import Swal from 'sweetalert2';

export default function App() {
  // 🔑 Iniciamos la navegación limpia en 'home' para que el Dashboard sea la página de entrada
  const [view, setView] = useState('home'); 
  
  // Inicializados siempre como arreglos para evitar que .filter() o .map() fallen
  const [directors, setDirectors] = useState([]);
  const [movies, setMovies] = useState([]);
  
  const [editingDirector, setEditingDirector] = useState(null);
  const [editingMovie, setEditingMovie] = useState(null);
  
  const DIRECTORS_API = 'https://localhost:7258/api/Directors';
  const MOVIES_API = 'https://localhost:7258/api/Movies';

  const loadDirectors = async () => {
    try {
      const resp = await fetch(DIRECTORS_API);
      if (resp.ok) {
        const data = await resp.json();
        setDirectors(Array.isArray(data) ? data : []);
      }
    } catch (err) { console.error("Error fetching directors:", err); }
  };

  const loadMovies = async () => {
    try {
      const resp = await fetch(MOVIES_API);
      if (resp.ok) {
        const data = await resp.json();
        setMovies(Array.isArray(data) ? data : []);
      }
    } catch (err) { console.error("Error fetching movies:", err); }
  };

  useEffect(() => {
    loadDirectors();
    loadMovies();
  }, []);

  // Control de navegación simplificado desde la Sidebar
  const handleViewChange = (targetView) => {
    if (targetView === 'directors') setView('directors');
    else if (targetView === 'movies') setView('movies');
    else setView(targetView);
  };

  // --- CRUD DIRECTORS ---
  const handleSaveDirector = async (directorData) => {
    try {
      const id = directorData.directorID ?? directorData.directorId ?? directorData.id;
      const isEdit = !!id && id !== 0;

      if (!isEdit) {
        directorData.directorID = 0;
        directorData.rowVer = null; // 👈 Evita que el validador de la API truene al crear
      }

      const url = isEdit ? `${DIRECTORS_API}/${id}` : DIRECTORS_API;
      const method = isEdit ? 'PUT' : 'POST';

      const resp = await fetch(url, {
        method: method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(directorData)
      });

      if (resp.ok) {
        Swal.fire({
          title: isEdit ? '¡Cambios Guardados!' : '¡Director Registrado!',
          text: isEdit ? 'La información del director se actualizó correctamente.' : 'El director se añadió con éxito.',
          icon: 'success',
          background: '#1e293b', 
          color: '#ffffff',
          confirmButtonColor: 'var(--primary)',
          timer: 2200
        });

        loadDirectors();
        setView('directors');
      } else {
        const errorData = await resp.text();
        console.error("Error devuelto por la API:", errorData);

        Swal.fire({
          title: 'Error al guardar',
          text: `El servidor rechazó los datos: ${errorData || 'Verifica las validaciones.'}`,
          icon: 'error',
          background: '#1e293b',
          color: '#ffffff',
          confirmButtonColor: '#e63946'
        });
      }
    } catch (err) {
      console.error("Error en la petición HTTP:", err);
      Swal.fire({
        title: 'Error de Conexión',
        text: 'No se pudo establecer comunicación con el servidor API de .NET.',
        icon: 'error',
        background: '#1e293b',
        color: '#ffffff',
        confirmButtonColor: '#e63946'
      });
    }
  };

  const handleDeleteDirector = async (id) => {
    if (window.confirm("Delete this director?")) {
      try {
        await fetch(`${DIRECTORS_API}/${id}`, { method: 'DELETE' });
        loadDirectors();
        loadMovies(); 
      } catch (err) { console.error("Error deleting director:", err); }
    }
  };

  // --- CRUD MOVIES ---
  const handleSaveMovie = async (movieData) => {
    try {
      const id = movieData.movieID ?? movieData.movieId;
      const isEdit = !!id && id !== 0; 
      
      const url = isEdit ? `${MOVIES_API}/${id}` : MOVIES_API;
      const method = isEdit ? 'PUT' : 'POST';

      if (!isEdit) {
        movieData.movieID = 0;
        movieData.rowVer = null; // 👈 Evita que el validador de la API truene al crear
        if (movieData.movieId) delete movieData.movieId;
      }

      const resp = await fetch(url, {
        method: method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(movieData)
      });

      if (resp.ok) {
        Swal.fire({
          title: isEdit ? '¡Cambios Guardados!' : '¡Película Registrada!',
          text: isEdit ? 'La información de la película se actualizó en la base de datos.' : 'La película se añadió exitosamente.',
          icon: 'success',
          background: '#1e1e2f', 
          color: '#ffffff',
          confirmButtonColor: 'var(--primary)',
          timer: 2500
        });

        loadMovies();  
        setView('movies'); 
      } else {
        const errorData = await resp.text();
        console.error("Error devuelto por la API:", errorData);

        Swal.fire({
          title: 'Error al procesar',
          text: `El servidor rechazó los datos: ${errorData || 'Verifica la concurrencia (RowVer) o las validaciones.'}`,
          icon: 'error',
          background: '#1e1e2f',
          color: '#ffffff',
          confirmButtonColor: '#e63946'
        });
      }
    } catch (err) {
      console.error("Error en la petición HTTP:", err);
      Swal.fire({
        title: 'Error de Conexión',
        text: 'No se pudo establecer comunicación con el servidor API de .NET.',
        icon: 'error',
        background: '#1e1e2f',
        color: '#ffffff',
        confirmButtonColor: '#e63946'
      });
    }
  };

  const handleDeleteMovie = async (id) => {
    if (window.confirm("Are you sure you want to remove this movie from the catalog?")) {
      try {
        await fetch(`${MOVIES_API}/${id}`, { method: 'DELETE' });
        loadMovies();
      } catch (err) { console.error("Error deleting movie:", err); }
    }
  };

  return (
    <div className="app-container">
      {/* Tu sidebar original, dividiendo la ruta para iluminar correctamente la pestaña activa */}
      <Sidebar currentView={view.split('-')[0]} setView={handleViewChange} />
      
      <main className="main-content" >
        {/* 🎬 SECCIÓN HOME (DASHBOARD) */}
        {view === 'home' && (
          <Home 
            moviesCount={movies.length} 
            directorsCount={directors.length} 
            onNavigate={setView} 
          />
        )}

        {/* SECCIÓN DIRECTORES */}
        {view === 'directors' && (
          <Directors
            directors={directors} 
            onAddNew={() => { setEditingDirector(null); setView('directors-form'); }} 
            onEdit={(dir) => { setEditingDirector(dir); setView('directors-form'); }} 
            onDelete={handleDeleteDirector} 
            onSave={handleSaveDirector} 
          />
        )}
        {view === 'directors-form' && (
          <DirectorForm 
            editData={editingDirector} 
            onSave={handleSaveDirector} 
            onCancel={() => setView('directors')} 
          />
        )}

        {/* SECCIÓN PELÍCULAS */}
        {view === 'movies' && (
          <Movies 
            movies={movies} 
            directors={directors}
            onAddNew={() => { setEditingMovie(null); setView('movies-form'); }} 
            onEdit={(movie) => { setEditingMovie(movie); setView('movies-form'); }} 
            onDelete={handleDeleteMovie} 
          />
        )}
        {view === 'movies-form' && (
          <MovieForm 
            editData={editingMovie} 
            directors={directors}
            onSave={handleSaveMovie} 
            onCancel={() => setView('movies')} 
          />
        )}
      </main>
    </div>
  );
}