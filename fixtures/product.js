// Massa sintética por produto. fixtureParams: { product, type?, opp?: {}, line?: {} }.
exports.create = function (ctx) {
  const one = soql => {
    const r = ctx.query(soql); const rows = r.records || r;
    if (!rows.length) throw new Error('Referência não encontrada na org: ' + soql);
    return rows[0];
  };
  const { product: productName, type = 'Nova Contratação', opp = {}, line = {}, coverage, quote, order, policy, congenere, anexo } = ctx.params;
  const rt = (obj, name) => one(`SELECT Id FROM RecordType WHERE SobjectType='${obj}' AND DeveloperName='${name}'`).Id;
  const product = one(`SELECT Id FROM Product2 WHERE Name='${productName}' AND IsActive=true`);
  const pbe = one(`SELECT Id, Pricebook2Id FROM PricebookEntry WHERE Product2Id='${product.Id}' AND IsActive=true ORDER BY Pricebook2.IsStandard DESC LIMIT 1`);
  const suffix = String(Date.now()).slice(-9);
  const groupId = ctx.create('Account', { Name: ctx.run, RecordTypeId: rt('Account', 'HU7_Grupo_Economico') });
  const businessId = ctx.create('Account', {
    Name: ctx.run, ParentId: groupId, AccountNumber: 'BUS' + suffix, HU7_IdGrupo__c: 'EXT' + suffix,
    RecordTypeId: rt('Account', 'IndustriesBusiness')
  });
  const opportunityId = ctx.create('Opportunity', {
    Name: ctx.run, AccountId: groupId, HU7_EmpresaGrupo__c: businessId,
    CloseDate: new Date(Date.now() + 30 * 864e5).toISOString().slice(0, 10),
    StageName: 'À Iniciar', DetalhesDaFase__c: 'À iniciar', Type: type, Produto__c: product.Id,
    Pricebook2Id: pbe.Pricebook2Id, RecordTypeId: rt('Opportunity', 'QZ7_Opportunity_Seguros'), ...opp
  });
  if (congenere) Object.assign(line, {
    Congenere__c: true, DataVencimentoCongenere__c: new Date(Date.now() + 30 * 864e5).toISOString().slice(0, 10),
    SeguradoraCongenere__c: one(`SELECT Seguradora__c FROM Quote WHERE Seguradora__c != null AND Status = 'Accepted' LIMIT 1`).Seguradora__c
  });
  const lineId = ctx.create('OpportunityLineItem', {
    OpportunityId: opportunityId, PricebookEntryId: pbe.Id, Quantity: 101, TotalPrice: 100000,
    Product__c: productName, ImportanciaSegurada__c: 100000, Description: ctx.run, ...line
  });
  if (coverage) ctx.create('QZ7_CoberturaSeguro__c', { Opportunity__c: opportunityId, Obrigatoria__c: false, ...coverage });
  let quoteId = null;
  if (quote) {
    const insurer = one(`SELECT Seguradora__c FROM Quote WHERE Seguradora__c != null AND Status = 'Accepted' LIMIT 1`);
    quoteId = ctx.create('Quote', {
      Name: ctx.run, OpportunityId: opportunityId, Pricebook2Id: pbe.Pricebook2Id, Seguradora__c: insurer.Seguradora__c,
      RecordTypeId: rt('Quote', 'QZ7_Quote_Seguros'), ...quote
    });
    if (order) {
      const day = n => new Date(Date.now() + n * 864e5).toISOString().slice(0, 10);
      ctx.create('Order', {
        Name: ctx.run, AccountId: groupId, OpportunityId: opportunityId, QuoteId: quoteId, Pricebook2Id: pbe.Pricebook2Id,
        RecordTypeId: rt('Order', 'QZ7_Order_Seguros'), Status: 'Draft', Product__c: 'Product__c' in line ? line.Product__c : productName,
        ClienteAceitou__c: true, SeguradoraAceitou__c: true, Seguradora__c: insurer.Seguradora__c,
        DataEmissaoProposta__c: day(0), EffectiveDate: day(0), EndDate: day(365), ValorPremioTotal__c: 100000,
        Taxa__c: 10, FormaPagamento__c: 'Débito em conta', Comissao__c: 10, Parcelamento__c: 'À vista',
        Description: ctx.run, ...order
      });
    }
  }
  if (policy) {
    ctx.create('InsurancePolicy', {
      Name: ctx.run, NameInsuredId: groupId, SourceOpportunityId: opportunityId,
      RecordTypeId: rt('InsurancePolicy', 'QZ7_Policy_Seguros'), Status: 'Rascunho',
      NumeroApolice__c: 'UTAM' + suffix, DataEmissaoApolice__c: new Date().toISOString().slice(0, 10), ...policy
    });
  }
  const relations = [];
  if (anexo) {
    const versionId = ctx.create('ContentVersion', {
      Title: ctx.run, PathOnClient: ctx.run + '.txt', FirstPublishLocationId: opportunityId,
      VersionData: Buffer.from('UTAM anexo sintetico\n').toString('base64')
    });
    // ContentVersion não aceita DELETE: apagar o documento (marcado pelo título) leva a versão junto.
    relations.push({ object: 'ContentDocument', parentField: 'LatestPublishedVersionId', markerField: 'Title', parentIds: [versionId] });
  }
  return {
    groupId, businessId, opportunityId, lineId, ...(quoteId ? { quoteId } : {}),
    cleanupRelations: [
      { object: 'Opportunity', parentField: 'AccountId', ownership: 'parent', parentIds: [groupId] },
      { object: 'OpportunityLineItem', parentField: 'OpportunityId', ownership: 'parent', parentIds: [opportunityId] },
      { object: 'Quote', parentField: 'OpportunityId', ownership: 'parent', parentIds: [opportunityId] },
      { object: 'Order', parentField: 'OpportunityId', ownership: 'parent', parentIds: [opportunityId] },
      { object: 'InsurancePolicy', parentField: 'NameInsuredId', ownership: 'parent', parentIds: [groupId] },
      ...relations
    ]
  };
};
