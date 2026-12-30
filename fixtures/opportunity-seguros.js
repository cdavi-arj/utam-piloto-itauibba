// Massa do piloto: Vida em Grupo, Próprio (Itaú), Nova Contratação, em À Iniciar.
// Name = ctx.run em Account e Opportunity; no item, o marcador fica em Description.
exports.create = ctx => {
  const one = (rows, label) => { if (rows.length !== 1) throw new Error(label + ' ausente ou ambíguo.'); return rows[0].Id; };
  const type = (object, name) => one(ctx.query("SELECT Id FROM RecordType WHERE IsActive = true AND SobjectType = '" + object +
    "' AND DeveloperName = '" + name + "'"), 'Record type ' + name);
  const product = one(ctx.query("SELECT Id FROM Product2 WHERE Name = 'Seguro de Vida em Grupo' AND IsActive = true"), 'Produto');
  const book = one(ctx.query('SELECT Id FROM Pricebook2 WHERE IsStandard = true AND IsActive = true'), 'Pricebook');
  const entry = one(ctx.query("SELECT Id FROM PricebookEntry WHERE IsActive = true AND Product2Id = '" + product +
    "' AND Pricebook2Id = '" + book + "'"), 'PricebookEntry');
  const types = { group: type('Account', 'HU7_Grupo_Economico'), company: type('Account', 'IndustriesBusiness'),
    opportunity: type('Opportunity', 'QZ7_Opportunity_Seguros') };
  const day = days => new Date(Date.now() + days * 86400000).toISOString().slice(0, 10);

  const groupId = ctx.create('Account', { Name: ctx.run, RecordTypeId: types.group });
  // Sem AccountNumber (CNPJ): o Path só consulta o PLD externo quando ele existe.
  const companyId = ctx.create('Account', { Name: ctx.run, ParentId: groupId, RecordTypeId: types.company });
  const createOpportunity = () => {
    const id = ctx.create('Opportunity', { Name: ctx.run, AccountId: groupId, HU7_EmpresaGrupo__c: companyId,
      RecordTypeId: types.opportunity, StageName: 'À Iniciar', Type: 'Nova Contratação', TipoCotacao__c: 'Próprio (Itaú)',
      CloseDate: day(30), Produto__c: product, Pricebook2Id: book });
    const itemId = ctx.create('OpportunityLineItem', { OpportunityId: id, PricebookEntryId: entry, Quantity: 1, TotalPrice: 10,
      Description: ctx.run, Product__c: 'Seguro de Vida em Grupo', OrigemBaseVidas__c: 'Base própria',
      Quantidade_de_Vidas__c: 100, ImportanciaSegurada__c: 100000, Congenere__c: false, Subestipulante__c: false });

    const [opp] = ctx.query("SELECT Name, StageName, HU7_EmpresaGrupo__r.AccountNumber FROM Opportunity WHERE Id = '" + id + "'");
    if (opp?.Name !== ctx.run) throw new Error('A automação alterou o marcador Name.');
    if (opp.StageName !== 'À Iniciar') throw new Error('Etapa inicial inesperada.');
    if (!opp.HU7_EmpresaGrupo__r || opp.HU7_EmpresaGrupo__r.AccountNumber) throw new Error('CNPJ presente: o PLD externo seria consultado.');
    return { id, itemId };
  };
  const main = createOpportunity();
  // A cotação pela tela muda a fase e não volta. Ela usa outra oportunidade para não afetar os demais cenários da suíte.
  const quote = createOpportunity();
  const parentIds = [main.id, quote.id];
  // Quote: QZ7_QuoteTabController copia Opportunity.Name para Quote.Name, então a cotação aberta pela tela herda ctx.run.
  // Outro nome bloqueia a limpeza. OpportunityTeamMember não tem campo para o marcador. Ao entrar em Cotação,
  // QZ7_OppVGService.applySpecialist inclui o criador da oportunidade. Só ele é aceito; qualquer outro membro bloqueia.
  return { opportunityId: main.id, opportunityLineItemId: main.itemId, quoteOpportunityId: quote.id, cleanupRelations: [
    { object: 'OpportunityTeamMember', parentField: 'OpportunityId', ownership: 'parent', sameAsParent: { UserId: 'CreatedById' }, parentIds },
    { object: 'Quote', parentField: 'OpportunityId', markerField: 'Name', parentIds }] };
};
