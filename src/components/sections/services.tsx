import { Code2, Paintbrush, TrendingUp, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

const services = [
  {
    icon: <Code2 className="w-10 h-10 text-primary" />,
    title: "Web Development",
    description: "Crafting robust, scalable, and high-performance websites and applications using the latest technologies. From front-end to back-end, we have you covered.",
  },
  {
    icon: <Paintbrush className="w-10 h-10 text-primary" />,
    title: "UI/UX Design",
    description: "Designing intuitive and engaging user interfaces that provide a seamless user experience. We focus on creating beautiful designs that are both functional and accessible.",
  },
  {
    icon: <TrendingUp className="w-10 h-10 text-primary" />,
    title: "SEO Optimization",
    description: "Improving your site's visibility on search engines to attract more organic traffic. We implement best practices to help you rank higher and reach your target audience.",
  },
];

const GlassCard = ({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) => (
  <div className="group relative p-8 flex flex-col h-full bg-background/50 backdrop-blur-xl border border-white/10 dark:border-white/5 rounded-3xl shadow-lg transition-all duration-300 ease-in-out hover:shadow-2xl hover:border-white/20 hover:-translate-y-2">
    <div className="mb-6">{icon}</div>
    <h3 className="text-2xl font-bold mb-3 font-headline">{title}</h3>
    <p className="text-muted-foreground flex-grow mb-6">{description}</p>
    <Button variant="ghost" className="justify-start p-0 h-auto text-primary hover:text-primary focus-visible:text-primary">
      Learn More
      <ArrowRight className="ml-2 transition-transform duration-300 group-hover:translate-x-1" />
    </Button>
  </div>
);

export default function Services() {
  return (
    <section id="services" className="py-20 sm:py-32">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-headline font-extrabold">Our Expertise</h2>
          <p className="max-w-2xl mx-auto mt-4 text-muted-foreground">
            We provide a complete suite of services to bring your digital vision to life.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map(service => (
            <GlassCard key={service.title} {...service} />
          ))}
        </div>
      </div>
    </section>
  )
}
