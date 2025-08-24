import { Button } from '@/components/ui/button';
import Marquee from '@/components/ui/marquee';
import { ArrowRight } from 'lucide-react';

const phrases = ["Stunning Web Experiences", "Flawless UI/UX", "Scalable Solutions", "Modern & Fast", "User-Centric Design", "Pixel Perfect", "Cloud Native", "Optimized for Growth"];

export default function Hero() {
  return (
    <section className="relative w-full h-[90vh] min-h-[700px] flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0 opacity-40">
        <div className="absolute inset-y-0 left-0 w-1/3">
           <Marquee vertical reverse pauseOnHover className="[--duration:90s]">
            {phrases.slice(0, 4).map((phrase) => (
              <div key={phrase} className="py-2 text-5xl font-extrabold tracking-tighter text-transparent bg-clip-text bg-gradient-to-t from-foreground/5 to-foreground/10 dark:from-foreground/10 dark:to-foreground/20">{phrase}</div>
            ))}
          </Marquee>
        </div>
        <div className="absolute inset-y-0 right-0 w-1/3">
           <Marquee vertical pauseOnHover className="[--duration:70s]">
             {phrases.slice(4).map((phrase) => (
              <div key={phrase} className="py-2 text-5xl font-extrabold tracking-tighter text-transparent bg-clip-text bg-gradient-to-t from-foreground/5 to-foreground/10 dark:from-foreground/10 dark:to-foreground/20">{phrase}</div>
            ))}
          </Marquee>
        </div>
      </div>

      <div className="container mx-auto px-4 z-10 text-center">
        <h1 className="text-5xl md:text-7xl font-headline font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-b from-foreground to-foreground/80 pb-4">
          We Build Digital Masterpieces
        </h1>
        <p className="mt-4 max-w-3xl mx-auto text-lg md:text-xl text-muted-foreground">
          From concept to launch, DevGlass crafts bespoke web applications that are beautiful, functional, and built to perform. Let's create something extraordinary together.
        </p>
        <div className="mt-10 flex flex-col sm:flex-row justify-center items-center gap-4">
          <Button size="lg" asChild>
            <a href="#portfolio">
              View Our Work
              <ArrowRight />
            </a>
          </Button>
          <Button size="lg" variant="ghost" asChild>
            <a href="#services">
              Learn More
            </a>
          </Button>
        </div>
      </div>
    </section>
  )
}
