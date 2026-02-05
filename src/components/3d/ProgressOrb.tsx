'use client';

import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface ProgressOrbProps {
    progress: number; // 0 to 100
    size?: number;
}

function Orb({ progress, size = 1 }: ProgressOrbProps) {
    const groupRef = useRef<THREE.Group>(null);
    const innerRef = useRef<THREE.Mesh>(null);
    const outerRef = useRef<THREE.Mesh>(null);

    const progressNormalized = Math.min(Math.max(progress, 0), 100) / 100;

    // Color interpolation based on progress
    const getColor = (p: number) => {
        if (p < 0.5) {
            // Red to Yellow
            return new THREE.Color().setHSL(0.08 * (p * 2), 0.9, 0.5);
        } else {
            // Yellow to Green
            return new THREE.Color().setHSL(0.08 + 0.25 * ((p - 0.5) * 2), 0.9, 0.5);
        }
    };

    const color = getColor(progressNormalized);

    useFrame((state) => {
        if (groupRef.current) {
            groupRef.current.rotation.y = state.clock.elapsedTime * 0.5;
        }
        if (innerRef.current) {
            innerRef.current.rotation.x = state.clock.elapsedTime * 0.3;
            innerRef.current.rotation.z = state.clock.elapsedTime * 0.2;
        }
        if (outerRef.current) {
            outerRef.current.rotation.x = -state.clock.elapsedTime * 0.2;
            outerRef.current.rotation.z = -state.clock.elapsedTime * 0.3;
        }
    });

    return (
        <group ref={groupRef}>
            {/* Inner glowing core */}
            <mesh ref={innerRef} scale={size * 0.3 * (0.5 + progressNormalized * 0.5)}>
                <sphereGeometry args={[1, 32, 32]} />
                <meshBasicMaterial color={color} transparent opacity={0.8} />
            </mesh>

            {/* Middle layer */}
            <mesh scale={size * 0.5}>
                <sphereGeometry args={[1, 16, 16]} />
                <meshBasicMaterial color={color} wireframe transparent opacity={0.4} />
            </mesh>

            {/* Outer wireframe */}
            <mesh ref={outerRef} scale={size * 0.8}>
                <icosahedronGeometry args={[1, 1]} />
                <meshBasicMaterial color={color} wireframe transparent opacity={0.2} />
            </mesh>

            {/* Progress ring */}
            <mesh rotation={[Math.PI / 2, 0, 0]}>
                <torusGeometry args={[size * 1, 0.02, 8, 64, Math.PI * 2 * progressNormalized]} />
                <meshBasicMaterial color={color} />
            </mesh>
        </group>
    );
}

export function ProgressOrb({ progress, size = 100 }: ProgressOrbProps & { size?: number }) {
    return (
        <div style={{ width: size, height: size }}>
            <Canvas
                camera={{ position: [0, 0, 3], fov: 50 }}
                dpr={[1, 2]}
                gl={{ antialias: true, alpha: true }}
            >
                <ambientLight intensity={0.5} />
                <Orb progress={progress} size={1} />
            </Canvas>
        </div>
    );
}

export default ProgressOrb;
