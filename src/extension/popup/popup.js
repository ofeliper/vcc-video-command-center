// Menu do ícone da extensão VCC.
// Mostra se o VCC tem acesso ao site atual, pede a permissão quando falta,
// abre o painel (o mesmo do atalho H), troca tema e idioma e abre a página
// de configurações.
(function () {
  'use strict';

  const api = globalThis.browser || globalThis.chrome;
  const I18N = globalThis.VCC_I18N;
  const SHARED = globalThis.VCC_SHARED;
  const ALL_SITES = { origins: ['<all_urls>'] };
  const THEME_KEY = 'vcc_global_theme';
  const $ = id => document.getElementById(id);

  let tab = null;
  let siteOrigins = null; // { origins: ['*://host/*'] }
  let langPref = 'auto';
  let themePref = 'auto';
  let t = I18N.translator(I18N.resolve(langPref));
  let lastActive = null;
  let lastKeysOn = null;
  let siteDomain = '';      // site da aba, como o VCC o identifica (sem www)
  let lastAllSites = null;
  let missingEmbeds = [];   // domínios de iframes da página sem acesso

  function show(id) {
    for (const s of ['unsupported', 'no-access', 'needs-reload', 'ready']) $(s).hidden = s !== id;
  }

  async function sendToTab(message) {
    try {
      // Só a página principal responde (o VCC também roda nos iframes).
      return await api.tabs.sendMessage(tab.id, message, { frameId: 0 });
    } catch {
      return null; // script do VCC não está rodando nesta página
    }
  }

  // ── Tema ──
  function applyTheme() {
    SHARED.applyThemeVars(document.documentElement, SHARED.resolveTheme(themePref));
  }

  // ── Textos e seletores ──
  function fillSelect(select, options, value) {
    select.replaceChildren(...options.map(([code, label, langAttr]) => {
      const opt = document.createElement('option');
      opt.value = code;
      opt.textContent = label;
      if (langAttr) opt.lang = langAttr;
      return opt;
    }));
    select.value = value;
  }

  function applyTexts() {
    document.documentElement.lang = I18N.resolve(langPref);
    document.querySelectorAll('[data-i18n]').forEach(el => { el.textContent = t(el.dataset.i18n); });
    document.querySelectorAll('[data-i18n-aria-label]').forEach(el => el.setAttribute('aria-label', t(el.dataset.i18nAriaLabel)));
    if (lastActive !== null) renderActive(lastActive);
    if (lastKeysOn !== null) renderKeys(lastKeysOn);
    if (lastAllSites !== null) renderAccessSummary(lastAllSites);
    renderEmbeds();

    fillSelect($('language'), ['auto', ...I18N.SUPPORTED].map(code => [
      code,
      code === 'auto' ? t('lang.auto', { name: I18N.SHORT_NAMES[I18N.detect()] }) : I18N.LANGUAGE_NAMES[code],
      code === 'auto' ? null : code,
    ]), langPref);

    fillSelect($('theme'), SHARED.THEMES_PREFS.map(p => [
      p,
      p === 'auto' ? t('theme.auto', { name: t('theme.' + SHARED.resolveTheme('auto')) }) : t('theme.' + p),
    ]), themePref);

    $('version').textContent = t('pop.version', { v: api.runtime.getManifest().version });
  }

  async function loadPrefs() {
    try {
      const items = await api.storage.local.get([I18N.STORAGE_KEY, THEME_KEY]);
      langPref = I18N.SUPPORTED.includes(items?.[I18N.STORAGE_KEY]) ? items[I18N.STORAGE_KEY] : 'auto';
      themePref = SHARED.THEMES_PREFS.includes(items?.[THEME_KEY]) ? items[THEME_KEY] : 'auto';
    } catch {}
    t = I18N.translator(I18N.resolve(langPref));
    applyTheme();
    applyTexts();
  }

  // Salvar dispara storage.onChanged: as abas abertas se atualizam na hora.
  $('language').addEventListener('change', e => {
    langPref = e.target.value;
    t = I18N.translator(I18N.resolve(langPref));
    applyTexts();
    api.storage.local.set({ [I18N.STORAGE_KEY]: langPref });
  });

  $('theme').addEventListener('change', e => {
    themePref = e.target.value;
    applyTheme();
    api.storage.local.set({ [THEME_KEY]: themePref });
  });

  SHARED.onSystemThemeChange(() => { if (themePref === 'auto') { applyTheme(); applyTexts(); } });

  // ── Estado do site ──
  function renderActive(active) {
    lastActive = active;
    const btn = $('toggle-site');
    btn.setAttribute('aria-checked', String(active));
    btn.classList.toggle('on', active);
    $('active-label').textContent = t(active ? 'pop.activeOn' : 'pop.activeOff');
  }

  // Atalhos de teclado neste site (vcc_<site>_keysOff).
  function renderKeys(on) {
    lastKeysOn = on;
    const btn = $('toggle-keys');
    btn.setAttribute('aria-checked', String(on));
    btn.classList.toggle('on', on);
    $('keys-label').textContent = t(on ? 'pop.shortcutsOn' : 'pop.shortcutsOff');
  }

  function renderAccessSummary(all) {
    lastAllSites = all;
    $('access-summary').textContent = t(all ? 'pop.accessAll' : 'pop.accessSome');
    $('grant-all-footer').hidden = all;
  }

  // Iframes de outros domínios (players de vídeo incorporados) precisam de
  // acesso próprio para o VCC rodar dentro deles.
  async function checkEmbeds(hosts) {
    missingEmbeds = [];
    for (const host of Array.isArray(hosts) ? hosts : []) {
      if (typeof host !== 'string' || !/^[a-z0-9.-]+$/i.test(host)) continue;
      try { if (!(await api.permissions.contains({ origins: [`*://${host}/*`] }))) missingEmbeds.push(host); } catch {}
    }
    renderEmbeds();
  }

  function renderEmbeds() {
    const n = missingEmbeds.length;
    $('embeds').hidden = !n;
    if (!n) { closeEmbedsDialog(); return; }
    $('embeds-text').textContent = t(n === 1 ? 'pop.embedsTextOne' : 'pop.embedsTextMany', { n });
    $('show-embeds').textContent = t('pop.embedsShow', { n });
    const list = $('embeds-list');
    list.replaceChildren(...missingEmbeds.map(host => {
      const li = document.createElement('li');
      li.textContent = host;
      return li;
    }));
  }

  // Janela com a lista de domínios (Esc ou "Fechar" fecha e devolve o foco).
  function openEmbedsDialog() {
    $('embeds-dialog').hidden = false;
    $('embeds-dialog-close').focus();
  }
  function closeEmbedsDialog() {
    if ($('embeds-dialog').hidden) return;
    $('embeds-dialog').hidden = true;
    $('show-embeds').focus();
  }
  function grantEmbeds() {
    requestAccess({ origins: missingEmbeds.map(h => `*://${h}/*`) });
  }

  async function refresh() {
    [tab] = await api.tabs.query({ active: true, currentWindow: true });

    let url = null;
    try { url = new URL(tab?.url || ''); } catch {}
    if (!url || !/^https?:$/.test(url.protocol)) {
      $('site').textContent = '';
      show('unsupported');
      return;
    }

    $('site').textContent = url.hostname.replace(/^www\./, '');
    siteOrigins = { origins: [`*://${url.hostname}/*`] };

    renderAccessSummary(await api.permissions.contains(ALL_SITES));

    const hasAccess = await api.permissions.contains(siteOrigins);
    if (!hasAccess) {
      show('no-access');
      return;
    }

    const status = await sendToTab({ type: 'VCC_GET_STATUS' });
    if (!status?.ok) {
      show('needs-reload');
    } else {
      siteDomain = String(status.domain || '');
      renderActive(!!status.active);
      renderKeys(!status.keysOff);
      show('ready');
      checkEmbeds(status.embeds);
    }
  }

  // permissions.request precisa ser chamado direto no clique (sem await antes),
  // senão o navegador não reconhece o gesto do usuário.
  function requestAccess(perms) {
    api.permissions.request(perms).then(granted => {
      if (granted) {
        api.tabs.reload(tab.id);
        window.close();
      } else {
        $('denied').hidden = false;
      }
    }, () => { $('denied').hidden = false; });
  }

  $('grant-site').addEventListener('click', () => requestAccess(siteOrigins));
  $('grant-all').addEventListener('click', () => requestAccess(ALL_SITES));
  $('grant-all-footer').addEventListener('click', () => {
    api.permissions.request(ALL_SITES).then(granted => { if (granted) refresh(); }, () => {});
  });

  $('reload').addEventListener('click', () => { api.tabs.reload(tab.id); window.close(); });
  $('grant-embeds').addEventListener('click', grantEmbeds);
  $('embeds-dialog-grant').addEventListener('click', grantEmbeds);
  $('show-embeds').addEventListener('click', openEmbedsDialog);
  $('embeds-dialog-close').addEventListener('click', closeEmbedsDialog);
  $('embeds-dialog').addEventListener('click', e => { if (e.target === $('embeds-dialog')) closeEmbedsDialog(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !$('embeds-dialog').hidden) { e.preventDefault(); closeEmbedsDialog(); } });

  $('open-panel').addEventListener('click', async () => {
    await sendToTab({ type: 'VCC_OPEN_PANEL' });
    window.close();
  });

  $('toggle-site').addEventListener('click', async () => {
    const on = $('toggle-site').getAttribute('aria-checked') !== 'true';
    const res = await sendToTab({ type: 'VCC_SET_SITE_ACTIVE', on });
    if (!res?.ok) { show('needs-reload'); return; }
    renderActive(!!res.active);
  });

  $('toggle-keys').addEventListener('click', async () => {
    if (!siteDomain) return;
    const on = $('toggle-keys').getAttribute('aria-checked') !== 'true';
    const key = `vcc_${siteDomain}_keysOff`;
    // A página e os iframes da aba aplicam na hora (storage.onChanged).
    if (on) await api.storage.local.remove(key); else await api.storage.local.set({ [key]: true });
    renderKeys(on);
  });

  $('open-settings').addEventListener('click', () => {
    const r = api.runtime.openOptionsPage();
    if (r?.then) r.then(() => window.close(), () => {}); else window.close();
  });

  applyTheme();
  applyTexts();
  loadPrefs().then(refresh);
})();
