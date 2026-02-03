import { motion } from 'framer-motion';
import {
    SiReact, SiNextdotjs, SiTypescript, SiJavascript, SiHtml5, SiCss3, SiTailwindcss,
    SiNodedotjs, SiExpress, SiPostman,
    SiMongodb, SiMysql,
    SiGit, SiAmazon, SiJira
} from 'react-icons/si';
import { VscCode } from 'react-icons/vsc';
import { SKILLS } from '../utils/constants';
import './Skills.css';

const iconMap: Record<string, any> = {
    SiReact, SiNextdotjs, SiTypescript, SiJavascript, SiHtml5, SiCss3, SiTailwindcss,
    SiNodedotjs, SiExpress, SiPostman,
    SiMongodb, SiMysql,
    SiGit, SiJira,
    SiAmazonaws: SiAmazon,
    SiAmazon: SiAmazon,
    SiVisualstudiocode: VscCode
};

const Skills = () => {
    // Combine all skills into one array
    const allSkills = [
        ...SKILLS.frontend,
        ...SKILLS.backend,
        ...SKILLS.database,
        ...SKILLS.tools
    ];

    // Split skills into two rows
    const midPoint = Math.ceil(allSkills.length / 2);
    const row1 = allSkills.slice(0, midPoint);
    const row2 = allSkills.slice(midPoint);

    // Helper to render a generic skill card
    const renderSkillCard = (skill: any, index: number) => {
        const Icon = iconMap[skill.icon];
        return (
            <div key={`${skill.name}-${index}`} className="skill-card">
                {Icon && <Icon className="skill-icon" />}
                <span className="skill-name">{skill.name}</span>
            </div>
        );
    };

    return (
        <section id="skills" className="section skills">
            <div className="container">
                <motion.h2
                    className="section-title"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    Technical Skills
                </motion.h2>

                <div className="skills-marquee-wrapper">
                    {/* First Row - Moves Left */}
                    <div className="marquee-row">
                        <div className="marquee-track scroll-left">
                            {[...row1, ...row1, ...row1, ...row1].map(renderSkillCard)}
                        </div>
                    </div>

                    {/* Second Row - Moves Right */}
                    <div className="marquee-row">
                        <div className="marquee-track scroll-right">
                            {[...row2, ...row2, ...row2, ...row2].map(renderSkillCard)}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Skills;
