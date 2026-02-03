import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Points, PointMaterial, Text } from '@react-three/drei';
import * as THREE from 'three';
import { SKILLS } from '../utils/constants';

const ParticleField = (props: any) => {
    const ref = useRef<THREE.Points>(null!);

    // Generate particles
    const [positions] = useMemo(() => {
        const count = 500; // Number of particles
        const positions = new Float32Array(count * 3);

        for (let i = 0; i < count; i++) {
            // Random positions for particles in a sphere
            const r = Math.random() * 5;
            const theta = Math.random() * 2 * Math.PI;
            const phi = Math.acos(2 * Math.random() - 1);

            const x = r * Math.sin(phi) * Math.cos(theta);
            const y = r * Math.sin(phi) * Math.sin(theta);
            const z = r * Math.cos(phi);

            positions[i * 3] = x;
            positions[i * 3 + 1] = y;
            positions[i * 3 + 2] = z;
        }
        return [positions];
    }, []);

    useFrame((_state, delta) => {
        if (ref.current) {
            ref.current.rotation.x -= delta / 10;
            ref.current.rotation.y -= delta / 15;
        }
    });

    return (
        <group rotation={[0, 0, Math.PI / 4]}>
            <Points ref={ref} positions={positions} stride={3} frustumCulled={false} {...props}>
                <PointMaterial
                    transparent
                    color="#8b5cf6"
                    size={0.03}
                    sizeAttenuation={true}
                    depthWrite={false}
                    blending={THREE.AdditiveBlending}
                />
            </Points>
            <mesh>
                <sphereGeometry args={[1.5, 32, 32]} />
                <meshBasicMaterial color="#4c1d95" wireframe transparent opacity={0.05} />
            </mesh>
        </group>
    );
};

const SkillCloud = () => {
    const groupRef = useRef<THREE.Group>(null!);

    // Flatten skills list
    const allSkills = useMemo(() => {
        return [
            ...SKILLS.frontend.map(s => s.name),
            ...SKILLS.backend.map(s => s.name),
            ...SKILLS.database.map(s => s.name),
            ...SKILLS.tools.map(s => s.name)
        ];
    }, []);

    useFrame((_state, delta) => {
        if (groupRef.current) {
            // Rotate the entire skill cloud slowly
            groupRef.current.rotation.y += delta * 0.1;
        }
    });

    return (
        <group ref={groupRef} rotation={[0, 0, 0]}>
            {allSkills.map((skill, i) => {
                // Fibonacci Sphere Distribution for even spacing
                const phi = Math.acos(-1 + (2 * i) / allSkills.length);
                const theta = Math.sqrt(allSkills.length * Math.PI) * phi;

                const radius = 2.2; // Slightly larger than the wireframe sphere
                const x = radius * Math.cos(theta) * Math.sin(phi);
                const y = radius * Math.sin(theta) * Math.sin(phi);
                const z = radius * Math.cos(phi);

                return (
                    <Text
                        key={i}
                        position={[x, y, z]}
                        color="#ffffff" // White text for visibility
                        fontSize={0.25}
                        anchorX="center"
                        anchorY="middle"
                        font="https://fonts.gstatic.com/s/outfit/v6/QGYyz_MVcBeNP4NjuGObqx1XmO1I4tc1.woff2" // Direct URL to a font file is often safer for drei Text
                    // Alternatively use the default font if no prop provided
                    >
                        {skill}
                        <meshBasicMaterial opacity={0.8} transparent />
                    </Text>
                );
            })}
        </group>
    );
};

const CanvasParticleNetwork = () => {
    return (
        <div style={{ width: '100%', height: '100%', position: 'relative' }}>
            <Canvas camera={{ position: [0, 0, 6], fov: 50 }} dpr={[1, 2]}>
                <ambientLight intensity={0.5} />
                <ParticleField />
                <SkillCloud />
            </Canvas>
            <div style={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                width: '100%',
                height: '100%',
                background: 'radial-gradient(circle at center, rgba(139, 92, 246, 0.05) 0%, transparent 60%)',
                pointerEvents: 'none',
            }} />
        </div>
    );
};

export default CanvasParticleNetwork;
