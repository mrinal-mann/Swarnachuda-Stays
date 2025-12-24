import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Wifi, Tv, Coffee, Wind } from "lucide-react";

interface RoomCardProps {
  image: string;
  title: string;
  description: string;
  price: string;
  delay?: number;
}

export default function RoomCard({ image, title, description, price, delay = 0 }: RoomCardProps) {
  return (
    <div className="group animate-in fade-in slide-in-from-bottom-8 duration-700 fill-mode-forwards" style={{ animationDelay: `${delay}ms` }}>
      <div className="relative overflow-hidden aspect-[4/3] mb-6">
        <img 
          src={image} 
          alt={title} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute top-4 right-4 bg-white/90 px-4 py-2 text-sm font-semibold tracking-wide shadow-sm">
          {price} <span className="font-normal text-muted-foreground text-xs">/ night</span>
        </div>
      </div>
      
      <div className="space-y-4">
        <h3 className="text-2xl font-serif text-foreground group-hover:text-primary transition-colors">{title}</h3>
        <p className="text-muted-foreground leading-relaxed font-light">{description}</p>
        
        <div className="flex items-center gap-4 text-muted-foreground py-2">
          <Wifi className="w-4 h-4" />
          <Tv className="w-4 h-4" />
          <Coffee className="w-4 h-4" />
          <Wind className="w-4 h-4" />
        </div>

        <Button variant="link" className="p-0 h-auto font-medium text-primary hover:text-primary/80 uppercase tracking-widest text-xs border-b border-primary/20 hover:border-primary pb-1 rounded-none transition-all">
          View Details
        </Button>
      </div>
    </div>
  );
}