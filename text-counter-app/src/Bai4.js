import React, { useState } from 'react';
import ProductItem from './ProductItem';

function Bai4() {
  const products = [
    { id: 1, name: 'Sản phẩm A', price: 100 },
    { id: 2, name: 'Sản phẩm B', price: 200 },
    { id: 3, name: 'Sản phẩm C', price: 300 },
  ];

  const [cart, setCart] = useState([]);

  const handleAddToCart = (product) => {
    setCart([...cart, product]);
  };

  const totalItems = cart.length;
  const totalPrice = cart.reduce((sum, item) => sum + item.price, 0);

  return (
  <div style={{ maxWidth: 350, marginLeft: '20px', marginTop: '20px' }}>
      <h2>Bài 4</h2>
      <h3>Giỏ hàng: {totalItems} sản phẩm, tổng tiền: {totalPrice}đ</h3>

      {products.map((product) => (
        <ProductItem key={product.id} product={product} onAddToCart={handleAddToCart} />
      ))}
    </div>
  );
}

export default Bai4;
