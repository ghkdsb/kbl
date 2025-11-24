import React from 'react';
import {Link} from 'react-router-dom';

const Navbar = () => {
    return (
        <>
        <style>
        {`
          .navMein {
            text-decoration: none;
            color: black;
            transition: color 0.1s ease;
          }
          .navMein:hover {
            color: #FF7819;
          }
        `}
      </style>

        <nav style={styles.nav}>
                <img src="https://upload.wikimedia.org/wikipedia/ko/b/b7/%ED%95%9C%EA%B5%AD%ED%94%84%EB%A1%9C%EB%86%8D%EA%B5%AC.png"
                alt="KBL로고"
                style={styles.logo}
                ></img>
            <div style={styles.menuContainer}>
                <ul style={styles.menu}>
                    <li><Link to="/Match" className="navMein">경기 일정</Link></li>
                    <li><Link to="/Team" className="navMein">팀</Link></li>
                    <li><Link to="/Media" className="navMein">하이라이트</Link></li>
                    <li><Link to="/Ticket" className="navMein">티켓</Link></li>
                    <li><Link to="/Goods" className="navMein">굿즈</Link></li>
                </ul>
            </div>
            <div style={styles.navLine}></div>
        </nav>
        <div style={{ height: '11.5rem' }}></div>
        </>
    );
};


const styles = {
    nav: {
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        backgroundColor: '#fff',
        color: '#000',
        zIndex: '500',
        flexDirection: 'column',
        boxShadow: '0 1rem 0 #1F2D68, 0 1.5rem 0.75rem rgb(255, 120, 41)'
    },
    logo: {
        display: 'flex',
        width: '100%',
        maxWidth: '3.75rem',
        margin: '0.8rem',
        padding: '0.5rem 2rem'
    },
    menuContainer: {
        flex: 1,
        display: 'flex',
        justifyContent: 'center',
    },
    menu: {
        listStyle: 'none',
        display: 'flex',
        alignItems: 'center',
        gap: '13.5rem',
        margin: '1.3rem',
        fontWeight: 'bold',
        fontSize: '1.2rem'
    }
};

export default Navbar;