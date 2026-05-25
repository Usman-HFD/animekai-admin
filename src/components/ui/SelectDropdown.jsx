import { ChevronDown } from 'lucide-react';
import './SelectDropdown.css';

export default function SelectDropdown({ value, onChange, options, label, id, className = '' }) {
  return (
    <div className={`select-wrapper ${className}`}>
      {label && <label className="select-label" htmlFor={id}>{label}</label>}
      <div className="select-inner">
        <select id={id} value={value} onChange={e => onChange(e.target.value)} className="select-field">
          {options.map(opt => (
            <option key={opt.value} value={opt.value}>{opt.label}</option>
          ))}
        </select>
        <ChevronDown size={13} className="select-chevron" />
      </div>
    </div>
  );
}
