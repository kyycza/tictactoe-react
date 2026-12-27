import anger from '../assets/characters/anger.png';
import anxiety from '../assets/characters/anxiety.png';
import disgust from '../assets/characters/disgust.png';
import embarrassment from '../assets/characters/embarrassment.png';
import ennui from '../assets/characters/ennui.png';
import envy from '../assets/characters/envy.png';
import fear from '../assets/characters/fear.png';
import joy from '../assets/characters/joy.png';
import sadness from '../assets/characters/sadness.png';

const DARK_TEXT = '#191B56';
const LIGHT_TEXT = '#FFFFFF';
const EMPTY_COLOR = '#F4F6FC';

export const CHARACTERS = [
  { id: 'joy', name: 'Joy', image: joy, color: '#FFF22D', textColor: DARK_TEXT },
  { id: 'sadness', name: 'Sadness', image: sadness, color: '#79A8E8', textColor: DARK_TEXT },
  { id: 'anger', name: 'Anger', image: anger, color: '#F70909', textColor: LIGHT_TEXT },
  { id: 'fear', name: 'Fear', image: fear, color: '#C2B2DE', textColor: DARK_TEXT },
  { id: 'disgust', name: 'Disgust', image: disgust, color: '#309B4B', textColor: LIGHT_TEXT },
  { id: 'embarrassment', name: 'Embarrassment', image: embarrassment, color: '#F8B6DA', textColor: DARK_TEXT },
  { id: 'envy', name: 'Envy', image: envy, color: '#5CE1E6', textColor: DARK_TEXT },
  { id: 'anxiety', name: 'Anxiety', image: anxiety, color: '#F3A86E', textColor: DARK_TEXT },
  { id: 'ennui', name: 'Ennui', image: ennui, color: '#D248FF', textColor: LIGHT_TEXT },
];

export function getCharacter(id) {
  return CHARACTERS.find((character) => character.id === id) || null;
}

export function getPlayerColors(characterX, characterO) {
  const x = getCharacter(characterX);
  const o = getCharacter(characterO);
  return {
    '--x-color': x ? x.color : EMPTY_COLOR,
    '--x-text': x ? x.textColor : DARK_TEXT,
    '--x-image': x ? `url("${x.image}")` : 'none',
    '--o-color': o ? o.color : EMPTY_COLOR,
    '--o-text': o ? o.textColor : DARK_TEXT,
    '--o-image': o ? `url("${o.image}")` : 'none',
  };
}