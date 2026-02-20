import { Bus as BusIcon, Facebook, Twitter, Instagram, Mail, Phone, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';

export function Footer() {
  return (
    <footer className="bg-foreground text-primary-foreground mt-auto">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center">
                <BusIcon className="w-6 h-6 text-primary-foreground" />
              </div>
              <span className="font-display text-xl font-bold">
                Bus<span className="text-primary">Book</span>
              </span>
            </Link>
            <p className="text-sm text-muted-foreground/80">
              Your trusted partner for comfortable and affordable bus travel. Book your journey with confidence.
            </p>
            <div className="flex gap-3">
              <a href="#" className="w-9 h-9 rounded-full bg-primary/20 flex items-center justify-center hover:bg-primary/30 transition-colors">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#" className="w-9 h-9 rounded-full bg-primary/20 flex items-center justify-center hover:bg-primary/30 transition-colors">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="#" className="w-9 h-9 rounded-full bg-primary/20 flex items-center justify-center hover:bg-primary/30 transition-colors">
                <Instagram className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-display font-semibold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><Link to="/" className="text-sm text-muted-foreground/80 hover:text-primary transition-colors">Home</Link></li>
              <li><Link to="/buses" className="text-sm text-muted-foreground/80 hover:text-primary transition-colors">Search Buses</Link></li>
              <li><Link to="/my-bookings" className="text-sm text-muted-foreground/80 hover:text-primary transition-colors">My Bookings</Link></li>
              <li><a href="#" className="text-sm text-muted-foreground/80 hover:text-primary transition-colors">FAQs</a></li>
            </ul>
          </div>

          {/* Popular Routes */}
          <div>
            <h3 className="font-display font-semibold text-lg mb-4">Popular Routes</h3>
            <ul className="space-y-2">
               {/* <li><a href="#" className="text-sm text-muted-foreground/80 hover:text-primary transition-colors">New York → Boston</a></li>
              <li><a href="#" className="text-sm text-muted-foreground/80 hover:text-primary transition-colors">Los Angeles → San Francisco</a></li>
              <li><a href="#" className="text-sm text-muted-foreground/80 hover:text-primary transition-colors">Chicago → Detroit</a></li>
              <li><a href="#" className="text-sm text-muted-foreground/80 hover:text-primary transition-colors">Miami → Orlando</a></li>   */}

               <li><a href="#" className="text-sm text-muted-foreground/80 hover:text-primary transition-colors">Mumbai → Pune</a></li>
              <li><a href="#" className="text-sm text-muted-foreground/80 hover:text-primary transition-colors">Pune → Jalgaon</a></li>
              <li><a href="#" className="text-sm text-muted-foreground/80 hover:text-primary transition-colors">Satara → Pune</a></li>
              <li><a href="#" className="text-sm text-muted-foreground/80 hover:text-primary transition-colors"> Nagpur → Nashik</a></li> 
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-display font-semibold text-lg mb-4">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-sm text-muted-foreground/80">
                <Phone className="w-4 h-4 text-primary" />
                1-800-BUS-BOOK
              </li>
              <li className="flex items-center gap-2 text-sm text-muted-foreground/80">
                <Mail className="w-4 h-4 text-primary" />
                support@busbook.com
              </li>
              <li className="flex items-start gap-2 text-sm text-muted-foreground/80">
                <MapPin className="w-4 h-4 text-primary mt-0.5" />
                <span>123 Transit Way<br />New York, NY 10001</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-primary-foreground/10 mt-10 pt-6 text-center">
          <p className="text-sm text-muted-foreground/60">
            © 2025 BusBook. All rights reserved. Made with ❤️ for travelers.
          </p>
        </div>
      </div>
    </footer>
  );
}
