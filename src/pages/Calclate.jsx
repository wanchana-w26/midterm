import React, { useEffect } from 'react';

// รับ Props ทั้งหมดเข้ามาจาก App.jsx
function Calclate({ radius, setRadius, height, setHeight, result, setResult }) {

  // ใช้ useEffect เฝ้าดูการเปลี่ยนแปลงของ radius และ height 
  // เมื่อพิมพ์ค่าใดค่าหนึ่ง ฟังก์ชันข้างในนี้จะทำงานทันทีโดยอัตโนมัติ
  useEffect(() => {
    const r = parseFloat(radius);
    const h = parseFloat(height);

    // ตรวจสอบว่าผู้ใช้กรอกตัวเลขครบและถูกต้องหรือไม่
    if (!isNaN(r) && !isNaN(h)) {
      // สูตรคำนวณปริมาตรทรงกระบอก: V = π * r² * h
      const volume = Math.PI * Math.pow(r, 2) * h;
      setResult(volume.toFixed(2)); // อัปเดตผลลัพธ์กลับไปที่ State ใน App.jsx
    } else {
      setResult(''); // ถ้าเคลียร์ค่าอินพุตว่าง ให้ล้างผลลัพธ์ออกด้วย
    }
  }, [radius, height, setResult]); // ใส่ตัวแปรที่ต้องการเฝ้าดูการเปลี่ยนแปลงไว้ที่นี่

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>คำนวณปริมาตรทรงกระบอก (Real-time)</h2>
      
      <div style={styles.form}>
        <div style={styles.inputGroup}>
          <label style={styles.label}>รัศมี (r):</label>
          <input
            type="number"
            step="any"
            value={radius}
            onChange={(e) => setRadius(e.target.value)}
            style={styles.input}
            placeholder="กรอกค่ารัศมี..."
          />
        </div>

        <div style={styles.inputGroup}>
          <label style={styles.label}>ความสูง (h):</label>
          <input
            type="number"
            step="any"
            value={height}
            onChange={(e) => setHeight(e.target.value)}
            style={styles.input}
            placeholder="กรอกค่าความสูง..."
          />
        </div>
      </div>

      {/* ถ้ามีผลคำนวณ ให้แสดงผลลัพธ์ทันทีด้านล่าง */}
      {result && (
        <div style={styles.resultBox}>
          <h3>ผลลัพธ์การคำนวณ:</h3>
          <p style={styles.resultText}>
            ปริมาตรทรงกระบอก ≈ <strong>{result}</strong> ลูกบาศก์หน่วย
          </p>
        </div>
      )}
    </div>
  );
}

const styles = {
  container: {
    maxWidth: '500px',
    margin: '40px auto',
    padding: '20px',
    border: '1px solid #ccc',
    borderRadius: '8px',
    boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
    fontFamily: 'sans-serif',
  },
  title: {
    textAlign: 'center',
    marginBottom: '20px',
    color: '#333',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '15px',
  },
  inputGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '5px',
  },
  label: {
    fontWeight: 'bold',
    color: '#555',
  },
  input: {
    padding: '10px',
    fontSize: '16px',
    borderRadius: '4px',
    border: '1px solid #ccc',
    outline: 'none',
  },
  resultBox: {
    marginTop: '20px',
    padding: '15px',
    backgroundColor: '#e6f7ff',
    borderRadius: '4px',
    borderLeft: '5px solid #1890ff',
  },
  resultText: {
    fontSize: '18px',
    color: '#333',
  }
};

export default Calclate;