// Botão "Nova cotação" (aba Cotações) e modal com o multiselect de seguradoras.
const Base = require('../pageObjects/novaCotacao');
const { queryShadow } = require('../lib/utam-component');
async function shown(css, test) {
  for (const el of await queryShadow(browser, css))
    if (await el.isDisplayed() && (!test || await test(el))) return el;
  return null;
}
const wrap = el => el && { isVisible: () => el.isDisplayed(), click: () => el.click(), getText: () => el.getText() };
const button = label => shown('button', async el => (await el.getText()).trim() === label);
module.exports = class NovaCotacao extends Base {
  async getToast() { return super.getToast(); }
  async getTabCotacoes() { return wrap(await shown('a[data-label="Cotações"]')); }
  async getNovaCotacao() { const el = await button('Nova cotação'); return el && await el.isEnabled() ? wrap(el) : null; }
  async getNovaCotacaoDesativado() { const el = await button('Nova cotação'); return el && !(await el.isEnabled()) ? wrap(el) : null; }
  async getCriar() { return wrap(await button('Criar')); }
  // Página da cotação: edição inline de "Pronto para Proposta?".
  async getEditarPronta() {
    const botao = await shown('button.inline-edit-trigger, button[title^="Edit"]', async el => /Pronto para Proposta/i.test((await el.getAttribute('title')) + (await el.getText())));
    // Campo abaixo da dobra é montado sob demanda: rola até aparecer (a próxima tentativa o encontra).
    if (!botao) { await browser.execute(() => window.scrollBy(0, window.innerHeight)); return null; }
    await browser.execute(el => el.scrollIntoView({ block: 'center' }), botao);
    return wrap(botao);
  }
  async getProntaCheckbox() {
    const input = await shown('input[name="ProntoParaProposta__c"]');
    if (input) return wrap(input);
    const [hidden] = await queryShadow(browser, 'input[name="ProntoParaProposta__c"]');
    return hidden && { isVisible: async () => true, click: () => browser.execute(el => el.click(), hidden) };
  }
  // Reaberta a edição após recarregar: só devolve o campo se veio marcado do servidor.
  async getProntaMarcada() {
    const [input] = await queryShadow(browser, 'input[name="ProntoParaProposta__c"]');
    return input && await input.isSelected() ? { isVisible: async () => true, getText: async () => 'marcado' } : null;
  }
  async getSalvarEdicao() { return wrap(await shown('button[name="SaveEdit"]')); }
  async getOpcaoItau() { return wrap(await shown('[role="option"][data-value]', async el => /^Ita[uú]/.test((await el.getText()).trim()))); }
  async getAbrirSeguradoras() { return wrap(await shown('input.slds-combobox__input[placeholder]')); }
  async getSeguradoras() {
    const input = await shown('input.slds-combobox__input[placeholder]');
    return input && {
      isVisible: () => input.isDisplayed(),
      clearAndType: async value => {
        await input.click();
        let option;
        await browser.waitUntil(async () => (option = await shown('[role="option"][data-value]', async el => (await el.getText()).trim() === value)), { timeout: 15000 });
        await option.click();
      }
    };
  }
};
