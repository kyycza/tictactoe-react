import { CHARACTERS } from '../utils/characters.js';
import CharacterImage from './CharacterImage.jsx';
import Icon from './Icon.jsx';

export default function CharacterPicker({ pickedIds = [], lockedId = '', isDisabled = false, onPick }) {
  function getClassName(id) {
    let className = 'character-tile';
    if (pickedIds.includes(id)) className += ' is-mine';
    if (id === lockedId) className += ' is-locked';
    return className;
  }

  return (
    <div className={`character-grid ${isDisabled ? 'is-disabled' : ''}`}>
      {CHARACTERS.map((character) =>
        onPick ? (
          <button
            key={character.id}
            type="button"
            className={getClassName(character.id)}
            style={{ '--tile-color': character.color }}
            title={character.name}
            aria-label={character.name}
            aria-pressed={pickedIds.includes(character.id)}
            onClick={() => onPick(character)}
          >
            <CharacterImage id={character.id} />
            <span className="tile-lock">
              <Icon name="lock" />
            </span>
          </button>
        ) : (
          <div
            key={character.id}
            className="character-tile"
            style={{ '--tile-color': character.color }}
            title={character.name}
          >
            <CharacterImage id={character.id} />
          </div>
        ),
      )}
    </div>
  );
}