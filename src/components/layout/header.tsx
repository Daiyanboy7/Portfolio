import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function Header() {
  const navItems = [
    { name: 'Services', href: '#services' },
    { name: 'Portfolio', href: '#portfolio' },
    { name: 'Testimonials', href: '#testimonials' },
  ];

  return (
    <header className="sticky top-0 z-50 w-full">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between rounded-full border border-border/20 bg-background/70 backdrop-blur-lg mt-4 px-6 shadow-lg">
          <Link href="/" className="flex items-center gap-2 text-xl font-bold text-foreground">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-primary">
              <path d="M12 2L2 7V17L12 22L22 17V7L12 2Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/>
              <path d="M2 7L12 12L22 7" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/>
              <path d="M12 12V22" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/>
            </svg>
            Dev<span className="text-primary">Glass</span>
          </Link>
          <nav className="hidden md:flex items-center space-x-1">
            {navItems.map((item) => (
              <Button key={item.name} variant="ghost" asChild>
                 <Link href={item.href}>{item.name}</Link>
              </Button>
            ))}
          </nav>
          <Button asChild className="hidden md:inline-flex">
            <Link href="#contact">Get a Quote</Link>
          </Button>
        </div>
      </div>
    </header>
  );
}
