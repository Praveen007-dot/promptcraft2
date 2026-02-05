'use client';

import { useRef, useState } from 'react';
import { Canvas, useFrame, ThreeEvent } from '@react-three/fiber';
import * as THREE from 'three';

interface FloatingCardProps {
    children: React.ReactNode;
    onClick?: () => void;
    className?: string;
}

function Card3D({
    hovered,
    onClick
}: {
    hovered: boolean;
    onClick?: () => void;
}) {
    const meshRef = useRef<THREE.Mesh>(null);

    useFrame((state) => {
        if (meshRef.current) {
            // Subtle floating animation
            meshRef.current.position.y = Math.sin(state.clock.elapsedTime * 1.5) * 0.05;

            // Rotation on hover
            const targetRotationY = hovered ? 0.1 : 0;
            const targetRotationX = hovered ? -0.05 : 0;
            meshRef.current.rotation.y += (targetRotationY - meshRef.current.rotation.y) * 0.1;
            meshRef.current.rotation.x += (targetRotationX - meshRef.current.rotation.x) * 0.1;

            // Scale on hover
            const targetScale = hovered ? 1.02 : 1;
            meshRef.current.scale.x += (targetScale - meshRef.current.scale.x) * 0.1;
            meshRef.current.scale.y += (targetScale - meshRef.current.scale.y) * 0.1;
        }
    });

    const handleClick = (e: ThreeEvent<MouseEvent>) => {
        e.stopPropagation();
        onClick?.();
    };

    return (
        <mesh ref={meshRef} onClick={handleClick}>
            <planeGeometry args={[3.2, 2]} />
            <meshBasicMaterial
                color={hovered ? '#1a1a2e' : '#12121a'}
                transparent
                opacity={0.95}
            />
        </mesh>
    );
}

function CardGlow({ hovered }: { hovered: boolean }) {
    const meshRef = useRef<THREE.Mesh>(null);

    useFrame(() => {
        if (meshRef.current) {
            const targetOpacity = hovered ? 0.3 : 0.1;
            const material = meshRef.current.material as THREE.MeshBasicMaterial;
            material.opacity += (targetOpacity - material.opacity) * 0.1;
        }
    });

    return (
        <mesh ref={meshRef} position={[0, 0, -0.01]}>
            <planeGeometry args={[3.4, 2.2]} />
            <meshBasicMaterial
                color="#00ff88"
                transparent
                opacity={0.1}
            />
        </mesh>
    );
}

export function FloatingCard({ children, onClick, className = '' }: FloatingCardProps) {
    const [hovered, setHovered] = useState(false);

    return (
        <div
            className={`relative ${className}`}
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
        >
            {/* 3D Background */}
            <div className="absolute inset-0 -z-10">
                <Canvas
                    camera={{ position: [0, 0, 3], fov: 50 }}
                    dpr={[1, 2]}
                    gl={{ antialias: true, alpha: true }}
                >
                    <CardGlow hovered={hovered} />
                    <Card3D hovered={hovered} onClick={onClick} />
                </Canvas>
            </div>

            {/* Content */}
            <div className="relative z-10 p-6">
                {children}
            </div>
        </div>
    );
}

export default FloatingCard;
