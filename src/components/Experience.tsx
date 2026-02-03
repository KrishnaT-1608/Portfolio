import { motion } from 'framer-motion';
import { Calendar, MapPin } from 'lucide-react';
import { EXPERIENCE } from '../utils/constants';
import { staggerContainer, staggerItem } from '../utils/animations';
import './Experience.css';

const Experience = () => {
    return (
        <section id="experience" className="section experience">
            <div className="container">
                <motion.h2
                    className="section-title"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    Professional Experience
                </motion.h2>

                <motion.div
                    className="experience-grid"
                    variants={staggerContainer}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.1 }}
                >
                    {EXPERIENCE.map((exp) => (
                        <motion.div
                            key={exp.id}
                            className="experience-card-wrapper"
                            variants={staggerItem}
                            whileHover={{ y: -5 }}
                        >
                            <div className="experience-card">
                                <div className="experience-header">
                                    <div>
                                        <div className="role-company-group">
                                            <h3>{exp.title}</h3>
                                            <h4>{exp.company}</h4>
                                        </div>
                                    </div>
                                    <span className="experience-type">{exp.type}</span>
                                </div>

                                <div className="experience-meta">
                                    <span className="meta-item">
                                        <Calendar size={16} />
                                        {exp.period} ({exp.duration})
                                    </span>
                                    <span className="meta-item">
                                        <MapPin size={16} />
                                        {exp.location}
                                    </span>
                                </div>

                                <ul className="achievements-list">
                                    {exp.achievements.map((achievement, i) => (
                                        <li key={i}>{achievement}</li>
                                    ))}
                                </ul>

                                <div className="tech-stack">
                                    {exp.technologies.map((tech, i) => (
                                        <span key={i} className="tech-badge">{tech}</span>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
};

export default Experience;
