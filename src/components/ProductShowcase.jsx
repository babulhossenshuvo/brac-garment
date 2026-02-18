import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import './ProductShowcase.css';

const ProductShowcase = ({
    title,
    subtitle,
    description,
    image,
    features = [],
    align = 'left',
    theme = 'light',
    color = '#00e5ff' // Accent color for glow
}) => {
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start end", "end start"]
    });

    const y = useTransform(scrollYProgress, [0, 1], [100, -100]);
    const opacity = useTransform(scrollYProgress, [0, 0.3, 0.8, 1], [0, 1, 1, 0]);
    const scale = useTransform(scrollYProgress, [0, 0.5], [0.8, 1]);

    return (
        <section
            ref={ref}
            className={`product-showcase ${theme === 'dark' ? 'dark-theme' : 'light-theme'}`}
            style={{ '--glow-color': color }}
        >
            {/* Parallax Background Text */}
            <motion.div
                className="showcase-bg-text"
                style={{
                    [align === 'left' ? 'right' : 'left']: '-10%',
                    y: y
                }}
            >
                {subtitle}
            </motion.div>

            <div className="showcase-container" style={{ flexDirection: align === 'right' ? 'row-reverse' : 'row' }}>

                <motion.div
                    className="showcase-content"
                    initial={{ opacity: 0, x: align === 'left' ? -50 : 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true, margin: "-100px" }}
                >
                    <span className="tagline" style={{ color: color }}>
                        {subtitle}
                    </span>
                    <h2 className="showcase-title">
                        {title.split(' ').map((word, i) => (
                            <span key={i} style={{ display: 'inline-block', marginRight: '0.25em' }}>
                                {i === 1 ? <span style={{ color: color }}>{word}</span> : word}
                            </span>
                        ))}
                    </h2>
                    <p className="showcase-desc">{description}</p>

                    <div className="specs-grid">
                        {features.map((feature, i) => (
                            <div key={i} className="spec-item">
                                <motion.h5
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.2 + (i * 0.1) }}
                                    viewport={{ once: true }}
                                >
                                    {feature.value}
                                </motion.h5>
                                <p>{feature.label}</p>
                            </div>
                        ))}
                    </div>

                    <motion.button
                        className="btn btn-primary"
                        style={{ background: theme === 'dark' ? 'white' : 'black', color: theme === 'dark' ? 'black' : 'white', boxShadow: 'none' }}
                        whileHover={{ scale: 1.05, background: color, color: 'black' }}
                        whileTap={{ scale: 0.95 }}
                    >
                        View Details
                    </motion.button>
                </motion.div>

                <div className="showcase-image-wrapper">
                    <div className="blob-bg"></div>
                    <motion.img
                        src={image}
                        alt={title}
                        className="showcase-image"
                        style={{ scale }}
                    />
                </div>

            </div>
        </section>
    );
};

export default ProductShowcase;
