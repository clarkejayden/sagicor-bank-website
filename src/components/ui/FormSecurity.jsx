export function CsrfField() {
  return <input type="hidden" name="_csrf" value="mock-csrf-token-sagicor-2026" />;
}

export function HoneypotField() {
  return (
    <input
      type="text"
      name="website_url"
      tabIndex={-1}
      autoComplete="off"
      aria-hidden="true"
      className="absolute opacity-0 pointer-events-none h-0 w-0 overflow-hidden"
    />
  );
}
