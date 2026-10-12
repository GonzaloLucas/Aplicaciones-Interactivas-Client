import "./FormField.css";

export default function FormField({ label, error, children }) {
  return (
    <label className="form-field">
      <span>{label}</span>
      {children}
      {error && <small className="form-field__error">{error}</small>}
    </label>
  );
}
