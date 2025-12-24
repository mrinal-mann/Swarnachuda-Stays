import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface AmenityProps {
  title: string;
  description: string;
  image: string;
  reverse?: boolean;
}

export default function AmenitySection({ title, description, image, reverse = false }: AmenityProps) {
  return (
    <div className={cn("grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-24 items-center py-16", reverse && "md:grid-flow-dense")}>
      <div className={cn("relative aspect-square md:aspect-[4/5] overflow-hidden", reverse ? "md:col-start-2" : "")}>
        <img 
          src={image} 
          alt={title} 
          className="w-full h-full object-cover transition-transform duration-1000 hover:scale-105"
        />
      </div>
      
      <div className={cn("space-y-6 md:px-8", reverse ? "md:col-start-1" : "")}>
        <span className="text-xs font-semibold tracking-[0.2em] text-primary uppercase">Experience</span>
        <h2 className="text-4xl md:text-5xl font-serif leading-tight text-foreground">{title}</h2>
        <p className="text-muted-foreground text-lg font-light leading-relaxed">
          {description}
        </p>
        <Button variant="outline" className="rounded-none border-primary/20 text-primary hover:bg-primary hover:text-white mt-4 px-8 py-6 uppercase tracking-wider text-xs">
          Learn More
        </Button>
      </div>
    </div>
  );
}