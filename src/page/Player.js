import React from 'react';

const Player = ({ teamName, players }) => {
  return (
    <div style={styles.container}>
      <h2 style={styles.title}>{teamName} 선수단</h2>
      <div style={styles.grid}>
        {players.map((player, index) => (
          <div key={index} style={styles.card}>
            <img
              src={player.image}
              alt={player.name}
              style={styles.image}
            />
            <p style={styles.name}>{player.name}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

const styles = {
  container: {
    padding: '0 25rem',
    textAlign: 'center',
    backgroundColor: '#fff',
    minHeight: '100vh',
  },
  title: {
    fontSize: '24px',
    fontWeight: '600',
    margin: '56px',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(140px, 1fr))',
    gap: '6rem 4rem',
    justifyItems: 'center',
  },
  card: {
    width: '180px',
    height: '230px',
    backgroundColor: '#fff',
    borderRadius: '18px',
    //padding: '12px',
    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.08)',
  },
  image: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    borderRadius: '8px',
  },
  name: {
    fontSize: '1.25rem',
    fontWeight: '400',
    color: '#000',
    marginTop: '10px',
  },
};

export default Player;