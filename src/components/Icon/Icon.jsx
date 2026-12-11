export default function Icon({ icon: Glyph, size = 18, className }) {
  return (
    <Glyph
      className={className}
      size={size}
      strokeWidth={1.6}
      aria-hidden="true"
      focusable="false"
    />
  );
}
