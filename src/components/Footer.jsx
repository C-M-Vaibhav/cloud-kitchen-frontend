// src/components/Footer.jsx
const Footer = () => {
  return (
    <footer id="contact-section" className="site-footer">
      {/* Top Section: Call to Action */}
      <div className="footer-cta">
        <h2>Say Hello!</h2>
        <p>Want to collaborate or have a question?</p>
        <button className="cta-button">Learn More</button>
      </div>

      {/* Bottom Section: Contact Info & Copyright */}
      <div className="footer-bottom">
        <div className="contact-details">
          <h4>Swami Cloud Kitchen</h4>
          <p>📍 Gadag, Karnataka</p>
          <p>📞 +91 99999 99999</p>
          <p>✉️ info@swamicloud.com</p>
        </div>
        <div className="copyright">
          <p>&copy; 2026 Swami Cloud Kitchen. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;