"use client"

import { useEffect, useRef } from 'react'
import { useCakeStore } from '@/store/cakeStore'
import { Button } from '@/components/ui/button'
import { Slider } from '@/components/ui/slider'
import { Label } from '@/components/ui/label'
import { Trash2, X } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'

interface FlowerContextMenuProps {
    x: number
    y: number
    flowerId: string
    onClose: () => void
}

export function FlowerContextMenu({ x, y, flowerId, onClose }: FlowerContextMenuProps) {
    const menuRef = useRef<HTMLDivElement>(null)
    const removeDecoration = useCakeStore((state) => state.removeDecoration)
    const updateDecoration = useCakeStore((state) => state.updateDecoration)
    const decorations = useCakeStore((state) => state.decorations)

    const flower = decorations.find(d => d.id === flowerId)

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
                onClose()
            }
        }

        document.addEventListener('mousedown', handleClickOutside)
        return () => {
            document.removeEventListener('mousedown', handleClickOutside)
        }
    }, [onClose])

    if (!flower) return null

    const colors = ['#ff69b4', '#ff1493', '#ffff00', '#ff4500', '#9370db', '#ffffff']

    return (
        <div
            ref={menuRef}
            className="absolute z-50 w-64"
            style={{ left: x, top: y }}
        >
            <Card className="shadow-xl border-2">
                <CardContent className="p-4 space-y-4">
                    <div className="flex justify-between items-center">
                        <span className="font-semibold text-sm">Edit Flower</span>
                        <Button variant="ghost" size="icon" className="h-6 w-6" onClick={onClose}>
                            <X className="w-4 h-4" />
                        </Button>
                    </div>

                    <div className="space-y-2">
                        <Label className="text-xs">Size</Label>
                        <Slider
                            value={[flower.scale || 1]}
                            min={0.5}
                            max={2}
                            step={0.1}
                            onValueChange={([value]) => updateDecoration(flowerId, { scale: value })}
                        />
                    </div>

                    <div className="space-y-2">
                        <Label className="text-xs">Color</Label>
                        <div className="flex gap-1 flex-wrap">
                            {colors.map((c) => (
                                <button
                                    key={c}
                                    className={`w-5 h-5 rounded-full border ${flower.color === c ? 'ring-2 ring-primary' : ''}`}
                                    style={{ backgroundColor: c }}
                                    onClick={() => updateDecoration(flowerId, { color: c })}
                                />
                            ))}
                        </div>
                    </div>

                    <Button
                        variant="destructive"
                        size="sm"
                        className="w-full"
                        onClick={() => {
                            removeDecoration(flowerId)
                            onClose()
                        }}
                    >
                        <Trash2 className="w-4 h-4 mr-2" /> Delete
                    </Button>
                </CardContent>
            </Card>
        </div>
    )
}
