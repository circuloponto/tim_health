import { useRef, useMemo, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Sphere, MeshDistortMaterial, Float, Trail } from '@react-three/drei';
import * as THREE from 'three';

// Neural connection particle
const NeuralParticle = ({ startPos, endPos, speed = 1 }) => {
  const ref = useRef();
  const progress = useRef(0);
  
  useFrame((state, delta) => {
    progress.current += delta * speed * 0.3;
    if (progress.current > 1) progress.current = 0;
    
    const t = progress.current;
    ref.current.position.lerpVectors(
      new THREE.Vector3(...startPos),
      new THREE.Vector3(...endPos),
      t
    );
  });

  return (
    <Trail
      width={0.05}
      length={6}
      color="#7a9aaa"
      attenuation={(t) => t * t}
    >
      <mesh ref={ref}>
        <sphereGeometry args={[0.02, 8, 8]} />
        <meshBasicMaterial color="#9abacc" />
      </mesh>
    </Trail>
  );
};

// Neural network connections
const NeuralNetwork = () => {
  const connections = useMemo(() => {
    const conns = [];
    const nodeCount = 12;
    
    for (let i = 0; i < nodeCount; i++) {
      const theta = (i / nodeCount) * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const r = 1.2 + Math.random() * 0.3;
      
      conns.push({
        start: [0, 0, 0],
        end: [
          r * Math.sin(phi) * Math.cos(theta),
          r * Math.sin(phi) * Math.sin(theta),
          r * Math.cos(phi)
        ],
        speed: 0.5 + Math.random() * 0.5
      });
    }
    return conns;
  }, []);

  return (
    <group>
      {connections.map((conn, i) => (
        <NeuralParticle
          key={i}
          startPos={conn.start}
          endPos={conn.end}
          speed={conn.speed}
        />
      ))}
    </group>
  );
};

// Main brain mesh
const Brain = () => {
  const meshRef = useRef();
  const innerRef = useRef();
  
  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    meshRef.current.rotation.y = t * 0.1;
    meshRef.current.rotation.x = Math.sin(t * 0.2) * 0.1;
    innerRef.current.rotation.y = -t * 0.15;
  });

  return (
    <Float speed={2} rotationIntensity={0.2} floatIntensity={0.5}>
      <group ref={meshRef}>
        {/* Outer brain surface */}
        <Sphere args={[1, 64, 64]}>
          <MeshDistortMaterial
            color="#5a7a8a"
            attach="material"
            distort={0.3}
            speed={1.5}
            roughness={0.4}
            metalness={0.1}
            transparent
            opacity={0.6}
          />
        </Sphere>
        
        {/* Inner glow */}
        <Sphere ref={innerRef} args={[0.85, 32, 32]}>
          <MeshDistortMaterial
            color="#7a9aaa"
            attach="material"
            distort={0.4}
            speed={2}
            roughness={0.2}
            metalness={0.3}
            transparent
            opacity={0.4}
          />
        </Sphere>
        
        {/* Core */}
        <Sphere args={[0.3, 16, 16]}>
          <meshStandardMaterial
            color="#b8a88a"
            emissive="#b8a88a"
            emissiveIntensity={0.5}
            transparent
            opacity={0.8}
          />
        </Sphere>
        
        {/* Neural network */}
        <NeuralNetwork />
      </group>
    </Float>
  );
};

// Floating particles background
const Particles = ({ count = 50 }) => {
  const mesh = useRef();
  
  const particles = useMemo(() => {
    const temp = [];
    for (let i = 0; i < count; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const r = 2 + Math.random() * 2;
      
      temp.push({
        position: [
          r * Math.sin(phi) * Math.cos(theta),
          r * Math.sin(phi) * Math.sin(theta),
          r * Math.cos(phi)
        ],
        scale: 0.02 + Math.random() * 0.03
      });
    }
    return temp;
  }, [count]);

  useFrame((state) => {
    mesh.current.rotation.y = state.clock.getElapsedTime() * 0.02;
  });

  return (
    <group ref={mesh}>
      {particles.map((particle, i) => (
        <mesh key={i} position={particle.position}>
          <sphereGeometry args={[particle.scale, 8, 8]} />
          <meshBasicMaterial color="#8a9aa5" transparent opacity={0.6} />
        </mesh>
      ))}
    </group>
  );
};

// Loading fallback
const Loader = () => (
  <div className="absolute inset-0 flex items-center justify-center">
    <div className="neu-raised-sm p-4">
      <div className="w-8 h-8 border-2 border-t-transparent rounded-full animate-spin" 
           style={{ borderColor: 'var(--color-accent-primary)', borderTopColor: 'transparent' }} />
    </div>
  </div>
);

// Main component
const BrainModel = ({ className = '' }) => {
  return (
    <div className={`relative ${className}`} style={{ height: '500px' }}>
      <Suspense fallback={<Loader />}>
        <Canvas
          camera={{ position: [0, 0, 4], fov: 45 }}
          style={{ background: 'transparent' }}
          dpr={[1, 2]}
        >
          <ambientLight intensity={0.4} />
          <pointLight position={[10, 10, 10]} intensity={0.8} color="#ffffff" />
          <pointLight position={[-10, -10, -10]} intensity={0.4} color="#7a9aaa" />
          <spotLight
            position={[0, 5, 0]}
            angle={0.3}
            penumbra={1}
            intensity={0.5}
            color="#b8a88a"
          />
          
          <Brain />
          <Particles />
          
          <OrbitControls
            enableZoom={false}
            enablePan={false}
            autoRotate
            autoRotateSpeed={0.5}
            maxPolarAngle={Math.PI / 1.5}
            minPolarAngle={Math.PI / 3}
          />
        </Canvas>
      </Suspense>
      
      {/* Overlay gradient for blend */}
      <div 
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(circle at center, transparent 30%, var(--color-neu-bg) 70%)'
        }}
      />
    </div>
  );
};

export default BrainModel;
