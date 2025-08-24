import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent } from "@/components/ui/card";

const testimonials = [
  {
    name: "Sarah Johnson",
    company: "CEO, QuantumLeap",
    text: "DevGlass transformed our vision into a stunning reality. Their attention to detail and commitment to quality is unparalleled. The final product exceeded all our expectations!",
    avatar: "https://placehold.co/100x100.png",
    initials: "SJ"
  },
  {
    name: "Michael Chen",
    company: "Founder, Elysian",
    text: "Working with the DevGlass team was a breeze. They are not just developers; they are true partners who genuinely care about your success. Highly recommended!",
    avatar: "https://placehold.co/100x100.png",
    initials: "MC"
  },
  {
    name: "David Rodriguez",
    company: "CTO, Nova Finance",
    text: "The level of technical expertise and design sensibility at DevGlass is top-notch. They delivered a complex platform on time and on budget. We couldn't be happier.",
    avatar: "https://placehold.co/100x100.png",
    initials: "DR"
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-20 sm:py-32">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-headline font-extrabold">What Our Clients Say</h2>
          <p className="max-w-2xl mx-auto mt-4 text-muted-foreground">
            We're proud to have earned the trust of amazing companies.
          </p>
        </div>
        <Carousel 
          opts={{ loop: true, align: "start" }} 
          className="w-full max-w-xs sm:max-w-xl md:max-w-3xl lg:max-w-5xl mx-auto"
        >
          <CarouselContent className="-ml-4">
            {testimonials.map((t, i) => (
              <CarouselItem key={i} className="pl-4 md:basis-1/2 lg:basis-1/3">
                <div className="p-1 h-full">
                  <Card className="h-full flex flex-col justify-between bg-background/50 backdrop-blur-xl border-white/10 dark:border-white/5 rounded-3xl shadow-lg transition-all duration-300 ease-in-out hover:shadow-2xl hover:border-white/20 hover:-translate-y-2">
                    <CardContent className="p-6 flex flex-col h-full">
                      <blockquote className="text-muted-foreground flex-grow">"{t.text}"</blockquote>
                      <div className="flex items-center mt-6 pt-6 border-t border-border/10">
                        <Avatar>
                          <AvatarImage src={t.avatar} alt={t.name} />
                          <AvatarFallback>{t.initials}</AvatarFallback>
                        </Avatar>
                        <div className="ml-4">
                          <p className="font-semibold text-foreground">{t.name}</p>
                          <p className="text-sm text-muted-foreground">{t.company}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="hidden md:flex" />
          <CarouselNext className="hidden md:flex" />
        </Carousel>
      </div>
    </section>
  )
}
