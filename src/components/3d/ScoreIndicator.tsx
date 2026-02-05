'use client';

import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { getScoreColor } from '@/lib/rules';

interface ScoreIndicatorProps {
    score: number;
    size?: number;
    showLabel?: boolean;
}

function ScoreRing({ score }: { score: number }) {
    const ringRef = useRef<THREE.Mesh>(null);
    const glowRef = useRef<THREE.Mesh>(null);

    const normalizedScore = Math.min(Math.max(score, 0), 100) / 100;
    const color = getScoreColor(score);

    useFrame((state) => {
        if (ringRef.current) {
            ringRef.current.rotation.z = -Math.PI / 2; // Start from top
        }
        if (glowRef.current) {
            const pulse = Math.sin(state.clock.elapsedTime * 2) * 0.1 + 1;
            glowRef.current.scale.setScalar(pulse);
        }
    });

    return (
        <group>
            {/* Background ring */}
            <mesh rotation={[0, 0, -Math.PI / 2]}>
                <torusGeometry args={[1, 0.08, 8, 64]} />
                <meshBasicMaterial color="#1a1a2e" transparent opacity={0.5} />
            </mesh>

            {/* Score ring */}
            <mesh ref={ringRef}>
                <torusGeometry args={[1, 0.08, 8, 64, Math.PI * 2 * normalizedScore]} />
                <meshBasicMaterial color={color} />
            </mesh>

            {/* Center glow */}
            <mesh ref={glowRef}>
                <circleGeometry args={[0.6, 32]} />
                <meshBasicMaterial color={color} transparent opacity={0.1} />
            </mesh>

            {/* Inner decoration */}
            <mesh>
                <ringGeometry args={[0.5, 0.52, 32]} />
                <meshBasicMaterial color={color} transparent opacity={0.3} />
            </mesh>
        </group>
    );
}

export function ScoreIndicator({ score, size = 120, showLabel = true }: ScoreIndicatorProps) {
    const color = getScoreColor(score);

    return (
        <div className="relative" style={{ width: size, height: size }}>
            <Canvas
                camera={{ position: [0, 0, 3], fov: 50 }}
                dpr={[1, 2]}
                gl={{ antialias: true, alpha: true }}
            >
                <ScoreRing score={score} />
            </Canvas>

            {showLabel && (
                <div
                    className="absolute inset-0 flex items-center justify-center"
                    style={{ color }}
                >
                    <span className="text-2xl font-bold">{Math.round(score)}</span>
                </div>
            )}
        </div>
    );
}

export default ScoreIndicator;
