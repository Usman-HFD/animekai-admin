import './Input.css';

export default function Input({ label, type = 'text', value, onChange, placeholder, id, required, readOnly, className = '' }) {
  return (
    <div className={`input-group ${className}`}>
      {label && <label className="input-label" htmlFor={id}>{label}</label>}
      <input
        id={id}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        readOnly={readOnly}
        className="input-field"
      />
    </div>
  );
}
