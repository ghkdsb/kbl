import React from 'react';

const GoodsInfo1 = () => {
  return (
    <section style={styles.section}>
      <p style={styles.subtitle}>상세 정보</p>
      <div style={styles.container}>
        <div style={styles.imageBox}>
          <img 
            src="https://shopby-images.cdn-nhncommerce.com/Mall-No-IEpx/20241011/175337.320730000/%EB%A0%88%ED%94%8C%EB%A6%AC%EC%B9%B4_%EC%A0%95%EA%B7%9C%EB%A6%AC%EA%B7%B8_%ED%99%88_%EB%A9%94%EC%9D%B8%ED%8E%98%EC%9D%B4%EC%A7%80.png"
            alt="유니폼"
            style={styles.image}
          />
        </div>

        <div style={styles.infoBox}>
          <h2 style={styles.title}>SK나이츠 24-25시즌 레플리카 Home_Red_선수마킹</h2>
          <p><strong>판매가</strong> <span style={styles.price}>₩65,000</span></p>
          <p><strong>구분</strong> <span style={styles.team}>SK나이츠</span></p>
          <div style={{marginTop: '1rem'}}>
            <label htmlFor="size"><strong>옵션</strong></label><br/>
            <select id="size" style={styles.select}>
              <option>사이즈</option>
              <option>XS</option>
              <option>S</option>
              <option>M</option>
              <option>L</option>
              <option>XL</option>
              <option>2XL</option>
            </select>
          </div>
        </div>
      </div>

      <div style={styles.description}>
        <hr style={styles.hr} />
        <p>2024-25 시즌 SK 나이츠 정규 홈 레플리카 유니폼입니다. 마킹 가능!</p>
        <p>0번 김태훈</p>
        <p>2번 이민서</p>
        <p>3번 최원혁</p>
        <p>4번 강재민</p>
        <p>5번 김선형</p>
        <p>6번 전성환</p>
        <p>7번 박민우</p>
        <p>8번 안영준</p>
        <p>9번 고메즈 델 리아노</p>
        <p>11번 선상혁</p>
        <p>13번 전희철</p>
        <p>14번 최부경</p>
        <p>15번 양준</p>
        <p>20번 김건우</p>
        <p>22번 오재현</p>
        <p>23번 김형빈</p>
        <p>28번 김지후</p>
        <p>31번 힉스</p>
        <p>34번 워니</p>
        <p>37번 문가온</p>
        <p>41번 오세근</p>
        <p>93번 장문호</p>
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

export default GoodsInfo1;