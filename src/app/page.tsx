import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { ArrowRight, Check } from 'lucide-react'

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <header className="px-6 h-16 flex items-center justify-between border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
        <div className="flex items-center gap-2 font-bold text-xl">
          <span className="text-primary">Auto</span>Cake
        </div>
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
          <Link href="/features" className="hover:text-primary transition-colors">Features</Link>
          <Link href="/pricing" className="hover:text-primary transition-colors">Pricing</Link>
          <Link href="/about" className="hover:text-primary transition-colors">About</Link>
        </nav>
        <div className="flex items-center gap-4">
          <Link href="/login">
            <Button variant="ghost" size="sm">Log in</Button>
          </Link>
          <Link href="/design">
            <Button size="sm">Start Designing</Button>
          </Link>
        </div>
      </header>

      <main className="flex-1">
        <section className="py-24 md:py-32 lg:py-40 px-6 text-center space-y-8 max-w-5xl mx-auto">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold tracking-tight">
            Design Your Dream Cake <br className="hidden md:block" />
            <span className="text-primary">In 3D Real-Time</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            The world's most advanced cake configurator. Customize layers, colors, and decorations with our intuitive drag-and-drop interface.
          </p>
          <div className="flex items-center justify-center gap-4">
            <Link href="/design">
              <Button size="lg" className="h-12 px-8 text-lg">
                Start Creating <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
            <Link href="/demo">
              <Button size="lg" variant="outline" className="h-12 px-8 text-lg">
                View Gallery
              </Button>
            </Link>
          </div>
        </section>

        <section className="py-24 bg-slate-50 px-6">
          <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-12">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                <Check className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold">Real-Time 3D</h3>
              <p className="text-muted-foreground">
                See your cake from every angle. Rotate, zoom, and inspect every detail before you order.
              </p>
            </div>
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                <Check className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold">Drag & Drop</h3>
              <p className="text-muted-foreground">
                Easily place sugar flowers and decorations exactly where you want them on the cake surface.
              </p>
            </div>
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                <Check className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold">Instant Pricing</h3>
              <p className="text-muted-foreground">
                Get real-time price updates as you add tiers and decorations. No hidden fees.
              </p>
            </div>
          </div>
        </section>
      </main>

      <footer className="py-12 px-6 border-t bg-slate-50">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="font-bold text-xl">
            <span className="text-primary">Auto</span>Cake
          </div>
          <p className="text-sm text-muted-foreground">
            © 2024 Autocake Inc. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  )
}
