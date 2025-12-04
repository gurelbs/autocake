"use client"

import { useCakeStore } from '@/store/cakeStore'
import { Button } from '@/components/ui/button'
import { Slider } from '@/components/ui/slider'
import { Label } from '@/components/ui/label'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import { Trash2, Plus, Move } from 'lucide-react'

export function ConfiguratorControls() {
    const tiers = useCakeStore((state) => state.tiers)
    const addTier = useCakeStore((state) => state.addTier)
    const removeTier = useCakeStore((state) => state.removeTier)
    const updateTier = useCakeStore((state) => state.updateTier)
    const setDraggedFlowerType = useCakeStore((state) => state.setDraggedFlowerType)
    const viewSettings = useCakeStore((state) => state.viewSettings)
    const updateViewSettings = useCakeStore((state) => state.updateViewSettings)

    return (
        <div className="h-full bg-background border-l">
            <ScrollArea className="h-full">
                <div className="p-6 space-y-6">
                    <div className="space-y-2">
                        <h2 className="text-2xl font-bold tracking-tight">Design Your Cake</h2>
                        <p className="text-muted-foreground">Customize layers, colors, and decorations.</p>
                    </div>

                    <Tabs defaultValue="structure" className="w-full">
                        <TabsList className="grid w-full grid-cols-2">
                            <TabsTrigger value="structure">Structure</TabsTrigger>
                            <TabsTrigger value="decorations">Decorations</TabsTrigger>
                        </TabsList>

                        <TabsContent value="structure" className="space-y-6 mt-4">
                            <div className="space-y-4">
                                <div className="flex items-center justify-between">
                                    <Label className="text-base">Tiers</Label>
                                    <Button onClick={addTier} size="sm" variant="secondary">
                                        <Plus className="w-4 h-4 mr-2" /> Add Tier
                                    </Button>
                                </div>

                                {tiers.map((tier, index) => (
                                    <Card key={tier.id}>
                                        <CardHeader className="p-4 pb-2 flex flex-row items-center justify-between space-y-0">
                                            <CardTitle className="text-sm font-medium">Tier {index + 1}</CardTitle>
                                            {tiers.length > 1 && (
                                                <Button
                                                    variant="ghost"
                                                    size="icon"
                                                    className="h-8 w-8 text-destructive"
                                                    onClick={() => removeTier(tier.id)}
                                                >
                                                    <Trash2 className="w-4 h-4" />
                                                </Button>
                                            )}
                                        </CardHeader>
                                        <CardContent className="p-4 pt-2 space-y-4">
                                            <div className="space-y-2">
                                                <Label>Radius</Label>
                                                <Slider
                                                    value={[tier.radius]}
                                                    min={0.5}
                                                    max={4}
                                                    step={0.1}
                                                    onValueChange={([value]) => updateTier(tier.id, { radius: value })}
                                                />
                                            </div>
                                            <div className="space-y-2">
                                                <Label>Height</Label>
                                                <Slider
                                                    value={[tier.height]}
                                                    min={0.5}
                                                    max={3}
                                                    step={0.1}
                                                    onValueChange={([value]) => updateTier(tier.id, { height: value })}
                                                />
                                            </div>
                                            <div className="space-y-2">
                                                <Label>Color</Label>
                                                <div className="flex gap-2 flex-wrap">
                                                    {['#f3e5ab', '#ffc0cb', '#87ceeb', '#98fb98', '#dda0dd', '#ffffff'].map((color) => (
                                                        <button
                                                            key={color}
                                                            className={`w-6 h-6 rounded-full border ${tier.color === color ? 'ring-2 ring-primary' : ''}`}
                                                            style={{ backgroundColor: color }}
                                                            onClick={() => updateTier(tier.id, { color })}
                                                        />
                                                    ))}
                                                </div>
                                            </div>
                                        </CardContent>
                                    </Card>
                                ))}
                            </div>

                            <Separator />

                            <div className="space-y-4">
                                <Label className="text-base">Shape & View</Label>
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <Label>Shape</Label>
                                        <div className="flex gap-2">
                                            <Button
                                                variant={viewSettings.cakeShape === 'round' ? 'default' : 'outline'}
                                                className="w-full"
                                                onClick={() => updateViewSettings({ cakeShape: 'round' })}
                                            >
                                                Round
                                            </Button>
                                            <Button
                                                variant={viewSettings.cakeShape === 'square' ? 'default' : 'outline'}
                                                className="w-full"
                                                onClick={() => updateViewSettings({ cakeShape: 'square' })}
                                            >
                                                Square
                                            </Button>
                                        </div>
                                    </div>
                                    <div className="space-y-2">
                                        <Label>Options</Label>
                                        <div className="flex gap-2">
                                            <Button
                                                variant={viewSettings.showWireframe ? 'default' : 'outline'}
                                                className="w-full"
                                                onClick={() => updateViewSettings({ showWireframe: !viewSettings.showWireframe })}
                                            >
                                                Wireframe
                                            </Button>
                                            {/* Dimensions toggle can go here later */}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </TabsContent>

                        <TabsContent value="decorations" className="space-y-6 mt-4">
                            <div className="space-y-4">
                                <Label className="text-base">Sugar Flowers</Label>
                                <p className="text-sm text-muted-foreground">Drag and drop flowers onto the cake.</p>

                                <div className="grid grid-cols-2 gap-4">
                                    <Card
                                        className="cursor-move hover:border-primary transition-colors"
                                        onPointerDown={() => setDraggedFlowerType('rose')}
                                    >
                                        <CardContent className="p-4 flex flex-col items-center gap-2">
                                            <div className="w-12 h-12 rounded-full bg-pink-500 flex items-center justify-center text-white">
                                                <Move className="w-6 h-6" />
                                            </div>
                                            <span className="font-medium">Rose</span>
                                        </CardContent>
                                    </Card>

                                    <Card
                                        className="cursor-move hover:border-primary transition-colors"
                                        onPointerDown={() => setDraggedFlowerType('daisy')}
                                    >
                                        <CardContent className="p-4 flex flex-col items-center gap-2">
                                            <div className="w-12 h-12 rounded-full bg-yellow-400 flex items-center justify-center text-white">
                                                <Move className="w-6 h-6" />
                                            </div>
                                            <span className="font-medium">Daisy</span>
                                        </CardContent>
                                    </Card>

                                    <Card
                                        className="cursor-move hover:border-primary transition-colors"
                                        onPointerDown={() => setDraggedFlowerType('tulip')}
                                    >
                                        <CardContent className="p-4 flex flex-col items-center gap-2">
                                            <div className="w-12 h-12 rounded-full bg-red-500 flex items-center justify-center text-white">
                                                <Move className="w-6 h-6" />
                                            </div>
                                            <span className="font-medium">Tulip</span>
                                        </CardContent>
                                    </Card>
                                </div>
                            </div>
                        </TabsContent>
                    </Tabs>
                </div>
            </ScrollArea>
        </div>
    )
}
