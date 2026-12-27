import Icon from './Icon.jsx';

export default function IconButton({ icon, text, className, disabled, onClick }) {
  return (
    <button type="button" className={`btn ${className}`} aria-label={text} disabled={disabled} onClick={onClick}>
      <Icon name={icon} />
      <span>{text}</span>
    </button>
  );
}