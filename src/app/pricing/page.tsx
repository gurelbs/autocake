import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Check } from 'lucide-react'

export default function PricingPage() {
    return (
        <div className="flex flex-col min-h-screen">
            <header className="px-6 h-16 flex items-center justify-between border-b bg-background sticky top-0 z-50">
                <div className="flex items-center gap-2 font-bold text-xl">
                    <Link href="/"><span className="text-primary">Auto</span>Cake</Link>
                </div>
                <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
                    <Link href="/features" className="hover:text-primary transition-colors">Features</Link>
                    <Link href="/pricing" className="text-primary transition-colors">Pricing</Link>
                    <Link href="/about" className="hover:text-primary transition-colors">About</Link>
                </nav>
                <div className="flex items-center gap-4">
                    <Link href="/design">
                        <Button size="sm">Start Designing</Button>
                    </Link>
                </div>
            </header>

            <main className="flex-1 py-24 px-6">
                <div className="max-w-5xl mx-auto space-y-16">
                    <div className="text-center space-y-4">
                        <h1 className="text-4xl font-bold tracking-tight">Simple, Transparent Pricing</h1>
                        <p className="text-xl text-muted-foreground">Choose the plan that fits your bakery business.</p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        {/* Starter Plan */}
                        <div className="border rounded-xl p-8 space-y-6">
                            <div className="space-y-2">
                                <h3 className="text-2xl font-bold">Starter</h3>
                                <p className="text-muted-foreground">For home bakers</p>
                            </div>
                            <div className="text-4xl font-bold">$29<span className="text-base font-normal text-muted-foreground">/mo</span></div>
                            <Button className="w-full" variant="outline">Get Started</Button>
                            <ul className="space-y-3 pt-4">
                                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-primary" /> 10 Cake Designs/mo</li>
                                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-primary" /> Basic 3D Models</li>
                                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-primary" /> Standard Support</li>
                            </ul>
                        </div>

                        {/* Pro Plan */}
                        <div className="border rounded-xl p-8 space-y-6 bg-slate-50 relative overflow-hidden">
                            <div className="absolute top-0 right-0 bg-primary text-white text-xs font-bold px-3 py-1 rounded-bl-lg">POPULAR</div>
                            <div className="space-y-2">
                                <h3 className="text-2xl font-bold">Professional</h3>
                                <p className="text-muted-foreground">For growing bakeries</p>
                            </div>
                            <div className="text-4xl font-bold">$79<span className="text-base font-normal text-muted-foreground">/mo</span></div>
                            <Button className="w-full">Get Started</Button>
                            <ul className="space-y-3 pt-4">
                                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-primary" /> Unlimited Designs</li>
                                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-primary" /> Advanced 3D Models</li>
                                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-primary" /> Priority Support</li>
                                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-primary" /> Custom Branding</li>
                            </ul>
                        </div>

                        {/* Enterprise Plan */}
                        <div className="border rounded-xl p-8 space-y-6">
                            <div className="space-y-2">
                                <h3 className="text-2xl font-bold">Enterprise</h3>
                                <p className="text-muted-foreground">For large chains</p>
                            </div>
                            <div className="text-4xl font-bold">Custom</div>
                            <Button className="w-full" variant="outline">Contact Sales</Button>
                            <ul className="space-y-3 pt-4">
                                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-primary" /> API Access</li>
                                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-primary" /> Dedicated Account Manager</li>
                                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-primary" /> Custom Integrations</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    )
}
