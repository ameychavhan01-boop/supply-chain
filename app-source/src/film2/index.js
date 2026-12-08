// Futuristic 2 film entry: window.FILM2.mount(root, options). Each chain id maps to its own dotted scene.
import { mount } from './engine.js';
import earth from './scenes/earth.js';
import SCN from './scenes/all.js';
import generic from './scenes/generic.js';

window.FILM2 = {
  version: 1,
  has: id => !!SCN[id],
  mount(root, opt) {
    const scenes = [{ build: earth }].concat(opt.chains.map(c => SCN[c.id] || { build: () => generic(c), items: '' }));
    return mount(root, Object.assign({}, opt, { scenes }));
  }
};
