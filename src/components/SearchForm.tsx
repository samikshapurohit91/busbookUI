import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, MapPin, Calendar, ArrowRight, ArrowLeftRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { popularCities, saveSearchParams } from '@/lib/storage';

export function SearchForm() {
  const navigate = useNavigate();
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [showFromSuggestions, setShowFromSuggestions] = useState(false);
  const [showToSuggestions, setShowToSuggestions] = useState(false);
  const [errors, setErrors] = useState<{ from?: string; to?: string; date?: string }>({});

  const filteredFromCities = popularCities.filter(city => 
    city.toLowerCase().includes(from.toLowerCase()) && city.toLowerCase() !== to.toLowerCase()
  );
  
  const filteredToCities = popularCities.filter(city => 
    city.toLowerCase().includes(to.toLowerCase()) && city.toLowerCase() !== from.toLowerCase()
  );

  const swapCities = () => {
    setFrom(to);
    setTo(from);
  };

  const validateForm = () => {
    const newErrors: { from?: string; to?: string; date?: string } = {};
    
    if (!from.trim()) {
      newErrors.from = 'Please select departure city';
    }
    if (!to.trim()) {
      newErrors.to = 'Please select destination city';
    }
    if (from.toLowerCase() === to.toLowerCase() && from.trim()) {
      newErrors.to = 'Destination must be different from departure';
    }
    if (!date) {
      newErrors.date = 'Please select travel date';
    } else if (new Date(date) < new Date(new Date().toISOString().split('T')[0])) {
      newErrors.date = 'Date cannot be in the past';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    saveSearchParams({ from, to, date });
    navigate(`/buses?from=${encodeURIComponent(from)}&to=${encodeURIComponent(to)}&date=${date}`);
  };

  return (
    <form onSubmit={handleSearch} className="w-full">
      <div className="bg-card rounded-2xl shadow-xl p-4 md:p-6 border border-border">
        <div className="grid grid-cols-1 md:grid-cols-[1fr,auto,1fr,1fr,auto] gap-4 items-end">
          {/* From */}
          <div className="relative">
            <label className="block text-sm font-medium text-muted-foreground mb-2">From</label>
            <div className="relative">
              <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-primary" />
              <Input
                type="text"
                placeholder="Departure city"
                value={from}
                onChange={(e) => setFrom(e.target.value)}
                onFocus={() => setShowFromSuggestions(true)}
                onBlur={() => setTimeout(() => setShowFromSuggestions(false), 200)}
                className={`pl-10 h-12 ${errors.from ? 'border-destructive' : ''}`}
              />
              {showFromSuggestions && filteredFromCities.length > 0 && (
                <div className="absolute top-full left-0 right-0 mt-1 bg-card rounded-lg shadow-lg border border-border z-50 max-h-48 overflow-y-auto">
                  {filteredFromCities.map(city => (
                    <button
                      key={city}
                      type="button"
                      className="w-full px-4 py-2.5 text-left hover:bg-secondary transition-colors text-sm"
                      onClick={() => { setFrom(city); setShowFromSuggestions(false); }}
                    >
                      {city}
                    </button>
                  ))}
                </div>
              )}
            </div>
            {errors.from && <p className="text-xs text-destructive mt-1">{errors.from}</p>}
          </div>

          {/* Swap Button */}
          <button
            type="button"
            onClick={swapCities}
            className="hidden md:flex w-10 h-10 items-center justify-center rounded-full bg-secondary hover:bg-primary hover:text-primary-foreground transition-all mb-1"
          >
            <ArrowLeftRight className="w-4 h-4" />
          </button>

          {/* To */}
          <div className="relative">
            <label className="block text-sm font-medium text-muted-foreground mb-2">To</label>
            <div className="relative">
              <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-accent" />
              <Input
                type="text"
                placeholder="Destination city"
                value={to}
                onChange={(e) => setTo(e.target.value)}
                onFocus={() => setShowToSuggestions(true)}
                onBlur={() => setTimeout(() => setShowToSuggestions(false), 200)}
                className={`pl-10 h-12 ${errors.to ? 'border-destructive' : ''}`}
              />
              {showToSuggestions && filteredToCities.length > 0 && (
                <div className="absolute top-full left-0 right-0 mt-1 bg-card rounded-lg shadow-lg border border-border z-50 max-h-48 overflow-y-auto">
                  {filteredToCities.map(city => (
                    <button
                      key={city}
                      type="button"
                      className="w-full px-4 py-2.5 text-left hover:bg-secondary transition-colors text-sm"
                      onClick={() => { setTo(city); setShowToSuggestions(false); }}
                    >
                      {city}
                    </button>
                  ))}
                </div>
              )}
            </div>
            {errors.to && <p className="text-xs text-destructive mt-1">{errors.to}</p>}
          </div>

          {/* Date */}
          <div>
            <label className="block text-sm font-medium text-muted-foreground mb-2">Date</label>
            <div className="relative">
              <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                min={new Date().toISOString().split('T')[0]}
                className={`pl-10 h-12 ${errors.date ? 'border-destructive' : ''}`}
              />
            </div>
            {errors.date && <p className="text-xs text-destructive mt-1">{errors.date}</p>}
          </div>

          {/* Search Button */}
          <Button type="submit" size="lg" className="h-12 px-8 gap-2 shadow-primary animate-pulse-glow">
            <Search className="w-5 h-5" />
            <span className="hidden sm:inline">Search</span>
          </Button>
        </div>
      </div>
    </form>
  );
}
