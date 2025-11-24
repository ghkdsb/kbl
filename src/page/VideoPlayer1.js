import React from 'react';

const VideoPlayer1 = () => {
  return (
    <div style={styles.container}>
      <div style={styles.videoWrapper}>
        <video width="100%" controls autoPlay muted loop>
          <source src="/videos/video1.mp4" type="video/mp4"/>
        </video>
        <h2 style={styles.title}>
          [한국가스공사 vs KT] 4/18 6강 플레이오프 4차전 I 2024-25 KCC 프로농구 I 하이라이트
        </h2>
        <p style={styles.date}>
          2025. 4. 18
        </p>
      </div>
    </div>
  );
};

const styles = {
  container: {
    padding: '4rem 0',
    display: 'flex',
    justifyContent: 'center',
  },
  videoWrapper: {
    width: '80%',
    maxWidth: '80rem',
    position: 'relative',
  },
  title: {
    textAlign: 'left',
    marginTop: '1.5rem',
    fontSize: '1.5rem',
  },
  date: {
    fontSize: '1rem',
    color: 'gray'
  }
};

export default VideoPlayer1;