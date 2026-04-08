const SpiralBinding = () => {
  const holes = Array.from({ length: 20 });
  return (
    <div className="flex items-center justify-center gap-1.5 py-1.5 bg-secondary/50 rounded-t-lg overflow-hidden">
      {holes.map((_, i) => (
        <div key={i} className="spiral-hole flex-shrink-0" />
      ))}
    </div>
  );
};

export default SpiralBinding;
