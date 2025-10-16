import { createActor } from './obsidian-create-actor.js';

const TEXT_INPUT_NAME = 'obsidian-creature-input';
const SELECT_INPUT_NAME = 'obsidian-creature-type-select';

const textContainer = foundry.applications.fields.createTextareaInput({
  name: TEXT_INPUT_NAME,
  classes: 'stat-block-input',
});

const divContent = document.createElement('div');

const selectForm = foundry.applications.fields.createSelectInput({
  name: SELECT_INPUT_NAME,
  options: [
    {
      label: 'NPC',
      value: 'npc',
    },
    // {
    //   label: 'Player Character',
    //   value: 'character',
    // },
    // {
    //   label: 'Vehicle',
    //   value: 'vehicle',
    // },
  ],
});

divContent.appendChild(textContainer);
divContent.appendChild(selectForm);

export const ObsidianImportWindow = new foundry.applications.api.DialogV2({
  window: {
    title: 'Import Obsidian Fantasy Statblock',
    resizable: true,
  },
  content: divContent,
  buttons: [
    {
      label: 'Submit',
      async callback(_event, button, _dialog) {
        await createActor(button.form.elements.namedItem(TEXT_INPUT_NAME).value, button.form.elements.namedItem(SELECT_INPUT_NAME).value);
      },
    },
  ],
  classes: [
    'enable-flex',
  ],
});
