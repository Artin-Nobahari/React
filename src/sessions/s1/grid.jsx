function Grid({ children, cols, gap }) {
  return (
    <div
      className={`grid gap-${gap} grid-cols-${cols} sm:grid-cols-${cols + 1} md:grid-cols-${cols + 2} lg:grid-cols-${cols + 3}`}
    >
      {children}
    </div>
  );
}

export default Grid;
