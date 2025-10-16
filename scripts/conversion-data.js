export const Sizes = {
  tiny: 'tiny',
  small: 'sm',
  medium: 'med',
  large: 'lg',
  huge: 'huge',
  gargantuan: 'grg',
};

export const Abilities = {
  strength: 'str',
  dextarity: 'dex',
  constitution: 'con',
  intelligence: 'int',
  wisdom: 'wis',
  charisma: 'cha',
};

export const Skills = {
  'acrobatics': 'acr',
  'animal handling': 'ani',
  'arcana': 'arc',
  'athletics': 'ath',
  'deception': 'dec',
  'history': 'his',
  'insight': 'ins',
  'intimidation': 'itm',
  'investigation': 'inv',
  'medicine': 'med',
  'nature': 'nat',
  'perception': 'prc',
  'performance': 'prf',
  'persuasion': 'per',
  'religion': 'rel',
  'sleight of hand': 'slt',
  'stealth': 'ste',
  'survival': 'sur',
};

export const Senses = [
  'blindsight',
  'darkvision',
  'temorsense',
  'truesight',
];

/**
 * @param {string} sizeStr
 * @returns {string}
 */
export function TranslateSize(sizeStr) {
  sizeStr = sizeStr.toLowerCase();

  if (Object.keys(dnd5e.config.actorSizes).indexOf(sizeStr)) return sizeStr;

  return Sizes[sizeStr] || 'med';
}
