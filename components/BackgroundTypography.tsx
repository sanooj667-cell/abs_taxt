export default function BackgroundTypography({
  text,
  className = "",
  containerClassName = "items-center justify-center",
  colorClassName = "text-[rgb(16_38_61/0.045)]",
}: {
  text: string;
  className?: string;
  containerClassName?: string;
  colorClassName?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 -z-10 flex overflow-hidden ${containerClassName}`}
    >
      <span
        data-bg-text
        className={`leading-none font-extrabold tracking-[-0.05em] whitespace-nowrap select-none ${colorClassName} ${className}`}
      >
        {text}
      </span>
    </div>
  );
}
