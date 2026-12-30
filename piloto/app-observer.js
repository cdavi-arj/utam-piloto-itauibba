const keys = { 'IBBA 360º - Seguros': 'IBBA_Seguros', 'IBBA 360º SegOps Atacado': 'IBBA_SegOps' };
module.exports = async ({ page, browser, alignShadowRoot }) => {
  // O cabeçalho só existe depois que o app monta; o ajuste do kit precisa ser refeito depois disso.
  let content;
  await browser.waitUntil(async () => Boolean(content = await page.getContent()),
    { timeout: 40000, timeoutMsg: 'Cabeçalho do app não apareceu.' });
  await alignShadowRoot(browser);
  const label = (await content.getText()).trim();
  return keys[label] || label;
};
