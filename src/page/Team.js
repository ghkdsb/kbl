import React from 'react';
import {Link} from 'react-router-dom';

const Team = () => {
  const teamLogos = [
    {name: "소노", url: "sono", src: "https://www.kbl.or.kr/assets/img/ico/logo/ic-sono.svg", alt: "소노아이콘"},
    {name: "가스공사", url: "pega", src: "https://www.kbl.or.kr/assets/img/ico/logo/ic-pega.svg", alt: "가스공사아이콘"},
    {name: "KCC", url: "kcc", src: "https://www.kbl.or.kr/assets/img/ico/logo/ic-kcc.svg", alt: "KCC아이콘"},
    {name: "삼성", url: "thunders", src: "https://www.kbl.or.kr/assets/img/ico/logo/ic-ss.svg", alt: "삼성아이콘"},
    {name: "SK", url: "sk", src: "https://www.kbl.or.kr/assets/img/ico/logo/ic-sk.svg", alt: "SK아이콘"},
    {name: "KT", url: "kt", src: "https://www.kbl.or.kr/assets/img/ico/logo/ic-kt.svg", alt: "KT아이콘"},
    {name: "정관장", url: "red", src: "https://www.kbl.or.kr/assets/img/ico/logo/ic-kgc.svg", alt: "정관장아이콘"},
    {name: "현대모비스", url: "phoebus", src: "https://www.kbl.or.kr/assets/img/ico/logo/ic-hd.svg", alt: "현대모비스아이콘"},
    {name: "DB", url: "db", src: "https://www.kbl.or.kr/assets/img/ico/logo/ic-db.svg", alt: "DB아이콘"},
    {name: "LG", url: "lg", src: "https://www.kbl.or.kr/assets/img/ico/logo/ic-lg.svg", alt: "LG아이콘"},
  ];

  return (
    <>
    <style>
      {`
        .team-box {
          position: relative;
          overflow: hidden;
          border-radius: 1rem;
          background: white;
          box-shadow: 0 0.25rem 0.75rem rgba(0,0,0,0.1);
          transition: 0.3s;
          padding: 1.2rem;
          max-width: 20rem;
          margin: 0 auto;
        }

        .team-box img {
          width: 100%;
          aspect-ratio: 1 / 1;
          object-fit: cover;
          border-radius: 0.5rem;
          margin-bottom: 1rem;
          transition: 0.3s ease;
        }

        .team-box .overlay {
          position: absolute;
          inset: 0;
          background: rgba(255, 77, 0, 0.71);
          backdrop-filter: blur(3px);
          display: flex;
          justify-content: center;
          align-items: center;
          color: white;
          font-weight: bold;
          font-size: 1.2rem;
          opacity: 0;
          transition: 0.3s ease;
          z-index: 1;
          border-radius: 1rem;
        }

        .team-box:hover .overlay {
          opacity: 1;
        }
      `}
    </style>

      <p style={styles.subtitle}>팀</p>
      <section style={styles.teamSection}>
        {teamLogos.map((team, i) => (
          <Link
            to={`/Team/${team.url}`}
            key={i}
            className="team-box"
            style={{ textDecoration: 'none'}}>
            <div className="overlay">선수단</div>
          <img src={team.src} alt={team.alt} style={styles.teamLogo} />
          </Link>
        ))}
      </section>
    </>
  );
};

const styles = {
  teamSection: {
    textAlign: 'center',
    padding: '0 19.5rem',
    display: 'flex',
    flexWrap: 'wrap',
    justifyContent: 'center',
    alignItems: 'center',
    gap: '3rem',
  },
  subtitle: {
    fontWeight: 'bold',
    fontSize: '1.5rem',
    textAlign: 'center',
    margin: '56px 0'
  },
  teamLogo: {
    width: '10rem',
    height: 'auto',
    display: 'block',
  }
};

export default Team;