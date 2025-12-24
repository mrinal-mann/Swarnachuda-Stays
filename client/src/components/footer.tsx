import { Facebook, Instagram, Twitter, MapPin, Phone, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground pt-24 pb-12">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="space-y-6">
            <h3 className="text-3xl font-serif font-bold">Hotel Swarnachuda</h3>
            <p className="text-primary-foreground/80 font-light leading-relaxed max-w-xs">
              A luxury sanctuary offering refined hospitality, elegant accommodations, and unforgettable experiences.
            </p>
          </div>

          <div className="space-y-6">
            <h4 className="text-sm font-bold uppercase tracking-widest">Contact</h4>
            <div className="space-y-4 text-primary-foreground/80 font-light">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 mt-0.5 shrink-0" />
                <span>123 Luxury Lane, City Center,<br />Bhubaneswar, Odisha, India</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 shrink-0" />
                <span>+91 123 456 7890</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 shrink-0" />
                <span>reservations@swarnachuda.com</span>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <h4 className="text-sm font-bold uppercase tracking-widest">Links</h4>
            <ul className="space-y-3 text-primary-foreground/80 font-light">
              <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Rooms & Suites</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Dining</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Wellness</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Gallery</a></li>
            </ul>
          </div>

          <div className="space-y-6">
            <h4 className="text-sm font-bold uppercase tracking-widest">Follow Us</h4>
            <div className="flex gap-4">
              <a href="#" className="p-2 border border-primary-foreground/20 hover:border-white hover:bg-white hover:text-primary transition-all rounded-full">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="p-2 border border-primary-foreground/20 hover:border-white hover:bg-white hover:text-primary transition-all rounded-full">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="p-2 border border-primary-foreground/20 hover:border-white hover:bg-white hover:text-primary transition-all rounded-full">
                <Twitter className="w-5 h-5" />
              </a>
            </div>
            <div className="pt-6">
               <p className="text-sm font-light text-primary-foreground/60">Subscribe to our newsletter for exclusive offers.</p>
            </div>
          </div>
        </div>
        
        <div className="border-t border-primary-foreground/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-primary-foreground/50 uppercase tracking-wider">
          <p>© 2025 Hotel Swarnachuda. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}