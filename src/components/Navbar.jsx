import React, { useState, useEffect } from 'react';
import './Navbar.css';

const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
            <div className="navbar-container">
                <a href="/" className="nav-logo">
                    BRAC
                </a>

                <div className="nav-links">
                    <a href="#products" className="nav-link">Products</a>
                    <a href="#manufacturing" className="nav-link">Manufacturing</a>
                    <a href="#innovation" className="nav-link">Innovation</a>
                    <a href="#sustainability" className="nav-link">Sustainability</a>
                </div>

                <div className="nav-actions">
                    <a href="#contact" className="btn btn-primary" style={{ padding: '8px 20px', fontSize: '0.85rem' }}>
                        Inquire Now
                    </a>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
