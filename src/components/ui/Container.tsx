export function Container({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`max-w-[1600px] mx-auto px-6 md:px-10 lg:px-16 ${className}`}>
      {children}
    </div>
  );
}
