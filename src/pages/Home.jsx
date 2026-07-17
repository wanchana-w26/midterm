import React from 'react';

function Home() {
  return (
    <div style={styles.container}>
      <h1 style={styles.heading}>การคำนวณปริมาตรทรงกระบอก</h1>
      <p style={styles.subHeading}>สูตรดังนี้</p>
      
      {/* แสดงสัญลักษณ์ทางคณิตศาสตร์จริงตามที่คุณต้องการ */}
      <p style={styles.formula}>
        ราคาหลังหักส่วนลด = π*รัศมี<sup>2</sup> * ความสูง
      </p>
    </div>
  );
}

const styles = {
  container: { padding: '20px', fontFamily: 'sans-serif' },
  heading: { fontSize: '32px', fontWeight: 'bold', marginBottom: '10px' },
  subHeading: { fontSize: '20px', margin: '0 0 10px 60px' },
  formula: { fontSize: '18px', margin: '0 0 0 120px', whiteSpace: 'pre-wrap' },
};

export default Home;