import React, { useState } from 'react';
import Swal from 'sweetalert2';

export default function Directors({ directors, onAddNew, onEdit, onDelete, onSave }) {
  // Estados de Filtros (Mockup)
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedNationality, setSelectedNationality] = useState('');
  const [showFilters, setShowFilters] = useState(false);

  // Estados de Paginación
  const [currentPage, setCurrentPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(5);

  // --- FORMATEADORES ---
  // Formatea la fecha de C# a MM/DD/YYYY para coincidir con el mockup (ej: "07/30/1970")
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

  // Calcula la edad en tiempo real para mostrarla en la tabla
  const calculateAge = (birthdateString) => {
    if (!birthdateString || birthdateString.startsWith('0001-01-01')) return 'N/A';
    const birth = new Date(birthdateString);
    const today = new Date();
    let calculatedAge = today.getFullYear() - birth.getFullYear();
    const monthDiff = today.getMonth() - birth.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
      calculatedAge--;
    }
    return calculatedAge;
  };

  // --- OBTENER NACIONALIDADES ÚNICAS DE LA BD ---
  const uniqueNationalities = Array.from(
    new Set(
      directors
        .map(d => d.nationality ?? d.Nationality)
        .filter(nat => nat && nat.trim() !== '')
    )
  ).sort();

  // --- FILTRADO EN TIEMPO REAL ---
  const filteredDirectors = directors.filter(director => {
    const fName = director.name ?? director.Name ?? '';
    const lName = director.lastName ?? director.LastName ?? '';
    const fullName = `${fName} ${lName}`.toLowerCase();
    const nationality = (director.nationality ?? director.Nationality ?? '').toLowerCase();

    const matchesSearch = fullName.includes(searchTerm.toLowerCase());
    const matchesNationality = selectedNationality === '' || nationality === selectedNationality.toLowerCase();

    return matchesSearch && matchesNationality;
  });

  // --- PAGINACIÓN ---
  const indexOfLastRow = currentPage * rowsPerPage;
  const indexOfFirstRow = indexOfLastRow - rowsPerPage;
  const currentRows = filteredDirectors.slice(indexOfFirstRow, indexOfLastRow);
  const totalPages = Math.ceil(filteredDirectors.length / rowsPerPage) || 1;

  const handleClearFilters = () => {
    setSearchTerm('');
    setSelectedNationality('');
    setCurrentPage(1);
  };

  // --- ELIMINAR CON SWEETALERT ---
  const handleDeleteClick = async (directorId, firstName, lastName) => {
    const fullName = `${firstName} ${lastName}`;
    const result = await Swal.fire({
      title: '¿Estás seguro?',
      text: `No podrás revertir la eliminación del director "${fullName}".`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#ef4444',
      cancelButtonColor: '#475569',
      confirmButtonText: 'Sí, eliminar',
      cancelButtonText: 'Cancelar',
      background: '#1e293b',
      color: '#ffffff',
      iconColor: '#ef4444'
    });

    if (result.isConfirmed) {
      try {
        await onDelete(directorId);
        Swal.fire({
          title: '¡Eliminado!',
          text: `El director "${fullName}" fue eliminado correctamente.`,
          icon: 'success',
          background: '#1e293b',
          color: '#ffffff',
          timer: 2000,
          showConfirmButton: false
        });
      } catch (error) {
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

  // --- TOGGLE INTERACTIVO "ACTIVE" (ISDELETED) ---
  const handleToggleActive = async (director) => {
    const dId = director.directorID ?? director.id ?? director.DirectorID;
    const currentIsDeleted = director.isDeleted ?? director.IsDeleted ?? false;
    
    if (onSave) {
      onSave({
        ...director,
        directorID: dId,
        isDeleted: !currentIsDeleted // Invierte el estado de borrado suave
      });
    }
  };

  return (
    <div style={{ padding: '2rem', color: '#ffffff' }}>
      
      {/* HEADER */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <div>
          <h2 style={{ margin: 0, fontSize: '1.75rem', fontWeight: 700 }}>Directors</h2>
          <p style={{ margin: '0.25rem 0 0 0', color: '#94a3b8', fontSize: '0.9rem' }}>List of all registered directors.</p>
        </div>
        <button className="btn btn-primary" style={{ padding: '0.6rem 1.25rem', borderRadius: '8px', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '8px' }} onClick={onAddNew}>
          <span>+</span> New Director
        </button>
      </div>

      {/* FILTERS PANEL */}
      <div style={{ background: 'var(--bg-surface)', border: '1px solid var(--border)', borderRadius: '12px', padding: '1.25rem', marginBottom: '1.5rem' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr auto', gap: '1rem', alignItems: 'end' }}>
          
          <div>
            <label style={{ fontSize: '0.8rem', fontWeight: 600, color: '#94a3b8', display: 'block', marginBottom: '0.4rem' }}>Search</label>
            <input 
              type="text" 
              className="form-control" 
              placeholder="Search by first or last name..." 
              value={searchTerm} 
              onChange={e => { setSearchTerm(e.target.value); setCurrentPage(1); }} 
            />
          </div>

          {/* Toggle para mostrar filtros secundarios de nacionalidad */}
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <button 
              className="btn btn-secondary" 
              style={{ height: '38px', padding: '0 1.2rem', display: 'flex', alignItems: 'center', gap: '6px' }}
              onClick={() => setShowFilters(!showFilters)}
            >
              ⚙️ Filters
            </button>
            <button 
              className="btn btn-secondary" 
              style={{ height: '38px', padding: '0 1.2rem', background: 'transparent', border: '1px solid #475569' }} 
              onClick={handleClearFilters}
            >
              Clear
            </button>
          </div>
        </div>

        {showFilters && (
          <div style={{ marginTop: '1rem', display: 'grid', gridTemplateColumns: '1fr', maxWidth: '300px' }}>
            <label style={{ fontSize: '0.8rem', fontWeight: 600, color: '#94a3b8', display: 'block', marginBottom: '0.4rem' }}>Nationality</label>
            <select className="form-control" value={selectedNationality} onChange={e => { setSelectedNationality(e.target.value); setCurrentPage(1); }}>
              <option value="">All nationalities</option>
              {uniqueNationalities.map(nat => (
                <option key={nat} value={nat}>{nat}</option>
              ))}
            </select>
          </div>
        )}
      </div>

      {/* DIRECTORS TABLE */}
      <div style={{ background: 'var(--bg-surface)', border: '1px solid var(--border)', borderRadius: '12px', overflow: 'hidden' }}>
        <table className="table" style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.9rem' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid var(--border)', background: 'rgba(255,255,255,0.02)' }}>
              <th style={{ padding: '1rem', cursor: 'pointer' }}>First Name &uarr;&darr;</th>
              <th style={{ padding: '1rem' }}>Last Name</th>
              <th style={{ padding: '1rem' }}>Nationality</th>
              <th style={{ padding: '1rem' }}>Birth Date</th>
              <th style={{ padding: '1rem' }}>Age</th>
              <th style={{ padding: '1rem', textAlign: 'center' }}>Active</th>
              <th style={{ padding: '1rem', textAlign: 'center' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {currentRows.length > 0 ? (
              currentRows.map((director) => {
                const dId = director.directorID ?? director.id ?? director.DirectorID;
                const fName = director.name ?? director.Name;
                const lName = director.lastName ?? director.LastName;
                const nat = director.nationality ?? director.Nationality;
                const bdate = director.birthdate ?? director.Birthdate;
                const isDeleted = director.isDeleted ?? director.IsDeleted ?? false;
                const isActive = !isDeleted; // Active es el inverso de IsDeleted

                return (
                  <tr key={dId} style={{ borderBottom: '1px solid var(--border)', transition: 'background 0.2s' }}>
                    <td style={{ padding: '1rem', fontWeight: 600 }}>{fName}</td>
                    <td style={{ padding: '1rem' }}>{lName}</td>
                    <td style={{ padding: '1rem', color: '#94a3b8' }}>{nat}</td>
                    <td style={{ padding: '1rem', color: '#94a3b8' }}>{formatDate(bdate)}</td>
                    <td style={{ padding: '1rem', color: '#94a3b8' }}>{calculateAge(bdate)}</td>
                    
                    {/* Switch Toggle de Active (Mockup) */}
                    <td style={{ padding: '1rem', textAlign: 'center' }}>
                      <label style={{ position: 'relative', display: 'inline-block', width: '40px', height: '20px', cursor: 'pointer' }}>
                        <input 
                          type="checkbox" 
                          checked={isActive} 
                          onChange={() => handleToggleActive(director)}
                          style={{ opacity: 0, width: 0, height: 0 }} 
                        />
                        <span style={{
                          position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
                          backgroundColor: isActive ? '#22c55e' : '#475569',
                          transition: '0.3s', borderRadius: '20px'
                        }}>
                          <span style={{
                            position: 'absolute', height: '14px', width: '14px', left: '3px', bottom: '3px',
                            backgroundColor: '#ffffff', transition: '0.3s', borderRadius: '50%',
                            transform: isActive ? 'translateX(20px)' : 'none'
                          }} />
                        </span>
                      </label>
                    </td>

                    <td style={{ padding: '1rem', textAlign: 'center' }}>
                      <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'center' }}>
                        <button style={{ background: 'rgba(59, 130, 246, 0.1)', border: 'none', color: '#3b82f6', padding: '6px 10px', borderRadius: '6px', cursor: 'pointer' }} onClick={() => onEdit(director)}>
                          ✏️
                        </button>
                        <button style={{ background: 'rgba(239, 68, 68, 0.1)', border: 'none', color: '#ef4444', padding: '6px 10px', borderRadius: '6px', cursor: 'pointer' }} onClick={() => handleDeleteClick(dId, fName, lName)}>
                          🗑️
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })
            ) : (
              <tr>
                <td colSpan="7" style={{ padding: '3rem', textAlign: 'center', color: '#64748b' }}>
                  No directors found matching your criteria.
                </td>
              </tr>
            )}
          </tbody>
        </table>

        {/* PAGINATION FOOTER */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1rem', borderTop: '1px solid var(--border)', background: 'rgba(0,0,0,0.05)', fontSize: '0.85rem', color: '#94a3b8' }}>
          <div>
            Showing {filteredDirectors.length === 0 ? 0 : indexOfFirstRow + 1} to {Math.min(indexOfLastRow, filteredDirectors.length)} of {filteredDirectors.length} results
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