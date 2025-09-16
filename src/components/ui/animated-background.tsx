export const AnimatedBackground = () => {
  return (
    <div className="particles">
      {Array.from({ length: 8 }).map((_, i) => (
        <div key={i} className="particle" />
      ))}
    </div>
  );
};