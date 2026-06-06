

const SeatGrid = ({ selectedSeats, setSelectedSeats, bookedSeats }) => {
    console.log("bookedSeats", bookedSeats);
  const rows = ["A", "B", "C", "D"];
  const seatsPerRow = 8;

  const toggleSeat = (seatNo) => {
    if (bookedSeats.includes(seatNo)) {
      return;
    }

    if (selectedSeats.includes(seatNo)) {
      setSelectedSeats(selectedSeats.filter((s) => s !== seatNo));
    } else {
      setSelectedSeats([...selectedSeats, seatNo]);
    }
  };

  return (
    <div className="mt-8">
      {/* Screen */}
      <div className="mb-8">
        <div className="h-3 bg-gray-300 rounded-full shadow-lg"></div>

        <p className="text-center text-gray-400 mt-2 text-sm tracking-widest">
          SCREEN
        </p>
      </div>

      {/* Seats */}
      <div className="space-y-3">
        {rows.map((row) => (
          <div key={row} className="flex justify-center gap-2">
            {Array.from({ length: seatsPerRow }, (_, i) => {
              const seatNo = `${row}${i + 1}`;

              const isSelected = selectedSeats.includes(seatNo);

              const isBooked = bookedSeats.includes(seatNo);

              return (
                <button
                  key={seatNo}
                  onClick={() => toggleSeat(seatNo)}
                  className={`
w-12 h-12 rounded-lg border
font-semibold transition

${
  isBooked
    ? "bg-red-500 text-white cursor-not-allowed"
    : isSelected
      ? "bg-green-500 text-white"
      : "bg-slate-800 text-white hover:bg-slate-700"
}
`}
                >
                  {seatNo}
                </button>
              );
            })}
          </div>
        ))}
      </div>

      {/* Legend */}
      <div className="flex justify-center gap-8 mt-8">
        <div className="flex items-center gap-2">
          <div className="w-5 h-5 rounded bg-slate-800 border border-slate-600"></div>
          <span className="text-sm text-gray-300">Available</span>
        </div>

        <div className="flex items-center gap-2">
          <div className="w-5 h-5 rounded bg-green-500"></div>
          <span className="text-sm text-gray-300">Selected</span>
        </div>
      </div>
    </div>
  );
};

export default SeatGrid;
