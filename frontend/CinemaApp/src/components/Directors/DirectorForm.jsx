import React, { useState, useEffect } from 'react';

export default function DirectorForm({ editData, onSave, onCancel }) {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [nationality, setNationality] = useState('');
  const [birthDate, setBirthDate] = useState('');
  const [age, setAge] = useState(0);
  const [isActive, setIsActive] = useState(true); // Control de Borrado Suave (!IsDeleted)
  const [rowVer, setRowVer] = useState(null);

  // Cargar datos en edición
  useEffect(() => {
    if (editData) {
      setFirstName(editData.name ?? editData.Name ?? '');
      setLastName(editData.lastName ?? editData.LastName ?? '');
      setNationality(editData.nationality ?? editData.Nationality ?? '');
      setRowVer(editData.rowVer ?? editData.RowVer ?? null);
      
      const rawIsDeleted = editData.isDeleted ?? editData.IsDeleted ?? false;
      setIsActive(!rawIsDeleted);

      // Limpieza segura de fecha para HTML5
      const rawDate = editData.birthdate ?? editData.Birthdate;
      if (rawDate && !rawDate.startsWith('0001-01-01')) {
        setBirthDate(rawDate.substring(0, 10));
      } else {
        setBirthDate('');
      }
    }
  }, [editData]);

  // 🔥 EFECTO: Calcula la edad automáticamente al cambiar la fecha de nacimiento
  useEffect(() => {
    if (!birthDate) {
      setAge(0);
      return;
    }
    const birth = new Date(birthDate);
    const today = new Date();
    let calculatedAge = today.getFullYear() - birth.getFullYear();
    const monthDiff = today.getMonth() - birth.getMonth();
    
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
      calculatedAge--;
    }
    setAge(calculatedAge);
  }, [birthDate]);

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const currentDirectorId = editData?.directorID ?? editData?.directorId ?? editData?.id;

    // Enviar las propiedades con el casing idéntico de tu Entity en C#
    onSave({
      directorID: currentDirectorId,
      name: firstName,
      lastName: lastName,
      nationality: nationality,
      birthdate: birthDate, // Mapea a public DateTime Birthdate
      isDeleted: !isActive, // Mapea a public bool IsDeleted
      rowVer: rowVer         // Concurrencia optimista
    });
  };

  // Lista de nacionalidades comunes (Mockup: Dropdown)
  const nationalities = [
    'American', 'British', 'Canadian', 'Spanish', 
    'Mexican', 'French', 'Japanese', 'German', 'Italian'
  ];

  return (
    <div style={{ 
      maxWidth: '850px', 
      margin: '2rem auto', 
      background: 'var(--bg-surface)', 
      padding: '2.5rem', 
      borderRadius: '16px', 
      border: '1px solid var(--border)',
      boxShadow: '0 4px 20px rgba(0,0,0,0.15)'
    }}>
      {/* Botón de cierre "X" (Mockup) */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h2 style={{ margin: 0, fontSize: '1.75rem', fontWeight: 700 }}>
          {editData ? 'Edit Director' : 'New Director'}
        </h2>
        <button 
          type="button" 
          onClick={onCancel} 
          style={{ background: 'transparent', border: 'none', color: 'var(--text-muted)', fontSize: '1.5rem', cursor: 'pointer' }}
        >
          &times;
        </button>
      </div>

      <form onSubmit={handleSubmit}>
        {/* ESTRUCTURA DOS COLUMNAS */}
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: '1fr 1fr', 
          columnGap: '2rem', 
          rowGap: '1.5rem' 
        }}>
          
          {/* First Name */}
          <div className="form-group" style={{ display: 'flex', flexDirection: 'column' }}>
            <label style={{ fontWeight: 600, marginBottom: '0.5rem', fontSize: '0.9rem' }}>
              First Name <span style={{ color: '#e63946' }}>*</span>
            </label>
            <input 
              type="text" 
              className="form-control" 
              required 
              placeholder="Enter first name" 
              value={firstName} 
              onChange={e => setFirstName(e.target.value)} 
            />
          </div>

          {/* Last Name */}
          <div className="form-group" style={{ display: 'flex', flexDirection: 'column' }}>
            <label style={{ fontWeight: 600, marginBottom: '0.5rem', fontSize: '0.9rem' }}>
              Last Name <span style={{ color: '#e63946' }}>*</span>
            </label>
            <input 
              type="text" 
              className="form-control" 
              required 
              placeholder="Enter last name" 
              value={lastName} 
              onChange={e => setLastName(e.target.value)} 
            />
          </div>

          {/* Nationality */}
          <div className="form-group" style={{ display: 'flex', flexDirection: 'column' }}>
            <label style={{ fontWeight: 600, marginBottom: '0.5rem', fontSize: '0.9rem' }}>
              Nationality <span style={{ color: '#e63946' }}>*</span>
            </label>
            <select 
              className="form-control" 
              required 
              value={nationality} 
              onChange={e => setNationality(e.target.value)}
            >
              <option value="">Select nationality</option>
              {nationalities.map(nat => (
                <option key={nat} value={nat}>{nat}</option>
              ))}
            </select>
          </div>

          {/* Birth Date */}
          <div className="form-group" style={{ display: 'flex', flexDirection: 'column' }}>
            <label style={{ fontWeight: 600, marginBottom: '0.5rem', fontSize: '0.9rem' }}>
              Birth Date <span style={{ color: '#e63946' }}>*</span>
            </label>
            <input 
              type="date" 
              className="form-control" 
              required 
              value={birthDate} 
              onChange={e => setBirthDate(e.target.value)} 
            />
          </div>

          {/* Active Switch Toggle (Mockup) */}
          <div className="form-group" style={{ display: 'flex', flexDirection: 'column' }}>
            <label style={{ fontWeight: 600, marginBottom: '0.5rem', fontSize: '0.9rem' }}>Active</label>
            <div style={{ display: 'flex', alignItems: 'center', height: '38px' }}>
              <label style={{ position: 'relative', display: 'inline-block', width: '50px', height: '26px', cursor: 'pointer' }}>
                <input 
                  type="checkbox" 
                  checked={isActive} 
                  onChange={e => setIsActive(e.target.checked)}
                  style={{ opacity: 0, width: 0, height: 0 }} 
                />
                <span style={{
                  position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
                  backgroundColor: isActive ? '#22c55e' : '#475569',
                  transition: '0.3s', borderRadius: '34px'
                }}>
                  <span style={{
                    position: 'absolute', height: '20px', width: '20px', left: '3px', bottom: '3px',
                    backgroundColor: '#ffffff', transition: '0.3s', borderRadius: '50%',
                    transform: isActive ? 'translateX(24px)' : 'none'
                  }} />
                </span>
              </label>
            </div>
          </div>

          {/* Card Info Box (Lado Derecho del Switch) */}
          <div style={{ 
            background: 'rgba(59, 130, 246, 0.08)', 
            border: '1px solid rgba(59, 130, 246, 0.2)', 
            padding: '1rem 1.25rem', 
            borderRadius: '10px', 
            display: 'flex', 
            alignItems: 'center', 
            gap: '12px',
            alignSelf: 'end',
            height: 'fit-content'
          }}>
            <span style={{ fontSize: '1.25rem', color: '#3b82f6' }}>ℹ️</span>
            <p style={{ margin: 0, fontSize: '0.82rem', color: '#93c5fd', lineHeight: '1.4' }}>
              Age is calculated automatically based on the birth date.
            </p>
          </div>

        </div>

        {/* BOTONES ACCIÓN INFERIORES */}
        <div style={{ 
          display: 'flex', 
          gap: '1rem', 
          justifyContent: 'flex-end', 
          marginTop: '3rem',
          borderTop: '1px solid var(--border)',
          paddingTop: '1.5rem'
        }}>
          <button 
            type="button" 
            className="btn btn-secondary" 
            style={{ padding: '0.6rem 1.5rem', borderRadius: '8px', fontWeight: 600 }} 
            onClick={onCancel}
          >
            Cancel
          </button>
          <button 
            type="submit" 
            className="btn btn-primary" 
            style={{ 
              padding: '0.6rem 1.75rem', 
              borderRadius: '8px', 
              fontWeight: 600, 
              display: 'flex', 
              alignItems: 'center', 
              gap: '8px' 
            }}
          >
            💾 Save
          </button>
        </div>
      </form>
    </div>
  );
}