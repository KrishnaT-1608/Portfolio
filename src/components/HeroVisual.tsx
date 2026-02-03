import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { PERSONAL_INFO } from '../utils/constants';
import { SiReact, SiTypescript } from 'react-icons/si';

const HeroVisual = () => {
    const x = useMotionValue(0);
    const y = useMotionValue(0);

    const mouseX = useSpring(x, { stiffness: 500, damping: 50 });
    const mouseY = useSpring(y, { stiffness: 500, damping: 50 });

    const rotateX = useTransform(mouseY, [-0.5, 0.5], ["17.5deg", "-17.5deg"]);
    const rotateY = useTransform(mouseX, [-0.5, 0.5], ["-17.5deg", "17.5deg"]);

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const width = rect.width;
        const height = rect.height;
        const mouseX = e.clientX - rect.left;
        const mouseY = e.clientY - rect.top;
        const xPct = mouseX / width - 0.5;
        const yPct = mouseY / height - 0.5;
        x.set(xPct);
        y.set(yPct);
    };

    const handleMouseLeave = () => {
        x.set(0);
        y.set(0);
    };

    const codeString = `{
  "developer": "${PERSONAL_INFO.name.split(' ')[0]}",
  "role": "Full Stack Engineer",
  "stack": [
    "React",
    "Node.js",
    "TypeScript",
    "Next.js"
  ],
  "passion": "Building scalable solutions",
  "status": "Ready to Deploy 🚀"
}`;

    return (
        <div style={{ perspective: 1000, display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100%', width: '100%' }}>
            <motion.div
                style={{
                    rotateX,
                    rotateY,
                    transformStyle: "preserve-3d",
                }}
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
                className="hero-card-container"
            >
                {/* Main Code Card */}
                <div className="glass-card-visual" style={{
                    background: 'rgba(23, 25, 35, 0.75)',
                    backdropFilter: 'blur(16px)',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                    borderRadius: '16px',
                    padding: '1.5rem',
                    width: '320px',
                    boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)',
                    transform: 'translateZ(20px)',
                }}>
                    {/* Terminal Header */}
                    <div style={{ display: 'flex', gap: '8px', marginBottom: '1.5rem', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '1rem' }}>
                        <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#ff5f56' }} />
                        <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#ffbd2e' }} />
                        <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#27c93f' }} />
                    </div>

                    {/* Code Content */}
                    <pre style={{
                        fontFamily: "'JetBrains Mono', monospace",
                        fontSize: '0.85rem',
                        lineHeight: '1.6',
                        color: '#a9b7c6',
                        margin: 0,
                        whiteSpace: 'pre-wrap'
                    }}>
                        <code dangerouslySetInnerHTML={{
                            __html: codeString
                                .replace(/"([^"]+)":/g, '<span style="color: #d19a66;">"$1"</span>:')
                                .replace(/: "([^"]+)"/g, ': <span style="color: #98c379;">"$1"</span>')
                                .replace(/: \[/g, ': <span style="color: #e5c07b;">[</span>')
                                .replace(/\]/g, '<span style="color: #e5c07b;">]</span>')
                        }} />
                    </pre>

                    {/* Floating Badge 1 */}
                    <motion.div
                        animate={{ y: [0, -10, 0] }}
                        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                        style={{
                            position: 'absolute',
                            top: '-20px',
                            right: '-20px',
                            background: 'rgba(97, 218, 251, 0.2)',
                            backdropFilter: 'blur(8px)',
                            border: '1px solid rgba(97, 218, 251, 0.3)',
                            borderRadius: '12px',
                            padding: '12px',
                            transform: 'translateZ(60px)',
                            boxShadow: '0 10px 30px rgba(0,0,0,0.3)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center'
                        }}
                    >
                        <SiReact size={32} color="#61DAFB" />
                    </motion.div>

                    {/* Floating Badge 2 */}
                    <motion.div
                        animate={{ y: [0, 10, 0] }}
                        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                        style={{
                            position: 'absolute',
                            bottom: '-20px',
                            left: '-20px',
                            background: 'rgba(68, 121, 161, 0.2)',
                            backdropFilter: 'blur(8px)',
                            border: '1px solid rgba(68, 121, 161, 0.3)',
                            borderRadius: '12px',
                            padding: '12px',
                            transform: 'translateZ(40px)',
                            boxShadow: '0 10px 30px rgba(0,0,0,0.3)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center'
                        }}
                    >
                        <SiTypescript size={32} color="#3178C6" />
                    </motion.div>
                </div>
            </motion.div>
        </div>
    );
};

export default HeroVisual;
