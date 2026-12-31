// Visibilidade dos campos do detalhe por produto; o esperado vem de fieldRules.js (authority: code).
// Uso: node cases/gen-fields.mjs <cópia .mjs de fieldRules.js>
import fs from 'fs';
const R = await import(process.argv[2]);
const F = ['Modalidade__c','Submodalidade__c','ImportanciaSegurada__c','Quantidade_de_Vidas__c','FaturamentoSeguravel__c','Segurado__c','ObjetoSeguro__c','NumeroBens__c','NecessitaCartaNomeacao__c','NecessitaInspecao__c','PlataformaAvita__c','CartaNomeacao__c','Subestipulante__c','Congenere__c'];
const P = { VG:'Seguro de Vida em Grupo', GAR:'Seguro Garantia', FIA:'Seguro Fiança locatícia', CRED:'Seguro Crédito', DFI:'Seguro DFI - Danos Físicos Imóveis', VI:'Seguro Vida Individual', DNO:'Seguro D&O', ENO:'Seguro E&O', CYB:'Seguro Cyber', FRA:'Seguro Fraude Corporativa', RC:'Seguro Responsabilidade Civil', AMB:'Seguro Riscos Ambientais', PATR:'Seguro Patrimonial Rural', PENR:'Seguro Penhor Rural', EMP:'Seguro Empresarial', PAT:'Seguro Patrimonial' };
const m = f => 'f' + f.replace(/__c$/, '').replace(/_/g, '');
const get = f => 'get' + m(f)[0].toUpperCase() + m(f).slice(1);
const po = JSON.parse(fs.readFileSync('src/vgProductDetail.utam.json'));
const detail = po.shadow.elements[0].shadow.elements[0].shadow.elements;
for (const f of F) if (!detail.some(e => e.name === m(f)))
  detail.push({ name: m(f), selector: { css: `lightning-output-field[data-id='${f}']` }, public: true, nullable: true });
fs.writeFileSync('src/vgProductDetail.utam.json', JSON.stringify(po, null, 2));
const table = [], rules = Object.entries(P).map(([code, name]) => {
  const ctx = { productName: name, isCongenere: false, isSubestipulante: false, quoteType: null, modalidade: null };
  const hidden = F.filter(f => R.shouldExcludeField(f, name) || R.shouldHideField(f, ctx));
  const shown = F.filter(f => !hidden.includes(f));
  table.push(`${code}\t${shown.length} visíveis\t${hidden.length} ocultos`);
  const id = code.toLowerCase() + 'Campos';
  const [first, ...rest] = shown;
  const steps = [{ action: 'visible', element: get(first), timeoutMs: 60000 },
    ...hidden.map(f => ({ action: 'hidden', element: get(f) })),
    ...rest.map(f => ({ action: 'visible', element: get(f), timeoutMs: 15000 }))];
  return { id, kind: 'visibility', action: 'abrir oportunidade e conferir campos do produto', condition: 'produto ' + name, expected: 'visible', priority: 'P0', authority: 'code',
    source: 'lwc/qz7_productDetail/fieldRules.js', route: '/lightning/app/{{config.segurosApp}}/r/Opportunity/{{opportunityId}}/view', pageObject: 'pageObjects/vgProductDetail',
    steps, resultStep: steps.length, component: 'qz7ProductFields', recordRequired: true, fixtureGroup: id,
    fixtureParams: { product: name, ...(code === 'PAT' ? { line: { Product__c: null } } : {}) } };
});
fs.writeFileSync('cases/fields-intake.json', JSON.stringify({ scope: 'campos-por-produto', mode: 'execute', orgAlias: 'pocseguros', allowDataWrites: true, allowUiWrites: false, fixtureStrategy: './fixtures/product.js', rules }, null, 1));
fs.writeFileSync('cases/fields-answers.json', JSON.stringify(Object.fromEntries(rules.map(r => [`rules.${r.id}.expected`, 'visible']))));
console.log(table.join('\n'));
