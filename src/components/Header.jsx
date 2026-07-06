// src/components/Header.jsx
const Header = () => {
  // Define styles as an object
  const headerStyle = {
    backgroundColor: '#2c3e50',
    padding: '20px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    color: 'white'
  };

  const navStyle = {
    display: 'flex',
    gap: '30px',
    marginTop: '10px',
    paddingTop: '10px',
    borderTop: '1px solid #444'
  };

  return (
    <header style={headerStyle}>
      <img src="/src/assets/profile\ pic.png" alt="Logo" style={{ height: '80px' }} />
      
      <nav style={navStyle}>
        <a href="#home" style={{ color: 'white', textDecoration: 'none' }}>HOME</a>
        <a href="#menu" style={{ color: 'white', textDecoration: 'none' }}>MENU</a>
        <a href="#story" style={{ color: 'white', textDecoration: 'none' }}>OUR STORY</a>
        <a href="#contact" style={{ color: 'white', textDecoration: 'none' }}>CONTACT</a>
      </nav>
    </header>
  );
};

export default Header;