import FormField from './FormField.jsx';

export default function PlayerNameInput({ value, error, onChange, onEnter }) {
  function handleKeyDown(event) {
    if (event.key === 'Enter') onEnter();
  }

  return (
    <FormField label="Your name" inputId="player-name" error={error}>
      <input
        id="player-name"
        className="field-input"
        type="text"
        placeholder="Enter your name"
        maxLength={12}
        autoComplete="off"
        autoFocus
        value={value}
        onChange={(event) => onChange(event.target.value)}
        onKeyDown={handleKeyDown}
      />
    </FormField>
  );
}