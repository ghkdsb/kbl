import React from 'react';

const TicketInfo1 = () => {
  return (
    <section style={styles.section}>
      <p style={styles.subtitle}>티켓 안내</p>


      <div style={styles.matchCard}>
        <div style={styles.teamBox}>
          <img src="https://www.kbl.or.kr/assets/img/ico/logo/ic-ss.svg" alt="서울 삼성 썬더스" style={styles.logo}/>
          <div style={styles.teamInfo}>
            <span style={styles.teamName}>서울 삼성 썬더스</span>
          </div>
        </div>

        <div style={styles.vsBox}>
          <span style={styles.vs}>VS</span>
        </div>

        <div style={styles.teamBox}>
          <div style={styles.teamInfoRight}>
          <span style={styles.teamName}>대구 한국가스공사 페가수스</span>
          </div>
          <img src="https://www.kbl.or.kr/assets/img/ico/logo/ic-pega.svg" alt="대구 한국가스공사 페가수스" style={styles.logo}/>
        </div>
      </div>


      <div style={styles.matchInfo}>
        <p><strong>2025.04.01 (화)</strong> · <strong>19:00</strong> · <strong>잠실실내체육관</strong></p>
      </div>


      <p style={styles.title}>좌석 가격 안내</p>

      <table style={styles.table}>
        <thead>
          <tr>
            <th style={styles.th}>구분</th>
            <th style={styles.th}>좌석</th>
            <th style={styles.th}>정가</th>
            <th style={styles.th}>좌석</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td rowSpan="7" style={styles.tdBold}>1층</td>
            <td style={styles.td}>P석</td>
            <td style={styles.td}>99,000</td>
            <td style={styles.td}>2인석</td>
          </tr>
          <tr>
            <td style={styles.td}>H석</td>
            <td style={styles.td}>65,000</td>
            <td style={styles.td}>기록지 제공<br/>선수단 입장시 하이파이브</td>
          </tr>
          <tr>
            <td style={styles.td}>A석</td>
            <td style={styles.td}>65,000</td>
            <td style={styles.td}>기록지 제공</td>
          </tr>
          <tr>
            <td style={styles.td}>VR석</td>
            <td style={styles.td}>45,000</td>
            <td style={styles.td}>선수단 입장시 하이파이브<br/>(홈벤치쪽 좌석만 해당)</td>
          </tr>
          <tr>
            <td style={styles.td}>R석</td>
            <td style={styles.td}>40,000</td>
            <td style={styles.td}></td>
          </tr>
          <tr>
            <td style={styles.td}>S석</td>
            <td style={styles.td}>30,000</td>
            <td style={styles.td}></td>
          </tr>
          <tr>
            <td style={styles.td}>뜸들이다석</td>
            <td style={styles.td}>35,000</td>
            <td style={styles.td}>뜸들이다 도시락 제공</td>
          </tr>




          <tr>
            <td rowSpan="5" style={styles.tdBold}>2층</td>
            <td style={styles.td}>일반석 (성인)</td>
            <td style={styles.td}>16,000</td>
            <td style={styles.td}></td>
          </tr>
          <tr>
            <td style={styles.td}>일반석 (소인)</td>
            <td style={styles.td}>12,000</td>
            <td style={styles.td}>만 36개월 이상, 초중고생</td>
          </tr>
          <tr>
            <td style={styles.td}>응원석 (성인)</td>
            <td style={styles.td}>18,000</td>
            <td style={styles.td}></td>
          </tr>
          <tr>
            <td style={styles.td}>응원석 (소인)</td>
            <td style={styles.td}>14,000</td>
            <td style={styles.td}>만 36개월 이상, 초중고생</td>
          </tr>
          <tr>
            <td style={styles.td}>커플석</td>
            <td style={styles.td}>41,000</td>
            <td style={styles.td}>좌석별 테마석(2인석)</td>
          </tr>
          <tr>
            <td style={styles.td}>휠체어석</td>
            <td style={styles.td}>7,500</td>
            <td style={styles.td}>휠체어 탑승자만 구매 가능</td>
          </tr>
        </tbody>
      </table>
    </section>
  );
};

const styles = {
  title: {
    fontWeight: 'bold',
    fontSize: '1.5rem',
    textAlign: 'center',
    margin: '7rem 0',
    marginBottom: '2rem'
  },
  section: {
    padding: '2rem 20%',
    textAlign: 'center',
  },
  subtitle: {
    fontWeight: 'bold',
    fontSize: '1.5rem',
    marginBottom: '3.5rem'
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
  table: {
    width: '100%',
    borderCollapse: 'collapse',
    boxShadow: '0 0.25rem 0.5rem rgba(0,0,0,0.1)',
    borderSpacing: '0',         
    borderRadius: '1rem',     
    overflow: 'hidden',        
  },
  th: {
    backgroundColor: '#1F2D68',
    color: '#fff',
    padding: '1rem',
    border: '1px solid #ddd',
    fontSize: '1rem'
  },
  td: {
    padding: '1rem',
    border: '1px solid #ddd',
    fontSize: '0.95rem',
    textAlign: 'center',
    verticalAlign: 'middle'
  },
  tdBold: {
    padding: '1rem',
    border: '1px solid #ddd',
    fontWeight: 'bold',
    fontSize: '1rem',
    backgroundColor: '#f2f2f2',
    textAlign: 'center'
  }
};

export default TicketInfo1;