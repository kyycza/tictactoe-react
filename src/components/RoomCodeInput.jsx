import { ROOM_CODE_LENGTH } from '../utils/validation.js';

const POSITIONS = [0, 1, 2, 3, 4];

function cleanCode(text) {
  return text.replace(/[^A-Za-z0-9]/g, '').toUpperCase();
}

export default function RoomCodeInput({ codeLetters, isReadOnly = false, hasFocus = false, onChange, onEnter }) {
  function handleChange(event, position) {
    const letter = cleanCode(event.target.value);
    const nextCodeLetters = codeLetters.slice();
    nextCodeLetters[position] = letter;
    onChange(nextCodeLetters);

    const nextBox = event.target.nextElementSibling;
    if (letter && nextBox) nextBox.focus();
  }

  function handleKeyDown(event, position) {
    const previousBox = event.target.previousElementSibling;
    const nextBox = event.target.nextElementSibling;
    if (event.key === 'Enter' && onEnter) onEnter();
    if (event.key === 'Backspace' && !codeLetters[position] && previousBox) previousBox.focus();
    if (event.key === 'ArrowLeft' && previousBox) previousBox.focus();
    if (event.key === 'ArrowRight' && nextBox) nextBox.focus();
  }

  function handlePaste(event) {
    event.preventDefault();
    if (isReadOnly) return;
    const text = cleanCode(event.clipboardData.getData('text')).slice(0, ROOM_CODE_LENGTH);
    onChange(POSITIONS.map((position) => text[position] || ''));
    if (text) event.target.parentElement.children[text.length - 1].focus();
  }

  return (
    <div className="code-boxes">
      {POSITIONS.map((position) => (
        <input
          key={position}
          id={`room-code-${position}`}
          className="code-box"
          type="text"
          maxLength={1}
          autoComplete="off"
          spellCheck={false}
          aria-label={`Room code character ${position + 1}`}
          readOnly={isReadOnly}
          autoFocus={hasFocus && position === 0}
          value={codeLetters[position]}
          onChange={(event) => handleChange(event, position)}
          onKeyDown={(event) => handleKeyDown(event, position)}
          onPaste={handlePaste}
        />
      ))}
    </div>
  );
}