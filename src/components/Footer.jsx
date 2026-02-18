import React from 'react';
import './Footer.css';

const Footer = () => {
    return (
        <footer className="footer" id="contact">
            <div className="footer-container">
                <div className="footer-brand">
                    <h2>BRAC</h2>
                    <p>
                        Pioneering the future of garment manufacturing with advanced technology, sustainable practices, and precision engineering.
                    </p>
                    <div className="social-links">
                        {/* Add icons here later */}
                    </div>
                </div>

                <div className="footer-column">
                    <h4>Products</h4>
                    <ul className="footer-links">
                        <li><a href="#">Consumer Wear</a></li>
                        <li><a href="#">Industrial Textiles</a></li>
                        <li><a href="#">Smart Fabrics</a></li>
                        <li><a href="#">Accessories</a></li>
                    </ul>
                </div>

                <div className="footer-column">
                    <h4>Company</h4>
                    <ul className="footer-links">
                        <li><a href="#">About Us</a></li>
                        <li><a href="#">Careers</a></li>
                        <li><a href="#">Sustainability</a></li>
                        <li><a href="#">Newsroom</a></li>
                    </ul>
                </div>

                <div className="footer-column">
                    <h4>Support</h4>
                    <ul className="footer-links">
                        <li><a href="#">Contact Support</a></li>
                        <li><a href="#">Supply Chain</a></li>
                        <li><a href="#">Partner Portal</a></li>
                        <li><a href="#">Legal</a></li>
                    </ul>
                </div>
            </div>

            <div className="footer-bottom">
                <span>© 2026 BRAC Garments. All rights reserved.</span>
                <span>Privacy Policy | Terms of Use</span>
            </div>
        </footer>
    );
};

export default Footer;
