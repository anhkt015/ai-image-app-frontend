import React, { useState } from 'react';
import axios from 'axios';

function MultiImageAnalyzer({ ocrResults }) {
  const [selectedImages, setSelectedImages] = useState([]);
  const [aiResponses, setAiResponses] = useState({});
  const [loading, setLoading] = useState(false);

  const toggleSelect = (url) => {
    setSelectedImages((prev) =>
      prev.includes(url) ? prev.filter((u) => u !== url) : [...prev, url]
    );
  };

  const analyzeImages = async () => {
    setLoading(true);
    const responses = {};

    for (const url of selectedImages) {
      try {
        const res = await axios.post(
          'https://stunning-reflection-production.up.railway.app/analyze',
          {
            image_url: url,
            question: 'Ảnh này có nội dung gì?'
          }
        );

        // Kiểm tra phản hồi từ backend
        if (res.data && res.data.answer) {
          responses[url] = res.data.answer;
        } else {
          responses[url] = '⚠️ Không nhận được kết quả từ AI';
        }
      } catch (err) {
        // Hiển thị lỗi chi tiết nếu có
        responses[url] = `❌ Lỗi khi gọi AI: ${err.message}`;
      }
    }

    setAiResponses(responses);
    setLoading(false);
  };

  return (
    <div style={{ marginTop: '2rem' }}>
      <h2>🧠 Phân tích nhiều ảnh bằng AI</h2>
      <p>Chọn ảnh bạn muốn gửi AI:</p>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
        {ocrResults.map((frame, idx) => (
          <div
            key={idx}
            style={{
              border: selectedImages.includes(frame.image_url)
                ? '2px solid blue'
                : '1px solid #ccc',
              padding: '0.5rem',
              borderRadius: '8px',
              width: '220px'
            }}
          >
            <img
              src={frame.image_url}
              alt={`Frame ${idx}`}
              width="200"
              onClick={() => toggleSelect(frame.image_url)}
              style={{ cursor: 'pointer', borderRadius: '4px' }}
            />
            <p style={{ fontSize: '0.9rem', marginTop: '0.5rem' }}>{frame.text}</p>
          </div>
        ))}
      </div>

      <button
        onClick={analyzeImages}
        disabled={loading || selectedImages.length === 0}
        style={{
          marginTop: '1rem',
          padding: '0.5rem 1rem',
          backgroundColor: '#007bff',
          color: '#fff',
          border: 'none',
          borderRadius: '4px',
          cursor: 'pointer'
        }}
      >
        {loading ? '⏳ Đang xử lý...' : 'Gửi ảnh đến AI'}
      </button>

      {Object.keys(aiResponses).length > 0 && (
        <div style={{ marginTop: '2rem' }}>
          <h3>📋 Kết quả từ AI:</h3>
          {selectedImages.map((url, idx) => (
            <div key={idx} style={{ marginBottom: '1rem' }}>
              <img src={url} alt={`Result ${idx}`} width="200" />
              <p>
                <strong>AI trả lời:</strong> {aiResponses[url]}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default MultiImageAnalyzer;
