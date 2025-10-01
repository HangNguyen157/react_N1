import React, { useState, useEffect } from 'react';

function TrafficLight() {
  const lights = ['red', 'green', 'yellow'];
  const [currentLight, setCurrentLight] = useState('red');

  const changeLight = () => {
    const currentIndex = lights.indexOf(currentLight);
    const nextIndex = (currentIndex + 1) % lights.length;
    setCurrentLight(lights[nextIndex]);
  };

  useEffect(() => {
    const interval = setInterval(changeLight, 2000);
    return () => clearInterval(interval);
  }, [currentLight]);

  const getLightStyle = (color) => ({
    width: '60px',
    height: '60px',
    borderRadius: '50%',
    margin: '10px 0',
    backgroundColor: color === currentLight ? color : '#ccc',
    border: '2px solid #333',
  });

  return (
  <div style={{ padding: '20px' }}>
    <h2>Bài 2</h2>
    <h3>Đèn giao thông</h3>
    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
      <div style={getLightStyle('red')}></div>
      <div style={getLightStyle('yellow')}></div>
      <div style={getLightStyle('green')}></div>
    </div>
    <button onClick={changeLight} style={{ marginTop: '20px', padding: '8px 16px' }}>
      Chuyển đèn
    </button>
  </div>
);

}

export default TrafficLight;
