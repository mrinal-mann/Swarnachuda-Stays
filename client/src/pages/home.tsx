import Navbar from "@/components/navbar";
import Hero from "@/components/hero";
import BookingForm from "@/components/booking-form";
import RoomCard from "@/components/room-card";
import AmenitySection from "@/components/amenity-section";
import Footer from "@/components/footer";

import room1 from "@assets/generated_images/luxury_hotel_bedroom_interior.png";
import room2 from "@assets/generated_images/modern_luxury_hotel_suite.png";
import diningImg from "@assets/generated_images/fine_dining_restaurant_interior.png";
import poolImg from "@assets/generated_images/serene_hotel_swimming_pool.png";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground font-sans selection:bg-primary/20">
      <Navbar />
      <Hero />
      <BookingForm />
      
      {/* Rooms Section */}
      <section id="rooms" className="py-24 md:py-32 container mx-auto px-6 md:px-12">
        <div className="text-center mb-16 space-y-4">
          <span className="text-xs font-semibold tracking-[0.2em] text-primary uppercase">Accommodations</span>
          <h2 className="text-4xl md:text-5xl font-serif text-foreground">Stay in Comfort</h2>
          <p className="max-w-xl mx-auto text-muted-foreground font-light text-lg">
            Discover our collection of elegantly appointed rooms and suites, designed for your ultimate relaxation.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
          <RoomCard 
            image={room1} 
            title="Deluxe King Room" 
            description="A spacious retreat with king-size bed, city views, and premium amenities for a restful stay." 
            price="₹5,500" 
            delay={100}
          />
          <RoomCard 
            image={room2} 
            title="Executive Suite" 
            description="Experience luxury in our expansive suite featuring a separate living area and panoramic views." 
            price="₹8,500" 
            delay={200}
          />
          <RoomCard 
            image={room1} 
            title="Presidential Suite" 
            description="The pinnacle of luxury with bespoke furnishings, butler service, and unmatched elegance." 
            price="₹15,000" 
            delay={300}
          />
        </div>
      </section>

      {/* Amenities Section */}
      <section id="dining" className="bg-secondary/30 py-12 md:py-24">
        <div className="container mx-auto px-6 md:px-12">
          <AmenitySection 
            title="Exquisite Fine Dining" 
            description="Indulge in a culinary journey at our signature restaurant. Our world-class chefs craft authentic flavors using the freshest local ingredients, served in an atmosphere of refined elegance." 
            image={diningImg}
          />
        </div>
      </section>

      <section id="facilities" className="py-12 md:py-24">
        <div className="container mx-auto px-6 md:px-12">
          <AmenitySection 
            title="Wellness & Recreation" 
            description="Rejuvenate your senses at our state-of-the-art swimming pool and spa. Whether you seek a vigorous workout or a moment of tranquility, our facilities provide the perfect escape." 
            image={poolImg}
            reverse
          />
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-foreground text-background text-center px-6">
        <div className="max-w-3xl mx-auto space-y-8">
          <h2 className="text-4xl md:text-5xl font-serif">Ready for an Unforgettable Stay?</h2>
          <p className="text-lg md:text-xl font-light opacity-80">
            Book directly with us for the best rates and exclusive benefits.
          </p>
          <button className="bg-background text-foreground hover:bg-white/90 px-10 py-4 text-sm uppercase tracking-widest font-bold transition-all">
            Book Your Reservation
          </button>
        </div>
      </section>

      <Footer />
    </div>
  );
}