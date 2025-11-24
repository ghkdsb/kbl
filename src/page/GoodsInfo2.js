import React from 'react';

const GoodsInfo2 = () => {
  return (
    <section style={styles.section}>
      <p style={styles.subtitle}>상세 정보</p>
      <div style={styles.container}>
        <div style={styles.imageBox}>
          <img 
            src="https://shopby-images.cdn-nhncommerce.com/20250228/163327.278347000/%EC%8D%B8%EB%84%AC.jpg"
            alt="스트레스볼"
            style={styles.image}
          />
        </div>

        <div style={styles.infoBox}>
          <h2 style={styles.title}>[KBL] 프렌즈 스트레스볼 (공아지)</h2>
          <p><strong>판매가</strong> <span style={styles.price}>₩20,000</span></p>
          <p><strong>구분</strong> <span style={styles.team}>KBL</span></p>
          <p><strong>옵션</strong> <span style={styles.option}>옵션이 없는 제품입니다.</span></p><br/>
        </div>
      </div>

      <div style={styles.description}>
        <hr style={styles.hr}/>
        <p>한 손에 쏙 들어오는 크기의 공아지 스트레스 볼!</p>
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

export default GoodsInfo2;