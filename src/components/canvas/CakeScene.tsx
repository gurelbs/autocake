"use client"

import { Canvas } from '@react-three/fiber'
import { OrbitControls, Environment, ContactShadows } from '@react-three/drei'
import { CakeModel } from './CakeModel'
import { Flower } from './Flower'
import { FlowerContextMenu } from '@/components/ui/FlowerContextMenu'
import { useCakeStore } from '@/store/cakeStore'
import { useState, Suspense } from 'react'
import * as THREE from 'three'

export function CakeScene() {
    const decorations = useCakeStore((state) => state.decorations)
    const draggedFlowerType = useCakeStore((state) => state.draggedFlowerType)
    const setDraggedFlowerType = useCakeStore((state) => state.setDraggedFlowerType)
    const addDecoration = useCakeStore((state) => state.addDecoration)

    const [ghostPosition, setGhostPosition] = useState<[number, number, number] | null>(null)
    const [ghostRotation, setGhostRotation] = useState<[number, number, number] | null>(null)
    const [contextMenu, setContextMenu] = useState<{ x: number; y: number; flowerId: string } | null>(null)

    const handlePointerMove = (e: any) => {
        if (draggedFlowerType) {
            e.stopPropagation()
            // Calculate position on the surface
            const point = e.point
            const normal = e.face.normal

            // Calculate rotation to align with normal
            const targetQuaternion = new THREE.Quaternion()
            targetQuaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), normal)
            const euler = new THREE.Euler().setFromQuaternion(targetQuaternion)

            setGhostPosition([point.x, point.y, point.z])
            setGhostRotation([euler.x, euler.y, euler.z])
        }
    }

    const handlePointerUp = (e: any) => {
        if (draggedFlowerType && ghostPosition && ghostRotation) {
            e.stopPropagation()
            addDecoration({
                id: Math.random().toString(36).substr(2, 9),
                type: draggedFlowerType,
                position: ghostPosition,
                rotation: ghostRotation,
                color: '#ff69b4', // Default pink, can be customized later
                scale: 1,
            })
            setDraggedFlowerType(null)
            setGhostPosition(null)
            setGhostRotation(null)
        }
    }

    return (
        <div className="w-full h-full bg-slate-50">
            <Canvas shadows camera={{ position: [4, 4, 4], fov: 50 }}>
                <Suspense fallback={null}>
                    <Environment preset="city" />
                    <ambientLight intensity={0.5} />
                    <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} castShadow />

                    <group>
                        <CakeModel
                            onPointerMove={handlePointerMove}
                            onPointerUp={handlePointerUp}
                        />

                        {decorations.map((dec) => (
                            <Flower
                                key={dec.id}
                                type={dec.type}
                                color={dec.color}
                                position={dec.position}
                                rotation={dec.rotation}
                                scale={dec.scale}
                                onContextMenu={(e) => {
                                    e.stopPropagation()
                                    // e.nativeEvent is the DOM event
                                    setContextMenu({
                                        x: e.nativeEvent.clientX,
                                        y: e.nativeEvent.clientY,
                                        flowerId: dec.id,
                                    })
                                }}
                            />
                        ))}

                        {draggedFlowerType && ghostPosition && ghostRotation && (
                            <Flower
                                type={draggedFlowerType}
                                color="#ff69b4"
                                position={ghostPosition}
                                rotation={ghostRotation}
                            />
                        )}
                    </group>

                    <ContactShadows position={[0, -2, 0]} opacity={0.5} scale={10} blur={2.5} far={4} />
                    <OrbitControls makeDefault minPolarAngle={0} maxPolarAngle={Math.PI / 1.75} />
                </Suspense>
            </Canvas>
            {
                contextMenu && (
                    <FlowerContextMenu
                        x={contextMenu.x}
                        y={contextMenu.y}
                        flowerId={contextMenu.flowerId}
                        onClose={() => setContextMenu(null)}
                    />
                )
            }
        </div >
    )
}
