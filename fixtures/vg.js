// Massa sintética de VG (nova contratação, À Iniciar, PME, Próprio).
exports.create = function (ctx) {
  const one = soql => {
    const r = ctx.query(soql); const rows = r.records || r;
    if (!rows.length) throw new Error('Referência não encontrada na org: ' + soql);
    return rows[0];
  };
  const rt = (obj, name) => one(`SELECT Id FROM RecordType WHERE SobjectType='${obj}' AND DeveloperName='${name}'`).Id;
  const productName = 'Seguro de Vida em Grupo';
  const product = one(`SELECT Id FROM Product2 WHERE Name='${productName}' AND IsActive=true`);
  const pbe = one(`SELECT Id, Pricebook2Id FROM PricebookEntry WHERE Product2Id='${product.Id}' AND IsActive=true ORDER BY Pricebook2.IsStandard DESC LIMIT 1`);
  const suffix = String(Date.now()).slice(-9);

  const groupId = ctx.create('Account', { Name: ctx.run, RecordTypeId: rt('Account', 'HU7_Grupo_Economico') });
  const businessId = ctx.create('Account', {
    Name: ctx.run, ParentId: groupId, AccountNumber: 'BUS' + suffix, HU7_IdGrupo__c: 'EXT' + suffix,
    RecordTypeId: rt('Account', 'IndustriesBusiness')
  });
  const close = new Date(Date.now() + 30 * 864e5).toISOString().slice(0, 10);
  const opportunityId = ctx.create('Opportunity', {
    Name: ctx.run, AccountId: groupId, HU7_EmpresaGrupo__c: businessId, CloseDate: close,
    StageName: 'À Iniciar', DetalhesDaFase__c: 'À iniciar', Type: 'Nova Contratação',
    TipoCotacao__c: 'Próprio (Itaú)', Produto__c: product.Id, Pricebook2Id: pbe.Pricebook2Id,
    RecordTypeId: rt('Opportunity', 'QZ7_Opportunity_Seguros')
  });
  const lineId = ctx.create('OpportunityLineItem', {
    OpportunityId: opportunityId, PricebookEntryId: pbe.Id, Quantity: 101, TotalPrice: 100000,
    Product__c: productName, Modalidade__c: 'PME - Escalonado', OrigemBaseVidas__c: 'Base automática',
    ImportanciaSegurada__c: 100000, Quantidade_de_Vidas__c: 100, Description: ctx.run
  });
  return {
    groupId, businessId, opportunityId, lineId,
    cleanupRelations: [
      { object: 'Opportunity', parentField: 'AccountId', ownership: 'parent', parentIds: [groupId] },
      { object: 'OpportunityLineItem', parentField: 'OpportunityId', ownership: 'parent', parentIds: [opportunityId] }
    ]
  };
};
