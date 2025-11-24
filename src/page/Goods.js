import React from 'react';
import {Link} from 'react-router-dom';

const goodsList = [
  {id: 'goods1',
    name: 'SK나이츠 24-25시즌 레플리카 Home_Red_선수마킹',
    price: '₩65,000',
    image: 'https://shopby-images.cdn-nhncommerce.com/Mall-No-IEpx/20241011/175337.320730000/%EB%A0%88%ED%94%8C%EB%A6%AC%EC%B9%B4_%EC%A0%95%EA%B7%9C%EB%A6%AC%EA%B7%B8_%ED%99%88_%EB%A9%94%EC%9D%B8%ED%8E%98%EC%9D%B4%EC%A7%80.png'
  },
  {id: 'goods2',
    name: '[KBL] 프렌즈 스트레스볼 (공아지)',
    price: '₩20,000',
    image: 'https://shopby-images.cdn-nhncommerce.com/20250228/163327.278347000/%EC%8D%B8%EB%84%AC.jpg'
  },
  {id: 'goods3',
    name: '[KBL] 2024-25 올스타전 플레이어 유니폼 키링 (홈)',
    price: '₩12,000',
    image: 'https://shopby-images.cdn-nhncommerce.com/20250114/154725.664324000/%EC%8D%B8_%ED%99%88%20%EC%9C%A0%EB%8B%88%ED%8F%BC%ED%82%A4%EB%A7%81.jpg'
  },
  {id: 'goods4',
    name: '[KBL] 2024-25 올스타전 플레이어 명찰 (홈)',
    price: '₩7,000',
    image: 'https://shopby-images.cdn-nhncommerce.com/20250114/160241.493273000/%EC%8D%B8_%ED%99%88%20%EB%AA%85%EC%B0%B0.jpg'
  },
  {id: 'goods5',
    name: 'SK나이츠 V크랩',
    price: '₩12,000',
    image: 'https://shopby-images.cdn-nhncommerce.com/20241213/190343.766247000/%EC%9D%91%EC%9B%90%EB%8F%84%EA%B5%AC__NEW-V%ED%81%AC%EB%9E%A9_%EB%A9%94%EC%9D%B8%ED%8E%98%EC%9D%B4%EC%A7%80.png'
  },
  {id: 'goods6',
    name: '[KBL] 2024-2025 오피셜 컬렉션 카드 (INNER)',
    price: '₩40,000',
    image: 'https://shopby-images.cdn-nhncommerce.com/20250115/201527.695720000/%EC%8D%B8_%EC%98%A4%ED%94%BC%EC%85%9C%EC%B9%B4%EB%93%9C.jpg?283x337'
  },
];

const Goods = () => {
  return (
    <>
    <style>
      {`
        .goods-card {
          position: relative;
          overflow: hidden;
          border-radius: 1rem;
          background: white;
          box-shadow: 0 0.25rem 0.5rem rgba(0,0,0,0.1);
          transition: 0.3s;
          padding: 1.2rem;
          max-width: 20rem;
          margin: 0 auto;
        }

        .goods-card img {
          width: 100%;
          aspect-ratio: 1 / 1;
          object-fit: cover;
          border-radius: 0.5rem;
          margin-bottom: 1rem;
          transition: 0.3s ease;
        }

        .goods-card .overlay {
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

        .goods-card:hover .overlay {
          opacity: 1;
        }
      `}
    </style>

    <section style={styles.section}>
      <p style={styles.title}>굿즈 상품</p>
      <div style={styles.grid}>
        {goodsList.map((item) => (
          <Link 
            to={`/Goods/${item.id}`} 
            key={item.id} 
            style={{ textDecoration: 'none', color: 'inherit' }}>
            <div className="goods-card">
            <div className="overlay">상세 보기</div>
              <img src={item.image} alt={item.name}/>
              <p style={styles.name}>{item.name}</p>
              <p style={styles.price}>{item.price}</p>
            </div>
          </Link>
        ))}
      </div>
    </section>
    </>
  );
};

const styles = {
  section: {
    padding: '0 19.5rem',
    textAlign: 'center',
  },
  title: {
    fontSize: '1.5rem',
    fontWeight: 'bold',
    textAlign: 'center',
    margin: '3.5rem 0.625rem'
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(3, 1fr)',
    gap: '2.5rem 1rem',
  },
  card: {
    maxWidth: '20rem',
    borderRadius: '1rem',
    boxShadow: '0 0.25rem 0.5rem rgba(0,0,0,0.1)',
    padding: '1.2rem',
    textAlign: 'center',
    transition: '0.3s',
    margin: '0 auto',
  },
  image: {
    width: '100%',
    aspectRatio: '1 / 1',
    objectFit: 'cover',
    borderRadius: '0.5rem',
    marginBottom: '1rem',
  },
  name: {
    fontSize: '1rem',
    fontWeight: 'bold',
    marginBottom: '0.5rem',
    minHeight: '3.2rem',
  },
  price: {
    color: '#f60',
    fontWeight: '500',
    fontSize: '0.95rem',
  }
};

export default Goods;