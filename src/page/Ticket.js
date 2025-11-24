import React from 'react';
import {Link} from 'react-router-dom';

const Ticket = () => {
  const games = [
    {
      id: 'info1',
      image: [
        "https://www.kbl.or.kr/assets/img/ico/logo/ic-ss.svg ", //삼성 아이콘
        "https://www.kbl.or.kr/assets/img/ico/logo/ic-pega.svg" //가스공사 아이콘
      ],
      date: '2025. 4. 1 (화)',
      date2: '2025. 4. 1 (화) 19:00',
      location: '잠실실내체육관',
      teams: '삼성 vs 한국가스공사',
    },
    {
      id: 'info2',
      image: [
        "https://www.kbl.or.kr/assets/img/ico/logo/ic-kcc.svg", //KCC 아이콘
        "https://www.kbl.or.kr/assets/img/ico/logo/ic-sono.svg" //소노 아이콘
      ],
      date: '2025. 4. 2 (수)',
      date2: '2025. 4. 2 (수) 19:00',
      location: '부산사직체육관',
      teams: 'KCC vs 소노',
    },
    {
      id: 'info3',
      image: [
        "https://www.kbl.or.kr/assets/img/ico/logo/ic-lg.svg", //LG 아이콘
        "https://www.kbl.or.kr/assets/img/ico/logo/ic-kgc.svg" //정관장 아이콘
      ],
      date: '2025. 4. 3 (목)',
      date2: '2025. 4. 3 (목) 19:00',
      location: '창원체육관',
      teams: 'LG vs 정관장',
    },
    {
      id: 'info4',
      image: [
        "https://www.kbl.or.kr/assets/img/ico/logo/ic-hd.svg", //현대모비스 아이콘
        "https://www.kbl.or.kr/assets/img/ico/logo/ic-kt.svg" //KT 아이콘
      ],
      date: '2025. 4. 3 (목)',
      date2: '2025. 4. 3 (목) 19:00',
      location: '울산동천체육관',
      teams: '현대모비스 vs KT',
    },
    {
      id: 'info5',
      image: [
        "https://www.kbl.or.kr/assets/img/ico/logo/ic-kcc.svg", //KCC 아이콘
        "https://www.kbl.or.kr/assets/img/ico/logo/ic-ss.svg" //삼성 아이콘
      ],
      date: '2025. 4. 4 (금)',
      date2: '2025. 4. 4 (금) 19:00',
      location: '부산사직체육관',
      teams: 'KCC vs 삼성',
    },
    {
      id: 'info6',
      image: [
        "https://www.kbl.or.kr/assets/img/ico/logo/ic-sono.svg", //소노 아이콘
        "https://www.kbl.or.kr/assets/img/ico/logo/ic-db.svg" //DB 아이콘
      ],
      date: '2025. 4. 4 (금)',
      date2: '2025. 4. 4 (금) 19:00',
      location: '고양소노아레나',
      teams: '소노 vs DB',
    },
    {
      id: 'info7',
      image: [
        "https://www.kbl.or.kr/assets/img/ico/logo/ic-hd.svg", //현대모비스 아이콘
        "https://www.kbl.or.kr/assets/img/ico/logo/ic-lg.svg" //LG 아이콘
      ],
      date: '2025. 4. 5 (토)',
      date2: '2025. 4. 5 (토) 14:00',
      location: '울산동천체육관',
      teams: '현대모비스 vs LG',
    },{
      id: 'info8',
      image: [
        "https://www.kbl.or.kr/assets/img/ico/logo/ic-kgc.svg", //정관장 아이콘
        "https://www.kbl.or.kr/assets/img/ico/logo/ic-sk.svg" //SK 아이콘
      ],
      date: '2025. 4. 5 (토)',
      date2: '2025. 4. 5 (토) 14:00',
      location: '안양정관장아레나',
      teams: '정관장 vs SK',
    },{
      id: 'info9',
      image: [
        "https://www.kbl.or.kr/assets/img/ico/logo/ic-pega.svg", //가스공사 아이콘
        "https://www.kbl.or.kr/assets/img/ico/logo/ic-kt.svg" //KT 아이콘
      ],
      date: '2025. 4. 5 (토)',
      date2: '2025. 4. 5 (토) 16:00',
      location: '대구체육관',
      teams: '한국가스공사 vs KT',
    },
    
  ];

  const groupedGames = games.reduce((acc, game) => {
    if (!acc[game.date]) acc[game.date] = [];
    acc[game.date].push(game);
    return acc;
  }, {});

  return (
    <>
      <style>
        {`
          .card:hover {
            box-shadow: 0 0.5rem 1.25rem rgba(0, 0, 0, 0.2);
          }
          .card:hover .overlay {
            opacity: 1;
          }
            .overlay {
            position: absolute;
            inset: 0;
            background: rgba(255, 77, 0, 0.71);
            color: white;
            font-size: 1rem;
            font-weight: bold;
            display: flex;
            align-items: center;
            justify-content: center;
            opacity: 0;
            transition: opacity 0.3s ease;
            backdrop-filter: blur(0.3rem);
          }
        `}
      </style>

      <p style={styles.subtitle}>경기 티켓</p>
      {Object.entries(groupedGames).map(([date, gamesOnDate]) => (
        <div key={date}>
          <h2 style={styles.dateTitle}>{date}</h2>
          <div style={styles.gridContainer}>
            {gamesOnDate.map((game) => (
              <Link
              to={`/Ticket/${game.id}`}
              key={game.id}
              className="card"
              style={{...styles.card, textDecoration: 'none', color: 'inherit'}}
            >
              <div style={styles.imageWrapper}>
                {game.image.map((src, i) => (
                  <img key={i}
                      src={src}
                      alt={`팀 ${i + 1}`}
                      style={styles.teamLogo} />
                ))}
              </div>
              <div style={styles.cardBody}>
                <p>{game.date2}</p>
                <p>{game.location}</p>
                <p><strong>{game.teams}</strong></p>
              </div>
              <div className="overlay">티켓 안내</div>
            </Link>
            ))}
          </div>
        </div>
      ))}
    </>
  );
};

const styles = {
  subtitle: {
    fontWeight: 'bold',
    fontSize: '1.5rem',
    textAlign: 'center',
    margin: '3.5rem 0'
  },
  gridContainer: {
    display: 'grid',
    gridTemplateColumns: 'repeat(4, 1fr)',
    gap: '2.5rem',
    padding: '0rem 19.5rem',
    maxWidth: '73.5rem',
    minWidth: '60.5rem',
    margin: 'auto',
  },
  card: {
    position: 'relative',
    background: 'white',
    borderRadius: '0.75rem',
    overflow: 'hidden',
    boxShadow: '0 0.25rem 0.75rem rgba(0,0,0,0.1)',
    transition: '0.3s',
  },
  imageWrapper: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    background: '#f9f9f9',
    height: '11.25rem',
    gap: '1rem',
  },
  teamLogo: {
    height: '5rem',
    objectFit: 'contain',
  },
  cardBody: {
    padding: '0.75rem',
    fontSize: '0.9rem',
    textAlign: 'center',
  },
  overlay: {
    position: 'absolute',
    inset: 0,
    background: 'rgba(0, 0, 0, 0.6)',
    color: 'white',
    fontSize: '0.9rem',
    fontWeight: 'bold',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    opacity: 0,
    transition: 'opacity 0.3s ease',
  },
  dateTitle: {
    fontSize: '1.25rem',
    margin: '3.5rem 0 2rem',
    textAlign: 'center',
  }
};

export default Ticket;