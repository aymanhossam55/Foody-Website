const SIZES = {
  4: "w-4 h-4",
  6: "w-6 h-6",
  8: "w-8 h-8",
  10: "w-10 h-10",
  12: "w-12 h-12",
};

const Spinner = ({ size = 12, color = "border-primary-1", className = "" }) => {
  const sizeClass = SIZES[size] || "w-12 h-12";
  return (
    <div className={`flex justify-center items-center ${className}`}>
      <div
        className={`animate-spin rounded-full ${sizeClass} border-t-2 border-b-2 ${color}`}
      />
    </div>
  );
};

export default Spinner;
