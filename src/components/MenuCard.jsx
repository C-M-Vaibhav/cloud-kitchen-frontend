// src/components/MenuCard.jsx
const MenuCard = ({ name, description, price, onOrder }) => (
  <div className="card">
    <div style={{ padding: '20px' }}>
      <h3>{name}</h3>
      <p style={{ color: '#666' }}>{description}</p>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <strong>₹{price}</strong>
      </div>
    </div>
  </div>
);

export default MenuCard;