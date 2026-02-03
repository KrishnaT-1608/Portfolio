import { motion } from 'framer-motion';
import { Award, ExternalLink, Calendar } from 'lucide-react';
import { CERTIFICATES } from '../utils/constants';
import { staggerContainer, staggerItem } from '../utils/animations';
import './Certificates.css';

const Certificates = () => {
    return (
        <section id="certificates" className="section certificates">
            <div className="container">
                <motion.h2
                    className="section-title"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    Certifications
                </motion.h2>

                <motion.div
                    className="certificates-grid"
                    variants={staggerContainer}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.1 }}
                >
                    {CERTIFICATES.map((cert) => (
                        <motion.div
                            key={cert.id}
                            className="certificate-card"
                            variants={staggerItem}
                            whileHover={{ y: -5 }}
                        >
                            <div className="cert-icon">
                                <Award size={32} />
                            </div>
                            <div className="cert-content">
                                <h3>{cert.title}</h3>
                                <p className="cert-issuer">{cert.issuer}</p>
                                <div className="cert-meta">
                                    <span><Calendar size={14} /> {cert.date}</span>
                                    {cert.credentialId && <span>ID: {cert.credentialId}</span>}
                                </div>
                                <a href={cert.link} target="_blank" rel="noopener noreferrer" className="cert-link">
                                    Show Credential <ExternalLink size={14} />
                                </a>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
};

export default Certificates;
