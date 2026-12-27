export default function FormField({ label, inputId, error, children }) {
  return (
    <div className={`field ${error ? 'invalid' : ''}`}>
      <label className="field-label" htmlFor={inputId}>
        {label}
      </label>
      {children}
      <p className="field-error" aria-live="polite">
        {error}
      </p>
    </div>
  );
}