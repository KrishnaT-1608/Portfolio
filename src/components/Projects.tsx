import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Github, X } from 'lucide-react';
import { FEATURED_PROJECTS, ACADEMIC_PROJECTS } from '../utils/constants';
import { staggerContainer, staggerItem } from '../utils/animations';
import './Projects.css';

const Projects = () => {
    const [selectedProject, setSelectedProject] = useState<any>(null);

    return (
        <section id="projects" className="section projects">
            <div className="container">
                <motion.h2
                    className="section-title"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    Featured Projects
                </motion.h2>

                <motion.div
                    className="projects-container"
                    variants={staggerContainer}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.1 }}
                >
                    <div className="project-category">
                        <h3 className="category-title">Featured Projects</h3>
                        <div className="projects-grid">
                            {FEATURED_PROJECTS.map((project) => (
                                <motion.div
                                    key={project.id}
                                    className="project-card featured"
                                    variants={staggerItem}
                                    whileHover={{ y: -10 }}
                                    onClick={() => setSelectedProject(project)}
                                    onMouseMove={(e) => {
                                        const bounds = e.currentTarget.getBoundingClientRect();
                                        e.currentTarget.style.setProperty('--mouse-x', `${e.clientX - bounds.left}px`);
                                        e.currentTarget.style.setProperty('--mouse-y', `${e.clientY - bounds.top}px`);
                                    }}
                                >
                                    <div className="project-image">
                                        <div className="image-placeholder">
                                            <span className="project-number">#{project.id}</span>
                                        </div>
                                        <div className="project-overlay">
                                            <button className="btn-view">View Details</button>
                                        </div>
                                    </div>

                                    <div className="project-content">
                                        <h3>{project.title}</h3>
                                        <p className="project-tagline">{project.tagline}</p>

                                        <div className="project-tech">
                                            {project.technologies.slice(0, 4).map((tech, i) => (
                                                <span key={i} className="tech-badge">{tech}</span>
                                            ))}
                                            {project.technologies.length > 4 && (
                                                <span className="tech-badge">+{project.technologies.length - 4}</span>
                                            )}
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>

                    <div className="project-category" style={{ marginTop: '4rem' }}>
                        <h3 className="category-title">Academic Projects</h3>
                        <div className="projects-grid">
                            {ACADEMIC_PROJECTS.map((project) => (
                                <motion.div
                                    key={project.id}
                                    className="project-card academic"
                                    variants={staggerItem}
                                    whileHover={{ y: -10 }}
                                    onClick={() => setSelectedProject(project)}
                                    onMouseMove={(e) => {
                                        const bounds = e.currentTarget.getBoundingClientRect();
                                        e.currentTarget.style.setProperty('--mouse-x', `${e.clientX - bounds.left}px`);
                                        e.currentTarget.style.setProperty('--mouse-y', `${e.clientY - bounds.top}px`);
                                    }}
                                >
                                    <div className="project-content">
                                        <div className="academic-header">
                                            <h3>{project.title}</h3>
                                            <span className="academic-tag">Academic</span>
                                        </div>
                                        <p className="project-tagline">{project.tagline}</p>
                                        <p className="project-description-short">{project.description.substring(0, 100)}...</p>

                                        <div className="project-tech">
                                            {project.technologies.slice(0, 3).map((tech, i) => (
                                                <span key={i} className="tech-badge">{tech}</span>
                                            ))}
                                        </div>

                                        <button className="btn-text" style={{ marginTop: 'auto' }}>
                                            Read More →
                                        </button>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </motion.div>
            </div>

            {/* Project Modal */}
            <AnimatePresence>
                {selectedProject && (
                    <motion.div
                        className="modal-overlay"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setSelectedProject(null)}
                    >
                        <motion.div
                            className="modal-content"
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.9, opacity: 0 }}
                            onClick={(e) => e.stopPropagation()}
                        >
                            <button className="modal-close" onClick={() => setSelectedProject(null)}>
                                <X size={24} />
                            </button>

                            <h2>{selectedProject.title}</h2>
                            <p className="modal-description">{selectedProject.description}</p>

                            <div className="modal-section">
                                <h3>Problem Statement</h3>
                                <p>{selectedProject.problem}</p>
                            </div>

                            <div className="modal-section">
                                <h3>Solution</h3>
                                <p>{selectedProject.solution}</p>
                            </div>

                            <div className="modal-section">
                                <h3>Key Features</h3>
                                <ul>
                                    {selectedProject.features.map((feature: string, i: number) => (
                                        <li key={i}>{feature}</li>
                                    ))}
                                </ul>
                            </div>

                            <div className="modal-section">
                                <h3>Architecture</h3>
                                <p>{selectedProject.architecture}</p>
                            </div>

                            <div className="modal-section">
                                <h3>Challenges Solved</h3>
                                <ul>
                                    {selectedProject.challenges.map((challenge: string, i: number) => (
                                        <li key={i}>{challenge}</li>
                                    ))}
                                </ul>
                            </div>

                            <div className="modal-section">
                                <h3>Key Learnings</h3>
                                <ul>
                                    {selectedProject.learnings.map((learning: string, i: number) => (
                                        <li key={i}>{learning}</li>
                                    ))}
                                </ul>
                            </div>

                            <div className="modal-section">
                                <h3>Tech Stack</h3>
                                <div className="tech-stack-modal">
                                    {selectedProject.technologies.map((tech: string, i: number) => (
                                        <span key={i} className="tech-badge">{tech}</span>
                                    ))}
                                </div>
                            </div>

                            <div className="modal-actions">
                                <a href={selectedProject.github} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
                                    <Github size={20} />
                                    View Code
                                </a>
                                <a href={selectedProject.demo} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                                    <ExternalLink size={20} />
                                    Live Demo
                                </a>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
};

export default Projects;
