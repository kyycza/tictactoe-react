import CharacterImage from '../../../components/CharacterImage.jsx';

export default function Square({ mark, character, label, isWin, isShaking, onSquareClick, onShakeEnd }) {
  let className = 'square';
  if (mark) className += ' is-filled just-placed';
  if (isWin) className += ' is-win';
  if (isShaking) className += ' shake';

  return (
    <button
      type="button"
      className={className}
      data-mark={mark}
      aria-label={label}
      onClick={onSquareClick}
      onAnimationEnd={isShaking ? onShakeEnd : undefined}
    >
      {mark && <CharacterImage id={character} />}
    </button>
  );
}