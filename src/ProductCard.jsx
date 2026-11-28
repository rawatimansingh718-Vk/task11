function ProductCard({ name, price, rating, inStock }) {
  const formattedPrice = new Intl.NumberFormat('en-US').format(price);
  const safeRating = Math.max(0, Math.min(5, rating));

  return (
    <div style={{
      background: '#ffffff',
      border: '1px solid #e2e8f0',
      borderRadius: '14px',
      padding: '22px',
      width: '260px',
      boxShadow: '0 4px 12px rgba(0,0,0,0.06)'
    }}>
      <div style={{ fontSize: '38px', marginBottom: '12px' }}>🎧</div>

      <h3 style={{ color: '#1e293b', margin: '8px 0' }}>
        {name}
      </h3>

      <p style={{ fontSize: '21px', fontWeight: 'bold', color: '#2563eb' }}>
        ₩{formattedPrice}
      </p>

      <p style={{ color: '#f59e0b', fontSize: '18px' }}>
        {'★'.repeat(Math.floor(safeRating))}
        {safeRating % 1 >= 0.5 ? '½' : ''}
        {'☆'.repeat(5 - Math.ceil(safeRating))}
      </p>

      <p style={{ color: '#64748b' }}>
        {safeRating} / 5 stars
      </p>

      <strong style={{
        color: inStock ? '#15803d' : '#dc2626',
        background: inStock ? '#dcfce7' : '#fee2e2',
        padding: '7px 12px',
        borderRadius: '20px',
        display: 'inline-block'
      }}>
        {inStock ? 'In Stock' : 'Out of Stock'}
      </strong>
    </div>
  );
}

export default ProductCard;
