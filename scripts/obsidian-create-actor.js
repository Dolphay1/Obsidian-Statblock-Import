import yaml from './external/js-yaml.mjs';
import * as conversionData from './conversion-data.js';

/**
 * @param {string} yamlInput
 */
export async function createActor(yamlInput, _type) {
  const data = yaml.load(yamlInput);
  const actor = await CONFIG.Actor.documentClass.create(build5eNPCCharacter(data));
  const items = await calculateItems(data);

  await dnd5e.documents.Item5e.createDocuments(items, { pack: actor.pack, parent: actor, keepId: true });
}

function build5eNPCCharacter(data) {
  const abilities = calculateAbilities(data);
  const senses = calculateSenses(data);
  const skills = calculateSkills(data);

  return {
    type: 'npc',
    name: data.name || 'Imported Creature',
    system: {
      abilities,
      skills,
      attributes: {
        ac: {
          calc: 'flat',
          flat: data.ac || 10,
        },
        hp: {
          max: data.hp || 10,
          value: data.hp || 10,
        },
        init: {},
        movement: {
          walk: data.speed ? data.speed.replace(/[^0-9]+/g, '') : 0,
        },
        senses,
        spell: {},
      },
      details: {
        type: {
          value: data.type ? data.type.toLowerCase() : '',
          subtype: data.subtype,
        },
        alignment: data.alignment || '',
        cr: data.cr || 1,
      },
      traits: {
        languages: {
          value: data.languages ? data.languages.split(/, ?/) : [],
        },
      },
    },
  };
}

async function calculateItems(data) {
  let items = [];

  if (data.actions) for (let i = 0; i < data.actions.length; i++) {
    const action = data.actions[i].name;

    const item = dnd5e.applications.CompendiumBrowser.fetch(
      dnd5e.documents.Item5e,
      {
        filters: [
          { k: 'name', v: action },
          { k: 'uuid', v: '24.Item', o: 'icontains' },
        ],
        index: false,
      },
    );

    if (item) {
      items.push(item);
      continue;
    }
  }

  // eslint-disable-next-line camelcase
  data.bonus_actions ||= [];
  data.reactions ||= [];
  data.traits ||= [];

  const traits = [...data.traits, ...data.bonus_actions, ...data.reactions].filter(trait => trait !== undefined);

  if (traits) for (let i = 0; i < traits.length; i++) {
    const trait = traits[i].name;

    const item = dnd5e.applications.CompendiumBrowser.fetch(
      dnd5e.documents.Item5e,
      {
        filters: [
          { k: 'name', v: trait },
          { k: 'uuid', v: 'monsterfeatures24.Item', o: 'icontains' },
        ],
        index: false,
      },
    );

    items.push(item);
  }

  items = (await Promise.all(items))
    .map(item => item[0])
    .filter(item => item !== undefined);

  return items;
}

function calculateSenses(data) {
  const senses = {};

  if (data.senses === undefined) return;

  for (let i = 0; i < conversionData.Senses.length; i++) {
    const senseName = conversionData.Senses[i];
    const regexResult = data.senses.match(new RegExp(`${senseName} ([0-9]+)`, 'i'));

    if (!regexResult) continue;

    senses[senseName] = regexResult[1] || 0;
  }

  return senses;
}

function calculateAbilities(data) {
  const abilities = {};
  if (data.stats) for (let i = 0; i < data.stats.length; i++) {
    const abilityName = Object.keys(conversionData.Abilities)[i];

    if (!abilityName) continue;

    let abilitySave;

    if (data.saves !== undefined) {
      const abilityObject = data.saves.find(save => Object.keys(save)[0].toLowerCase() === abilityName);
      if (abilityObject) abilitySave = Object.values(abilityObject)[0];
      if (abilitySave && abilitySave > 0) abilitySave = `+${abilitySave}`;
    }

    abilities[conversionData.Abilities[abilityName]] = {
      value: data.stats[i],
      bonuses: {
        save: abilitySave || '',
      },
    };
  }

  return abilities;
}

function calculateSkills(data) {
  const skills = {};
  if (data.skillsaves) for (let i = 0; i < data.skillsaves.length; i++) {
    const skillData = data.skillsaves[i];
    const skillName = conversionData.Skills[Object.keys(skillData)[0]];

    if (!skillName) continue;
    let skillCheck = Object.values(skillData)[0];

    if (skillCheck > 0) skillCheck = `+${skillCheck}`;

    skills[skillName] = {
      bonuses: {
        check: skillCheck || '',
      },
    };
  }

  return skills;
}
