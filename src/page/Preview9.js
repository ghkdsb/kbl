const Preview9 = () => {
    return (
      <section style={styles.section}>
        <p style={styles.subtitle}>경기 기록</p>
  
  
        <div style={styles.matchCard}>
          <div style={styles.teamBox}>
            <img src="https://www.kbl.or.kr/assets/img/ico/logo/ic-hd.svg" alt="대구 한국가스공사 페가수스" style={styles.logo} />
            <div style={styles.teamInfo}>
              <span style={styles.teamName}>대구 한국가스공사 페가수스</span>
              <span style={styles.score}>83</span>
            </div>
          </div>
  
          <div style={styles.vsBox}>
            <span style={styles.vs}>VS</span>
          </div>
  
          <div style={styles.teamBox}>
            <div style={styles.teamInfoRight}>
            <span style={styles.teamName}>수원 KT 소닉붐</span>
              <span style={styles.score}>74</span>
            </div>
            <img src="https://www.kbl.or.kr/assets/img/ico/logo/ic-lg.svg" alt="수원 KT 소닉붐" style={styles.logo} />
          </div>
        </div>
  
  
        <div style={styles.matchInfo}>
          <p><strong>2025.04.05 (토)</strong> · <strong>16:00</strong> · <strong>대구체육관</strong></p>
        </div>
  
  
        <div style={styles.scoreBox}>
          <table style={styles.table}>
            <thead>
              <tr>
                <th style={styles.th}>1Q</th>
                <th style={styles.th}>2Q</th>
                <th style={styles.th}>3Q</th>
                <th style={styles.th}>4Q</th>
                <th style={styles.th}>EQ</th>
                <th style={styles.th}>TOTAL</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td style={styles.td}>20</td>
                <td style={styles.td}>23</td>
                <td style={styles.td}>22</td>
                <td style={styles.td}>18</td>
                <td style={styles.td}>-</td>
                <td style={styles.td}>83</td>
              </tr>
              <tr>
                <td style={styles.td}>13</td>
                <td style={styles.td}>18</td>
                <td style={styles.td}>25</td>
                <td style={styles.td}>18</td>
                <td style={styles.td}>-</td>
                <td style={styles.td}>74</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    );
  };
  
  const styles = {
    section: {
      padding: '2rem 20%',
      textAlign: 'center',
    },
    subtitle: {
      fontWeight: 'bold',
      fontSize: '24px',
      marginBottom: '56px'
    },
    matchCard: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      backgroundColor: '#ffffff',
      padding: '1rem 2rem',
      borderRadius: '1rem',
      boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)',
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
      fontSize: '1rem',
      fontWeight: 600,
      marginBottom: '0.2rem'
    },
    score: {
      fontSize: '2rem',
      fontWeight: 'bold'
    },
    vsBox: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '0 1rem'
    },
    vs: {
      fontSize: '1.5rem',
      fontWeight: 700,
      color: '#888'
    },
    matchInfo: {
      fontSize: '1rem',
      backgroundColor: '#fff',
      padding: '0.75rem 1.5rem',
      borderRadius: '0.75rem',
      boxShadow: '0 2px 5px rgba(0,0,0,0.1)',
      marginBottom: '2rem',
      color: '#333'
    },
    scoreBox: {
      backgroundColor: '#1F2D68',
      padding: '2rem',
      borderRadius: '1rem',
      display: 'inline-block',
      boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
    },
    table: {
      borderCollapse: 'collapse',
      color: '#fff',
      width: '100%',
      minWidth: '500px'
    },
    th: {
      border: '1px solid #ffffff55',
      padding: '0.8rem',
      backgroundColor: '#002b7a',
      fontWeight: 'bold'
    },
    td: {
      border: '1px solid #ffffff33',
      padding: '0.8rem',
      textAlign: 'center'
    }
  };
  
  export default Preview9;