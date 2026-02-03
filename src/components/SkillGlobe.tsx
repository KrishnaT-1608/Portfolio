import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, MeshDistortMaterial, Sphere, Line, Html } from '@react-three/drei';
import * as THREE from 'three';
import {
  SiReact, SiNextdotjs, SiTypescript, SiNodedotjs, SiMongodb,
  SiAmazon, SiPython, SiMysql, SiDocker, SiGit,
  SiTailwindcss, SiExpress, SiRedux, SiGraphql,
  SiFirebase, SiJavascript, SiPostman, SiFramer
} from 'react-icons/si';

const iconMap: Record<string, any> = {
  "React": SiReact,
  "Next.js": SiNextdotjs,
  "TS": SiTypescript,
  "Node.js": SiNodedotjs,
  "MongoDB": SiMongodb,
  "AWS": SiAmazon,
  "Python": SiPython,
  "MySQL": SiMysql,
  "Docker": SiDocker,
  "Git": SiGit,
  "Tailwind": SiTailwindcss,
  "Express": SiExpress,
  "Redux": SiRedux,
  "GraphQL": SiGraphql,
  "Firebase": SiFirebase,
  "JS": SiJavascript,
  "Postman": SiPostman,
  "Framer": SiFramer
};

const SkillPoint = ({ position, name, color }: { position: [number, number, number], name: string, color: string }) => {
  const Icon = iconMap[name] || SiReact;

  return (
    <group position={position}>
      <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
        <mesh>
          <sphereGeometry args={[0.08, 16, 16]} />
          <meshStandardMaterial color={color} emissive={color} emissiveIntensity={2} toneMapped={false} />
        </mesh>
        <Html distanceFactor={10} position={[0, 0.2, 0]} center occlude>
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '4px',
            pointerEvents: 'none',
            userSelect: 'none'
          }}>
            <div style={{
              color: 'white',
              fontSize: '24px',
              filter: `drop-shadow(0 0 8px ${color})`,
              display: 'flex',
              background: 'rgba(0,0,0,0.3)',
              padding: '6px',
              borderRadius: '50%',
              backdropFilter: 'blur(4px)'
            }}>
              <Icon />
            </div>
            <span style={{
              color: 'white',
              fontSize: '10px',
              fontWeight: 'bold',
              textTransform: 'uppercase',
              letterSpacing: '0.05em',
              textShadow: '0 2px 4px rgba(0,0,0,0.5)'
            }}>
              {name}
            </span>
          </div>
        </Html>
      </Float>
      {/* Connection line to center */}
      <Line
        points={[[0, 0, 0], [-position[0], -position[1], -position[2]]]}
        color={color}
        lineWidth={0.5}
        transparent
        opacity={0.2}
      />
    </group>
  );
};

const HelicalGlobe = () => {
  const groupRef = useRef<THREE.Group>(null);

  const skills = [
    { name: "React", color: "#61DAFB" },
    { name: "Next.js", color: "#ffffff" },
    { name: "TS", color: "#3178C6" },
    { name: "Node.js", color: "#339933" },
    { name: "MongoDB", color: "#47A248" },
    { name: "AWS", color: "#FF9900" },
    { name: "Python", color: "#3776AB" },
    { name: "MySQL", color: "#4479A1" },
    { name: "Docker", color: "#2496ED" },
    { name: "Git", color: "#F05032" },
    { name: "Tailwind", color: "#06B6D4" },
    { name: "Express", color: "#828282" },
    { name: "Redux", color: "#764ABC" },
    { name: "GraphQL", color: "#E10098" },
    { name: "Firebase", color: "#FFCA28" },
    { name: "JS", color: "#F7DF1E" },
    { name: "Postman", color: "#FF6C37" },
    { name: "Framer", color: "#0055FF" }
  ];

  const points = useMemo(() => {
    const p = [];
    const radius = 3;
    const height = 6;
    const turns = 3;

    for (let i = 0; i < skills.length; i++) {
      const ratio = i / (skills.length - 1);
      const angle = ratio * Math.PI * 2 * turns;
      const y = (ratio - 0.5) * height;

      const x = Math.cos(angle) * radius * (1 - Math.abs(ratio - 0.5) * 0.5);
      const z = Math.sin(angle) * radius * (1 - Math.abs(ratio - 0.5) * 0.5);

      p.push({
        pos: [x, y, z] as [number, number, number],
        ...skills[i]
      });
    }
    return p;
  }, []);

  const helixPath = useMemo(() => {
    const curvePoints = [];
    const resolution = 200;
    const radius = 3;
    const height = 6;
    const turns = 3;

    for (let i = 0; i <= resolution; i++) {
      const ratio = i / resolution;
      const angle = ratio * Math.PI * 2 * turns;
      const y = (ratio - 0.5) * height;
      const x = Math.cos(angle) * radius * (1 - Math.abs(ratio - 0.5) * 0.5);
      const z = Math.sin(angle) * radius * (1 - Math.abs(ratio - 0.5) * 0.5);
      curvePoints.push(new THREE.Vector3(x, y, z));
    }
    return curvePoints;
  }, []);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.getElapsedTime() * 0.2;
      groupRef.current.rotation.x = Math.sin(state.clock.getElapsedTime() * 0.1) * 0.1;
    }
  });

  return (
    <group ref={groupRef}>
      <Float speed={3} rotationIntensity={0.5} floatIntensity={1}>
        <Sphere args={[0.8, 64, 64]}>
          <MeshDistortMaterial
            color="#4c1d95"
            attach="material"
            distort={0.5}
            speed={2}
            emissive="#8b5cf6"
            emissiveIntensity={1}
            roughness={0}
            metalness={1}
          />
        </Sphere>
      </Float>

      <Line
        points={helixPath}
        color="#8b5cf6"
        opacity={0.4}
        transparent
        lineWidth={2}
      />

      {points.map((point, i) => (
        <SkillPoint
          key={i}
          position={point.pos}
          name={point.name}
          color={point.color}
        />
      ))}

      {/* Atmospheric Glow */}
      <mesh scale={4}>
        <sphereGeometry args={[1, 32, 32]} />
        <meshStandardMaterial
          color="#4c1d95"
          transparent
          opacity={0.05}
          side={THREE.BackSide}
        />
      </mesh>
    </group>
  );
};

const SkillGlobe = () => {
  return (
    <div className="skill-globe-wrapper" style={{
      width: '100%',
      height: '100%',
      position: 'relative',
      cursor: 'grab'
    }}>
      <Canvas camera={{ position: [0, 0, 10], fov: 45 }} dpr={[1, 2]}>
        <color attach="background" args={['transparent']} />
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={1} color="#8b5cf6" />
        <pointLight position={[-10, -10, -10]} intensity={0.5} color="#4c1d95" />
        <HelicalGlobe />
      </Canvas>

      {/* Decorative Gradient Overlay */}
      <div style={{
        position: 'absolute',
        inset: 0,
        background: 'radial-gradient(circle at center, transparent 30%, rgba(10, 10, 15, 0.4) 100%)',
        pointerEvents: 'none'
      }} />
    </div>
  );
};

export default SkillGlobe;
