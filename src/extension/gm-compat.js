// Minimal Greasemonkey storage compatibility layer for extension builds.
// The VCC userscript keeps using GM_* calls; this shim backs them with the
// extension's storage API and exposes a ready promise before VCC starts.
(function () {
  'use strict';

  const root = globalThis;
  const ext = root.browser || root.chrome;
  const storage = ext?.storage?.local;
  const cache = Object.create(null);

  function fallbackLoad() {
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (!key || !key.startsWith('vcc_')) continue;
      try { cache[key] = JSON.parse(localStorage.getItem(key)); }
      catch { cache[key] = localStorage.getItem(key); }
    }
  }

  function storageGetAll() {
    if (!storage) {
      fallbackLoad();
      return Promise.resolve();
    }

    if (root.browser?.storage?.local) {
      return storage.get(null).then(items => Object.assign(cache, items || {}));
    }

    return new Promise(resolve => {
      storage.get(null, items => {
        Object.assign(cache, items || {});
        resolve();
      });
    });
  }

  function storageSet(key, value) {
    cache[key] = value;
    if (!storage) {
      localStorage.setItem(key, JSON.stringify(value));
      return;
    }
    storage.set({ [key]: value });
  }

  function storageDelete(key) {
    delete cache[key];
    if (!storage) {
      localStorage.removeItem(key);
      return;
    }
    storage.remove(key);
  }

  // Mantém o cache em dia quando outra aba ou o menu do ícone mudam algo.
  ext?.storage?.onChanged?.addListener((changes, area) => {
    if (area !== 'local') return;
    for (const [key, change] of Object.entries(changes)) {
      if (change.newValue === undefined) delete cache[key];
      else cache[key] = change.newValue;
    }
  });

  // Num iframe, pergunta ao script de fundo qual é o site da aba (o iframe
  // pode ser de outro domínio, como o player de uma plataforma de cursos).
  function frameSite() {
    let isTop = true;
    try { isTop = root.top === root; } catch { isTop = false; }
    if (isTop || !ext?.runtime?.sendMessage) return Promise.resolve();
    const done = reply => { if (typeof reply?.site === 'string') root.VCC_FRAME_SITE = reply.site; };
    try {
      if (root.browser?.runtime?.sendMessage) {
        return root.browser.runtime.sendMessage({ type: 'VCC_FRAME_SITE' }).then(done, () => {});
      }
      return new Promise(resolve => {
        ext.runtime.sendMessage({ type: 'VCC_FRAME_SITE' }, reply => {
          void ext.runtime.lastError;
          done(reply);
          resolve();
        });
      });
    } catch { return Promise.resolve(); }
  }

  root.VCC_STORAGE_READY = Promise.all([storageGetAll(), frameSite()]).then(() => {});
  root.GM_getValue = function (key, fallback) {
    return Object.prototype.hasOwnProperty.call(cache, key) ? cache[key] : fallback;
  };
  root.GM_setValue = storageSet;
  root.GM_deleteValue = storageDelete;
  root.GM_listValues = function () {
    return Object.keys(cache);
  };
})();
