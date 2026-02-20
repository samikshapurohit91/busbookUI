//import { Layout } from '@/components/Layout';
import { SearchForm } from '@/components/SearchForm';
import { Bus, Shield, Clock, CreditCard, Users, MapPin, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const features = [
  {
    icon: Shield,
    title: 'Safe Travel',
    description: 'Verified operators and sanitized buses for your safety',
  },
  {
    icon: Clock,
    title: '24/7 Support',
    description: 'Round the clock customer support for all your queries',
  },
  {
    icon: CreditCard,
    title: 'Easy Payments',
    description: 'Multiple payment options with secure transactions',
  },
  {
    icon: Users,
    title: '10M+ Travelers',
    description: 'Trusted by millions of happy travelers nationwide',
  },
];

// const popularRoutes = [
//   { from: 'New York', to: 'Boston', price: 35 },
//   { from: 'Los Angeles', to: 'San Francisco', price: 40 },
//   { from: 'Chicago', to: 'Detroit', price: 25 },
//   { from: 'Miami', to: 'Orlando', price: 30 },
// ];


const popularRoutes = [
  { from: 'Mumbai', to: 'Pune', price: 500 },
  { from: 'Pune', to: 'Jalgaon', price: 800 },
  { from: 'Satara', to: 'Pune', price: 600 },
  { from: 'Nagpur', to: 'Nashik', price: 900 },
];



export default function Home() {
  return (
    //<Layout>
    <div>
      {/* Hero Section */}
      <section className="hero-gradient relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-32 h-32 rounded-full bg-primary-foreground animate-float" />
          <div className="absolute bottom-20 right-20 w-48 h-48 rounded-full bg-primary-foreground animate-float" style={{ animationDelay: '1s' }} />
          <div className="absolute top-40 right-40 w-24 h-24 rounded-full bg-primary-foreground animate-float" style={{ animationDelay: '2s' }} />
        </div>

        <div className="container mx-auto px-4 py-16 md:py-24 relative z-10">
          <div className="text-center mb-10">
            <div className="inline-flex items-center gap-2 bg-primary-foreground/20 backdrop-blur-sm px-4 py-2 rounded-full text-primary-foreground text-sm font-medium mb-6">
              <Bus className="w-4 h-4" />
              India's #1 Bus Booking Platform
            </div>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground mb-4">
              Book Your Bus Tickets
              <br />
              <span className="text-primary-foreground/80">with Confidence</span>
            </h1>
            <p className="text-lg text-primary-foreground/80 max-w-2xl mx-auto">
              Search, compare, and book bus tickets from thousands of operators. 
              Travel safe, travel smart with BusBook.
            </p>
          </div>

          {/* Search Form */}
          <div className="max-w-5xl mx-auto -mb-32 relative z-20">
            <SearchForm />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="pt-40 pb-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-display text-3xl font-bold text-foreground mb-4">
              Why Choose BusBook?
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              We make bus travel easy, safe, and affordable for everyone
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="bg-card rounded-xl p-6 border border-border shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                  <feature.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-display text-lg font-semibold text-foreground mb-2">
                  {feature.title}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Routes Section */}
      <section className="py-16 bg-secondary/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-display text-3xl font-bold text-foreground mb-4">
              Popular Routes
            </h2>
            <p className="text-muted-foreground">
              Most booked routes by our travelers
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {popularRoutes.map((route) => (
              <Link
                key={`${route.from}-${route.to}`}
                to={`/buses?from=${encodeURIComponent(route.from)}&to=${encodeURIComponent(route.to)}&date=${new Date().toISOString().split('T')[0]}`}
                className="group bg-card rounded-xl p-5 border border-border shadow-card hover:shadow-card-hover transition-all duration-300 hover:border-primary/50"
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                    <MapPin className="w-5 h-5 text-primary" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 text-sm font-medium text-foreground">
                      {route.from}
                      <ArrowRight className="w-4 h-4 text-muted-foreground" />
                      {route.to}
                    </div>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Starting from</span>
                  <span className="text-lg font-bold text-primary">₹{route.price}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="bg-gradient-to-r from-primary to-accent rounded-2xl p-8 md:p-12 text-center">
            <h2 className="font-display text-2xl md:text-3xl font-bold text-primary-foreground mb-4">
              Ready to Start Your Journey?
            </h2>
            <p className="text-primary-foreground/80 mb-6 max-w-xl mx-auto">
              Join millions of happy travelers who book their bus tickets with BusBook
            </p>
            <Link
              to="/register"
              className="inline-flex items-center gap-2 bg-primary-foreground text-primary px-6 py-3 rounded-xl font-semibold hover:bg-primary-foreground/90 transition-colors shadow-lg"
            >
              Create Free Account
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>
   </div> 
  // </Layout>
  );
}
