import { CakeScene } from '@/components/canvas/CakeScene'
import { ConfiguratorControls } from '@/components/ui/ConfiguratorControls'

export default function DesignPage() {
    return (
        <div className="flex h-screen w-full overflow-hidden">
            <div className="flex-1 relative bg-slate-50">
                <CakeScene />
            </div>
            <div className="w-[400px] border-l bg-background shadow-xl z-10">
                <ConfiguratorControls />
            </div>
        </div>
    )
}
