// Grava o texto dos toasts a partir do clique no Path: o aviso de erro pode fechar
// antes do passo seguinte quando o clique demora a retornar.
const Base = require('../pageObjects/oppPath');
const install = () => browser.execute(() => {
  window.__toasts = [];
  new MutationObserver(ms => { for (const m of ms) for (const n of m.addedNodes) {
    if (n.nodeType === 1 && (n.matches('.toastContainer, .forceToastMessage') || n.querySelector('.forceToastMessage, .toastContainer')))
      window.__toasts.push(n.textContent.trim()); } }).observe(document.body, { childList: true, subtree: true });
});
const recording = async element => element && {
  isVisible: () => element.isVisible(),
  click: async () => { await install(); await element.click(); }
};
module.exports = class OppPath extends Base {
  async getStepCotacao() { return recording(await super.getStepCotacao()); }
  async getStepProposta() { return recording(await super.getStepProposta()); }
  async getStepApolice() { return recording(await super.getStepApolice()); }
  async getToast() {
    const text = await browser.execute(() => (window.__toasts || []).join(' '));
    return text ? { isVisible: async () => true, getText: async () => text } : super.getToast();
  }
};
