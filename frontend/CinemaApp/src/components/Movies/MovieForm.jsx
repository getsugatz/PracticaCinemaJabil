import React, { useState, useEffect } from 'react';
import { FaSave } from 'react-icons/fa';

export default function MovieForm({ editData, directors, onSave, onCancel }) {
  const [title, setTitle] = useState('');
  const [genre, setGenre] = useState('');
  const [releaseYear, setReleaseYear] = useState('');
  const [directorId, setDirectorId] = useState('');
  
  const [durationHours, setDurationHours] = useState('2');
  const [durationMinutes, setDurationMinutes] = useState('15');
  
  const [rowVer, setRowVer] = useState(null);

  useEffect(() => {
    if (editData) {
     
      setTitle(editData.name || editData.Name || '');
      setGenre(editData.genre || editData.Genre || '');
      
      const dId = editData.directorID ?? editData.directorId ?? editData.DirectorID;
      setDirectorId(dId || '');
      
      
      setRowVer(editData.rowVer ?? editData.RowVer ?? null);
      
      const rawDate = editData.releaseDate ?? editData.ReleaseDate;
      if (rawDate && !rawDate.startsWith('0001-01-01')) {
        setReleaseYear(rawDate.substring(0, 10));
      } else {
        setReleaseYear('');
      }

      const totalMinutes = editData.runningTime ?? editData.RunningTime ?? 120; 
      const hours = Math.floor(totalMinutes / 60);
      const minutes = totalMinutes % 60;
      
      setDurationHours(hours.toString());

      const roundedMinutes = [0, 15, 30, 45].reduce((prev, curr) => 
        Math.abs(curr - minutes) < Math.abs(prev - minutes) ? curr : prev
      );
      setDurationMinutes(roundedMinutes.toString().padStart(2, '0'));
    }
  }, [editData]);

  const handleSubmit = (e) => {
    e.preventDefault();
    

const currentMovieId = editData ? (editData.movieID ?? editData.id ?? 0) : 0;
    

    const totalMinutes = (parseInt(durationHours, 10) * 60) + parseInt(durationMinutes, 10);

    onSave({
      movieID: currentMovieId,               
      name: title,                            
      genre: genre,                           
      releaseDate: releaseYear,               
      runningTime: totalMinutes,              
      directorID: parseInt(directorId, 10),   
      rowVer: rowVer                          
    });
  };

  const hourOptions = Array.from({ length: 6 }, (_, i) => i + 1);
  const minuteOptions = ['00', '15', '30', '45'];

  return (
    <div style={{ maxWidth: '850px', margin: '2rem auto', background: 'var(--bg-surface)', padding: '2.5rem', borderRadius: '16px', border: '1px solid var(--border)', boxShadow: '0 4px 20px rgba(0,0,0,0.15)' }}>
      <h2 style={{ marginTop: 0, marginBottom: '2rem', fontSize: '1.75rem', fontWeight: 700 }}>
        {editData ? '📝 Edit Movie' : 'New Movie'}
      </h2>

      <form onSubmit={handleSubmit}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', columnGap: '2rem', rowGap: '1.5rem' }}>
          
          <div className="form-group" style={{ display: 'flex', flexDirection: 'column' }}>
            <label style={{ fontWeight: 600, marginBottom: '0.5rem', fontSize: '0.9rem' }}>Title <span style={{ color: '#e63946' }}>*</span></label>
            <input type="text" className="form-control" required placeholder="Enter movie title" value={title} onChange={e => setTitle(e.target.value)} />
          </div>

          <div className="form-group" style={{ display: 'flex', flexDirection: 'column' }}>
            <label style={{ fontWeight: 600, marginBottom: '0.5rem', fontSize: '0.9rem' }}>Director <span style={{ color: '#e63946' }}>*</span></label>
            <select className="form-control" required value={directorId} onChange={e => setDirectorId(e.target.value)}>
              <option value="">Select a director</option>
              {directors.map(dir => {
                const dirId = dir.directorID ?? dir.id ?? dir.DirectorID;
                return (
                  <option key={dirId} value={dirId}>{dir.name}</option>
                );
              })}
            </select>
          </div>

          <div className="form-group" style={{ display: 'flex', flexDirection: 'column' }}>
            <label style={{ fontWeight: 600, marginBottom: '0.5rem', fontSize: '0.9rem' }}>Genre <span style={{ color: '#e63946' }}>*</span></label>
            <select className="form-control" required value={genre} onChange={e => setGenre(e.target.value)}>
              <option value="">Select genre</option>
              <option value="Action">Action</option>
              <option value="Comedy">Comedy</option>
              <option value="Drama">Drama</option>
              <option value="Sci-Fi">Sci-Fi</option>
              <option value="Thriller">Thriller</option>
              <option value="Horror">Horror</option>
            </select>
          </div>

          <div className="form-group" style={{ display: 'flex', flexDirection: 'column' }}>
            <label style={{ fontWeight: 600, marginBottom: '0.5rem', fontSize: '0.9rem' }}>Release Date <span style={{ color: '#e63946' }}>*</span></label>
            <input type="date" className="form-control" required value={releaseYear} onChange={e => setReleaseYear(e.target.value)} />
          </div>

          <div className="form-group" style={{ display: 'flex', flexDirection: 'column' }}>
            <label style={{ fontWeight: 600, marginBottom: '0.5rem', fontSize: '0.9rem' }}>Duration <span style={{ color: '#e63946' }}>*</span></label>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <select className="form-control" style={{ width: '80px' }} value={durationHours} onChange={e => setDurationHours(e.target.value)}>
                {hourOptions.map(h => <option key={h} value={h}>{h}</option>)}
              </select>
              <span style={{ color: 'var(--text-muted)', fontWeight: 600 }}>h</span>

              <select className="form-control" style={{ width: '80px' }} value={durationMinutes} onChange={e => setDurationMinutes(e.target.value)}>
                {minuteOptions.map(m => <option key={m} value={m}>{m}</option>)}
              </select>
              <span style={{ color: 'var(--text-muted)', fontWeight: 600 }}>m</span>
            </div>
          </div>

          <div style={{ background: 'rgba(59, 130, 246, 0.08)', border: '1px solid rgba(59, 130, 246, 0.2)', padding: '1rem 1.25rem', borderRadius: '10px', display: 'flex', alignItems: 'center', gap: '12px', alignSelf: 'end', height: 'fit-content' }}>
            <span style={{ fontSize: '1.25rem', color: '#3b82f6' }}>ℹ️</span>
            <p style={{ margin: 0, fontSize: '0.82rem', color: '#93c5fd', lineHeight: '1.4' }}>
              Duration will be displayed in format hours and minutes (e.g. 2h 15m).
            </p>
          </div>

        </div>

        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end', marginTop: '3rem', borderTop: '1px solid var(--border)', paddingTop: '1.5rem' }}>
          <button type="button" className="btn btn-secondary" style={{ padding: '0.6rem 1.5rem', borderRadius: '8px', fontWeight: 600 }} onClick={onCancel}>Cancel</button>
          <button type="submit" className="btn btn-primary" style={{ padding: '0.6rem 1.75rem', borderRadius: '8px', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '8px' }}><FaSave size={24} color="dimgray" /> Save</button>
        </div>
      </form>
    </div>
  );
}