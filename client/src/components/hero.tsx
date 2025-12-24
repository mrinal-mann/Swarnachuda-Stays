import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import lobbyImage from "@assets/generated_images/luxury_minimalist_hotel_lobby.png";

export default function Hero() {
  return (
    <section className="relative h-[90vh] min-h-[600px] w-full overflow-hidden flex items-center justify-center">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src={lobbyImage}
          alt="Hotel Lobby"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/30 mix-blend-multiply" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-80" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 text-center text-white">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-4xl mx-auto space-y-6"
        >
          <span className="text-sm md:text-base uppercase tracking-[0.2em] text-white/90 font-medium">
            Welcome to Hotel Swarnachuda
          </span>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-medium leading-tight text-white drop-shadow-sm">
            Experience Elegance <br /> & Serenity
          </h1>
          <p className="text-lg md:text-xl text-white/90 max-w-2xl mx-auto font-light leading-relaxed">
            A sanctuary of luxury in the heart of the city, where modern comfort meets timeless sophistication.
          </p>
          
          <div className="pt-8">
            <Button 
              size="lg" 
              className="bg-white text-black hover:bg-white/90 rounded-none h-14 px-8 text-base tracking-wide font-medium border-0"
            >
              Explore Our Rooms
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}