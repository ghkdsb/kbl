import React from 'react';
import {Link} from 'react-router-dom';

const Media = () => {
  const videos = [
    {
      id: 'video1',
      thumbnail: 'https://i.ytimg.com/vi/EOfAArf2C3Q/hq720.jpg?sqp=-oaymwEnCNAFEJQDSFryq4qpAxkIARUAAIhCGAHYAQHiAQoIGBACGAY4AUAB&rs=AOn4CLA1dlYe64U9-5pGsJYWgjQx7wYFNw',
      title: '[한국가스공사 vs KT] 4/18 6강 플레이오프 4차전 I 2024-25 KCC 프로농구 I 하이라이트',
      date: '2025.04.18'
    },
    {
      id: 'video2',
      thumbnail: 'https://i.ytimg.com/vi/UTzBXme8RDg/hq720.jpg?sqp=-oaymwEnCNAFEJQDSFryq4qpAxkIARUAAIhCGAHYAQHiAQoIGBACGAY4AUAB&rs=AOn4CLApCc2pRS3_U-qJQp57f-fneofWMg',
      title: '[정관장 vs 현대모비스] 4/17 6강 플레이오프 3차전 I 2024-25 KCC 프로농구 I 하이라이트',
      date: '2025.04.17'
    },
    {
      id: 'video3',
      thumbnail: 'https://i.ytimg.com/vi/93DiSUMfenY/hq720.jpg?sqp=-oaymwEnCNAFEJQDSFryq4qpAxkIARUAAIhCGAHYAQHiAQoIGBACGAY4AUAB&rs=AOn4CLBxG968VrToR8v1UaR7z7-8XoZMtA',
      title: '[한국가스공사 vs KT] 4/16 6강 플레이오프 3차전 I 2024-25 KCC 프로농구 I 하이라이트',
      date: '2025.04.16'
    },
    {
      id: 'video4',
      thumbnail: 'https://i.ytimg.com/vi/3hEghsUQeNQ/hq720.jpg?sqp=-oaymwEnCNAFEJQDSFryq4qpAxkIARUAAIhCGAHYAQHiAQoIGBACGAY4AUAB&rs=AOn4CLAGWZ-_Tn4GMuF5nTOksCSIXTV9Tg',
      title: '[현대모비스 vs 정관장] 4/15 6강 플레이오프 2차전 I 2024-25 KCC 프로농구 I 하이라이트',
      date: '2025.04.15'
    },
    {
      id: 'video5',
      thumbnail: 'https://i.ytimg.com/vi/l5BXHkF_FzY/hq720.jpg?sqp=-oaymwEnCNAFEJQDSFryq4qpAxkIARUAAIhCGAHYAQHiAQoIGBACGAY4AUAB&rs=AOn4CLCHj_9rVSbBWGdiMypmkmQL8PkyBA',
      title: '[KT vs 한국가스공사] 4/14 6강 플레이오프 2차전 I 2024-25 KCC 프로농구 I 하이라이트',
      date: '2025.04.14'
    }
  ];

  return (
    <>
      <style>
        {`
          .thumbnail:hover {
            filter: brightness(70%);
            transition: filter 0.3s ease;
          }
        `}
      </style>

      <section style={styles.section}>
        <p style={styles.subtitle}>하이라이트</p>
        {videos.map((video) => (
          <div key={video.id}
              style={styles.item}>
            <Link to={`/Media/${video.id}`}>
                <img
                    src={video.thumbnail}
                    alt={video.title}
                    className="thumbnail"
                    style={styles.thumbnail}
                />
            </Link>
            <div style={styles.info}>
              <h3 style={styles.title}>{video.title}</h3>
              <p style={styles.meta}>{video.date}</p>
            </div>
          </div>
        ))}
      </section>
    </>
  );
};

const styles = {
  section: {
    padding: '2rem 9rem',
    display: 'flex',
    flexDirection: 'column',
    gap: '2rem',
    alignItems: 'center',
  },
  subtitle: {
    fontWeight: 'bold',
    fontSize: '1.5rem',
  },
  item: {
    display: 'flex',
    gap: '1rem',
    alignItems: 'center',
    backgroundColor: '#f4f4f4',
    borderRadius: '0.75rem',
    padding: '1rem',
    width: '70%',
  },
  thumbnail: {
    width: '12.5rem',
    height: '7.5rem',
    borderRadius: '0.6rem',
    objectFit: 'cover',
    cursor: 'pointer',
  },
  info: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
  },
  title: {
    fontSize: '1.1rem',
    fontWeight: 'bold',
    marginBottom: '2.5rem',
  },
  meta: {
    fontSize: '0.9rem',
    color: 'gray',
  }
};

export default Media;