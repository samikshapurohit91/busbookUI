import { useNavigate } from 'react-router-dom';
import { Bus as BusType } from '@/types';
import { Clock, MapPin, Star, Wifi, Wind, Plug, Utensils } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

interface BusCardProps {
  bus: BusType;
  searchDate: string;
}

const amenityIcons: Record<string, React.ElementType> = {
  WiFi: Wifi,
  AC: Wind,
  'Charging Port': Plug,
  Snacks: Utensils,
};

export function BusCard({ bus, searchDate }: BusCardProps) {
  const navigate = useNavigate();

  const handleSelect = () => {
    navigate(`/select-seats/${bus.id}?date=${searchDate}`);
  };

  return (
    <div className="bg-card rounded-xl border border-border shadow-card hover:shadow-card-hover transition-all duration-300 overflow-hidden animate-fade-in">
      <div className="p-4 md:p-6">
        <div className="flex flex-col lg:flex-row lg:items-center gap-4">
          {/* Bus Info */}
          <div className="flex-1">
            <div className="flex items-start justify-between mb-3">
              <div>
                <h3 className="font-display text-lg font-semibold text-foreground">{bus.name}</h3>
                <p className="text-sm text-muted-foreground">{bus.operator}</p>
              </div>
              <Badge variant="secondary" className="text-xs">
                {bus.busType}
              </Badge>
            </div>

            {/* Route & Time */}
            <div className="flex items-center gap-4 mb-4">
              <div className="text-center">
                <p className="text-xl font-bold text-foreground">{bus.departureTime}</p>
                <p className="text-sm text-muted-foreground">{bus.from}</p>
              </div>
              <div className="flex-1 flex items-center gap-2">
                <div className="h-0.5 flex-1 bg-gradient-to-r from-primary to-accent rounded-full" />
                <div className="flex items-center gap-1 text-xs text-muted-foreground bg-secondary px-2 py-1 rounded-full">
                  <Clock className="w-3 h-3" />
                  {bus.duration}
                </div>
                <div className="h-0.5 flex-1 bg-gradient-to-r from-accent to-primary rounded-full" />
              </div>
              <div className="text-center">
                <p className="text-xl font-bold text-foreground">{bus.arrivalTime}</p>
                <p className="text-sm text-muted-foreground">{bus.to}</p>
              </div>
            </div>

            {/* Amenities */}
            <div className="flex flex-wrap gap-2">
              {bus.amenities.slice(0, 4).map(amenity => {
                const Icon = amenityIcons[amenity] || MapPin;
                return (
                  <span key={amenity} className="flex items-center gap-1 text-xs text-muted-foreground bg-secondary px-2 py-1 rounded-full">
                    <Icon className="w-3 h-3" />
                    {amenity}
                  </span>
                );
              })}
              {bus.amenities.length > 4 && (
                <span className="text-xs text-muted-foreground bg-secondary px-2 py-1 rounded-full">
                  +{bus.amenities.length - 4} more
                </span>
              )}
            </div>
          </div>

          {/* Divider */}
          <div className="hidden lg:block w-px h-24 bg-border" />

          {/* Price & Action */}
          <div className="flex lg:flex-col items-center justify-between lg:justify-center gap-4 lg:w-48 lg:text-center">
            <div>
              <div className="flex items-center gap-1 mb-1">
                <Star className="w-4 h-4 text-warning fill-warning" />
                <span className="font-semibold text-foreground">{bus.rating}</span>
              </div>
              <p className="text-sm text-muted-foreground">{bus.availableSeats} seats left</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-primary">${bus.price}</p>
              <p className="text-xs text-muted-foreground">per seat</p>
            </div>
            <Button onClick={handleSelect} className="shadow-primary">
              Select Seats
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
