import React from 'react'

const Footer = () => {
    return (
        <footer style={styles.footer}>
            <p>YouTube / Instagram / Post / Facebook</p>
            <p>KBL Tel 02 - 2106 - 3000 Fax 02 - 2106 - 3091 서울특별시 강남구 도산대로 110 케이비엘 센터 (5, 6층)</p>
        </footer>
    );
};

const styles = {
    footer: {
        backgroundColor: '#1F2D68',
        color: '#B1B1B1',
        padding: '3rem',
        textAling: 'center',
        marginTop: '10rem',
        height: '15rem',
    },
};

export default Footer;