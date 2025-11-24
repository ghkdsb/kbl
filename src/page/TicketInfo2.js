import React from 'react';

const TicketInfo2 = () => {
  return (
    <section style={styles.section}>
      <p style={styles.subtitle}>티켓 안내</p>


      <div style={styles.matchCard}>
        <div style={styles.teamBox}>
          <img src="https://www.kbl.or.kr/assets/img/ico/logo/ic-kcc.svg" alt="부산 KCC 이지스" style={styles.logo}/>
          <div style={styles.teamInfo}>
            <span style={styles.teamName}>부산 KCC 이지스</span>
          </div>
        </div>

        <div style={styles.vsBox}>
          <span style={styles.vs}>VS</span>
        </div>

        <div style={styles.teamBox}>
          <div style={styles.teamInfoRight}>
          <span style={styles.teamName}>고양 소노 스카이거너스</span>
          </div>
          <img src="https://www.kbl.or.kr/assets/img/ico/logo/ic-sono.svg" alt="고양 소노 스카이거너스" style={styles.logo}/>
        </div>
      </div>


      <div style={styles.matchInfo}>
        <p><strong>2025.04.02 (수)</strong> · <strong>19:00</strong> · <strong>부산사직체육관</strong></p>
      </div>


      <p style={styles.title}>좌석 가격 안내</p>

      <div style={styles.container}>
      <table style={styles.table}>
        <thead>
          <tr>
            <th style={styles.th}>권종</th>
            <th style={styles.th}>좌석</th>
            <th style={styles.th}>주중 / EASL (3경기)</th>
            <th style={styles.th}>주말 / 공휴일</th>
          </tr>
        </thead>
        <tbody>

          <tr>
            <td rowSpan="5" style={styles.floor}>1층</td>
            <td style={styles.td}>F석</td>
            <td style={styles.td}>45,000</td>
            <td style={styles.td}>50,000</td>
          </tr>
          <tr>
            <td style={styles.td}>익사이팅석1~4</td>
            <td style={styles.td}>30,000</td>
            <td style={styles.td}>33,000</td>
          </tr>
          <tr>
            <td style={styles.td}>익사이팅석5~6</td>
            <td style={styles.td}>25,000</td>
            <td style={styles.td}>28,000</td>
          </tr>
          <tr>
            <td style={styles.td}>커플석 (2인기준)</td>
            <td style={styles.td}>45,000</td>
            <td style={styles.td}>50,000</td>
          </tr>
          <tr>
            <td style={styles.td}>A석</td>
            <td style={styles.td}>20,000</td>
            <td style={styles.td}>22,000</td>
          </tr>





          <tr>
            <td rowSpan="4" style={styles.floor}>2층</td>
            <td style={styles.td}>일반석 (응원석)</td>
            <td style={styles.td}>13,000</td>
            <td style={styles.td}></td>
          </tr>
          <tr>
            <td style={styles.td}>일반석 (응원석 - 청소년)</td>
            <td style={styles.td}>11,000</td>
            <td style={styles.td}></td>
          </tr>
          <tr>
            <td style={styles.td}>일반석 (2층)</td>
            <td style={styles.td}>12,000</td>
            <td style={styles.td}></td>
          </tr>
          <tr>
            <td style={styles.td}>일반석 (청소년)</td>
            <td style={styles.td}>10,000</td>
            <td style={styles.td}></td>
          </tr>





          <tr>
            <td rowSpan="2" style={styles.floor}>3, 4층</td>
            <td style={styles.td}>일반석 (3,4층)</td>
            <td style={styles.td}>10,000</td>
            <td style={styles.td}></td>
          </tr>
          <tr>
            <td style={styles.td}>일반석 (3,4층 - 청소년)</td>
            <td style={styles.td}>8,000</td>
            <td style={styles.td}></td>
          </tr>
        </tbody>
      </table>
    </div>
    </section>
  );
};

const styles = {
  section: {
    padding: '0 20%',
    textAlign: 'center',
  },
  subtitle: {
    fontWeight: 'bold',
    fontSize: '1.5rem',
    margin: '3.5rem'
  },
  matchCard: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#ffffff',
    padding: '1rem 2rem',
    borderRadius: '1rem',
    boxShadow: '0 0.25rem 0.5rem rgba(0, 0, 0, 0.1)',
    marginBottom: '1.5rem',
    gap: '1rem'
  },
  teamBox: {
    display: 'flex',
    alignItems: 'center',
    gap: '1rem',
    flex: 1,
    justifyContent: 'center'
  },
  logo: {
    width: '6rem',
    height: '6rem',
    objectFit: 'contain'
  },
  teamInfo: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-start'
  },
  teamInfoRight: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-end'
  },
  teamName: {
    fontSize: '1.5rem',
    fontWeight: 'bold',
    marginBottom: '0.2rem'
  },
  vsBox: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '0 1rem'
  },
  vs: {
    fontSize: '1.5rem',
    fontWeight: 'bold',
    color: '#888'
  },
  matchInfo: {
    fontSize: '1rem',
    backgroundColor: '#fff',
    padding: '0.75rem 1.5rem',
    borderRadius: '0.75rem',
    boxShadow: '0 0.25rem 0.5rem rgba(0,0,0,0.1)',
    marginBottom: '2rem',
    color: '#333'
  },
  scoreBox: {
    backgroundColor: '#1F2D68',
    padding: '2rem',
    borderRadius: '1rem',
    display: 'inline-block',
    boxShadow: '0 0.25rem 0.5rem rgba(0,0,0,0.1)'
  },
  container: {
    padding: '2rem 20%',
    textAlign: 'center',
  },
  title: {
    fontWeight: 'bold',
    fontSize: '1.5rem',
    textAlign: 'center',
    margin: '7rem 0',
    marginBottom: '2rem'
  },
  table: {
    width: '100%',
    borderCollapse: 'collapse',
    boxShadow: '0 0.25rem 0.5rem rgba(0,0,0,0.1)',
    borderRadius: '0.75rem',
    overflow: 'hidden'
  },
  th: {
    backgroundColor: '#1F2D68',
    color: '#fff',
    padding: '1rem',
    fontSize: '1rem',
    border: '1px solid #e0e0e0'
  },
  td: {
    backgroundColor: '#fff',
    padding: '1rem',
    fontSize: '0.95rem',
    textAlign: 'center',
    border: '1px solid #ddd'
  },
  floor: {
    backgroundColor: '#f2f2f2',
    color: '#000',
    fontWeight: 'bold',
    fontSize: '1rem',
    padding: '3rem',
    border: '1px solid #e0e0e0'
  }
};

export default TicketInfo2;