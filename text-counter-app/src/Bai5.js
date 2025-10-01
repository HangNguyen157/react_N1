import React, { useState } from 'react';

function RegisterForm() {
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(null);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};
    if (!form.name.trim()) newErrors.name = 'Tên không được để trống';
    if (!form.email.trim()) newErrors.email = 'Email không được để trống';
    if (!form.password.trim()) newErrors.password = 'Mật khẩu không được để trống';
    setErrors(newErrors);
    if (Object.keys(newErrors).length === 0) {
      setSubmitted(form);
    } else {
      setSubmitted(null);
    }
  };

  return (
  <div style={{ maxWidth: 350, marginLeft: '20px', marginTop: '20px', fontFamily: 'sans-serif' }}>
      <h2>Bài 5</h2>
      <h3>Form Đăng ký</h3>
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: 12 }}>
          <label>Tên</label><br />
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            style={{ width: '100%', padding: 6, fontSize: 15 }}
          />
          {errors.name && <div style={{ color: 'red', fontSize: 13 }}>{errors.name}</div>}
        </div>
        <div style={{ marginBottom: 12 }}>
          <label>Email</label><br />
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            style={{ width: '100%', padding: 6, fontSize: 15 }}
          />
          {errors.email && <div style={{ color: 'red', fontSize: 13 }}>{errors.email}</div>}
        </div>
        <div style={{ marginBottom: 12 }}>
          <label>Mật khẩu</label><br />
          <input
            type="password"
            name="password"
            value={form.password}
            onChange={handleChange}
            style={{ width: '100%', padding: 6, fontSize: 15 }}
          />
          {errors.password && <div style={{ color: 'red', fontSize: 13 }}>{errors.password}</div>}
        </div>
        <button type="submit" style={{ padding: '8px 20px', fontSize: 16 }}>Đăng ký</button>
      </form>
      {submitted && (
        <div style={{ marginTop: 24, background: '#f6f6f6', padding: 16, borderRadius: 6 }}>
          
          <h3>Thông tin đã nhập:</h3>
          <div><b>Tên:</b> {submitted.name}</div>
          <div><b>Email:</b> {submitted.email}</div>
          <div><b>Mật khẩu:</b> {submitted.password}</div>
        </div>
      )}
    </div>
  );
}

export default RegisterForm;
