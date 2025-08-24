import Image from 'next/image';
import { Badge } from '@/components/ui/badge';
import { ArrowUpRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

const projects = [
  {
    title: "QuantumLeap CRM",
    description: "A comprehensive CRM platform for tech startups, focusing on intuitive UX and powerful analytics.",
    image: "https://placehold.co/800x600.png",
    tags: ["Next.js", "Tailwind CSS", "Firebase"],
    hint: "corporate saas",
  },
  {
    title: "Elysian E-commerce",
    description: "An elegant online store for a luxury fashion brand, featuring a custom design system and smooth animations.",
    image: "https://placehold.co/800x600.png",
    tags: ["Shopify", "React", "GraphQL"],
    hint: "fashion website",
  },
  {
    title: "Nova Dashboard",
    description: "Data visualization and management tool for a financial services company, built for performance and security.",
    image: "https://placehold.co/800x600.png",
    tags: ["React", "D3.js", "Node.js"],
    hint: "data dashboard",
  },
];

export default function Portfolio() {
  return (
    <section id="portfolio" className="py-20 sm:py-32 bg-background/20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-headline font-extrabold">Featured Work</h2>
          <p className="max-w-2xl mx-auto mt-4 text-muted-foreground">
            A glimpse into the innovative solutions and beautiful interfaces we've built for our clients.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map(project => (
            <a key={project.title} href="#" className="group block bg-background/50 backdrop-blur-xl border border-white/10 dark:border-white/5 rounded-3xl shadow-lg transition-all duration-300 ease-in-out hover:shadow-2xl hover:border-white/20 hover:-translate-y-2 overflow-hidden">
              <div className="relative overflow-hidden">
                <Image 
                  src={project.image} 
                  alt={project.title} 
                  width={800} 
                  height={600} 
                  className="w-full object-cover transition-transform duration-500 ease-in-out group-hover:scale-105"
                  data-ai-hint={project.hint} 
                />
              </div>
              <div className="p-6">
                <div className="flex justify-between items-start">
                  <h3 className="text-xl font-bold font-headline mb-2">{project.title}</h3>
                  <ArrowUpRight className="text-muted-foreground transition-transform duration-300 group-hover:text-primary group-hover:rotate-45" />
                </div>
                <p className="text-muted-foreground text-sm mb-4">{project.description}</p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map(tag => (
                    <Badge key={tag} variant="secondary" className="bg-primary/10 text-primary border-primary/20">{tag}</Badge>
                  ))}
                </div>
              </div>
            </a>
          ))}
        </div>
         <div className="text-center mt-16">
          <Button variant="outline" size="lg">View All Projects</Button>
        </div>
      </div>
    </section>
  );
}
