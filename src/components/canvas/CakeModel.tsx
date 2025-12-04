"use client"

import React from 'react'
import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { useCakeStore } from '@/store/cakeStore'
import * as THREE from 'three'

export function CakeModel(props: any) {
    const tiers = useCakeStore((state) => state.tiers)
    const viewSettings = useCakeStore((state) => state.viewSettings)

    // Calculate total height to center the cake
    const totalHeight = tiers.reduce((acc, tier) => acc + tier.height, 0)
    let currentHeight = 0

    return (
        <group position={[0, -totalHeight / 2, 0]} {...props}>
            {tiers.map((tier, index) => {
                const yPos = currentHeight + tier.height / 2
                currentHeight += tier.height

                return (
                    <mesh key={tier.id} position={[0, yPos, 0]} castShadow receiveShadow>
                        {viewSettings.cakeShape === 'square' ? (
                            <boxGeometry args={[tier.radius * 2, tier.height, tier.radius * 2]} />
                        ) : (
                            <cylinderGeometry args={[tier.radius, tier.radius, tier.height, 32]} />
                        )}
                        <meshStandardMaterial
                            color={tier.color}
                            roughness={0.3}
                            wireframe={viewSettings.showWireframe}
                        />
                    </mesh>
                )
            })}
        </group>
    )
}
