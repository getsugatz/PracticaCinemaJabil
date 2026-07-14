import React from 'react';

const Dashboard = ({ setView, stats = { directors: 12, movies: 28 } }) => {
  return (
    <div style={{
      padding: '40px',
      color: '#ffffff',
      fontFamily: 'system-ui, -apple-system, sans-serif',
      boxSizing: 'border-box'
    }}>
      
      {/* SECCIÓN BIENVENIDA */}
      <div style={{
        display: 'flex',
        justifyContent: 'between',
        alignItems: 'center',
        backgroundColor: '#1e1e2f',
        borderRadius: '16px',
        padding: '32px',
        marginBottom: '32px',
        border: '1px solid #27293d',
        position: 'relative',
        overflow: 'hidden'
      }}>
        <div style={{ flex: 1 }}>
          <h1 style={{ fontSize: '32px', fontWeight: 'bold', margin: '0 0 8px 0', color: '#ffffff' }}>
            Welcome to CineApp
          </h1>
          <p style={{ fontSize: '16px', color: '#94a3b8', margin: '0' }}>
            Manage your movies and directors in one place.
          </p>
        </div>

        {/* ILUSTRACIÓN SVG CON TAMAÑO CONFIGURADO FIJO (Evita el desfase gigante) */}
        <div style={{ width: '160px', height: '160px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <svg viewBox="0 0 24 24" fill="none" stroke="#3b82f6" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" style={{ width: '100%', height: '100%', opacity: 0.85 }}>
            <rect x="2" y="2" width="20" height="8" rx="2.18" ry="2.18" />
            <path d="M7 2v8M17 2v8M2 6h20M22 17v1c0 1.1-.9 2-2 2H4a2 2 0 0 1-2-2v-1M2 14h20" />
            <path d="M16 14v6M8 14v6M12 14v6" />
          </svg>
        </div>
      </div>

      {/* CONTENEDOR DE TARJETAS DE ESTADÍSTICAS */}
      <div style={{
        display: 'flex',
        gap: '24px',
        marginBottom: '40px',
        flexWrap: 'wrap'
      }}>
        {/* Tarjeta Directores */}
        <div 
          onClick={() => setView('directors')}
          style={{
            flex: '1',
            minWidth: '240px',
            backgroundColor: '#1e1e2f',
            border: '1px solid #27293d',
            borderRadius: '16px',
            padding: '24px',
            display: 'flex',
            alignItems: 'center',
            gap: '20px',
            cursor: 'pointer',
            transition: 'transform 0.2s'
          }}
        >
          <div style={{ backgroundColor: 'rgba(59, 130, 246, 0.1)', padding: '16px', borderRadius: '12px', display: 'flex' }}>
            <svg style={{ width: '32px', height: '32px', color: '#3b82f6' }} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
          </div>
          <div>
            <div style={{ fontSize: '14px', color: '#94a3b8', fontWeight: '500' }}>Directors</div>
            <div style={{ fontSize: '28px', fontWeight: 'bold', color: '#ffffff', marginTop: '4px' }}>{stats.directors}</div>
            <div style={{ fontSize: '12px', color: '#64748b', marginTop: '2px' }}>Total registered</div>
          </div>
        </div>

        {/* Tarjeta Películas */}
        <div 
          onClick={() => setView('movies')}
          style={{
            flex: '1',
            minWidth: '240px',
            backgroundColor: '#1e1e2f',
            border: '1px solid #27293d',
            borderRadius: '16px',
            padding: '24px',
            display: 'flex',
            alignItems: 'center',
            gap: '20px',
            cursor: 'pointer',
            transition: 'transform 0.2s'
          }}
        >
          <div style={{ backgroundColor: 'rgba(16, 185, 129, 0.1)', padding: '16px', borderRadius: '12px', display: 'flex' }}>
            <svg style={{ width: '32px', height: '32px', color: '#10b981' }} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M7 4v16M17 4v16M3 8h4m10 0h4M3 12h18M3 16h4m10 0h4M4 20h16a1 1 0 001-1V5a1 1 0 00-1-1H4a1 1 0 00-1 1v14a1 1 0 001 1z" />
            </svg>
          </div>
          <div>
            <div style={{ fontSize: '14px', color: '#94a3b8', fontWeight: '500' }}>Movies</div>
            <div style={{ fontSize: '28px', fontWeight: 'bold', color: '#ffffff', marginTop: '4px' }}>{stats.movies}</div>
            <div style={{ fontSize: '12px', color: '#64748b', marginTop: '2px' }}>Total registered</div>
          </div>
        </div>
      </div>

      {/* SECCIÓN ACCIONES RÁPIDAS */}
      <div>
        <h2 style={{ fontSize: '18px', fontWeight: 'bold', marginBottom: '16px', color: '#ffffff' }}>Quick Actions</h2>
        <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
          
          <button 
            onClick={() => setView('directors')}
            style={{
              padding: '12px 20px',
              backgroundColor: '#27293d',
              color: '#ffffff',
              border: '1px solid #3b82f6',
              borderRadius: '8px',
              fontSize: '14px',
              fontWeight: '600',
              cursor: 'pointer'
            }}
          >
            Manage Directors
          </button>

          <button 
            onClick={() => setView('movies')}
            style={{
              padding: '12px 20px',
              backgroundColor: '#27293d',
              color: '#ffffff',
              border: '1px solid #10b981',
              borderRadius: '8px',
              fontSize: '14px',
              fontWeight: '600',
              cursor: 'pointer'
            }}
          >
            Manage Movies
          </button>

        </div>
      </div>

    </div>
  );
};

export default Dashboard;