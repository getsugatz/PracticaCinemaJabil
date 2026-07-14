import React from 'react';
import Dashboard from './Dashboard';

const Home = ({ moviesCount = 0, directorsCount = 0, onNavigate }) => {
  return (
    <Dashboard 
      moviesCount={moviesCount} 
      directorsCount={directorsCount} 
      onNavigate={onNavigate} 
    />
  );
};

export default Home;