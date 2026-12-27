import { getCharacter } from '../utils/characters.js';

export default function CharacterImage({ id, className = '' }) {
  const character = getCharacter(id);
  if (!character) return null;
  return <img className={`character-image ${className}`} src={character.image} alt={character.name} />;
}