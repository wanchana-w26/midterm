import { useState } from 'react';

// 1. Import หน้าต่างๆ จากโฟลเดอร์ pages มาใช้งาน (เช็กตัวสะกดตามรูปของคุณเป๊ะๆ)
import Home from './pages/Home';
import Calclate from './pages/Calclate'; 
import FethApi from './pages/FethApi';   

function App() {
  // สร้าง State สำหรับควบคุมว่าจะแสดง "หน้าไหน" (เริ่มต้นที่หน้า home)
  const [page, setPage] = useState('home');

  // สร้าง State 3 ตัวที่คุณต้องการ
  const [radius, setRadius] = useState('');
  const [height, setHeight] = useState('');
  const [result, setResult] = useState(null);

  // ฟังก์ชันสลับการแสดงผลหน้าตาตาม State 'page'
  const renderPage = () => {
    if (page === 'home') {
      return <Home />;
    } else if (page === 'calculate') {
      return (
        <Calclate 
          radius={radius} setRadius={setRadius}
          height={height} setHeight={setHeight}
          result={result} setResult={setResult}
        />
      );
    } else if (page === 'fetch') {
      return <FethApi />;
    }
  };

  // สไตล์สำหรับ Navbar แบบง่ายๆ
  const navStyle = {
    display: 'flex',
    gap: '20px',
    padding: '15px 20px',
    background: '#2c3e50',
  };

  const buttonStyle = {
    background: 'none',
    border: 'none',
    color: '#fff',
    cursor: 'pointer',
    fontSize: '16px',
    fontWeight: 'bold'
  };

  return (
    <div>
      {/* ส่วนของ Navbar ที่ใช้ปุ่มธรรมดาในการสลับหน้า */}
      <nav style={navStyle}>
        <button style={buttonStyle} onClick={() => setPage('home')}>หน้าแรก (Home)</button>
        <button style={buttonStyle} onClick={() => setPage('calculate')}>คำนวณ (Calculate)</button>
        <button style={buttonStyle} onClick={() => setPage('fetch')}>ดึงข้อมูล (Fetch API)</button>
      </nav>

      {/* ส่วนแสดงเนื้อหาของแต่ละหน้าตามที่เรากดเลือก */}
      <div style={{ padding: '20px' }}>
        {renderPage()}
      </div>
    </div>
  );
}

export default App;