import React from 'react';

const GoodsInfo5 = () => {
  return (
    <section style={styles.section}>
      <p style={styles.subtitle}>상세 정보</p>
      <div style={styles.container}>
        <div style={styles.imageBox}>
          <img 
            src="https://shopby-images.cdn-nhncommerce.com/20241213/190343.766247000/%EC%9D%91%EC%9B%90%EB%8F%84%EA%B5%AC__NEW-V%ED%81%AC%EB%9E%A9_%EB%A9%94%EC%9D%B8%ED%8E%98%EC%9D%B4%EC%A7%80.png"
            alt="응원도구"
            style={styles.image}
          />
        </div>

        <div style={styles.infoBox}>
          <h2 style={styles.title}>SK나이츠 V크랩</h2>
          <p><strong>판매가</strong> <span style={styles.price}>₩12,000</span></p>
          <p><strong>구분</strong> <span style={styles.team}>SK나이츠</span></p>
          <p><strong>옵션</strong> <span style={styles.option}>옵션이 없는 제품입니다.</span></p><br/>
        </div>
      </div>

      <div style={styles.description}>
        <hr style={styles.hr}/>
        <p>LED 응원봉 입니다. 흔들면 소리가 나요!</p>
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
  option: {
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

export default GoodsInfo5;