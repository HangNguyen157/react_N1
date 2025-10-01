import React from 'react';

function ProductItem({ product, onAddToCart }) {
  return (
    <div style={{ border: '1px solid #ccc', padding: '10px', marginBottom: '10px', borderRadius: '6px' }}>
      <h3>{product.name}</h3>
      <p>Giá: {product.price}đ</p>
      <button
        onClick={() => onAddToCart(product)}
        style={{
          padding: '6px 12px',
          backgroundColor: 'green',
          color: 'white',
          border: 'none',
          borderRadius: '4px',
          cursor: 'pointer',
        }}
      >
        Thêm vào giỏ
      </button>
    </div>
  );
}

export default ProductItem;
