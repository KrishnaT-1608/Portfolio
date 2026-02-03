import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Github, Linkedin, Mail } from 'lucide-react';
import { PERSONAL_INFO, SOCIAL_LINKS } from '../utils/constants';
import { staggerContainer, staggerItem } from '../utils/animations';
import CanvasParticleNetwork from './CanvasParticleNetwork';
import './Hero.css';

const Hero = () => {
    const [currentRoleIndex, setCurrentRoleIndex] = useState(0);
    const roles = PERSONAL_INFO.roles;

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentRoleIndex((prev) => (prev + 1) % roles.length);
        }, 3000);
        return () => clearInterval(interval);
    }, [roles.length]);


    const letterVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: (i: number) => ({
            opacity: 1,
            y: 0,
            transition: {
                delay: i * 0.05,
                duration: 0.2,
                ease: [0.33, 1, 0.68, 1] as any
            }
        })
    };

    return (
        <section id="home" className="hero">
            <div className="hero-background">
                <div className="diagonal-lines"></div>
                <div className="gradient-orb orb-1"></div>
                <div className="gradient-orb orb-2"></div>
            </div>

            <div className="container">
                <div className="hero-layout">
                    <motion.div
                        className="hero-content"
                        variants={staggerContainer}
                        initial="hidden"
                        animate="visible"
                    >
                        <motion.div className="hero-badge" variants={staggerItem}>
                            <span className="pulse-dot"></span>
                            Available for new projects
                        </motion.div>

                        <motion.h1 className="hero-title animated-gradient-text">
                            <div className="hero-title-line">
                                {"GOPALA KRISHNA".split("").map((letter, i) => (
                                    <motion.span
                                        key={`line1-${i}`}
                                        variants={letterVariants}
                                        custom={i}
                                        initial="hidden"
                                        animate="visible"
                                        style={{ display: 'inline-block', whiteSpace: letter === " " ? "pre" : "normal" }}
                                    >
                                        {letter}
                                    </motion.span>
                                ))}
                            </div>
                            <div className="hero-title-line">
                                {"TADIBOINA".split("").map((letter, i) => (
                                    <motion.span
                                        key={`line2-${i}`}
                                        variants={letterVariants}
                                        custom={i + 14}
                                        initial="hidden"
                                        animate="visible"
                                        style={{ display: 'inline-block', whiteSpace: letter === " " ? "pre" : "normal" }}
                                    >
                                        {letter}
                                    </motion.span>
                                ))}
                            </div>
                        </motion.h1>

                        <div className="hero-role-container">
                            <span className="role-prefix">I am a </span>
                            <AnimatePresence mode="wait">
                                <motion.span
                                    key={currentRoleIndex}
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -10 }}
                                    transition={{ duration: 0.4 }}
                                    className="hero-role-text"
                                >
                                    {roles[currentRoleIndex]}
                                </motion.span>
                            </AnimatePresence>
                        </div>

                        <motion.p className="hero-description" variants={staggerItem}>
                            Professional Full Stack Engineer with {PERSONAL_INFO.yearsOfExperience}+ years of experience building high-performance applications.
                        </motion.p>

                        <motion.div className="hero-actions" variants={staggerItem}>
                            <button
                                className="btn btn-primary"
                                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                            >
                                Hire Me
                            </button>
                            <button
                                className="btn btn-secondary"
                                onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
                            >
                                My Work
                            </button>
                        </motion.div>

                        <motion.div className="hero-social" variants={staggerItem}>
                            <a href={SOCIAL_LINKS.github} target="_blank" rel="noopener noreferrer" className="social-link" title="GitHub">
                                <Github size={20} />
                            </a>
                            <a href={SOCIAL_LINKS.linkedin} target="_blank" rel="noopener noreferrer" className="social-link" title="LinkedIn">
                                <Linkedin size={20} />
                            </a>
                            <a href={`mailto:${PERSONAL_INFO.email}`} className="social-link" title="Email">
                                <Mail size={20} />
                            </a>
                        </motion.div>
                    </motion.div>

                    <motion.div
                        className="hero-visual"
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 1, delay: 0.5 }}
                    >
                        <CanvasParticleNetwork />
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
