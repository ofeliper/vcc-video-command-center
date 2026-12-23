// Script de fundo do VCC.
// - Abre a página de configurações quando o painel pede (content scripts não
//   podem abri-la diretamente).
// - Diz a um iframe qual é o site da aba, para ele usar as configurações e a
//   ativação desse site.
// - Repassa mensagens entre a página e os iframes da mesma aba (atalhos e
//   painel para um vídeo que está dentro de um iframe).
const api = globalThis.browser || globalThis.chrome;

api.runtime.onMessage.addListener((message, sender, sendResponse) => {
  switch (message?.type) {
    case 'VCC_OPEN_OPTIONS': {
      const r = api.runtime.openOptionsPage();
      if (r?.catch) r.catch(() => {});
      return false;
    }
    case 'VCC_FRAME_SITE': {
      let site = '';
      try { site = new URL(sender.tab?.url || '').hostname; } catch {}
      sendResponse({ site });
      return false;
    }
    case 'VCC_RELAY': {
      const tabId = sender.tab?.id;
      const payload = message.payload;
      if (tabId == null || !payload || typeof payload !== 'object') return false;
      // Sem frameId: vai para a página e para todos os iframes da aba.
      try { Promise.resolve(api.tabs.sendMessage(tabId, { type: 'VCC_RELAYED', payload })).catch(() => {}); } catch {}
      return false;
    }
    default:
      return false;
  }
});
