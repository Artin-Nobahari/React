export default function Grid({ children, cols, gap }) {
  return (
    <div
      className={`grid gap-${gap} grid-cols-${cols} sm:grid-cols-${cols + 1} md:grid-cols-${cols + 2} lg:grid-cols-${cols + 3} xl:grid-cols-${cols + 4}`}
    >
      {children}
    </div>
  );
}
