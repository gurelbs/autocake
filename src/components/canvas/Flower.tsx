"use client"

import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

interface FlowerProps {
    type: 'rose' | 'daisy' | 'tulip'
    color: string
    position: [number, number, number]
    rotation: [number, number, number]
    scale?: number
    onPointerDown?: (e: any) => void
    onContextMenu?: (e: any) => void
}

export function Flower({ type, color, position, rotation, scale = 1, onPointerDown, onContextMenu }: FlowerProps) {
    // Simple geometric representation for now
    // In a real app, these would be GLTF models

    return (
        <group
            position={position}
            rotation={rotation}
            scale={[scale, scale, scale]}
            onPointerDown={onPointerDown}
            onContextMenu={onContextMenu}
        >
            {type === 'rose' && (
                <mesh castShadow>
                    <dodecahedronGeometry args={[0.2, 0]} />
                    <meshStandardMaterial color={color} />
                </mesh>
            )}
            {type === 'daisy' && (
                <mesh castShadow>
                    <icosahedronGeometry args={[0.2, 0]} />
                    <meshStandardMaterial color={color} />
                </mesh>
            )}
            {type === 'tulip' && (
                <mesh castShadow>
                    <octahedronGeometry args={[0.2, 0]} />
                    <meshStandardMaterial color={color} />
                </mesh>
            )}
        </group>
    )
}
