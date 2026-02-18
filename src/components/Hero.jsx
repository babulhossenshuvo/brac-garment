import React from 'react';
import { motion } from 'framer-motion';
import './Hero.css';

const Hero = () => {
    return (
        <section className="hero">
            {/* Background with Motion */}
            <div className="hero-bg-wrapper">
                <motion.img
                    src="/assets/images/hero-colorful.png"
                    alt="Abstract Colorful Fabric"
                    className="hero-bg-image"
                    initial={{ scale: 1.1 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 10, ease: "easeOut" }}
                />
                <div className="orb orb-1"></div>
                <div className="orb orb-2"></div>
            </div>

            <div className="hero-overlay-gradient"></div>

            <div className="hero-content">
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                >
                    <h1 className="hero-title">
                        Vibrant <br />
                        <span style={{ color: 'transparent', WebkitTextStroke: '1px white' }}>Innovation</span>
                    </h1>
                </motion.div>

                <motion.p
                    className="hero-subtitle"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.8, delay: 0.6 }}
                >
                    Redefining garment manufacturing with fusion of artistic expression and hyper-precision engineering.
                </motion.p>

                <motion.div
                    className="hero-actions"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.8 }}
                >
                    <motion.button
                        className="btn btn-primary"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                    >
                        Explore Collection
                    </motion.button>

                    <motion.button
                        className="btn btn-secondary"
                        style={{ background: 'rgba(255,255,255,0.1)', borderColor: 'rgba(255,255,255,0.3)', color: 'white', backdropFilter: 'blur(10px)' }}
                        whileHover={{ scale: 1.05, background: 'rgba(255,255,255,0.2)' }}
                        whileTap={{ scale: 0.95 }}
                    >
                        Watch Film
                    </motion.button>
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
