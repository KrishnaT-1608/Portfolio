import { Heart, Github, Linkedin, Twitter } from 'lucide-react';
import { SOCIAL_LINKS, PERSONAL_INFO } from '../utils/constants';
import './Footer.css';

const Footer = () => {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-content">
                    <div>
                        <div className="footer-brand">{PERSONAL_INFO.name.split(' ')[0]}</div>
                        <p className="footer-copyright">
                            © {currentYear} All rights reserved.
                        </p>
                    </div>

                    <p className="footer-text">
                        Built with <Heart size={14} className="heart" /> using React & TypeScript
                    </p>

                    <div className="footer-social">
                        <a href={SOCIAL_LINKS.github} target="_blank" rel="noopener noreferrer">
                            <Github size={20} />
                        </a>
                        <a href={SOCIAL_LINKS.linkedin} target="_blank" rel="noopener noreferrer">
                            <Linkedin size={20} />
                        </a>
                        <a href={SOCIAL_LINKS.twitter} target="_blank" rel="noopener noreferrer">
                            <Twitter size={20} />
                        </a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
