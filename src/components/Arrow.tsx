// The Avenir files have no arrow glyph. A drawn arrow has the same position and weight on each device.
export default function Arrow() {
  return (
    <svg className="arrow" viewBox="0 0 20 12" aria-hidden="true" focusable="false">
      <path d="M1 6H18M12.5 1.2 18 6l-5.5 4.8" fill="none" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}
