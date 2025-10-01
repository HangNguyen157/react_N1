import React, { useState } from 'react';

function TextCounter() {
  const [text, setText] = useState('');

  const handleChange = (e) => {
    setText(e.target.value);
  };

  const charCount = text.length;
  const isOverLimit = charCount > 100;

  return (
    <div style={{ marginLeft: '20px', marginTop: '20px' }}>
      <h2>Bài 1</h2>
      <h3>Bộ đếm ký tự</h3>
      <input
        type="text"
        value={text}
        onChange={handleChange}
        placeholder="Nhập văn bản..."
        style={{
          width: 140,
          padding: 6,
          fontSize: 14,
          border: isOverLimit ? '2px solid red' : '1px solid #ccc',
        }}
      />
      <p>Số ký tự: {charCount}</p>
      {isOverLimit && (
        <p style={{ color: 'red' }}>
        </p>
      )}
    </div>
  );
}

export default TextCounter;
