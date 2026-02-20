import { cn } from '@/lib/utils';

interface SeatLayoutProps {
  totalSeats: number;
  bookedSeats: string[];
  selectedSeats: string[];
  onSeatClick: (seatId: string) => void;
  busType: string;
}

export function SeatLayout({ totalSeats, bookedSeats, selectedSeats, onSeatClick, busType }: SeatLayoutProps) {
  // Generate seat layout based on bus type
  const isSleeper = busType.toLowerCase().includes('sleeper');
  const seatsPerRow = isSleeper ? 3 : 4; // Sleepers have 3 seats per row (2+1), Seaters have 4 (2+2)
  const rows = Math.ceil(totalSeats / seatsPerRow);

  const generateSeatId = (row: number, col: number) => {
    const rowLabel = String(row + 1);
    const colLabel = String.fromCharCode(65 + col); // A, B, C, D
    return `${rowLabel}${colLabel}`;
  };

  const getSeatStatus = (seatId: string) => {
    if (bookedSeats.includes(seatId)) return 'booked';
    if (selectedSeats.includes(seatId)) return 'selected';
    return 'available';
  };

  const handleSeatClick = (seatId: string) => {
    const status = getSeatStatus(seatId);
    if (status !== 'booked') {
      onSeatClick(seatId);
    }
  };

  return (
    <div className="bg-card rounded-xl border border-border p-6">
      {/* Legend */}
      <div className="flex flex-wrap gap-4 mb-6 pb-4 border-b border-border">
        <div className="flex items-center gap-2">
          <div className="seat seat-available w-6 h-6" />
          <span className="text-sm text-muted-foreground">Available</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="seat seat-selected w-6 h-6" />
          <span className="text-sm text-muted-foreground">Selected</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="seat seat-booked w-6 h-6" />
          <span className="text-sm text-muted-foreground">Booked</span>
        </div>
      </div>

      {/* Bus Layout */}
      <div className="relative bg-secondary/50 rounded-xl p-4 overflow-x-auto">
        {/* Driver */}
        <div className="flex justify-end mb-4">
          <div className="seat seat-driver w-12 h-10 rounded-t-xl">
            <span className="text-xs">Driver</span>
          </div>
        </div>

        {/* Seats Grid */}
        <div className="flex flex-col gap-2">
          {Array.from({ length: rows }).map((_, rowIndex) => (
            <div key={rowIndex} className="flex items-center gap-2 justify-center">
              {/* Left seats */}
              <div className={cn("flex gap-1", isSleeper ? "gap-1" : "gap-1")}>
                {Array.from({ length: isSleeper ? 2 : 2 }).map((_, colIndex) => {
                  const seatId = generateSeatId(rowIndex, colIndex);
                  const seatNumber = rowIndex * seatsPerRow + colIndex + 1;
                  if (seatNumber > totalSeats) return <div key={colIndex} className="w-10 h-10" />;
                  
                  const status = getSeatStatus(seatId);
                  return (
                    <button
                      key={seatId}
                      onClick={() => handleSeatClick(seatId)}
                      disabled={status === 'booked'}
                      className={cn(
                        "seat",
                        status === 'available' && "seat-available",
                        status === 'selected' && "seat-selected",
                        status === 'booked' && "seat-booked"
                      )}
                    >
                      {seatId}
                    </button>
                  );
                })}
              </div>

              {/* Aisle */}
              <div className="w-8" />

              {/* Right seats */}
              <div className={cn("flex gap-1", isSleeper ? "gap-1" : "gap-1")}>
                {Array.from({ length: isSleeper ? 1 : 2 }).map((_, colIndex) => {
                  const actualColIndex = colIndex + (isSleeper ? 2 : 2);
                  const seatId = generateSeatId(rowIndex, actualColIndex);
                  const seatNumber = rowIndex * seatsPerRow + actualColIndex + 1;
                  if (seatNumber > totalSeats) return <div key={colIndex} className="w-10 h-10" />;
                  
                  const status = getSeatStatus(seatId);
                  return (
                    <button
                      key={seatId}
                      onClick={() => handleSeatClick(seatId)}
                      disabled={status === 'booked'}
                      className={cn(
                        "seat",
                        status === 'available' && "seat-available",
                        status === 'selected' && "seat-selected",
                        status === 'booked' && "seat-booked"
                      )}
                    >
                      {seatId}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
