import React, { useState } from 'react';

function TodoList() {
  const [task, setTask] = useState('');
  const [todos, setTodos] = useState([]);

  const handleAdd = () => {
    if (task.trim() === '') return;
    setTodos([...todos, task]);
    setTask('');
  };

  const handleDelete = (index) => {
    const newTodos = todos.filter((_, i) => i !== index);
    setTodos(newTodos);
  };

  return (
    <div style={{ padding: '20px' }}>
      <h2>Bài 3</h2>
      <h3>Danh sách công việc</h3>
      <div style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
        <input
            type="text"
            value={task}
            onChange={(e) => setTask(e.target.value)}
            placeholder="Nhập công việc..."
            style={{
        padding: '8px',
        width: '250px', // hoặc '200px' nếu bạn muốn ngắn hơn nữa
        borderRadius: '4px',
        border: '1px solid #ccc',
          }}
        />
        <button
          onClick={handleAdd}
          style={{
            padding: '8px 16px',
            backgroundColor: 'green',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
          }}
        >
          Thêm
        </button>
      </div>

      <ul style={{ padding: 0, listStyle: 'none' }}>
        {todos.map((todo, idx) => (
          <li
            key={idx}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              marginBottom: '8px',
              padding: '6px 10px',
              border: '1px solid #ddd',
              borderRadius: '6px',
              backgroundColor: '#f9f9f9',
            }}
          >
            <span>{todo}</span>
            <button
              onClick={() => handleDelete(idx)}
              style={{
                color: 'white',
                background: 'red',
                border: 'none',
                borderRadius: '4px',
                padding: '4px 10px',
                cursor: 'pointer',
              }}
            >
              Xóa
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TodoList;
