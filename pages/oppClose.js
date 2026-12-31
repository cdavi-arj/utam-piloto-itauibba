// Estende o Page Object compilado com o <select> do flow de encerramento (option não é clicável).
const Base = require('../pageObjects/oppClose');
const { queryShadow } = require('../lib/utam-component');
// lightning-combobox dos campos de registro do flow, localizado pelo rótulo.
async function combobox(label) {
  const boxes = await queryShadow(browser, 'lightning-combobox');
  for (const box of boxes) {
    const text = await browser.execute(el => (el.shadowRoot || el).querySelector('label')?.textContent || '', box);
    if (text.replace('*', '').trim() !== label) continue;
    const inner = async css => browser.execute((el, css) => {
      const walk = n => { if (n.nodeType === 1 && n.matches(css)) return n;
        for (const c of [...(n.shadowRoot?.childNodes || []), ...n.childNodes]) { const hit = walk(c); if (hit) return hit; } return null; };
      return walk(el);
    }, box, css);
    return {
      isVisible: () => box.isDisplayed(),
      clearAndType: async value => {
        await (await browser.$(await inner('button[role="combobox"]'))).click();
        let item;
        await browser.waitUntil(async () => (item = await inner(value === '*' ? 'lightning-base-combobox-item:not([data-value=""])' : 'lightning-base-combobox-item[data-value="' + value + '"]')), { timeout: 10000 });
        await (await browser.$(item)).click();
      }
    };
  }
  return null;
}
async function visivel(css, test) {
  for (const el of await queryShadow(browser, css))
    if (await el.isDisplayed() && (!test || await test(el))) return el;
  return null;
}
const alvo = el => el && { isVisible: () => el.isDisplayed(), click: () => el.click(), getText: () => el.getText() };
const texto = async el => (await el.getText()).trim();
module.exports = class OppClose extends Base {
  async getAvisoAnexo() { return alvo(await visivel('lightning-formatted-rich-text', async el => /anexe o documento/i.test(await el.getText()))); }
  // Upload da tela (Anexos). Concluir envia ao DI4 (externo): os cenários param antes.
  async getCarregarNovo() { return alvo(await visivel('button', async el => (await texto(el)) === 'Carregar novo')); }
  async getTipoDocumento() { return combobox('Tipo de documento'); }
  async getSelecionarTipo() { return alvo(await visivel('button', async el => (await texto(el)) === 'Selecionar' && await el.isEnabled())); }
  async getArquivo() {
    const [input] = await queryShadow(browser, 'input[type="file"][data-id="fileInput"]');
    return input && {
      isVisible: async () => true,
      clearAndType: async name => {
        const file = require('path').join(require('os').tmpdir(), name);
        require('fs').writeFileSync(file, 'UTAM anexo sintetico\n'.repeat(48));
        // input oculto por CSS: exibe só neste navegador para o WebDriver aceitar o arquivo.
        await browser.execute(el => { el.style.cssText = 'display:block;opacity:1;position:static;width:200px;height:20px;visibility:visible'; el.classList.remove('file-input-hidden'); }, input);
        await input.setValue(file);
      }
    };
  }
  async getNomeArquivo() { return alvo(await visivel('span.file-name')); }
  async getConcluirUpload() { return alvo(await visivel('lightning-button[data-id="conclude-btn"]')); }
  async getCancelarUpload() { return alvo(await visivel('button', async el => (await texto(el)) === 'Cancelar')); }
  async getMotivo() { return combobox('Motivo'); }
  async getSubMotivo() { return combobox('Submotivo'); }
  // Herdados, declarados para o gerador enxergar.
  async getEncerrar() { return super.getEncerrar(); }
  // Botão de avançar do flow, escolhido pelo texto (o primeiro do rodapé pode ser "Anterior").
  async getSalvar() {
    for (const button of await queryShadow(browser, 'flowruntime-navigation-bar button'))
      if (/^(Salvar|Próximo|Concluir)$/.test((await button.getText()).trim())) return { isVisible: () => button.isDisplayed(), click: () => button.click() };
    for (const button of await queryShadow(browser, 'button'))
      if (/^(Salvar|Próximo|Concluir)$/.test((await button.getText()).trim()) && await button.isDisplayed()) return { isVisible: () => button.isDisplayed(), click: () => button.click() };
    return null;
  }
  async getErro() {
    const texts = await queryShadow(browser, 'lightning-formatted-rich-text');
    for (const item of texts) if (/necessários/i.test(await item.getText())) return { isVisible: () => item.isDisplayed(), getText: () => item.getText() };
    return null;
  }
  async getBoasVindas() {
    const [select] = await queryShadow(browser, 'select[name="BoasVindasInput"]');
    if (!select) return null;
    return { isVisible: () => select.isDisplayed(), clearAndType: value => select.selectByVisibleText(value) };
  }
  async getConfirmar() {
    for (const button of await queryShadow(browser, 'button'))
      if ((await button.getText()).trim() === 'Confirmar') return { isVisible: () => button.isDisplayed(), click: () => button.click() };
    return null;
  }
  async getFinalizar() {
    const [select] = await queryShadow(browser, 'select[name="Finalizar"], select[name="finishWithLost"], select[name="FinalizarEndorsement"]');
    if (!select) return null;
    return {
      isVisible: () => select.isDisplayed(),
      clearAndType: value => select.selectByAttribute('value', value)
    };
  }
};
