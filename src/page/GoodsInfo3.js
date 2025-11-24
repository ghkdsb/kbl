import React from 'react';

const GoodsInfo3 = () => {
  return (
    <section style={styles.section}>
      <p style={styles.subtitle}>상세 정보</p>
      <div style={styles.container}>
        <div style={styles.imageBox}>
          <img 
            src="https://shopby-images.cdn-nhncommerce.com/20250114/154725.664324000/%EC%8D%B8_%ED%99%88%20%EC%9C%A0%EB%8B%88%ED%8F%BC%ED%82%A4%EB%A7%81.jpg"
            alt="키링"
            style={styles.image}
          />
        </div>

        <div style={styles.infoBox}>
          <h2 style={styles.title}>[KBL] 2024-25 올스타전 플레이어 유니폼 키링 (홈)</h2>
          <p><strong>판매가</strong> <span style={styles.price}>₩12,000</span></p>
          <p><strong>구분</strong> <span style={styles.team}>KBL</span></p>
          <div style={{marginTop: '1rem'}}>
            <label htmlFor="player"><strong>옵션</strong></label><br/>
            <select id="player" style={styles.select}>
              <option>선수명</option>
              <option>1 유기상</option>
              <option>2 허훈</option>
              <option>3 허웅</option>
              <option>3 박무빈</option>
              <option>3 큰정현</option>
              <option>4 이재도</option>
              <option>4 김낙현</option>
              <option>6 박지훈</option>
              <option>8 안영준</option>
              <option>12 문정현</option>
              <option>18 구탕</option>
              <option>34 자밀 워니</option>
            </select>
          </div>
        </div>
      </div>

      <div style={styles.description}>
        <hr style={styles.hr}/>
        <p>2024-25 올스타전 플레이어 홈 유니폼 키링입니다.</p>
        <p>1 유기상</p>
        <p>2 허훈</p>
        <p>3 허웅</p>
        <p>3 박무빈</p>
        <p>3 큰정현</p>
        <p>4 이재도</p>
        <p>4 김낙현</p>
        <p>6 박지훈</p>
        <p>8 안영준</p>
        <p>12 문정현</p>
        <p>18 구탕</p>
        <p>34 자밀 워니</p>
      </div>
    </section>
  );
};

const styles = {
  section: {
    padding: '0rem 6rem',
  },
  subtitle: {
    fontWeight: 'bold',
    fontSize: '1.5rem',
    textAlign: 'center',
    margin: '3.5rem 0'
  },
  container: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'flex-start',
    marginBottom: '3rem',
  },
  imageBox: {
    padding: '0 4rem',
    flex: '1',
    borderRadius: '1rem',
    width: '25rem',
    height: '25rem',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'flex-end',
  },
  image: {
    maxWidth: '100%',
    maxHeight: '100%',
    objectFit: 'contain',
    borderRadius: '1rem',
  },
  infoBox: {
    flex: '1',
    textAlign: 'left',
    fontSize: '1rem',
    lineHeight: '2rem',
  },
  title: {
    fontSize: '1.5rem',
    fontWeight: 'bold',
    marginBottom: '1rem',
  },
  price: {
    fontWeight: 'bold',
    fontSize: '1.1rem',
    marginLeft: '1rem',
  },
  team: {
    marginLeft: '1rem'
  },
  select: {
    padding: '0.5rem',
    fontSize: '1rem',
    marginTop: '0.5rem',
    width: '12.5rem',
  },
  description: {
    textAlign: 'center',
    fontSize: '1rem',
    color: '#333',
  },
  hr: {
    margin: '2rem auto',
    width: '80%',
  }
};

export default GoodsInfo3;