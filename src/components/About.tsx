import { motion } from 'framer-motion';
import { Code, Rocket, Users } from 'lucide-react';
import { PERSONAL_INFO } from '../utils/constants';
import { slideInLeft, slideInRight } from '../utils/animations';
import './About.css';

const About = () => {
    return (
        <section id="about" className="section about">
            <div className="container">
                <motion.h2
                    className="section-title"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    About Me
                </motion.h2>

                <div className="about-content">
                    <motion.div
                        className="about-image"
                        variants={slideInLeft}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                    >
                        <div className="image-wrapper">
                            <div className="image-placeholder">
                                <Code size={80} />
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        className="about-text"
                        variants={slideInRight}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                    >
                        <h3>Full-Stack Developer with {PERSONAL_INFO.yearsOfExperience} Years of Experience</h3>
                        <p>
                            I'm a passionate full-stack developer specializing in building scalable web applications
                            that solve real-world problems. With expertise in modern JavaScript frameworks and backend
                            technologies, I focus on creating performant, user-centric solutions.
                        </p>
                        <p>
                            My journey in software development has been driven by curiosity and a commitment to
                            continuous learning. I thrive in collaborative environments where I can contribute to
                            meaningful projects while growing my technical skills.
                        </p>

                        <div className="about-highlights">
                            <div className="highlight-card">
                                <Rocket className="highlight-icon" />
                                <h4>Performance Focused</h4>
                                <p>Optimized applications achieving 40% faster load times and 99.9% uptime</p>
                            </div>
                            <div className="highlight-card">
                                <Code className="highlight-icon" />
                                <h4>Clean Code Advocate</h4>
                                <p>Implemented best practices reducing bug reports by 25% through code reviews</p>
                            </div>
                            <div className="highlight-card">
                                <Users className="highlight-icon" />
                                <h4>Team Player</h4>
                                <p>Mentored junior developers and collaborated across cross-functional teams</p>
                            </div>
                        </div>


                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default About;
