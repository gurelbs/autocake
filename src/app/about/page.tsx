import Link from 'next/link'
import { Button } from '@/components/ui/button'

export default function AboutPage() {
    return (
        <div className="flex flex-col min-h-screen">
            <header className="px-6 h-16 flex items-center justify-between border-b bg-background sticky top-0 z-50">
                <div className="flex items-center gap-2 font-bold text-xl">
                    <Link href="/"><span className="text-primary">Auto</span>Cake</Link>
                </div>
                <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
                    <Link href="/features" className="hover:text-primary transition-colors">Features</Link>
                    <Link href="/pricing" className="hover:text-primary transition-colors">Pricing</Link>
                    <Link href="/about" className="text-primary transition-colors">About</Link>
                </nav>
                <div className="flex items-center gap-4">
                    <Link href="/design">
                        <Button size="sm">Start Designing</Button>
                    </Link>
                </div>
            </header>

            <main className="flex-1 py-24 px-6">
                <div className="max-w-3xl mx-auto space-y-8">
                    <h1 className="text-4xl font-bold tracking-tight">About Autocake</h1>
                    <div className="prose prose-lg">
                        <p>
                            Autocake was founded with a simple mission: to bridge the gap between imagination and confectionery reality.
                            We believe that designing a custom cake should be as delightful as eating one.
                        </p>
                        <p>
                            Our platform leverages cutting-edge 3D web technologies to provide an immersive, real-time design experience.
                            Whether you are a professional baker looking to streamline your consultation process, or a customer dreaming up
                            the perfect centerpiece for your celebration, Autocake gives you the tools to visualize and create with precision.
                        </p>
                        <p>
                            We are a team of developers, designers, and pastry enthusiasts passionate about bringing innovation to the
                            baking industry.
                        </p>
                    </div>
                </div>
            </main>
        </div>
    )
}
