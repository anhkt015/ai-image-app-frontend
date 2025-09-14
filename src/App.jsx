import React, { useState } from 'react';
import UploadVideo from './UploadVideo';
import MultiImageAnalyzer from './MultiImageAnalyzer';

function App() {
  const [ocrResults, setOcrResults] = useState([]);

  return (
    <div style={{ padding: '2rem' }}>
      <h1>AI Video OCR Demo</h1>

      {/* 📤 Phần upload video và xử lý OCR */}
      <UploadVideo setOcrResults={setOcrResults} />

      {/* 🧠 Phân tích nhiều ảnh bằng AI */}
      {ocrResults.length > 0 && <MultiImageAnalyzer ocrResults={ocrResults} />}

      {/* 🧠 Khung AI đọc ảnh trực tiếp */}
      <div style={{ marginTop: '3rem' }}>
        <h2>🧠 AI đọc ảnh trực tiếp</h2>
        <p>Dán ảnh hoặc URL ảnh đã lọc để AI phân tích nội dung:</p>
        <iframe
          src="https://prithivmlmods-tiny-vlms-lab.hf.space"
          width="100%"
          height="600px"
          style={{ border: '1px solid #ccc', borderRadius: '8px' }}
          title="AI đọc ảnh"
        ></iframe>
      </div>
    </div>
  );
}

export default App;
