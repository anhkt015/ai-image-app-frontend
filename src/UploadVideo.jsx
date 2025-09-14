import React, { useState } from 'react';
import axios from 'axios';

function UploadVideo({ setOcrResults }) {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleUpload = async () => {
    if (!file) {
      alert("Vui lòng chọn video trước khi gửi.");
      return;
    }

    const formData = new FormData();
    formData.append('file', file);

    try {
      setLoading(true);
      const res = await axios.post(
        'https://stunning-reflection-production.up.railway.app/process_video',
        formData
      );
      console.log("Kết quả từ API:", res.data);
      setOcrResults(res.data.frames || []);
    } catch (error) {
      console.error("Lỗi khi gửi video:", error);
      alert("Gửi video thất bại. Kiểm tra kết nối hoặc định dạng.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: '2rem', fontFamily: 'sans-serif' }}>
      <h2>📤 Upload Video</h2>
      <input
        type="file"
        accept="video/mp4"
        onChange={(e) => setFile(e.target.files[0])}
      />
      <button onClick={handleUpload} style={{ marginLeft: '1rem' }}>
        Gửi
      </button>

      {loading && <p>⏳ Đang xử lý video...</p>}
    </div>
  );
}

export default UploadVideo;


