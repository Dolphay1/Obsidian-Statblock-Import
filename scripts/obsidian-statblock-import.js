import { utils } from './utils.js';
import { ObsidianImportWindow } from './obsidian-dialog-window.js';

Hooks.on('ready', () => {
  utils.log('Obsidian Fantasy Statblock Import Ready');
});

Hooks.on('renderActorDirectory', async (_app, html, _data) => {
  html = html instanceof jQuery ? html.get(0) : html;
  let importButton = html.querySelector('#obsidian-import-button');

  if (game.user.hasPermission('ACTOR_CREATE') && !importButton) {
    utils.log('Rendering Import Button');

    importButton = document.createElement('button');
    importButton.id = 'obsidian-import-button';
    importButton.setAttribute('type', 'button');
    importButton.innerHTML = '<i class="fas fa-file-import"></i>Import Obsidian Statblock';
    importButton.addEventListener('click', () => {
      utils.log('Obsidian statblock button clicked');
      ObsidianImportWindow.render({ force: true });
    });

    html.querySelector('.directory-footer').appendChild(importButton);
  }
});
