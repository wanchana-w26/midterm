import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

function NotFound() {
  const navigate = useNavigate();
  const [countdown, setCountdown] = useState(5); // สร้าง State สำหรับนับถอยหลัง 5 วินาที

  useEffect(() => {
    // 1. ทำระบบนับถอยหลังแสดงบนหน้าจอทุกๆ 1 วินาที
    const timer = setInterval(() => {
      setCountdown((prev) => prev - 1);
    }, 1000);

    // 2. ตั้งเวลา 5 วินาที (5000 มิลลิวินาที) ให้เด้งไปหน้าแรก
    const redirectTimeout = setTimeout(() => {
      navigate('/'); // ลิงก์ไปยังหน้า Home
    }, 5000);

    // เคลียร์ฟังก์ชันเมื่อ Component ถูกปิดออกไป เพื่อป้องกัน Memory Leak
    return () => {
      clearInterval(timer);
      clearTimeout(redirectTimeout);
    };
  }, [navigate]);

  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
      height: '70vh',
      fontFamily: 'sans-serif',
      textAlign: 'center'
    }}>
      <h1 style={{ fontSize: '48px', color: '#e74c3c', marginBottom: '10px' }}>
        Page not found 404
      </h1>
      <p style={{ fontSize: '18px', color: '#555' }}>
        ขออภัย ไม่พบหน้าเว็บที่คุณต้องการ
      </p>
      <p style={{ marginTop: '20px', padding: '10px 20px', background: '#f8f9fa', borderRadius: '5px', border: '1px solid #ddd' }}>
        ระบบกำลังพากลับไปยัง <strong>หน้าแรก (Home)</strong> ภายใน{' '}
        <span style={{ color: '#e74c3c', fontWeight: 'bold', fontSize: '20px' }}>
          {countdown}
        </span>{' '}
        วินาที...
      </p>
    </div>
  );
}

export default NotFound;