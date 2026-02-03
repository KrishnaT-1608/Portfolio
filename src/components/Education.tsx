import { motion } from 'framer-motion';
import { Award, BookOpen } from 'lucide-react';
import { EDUCATION } from '../utils/constants';
import { staggerContainer, staggerItem } from '../utils/animations';
import './Education.css';

const Education = () => {
    return (
        <section id="education" className="section education">
            <div className="container">
                <motion.h2
                    className="section-title"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    Education
                </motion.h2>

                <motion.div
                    className="education-content"
                    variants={staggerContainer}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.1 }}
                >
                    <div className="education-section">
                        {EDUCATION.map((edu) => (
                            <motion.div key={edu.id} className="education-card" variants={staggerItem}>
                                <div className="edu-header">
                                    <div>
                                        <h4>{edu.degree}</h4>
                                        <p className="institution">{edu.institution}</p>
                                    </div>
                                    <div className="edu-meta">
                                        <span className="period">{edu.period}</span>
                                        <span className="gpa">GPA: {edu.gpa}</span>
                                    </div>
                                </div>

                                <div className="edu-details">
                                    <div className="achievements">
                                        <h5><Award size={16} /> Achievements</h5>
                                        <ul>
                                            {edu.achievements.map((achievement, i) => (
                                                <li key={i}>{achievement}</li>
                                            ))}
                                            {edu.achievements.length === 0 && (
                                                <li>Focus on academic excellence and core computer science </li>
                                            )}
                                        </ul>
                                    </div>

                                    <div className="coursework">
                                        <h5><BookOpen size={16} /> Relevant Coursework</h5>
                                        <div className="coursework-tags">
                                            {edu.coursework.map((course, i) => (
                                                <span key={i} className="course-tag">{course}</span>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Education;
