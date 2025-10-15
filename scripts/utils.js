export class utils {
  static log(message, { color = '#7601d6ff', extras = [], level = 'log' } = {}) {
    console[level](`%cObsidian Fantasy Statblock Import > %c${message}`, `color: ${color};`, 'color: revert', ...extras);
  }
}
