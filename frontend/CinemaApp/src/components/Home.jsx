import React from 'react';
import Dashboard from './Dashboard';

const Home = ({ moviesCount = 0, directorsCount = 0, onNavigate }) => {
  return (
    <Dashboard 
      stats={{ directors: directorsCount, movies: moviesCount }} 
      setView={onNavigate} 
    />
  );
};

export default Home;