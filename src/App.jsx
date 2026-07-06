import { useEffect, useState } from 'react';
import { getMenu, getBrand } from './dataService';
import './App.css';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';

function App() {
  const [items, setItems] = useState([]);
  const [brand, setBrand] = useState({ name: "Swami Cloud Kitchen", tagline: "" });

  useEffect(() => {
    getMenu().then(data => setItems(data)).catch(console.error);
    getBrand().then(data => setBrand(data)).catch(console.error);
  }, []);

  return (
    <div className="app-container">
      {/* 1. Sticky Navbar */}
      <nav className="navbar">
        <div className="nav-brand">Swami Cloud Kitchen Pure Veg</div>
        <div className="nav-links">
          <a href="#home">HOME</a>
          <a href="#menu">MENU</a>
          <a href="#story">OUR STORY</a>
          <a href="#contact-section">CONTACT</a>
        </div>
      </nav>

      {/* 2. Hero Section */}
      <header className="hero-section" id="home">
        <div className="hero-overlay">
          <h1>Swami Cloud Kitchen</h1>
          <p className="hero-subtitle">Fresh • Homely • Hygienic • Delicious</p>
        </div>
      </header>

      <main className="slider-container" id="menu">
        <h2 className="section-title">Our Signature Menu</h2>
        {items.map((item) => {
          // Check if image exists; if not, use a default
          console.log(item);
          console.log(item.image_url);
          const fileName = item.image_url ? item.image_url.split('/').pop() : 'default-food.jpg';

          // 2. Force the path to be in the public/images folder
          const finalPath = `/images/${fileName}`;
          console.log(finalPath);
          return (
            <SwiperSlide key={item.id}>
              <div
                className="card"
                style={{
                  backgroundImage: `url(${finalPath})`, // Clean, simple path                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                  backgroundColor: '#eee' // Shows grey if image fails to load
                }}
              >
                <div className="card-overlay">
                  <h3>{item.name}</h3>
                  <p className="description">{item.description}</p>
                  <div className="price-tag">₹{item.price}</div>
                  <button className="order-btn">Add to Order</button>
                </div>
              </div>
            </SwiperSlide>
          );
        })}
      </main>

      {/* 4. How It Works Section */}
      <section id="contact-section" className="process-section">
        <h2 className="section-title">How It Works</h2>
        <div className="process-grid">
          <div className="process-card">
            <div className="icon">📱</div>
            <h3>Place Order</h3>
            <p>Order through our website or call us directly.</p>
          </div>
          <div className="process-card">
            <div className="icon">🍳</div>
            <h3>Freshly Cooked</h3>
            <p>We prepare your meal with fresh, hygienic ingredients.</p>
          </div>
          <div className="process-card">
            <div className="icon">🚚</div>
            <h3>Fast Delivery</h3>
            <p>Enjoy your hot, homely meal delivered to your doorstep.</p>
          </div>
        </div>
      </section>

      {/* 5. Our Story Section */}
      <section id="story" className="story-section">
        <div className="story-container">
          <h2 className="section-title">Our Story</h2>
          <div className="story-content">
            <div className="story-text">
              <h3>Crafted with Love & Tradition</h3>
              <p>At <strong>{brand.name}</strong>, we believe that food is an emotion. Founded in Gadag, our kitchen was born to provide meals that taste like home.</p>
              <p>We hand-pick our ingredients and follow traditional recipes, ensuring every meal is a warm, healthy experience.</p>
            </div>
            <div className="story-highlight">
              <p>✨ <strong>Fresh</strong> • Homely • Hygienic • Delicious ✨</p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Footer */}
      <footer className="site-footer">
        <p>© 2026 {brand.name}. All Rights Reserved.</p>
      </footer>
    </div>
  );
}

export default App;