import CharacterImage from '../../../components/CharacterImage.jsx';

export default function ReplaySquare({ mark, character, isWin }) {
  let className = 'square';
  if (mark) className += ' is-filled just-placed';
  if (isWin) className += ' is-win';

  return (
    <div className={className} data-mark={mark}>
      {character ? <CharacterImage id={character} /> : <span className="square-letter">{mark}</span>}
    </div>
  );
}
