# Gera intake de transição À Iniciar>Cotação por produto. Uso: python3 -I cases/gen.py CODIGO
import json,sys
W=30000
ORIGEM="force-app/main/default/customMetadata/QZ7_RequiredFieldsValidator"
PRODUTOS={
 "VG":{"name":"Seguro de Vida em Grupo","opp":{"TipoCotacao__c":"Parceiros"},"line":{"Modalidade__c":"PME - Escalonado","Quantidade_de_Vidas__c":100},"missing":["line","Quantidade_de_Vidas__c"]},
 "GAR":{"name":"Seguro Garantia","line":{"Modalidade__c":"Administrativa de créditos tributários","Submodalidade__c":"Administrativa de créditos tributários","PlataformaAvita__c":"Sim","CartaNomeacao__c":"Full"},"missing":["line","PlataformaAvita__c"]},
 "CRED":{"name":"Seguro Crédito","line":{"FaturamentoSeguravel__c":100000},"missing":["line","FaturamentoSeguravel__c"]},
 "DFI":{"name":"Seguro DFI - Danos Físicos Imóveis","missing":["line","ImportanciaSegurada__c"],"nullmissing":True},
 "VI":{"name":"Seguro Vida Individual","opp":{"TipoCotacao__c":"Parceiros"},"line":{"Segurado__c":"UTAM Segurado Sintetico"},"missing":["line","Segurado__c"]},
 "FIA":{"name":"Seguro Fiança locatícia","coverage":{"Cobertura__c":"Água","Valor__c":100000},"missing":["coverage","Valor__c"]},
 "DNO":{"name":"Seguro D&O"},
 "ENO":{"name":"Seguro E&O"},
 "CYB":{"name":"Seguro Cyber"},
 "FRA":{"name":"Seguro Fraude Corporativa"},
 "RC":{"name":"Seguro Responsabilidade Civil"},
 "AMB":{"name":"Seguro Riscos Ambientais"},
 "PATR":{"name":"Seguro Patrimonial Rural","line":{"ObjetoSeguro__c":"Máquinas e equipamentos","NumeroBens__c":3},"missing":["line","NumeroBens__c"]},
 "PENR":{"name":"Seguro Penhor Rural","line":{"ObjetoSeguro__c":"Máquinas e equipamentos","NumeroBens__c":3},"missing":["line","NumeroBens__c"]},
 "EMP":{"name":"Seguro Empresarial"},
 "PAT":{"name":"Seguro Patrimonial","line":{"Product__c":None}},
}
def rule(i,ref,desc,cond,params,steps,n):
    return {"id":i,"kind":"visibility","action":desc,"condition":cond,"expected":"visible","priority":"P0","authority":"code","source":ref,
      "route":"/lightning/app/{{config.segurosApp}}/r/Opportunity/{{opportunityId}}/view","pageObject":"pageObjects/oppPath",
      "steps":steps,"resultStep":n,"component":"qz7PathStageManager","recordRequired":True,"fixtureGroup":i,"fixtureParams":params}
MSG={"VG":"Vidas","GAR":"Avita","FIA":"cobertura","CRED":"Faturamento","DFI":"Importância Segurada","VI":"Segurado","PATR":"Bens","PENR":"Bens"}
code=sys.argv[1]; fase=sys.argv[2] if len(sys.argv)>2 else "cotacao"; p=PRODUTOS[code]; slug=code.replace("&","").lower()
base={"product":p["name"],"opp":p.get("opp",{}),"line":p.get("line",{}),**({"coverage":p["coverage"]} if "coverage" in p else {})}
click={"action":"click","element":"getStepCotacao","timeoutMs":60000}
toast={"action":"visible","element":"getToast","timeoutMs":W}
rules=[rule(slug+"AvancaCotacao",ORIGEM,"avancar A Iniciar para Cotacao com obrigatorios","campos obrigatórios preenchidos",base,
   [click,{"action":"text","element":"getToast","contains":"sucesso","timeoutMs":W},toast,
    {"action":"record","object":"Opportunity","parent":"groupId","expectCount":1,"field":"StageName","equals":"Cotação","timeoutMs":W}],3)]
if p.get("missing"):
    obj,field=p["missing"]; b=json.loads(json.dumps(base)); (b[obj].__setitem__(field,None) if p.get("nullmissing") else b[obj].pop(field,None))
    rules.append(rule(slug+"BloqueiaCotacao",ORIGEM,"bloquear A Iniciar para Cotacao sem "+field,field+" vazio",b,
      [click,{"action":"text","element":"getToast","contains":MSG[code],"timeoutMs":W},toast,{"action":"record","object":"Opportunity","record":"opportunityId","field":"StageName","expectUnchanged":True,"timeoutMs":8000}],3))
nome="path"
if fase=="proposta":
    nome="proposta"
    b=json.loads(json.dumps(base)); b["opp"].update({"StageName":"Cotação","DetalhesDaFase__c":None}); b["quote"]={"ProntoParaProposta__c":True}
    rules=[rule(slug+"AvancaProposta","force-app/main/default/classes/QZ7_QuoteToOrderCreationService.cls","com cotacao escolhida avancar Cotacao para Proposta e criar Order","cotação marcada ProntoParaProposta",b,
      [{"action":"click","element":"getStepProposta","timeoutMs":60000},{"action":"text","element":"getToast","contains":"sucesso","timeoutMs":W},toast,
       {"action":"record","object":"Opportunity","parent":"groupId","expectCount":1,"field":"StageName","equals":"Proposta","timeoutMs":W},
       {"action":"record","object":"Order","parent":"opportunityId","expectCount":1,"field":"Status","equals":"Draft","timeoutMs":W}],3)]
if fase=="apolice":
    nome="apolice"
    b=json.loads(json.dumps(base)); b["opp"].update({"StageName":"Proposta","DetalhesDaFase__c":None}); b["quote"]={"ProntoParaProposta__c":True}
    b["order"]={"NumeroContrato__c":"UTAM-1","Empreendimento__c":"UTAM"} if code=="DFI" else {}
    src="force-app/main/default/customMetadata/QZ7_RequiredFieldsValidator (Proposta>Apólice)"
    step={"action":"click","element":"getStepApolice","timeoutMs":60000}
    rules=[rule(slug+"AvancaApolice",src,"com proposta aceita e completa avancar Proposta para Apolice","Order aceita com obrigatórios",b,
      [step,{"action":"text","element":"getToast","contains":"sucesso","timeoutMs":W},toast,
       {"action":"record","object":"Opportunity","parent":"groupId","expectCount":1,"field":"StageName","equals":"Apólice","timeoutMs":W}],3)]
    inc=json.loads(json.dumps(b)); inc["order"]["Taxa__c"]=None
    rules.append(rule(slug+"BloqueiaApolice",src,"bloquear Proposta para Apolice sem Taxa na proposta","Order aceita sem Taxa__c",inc,
      [step,{"action":"text","element":"getToast","contains":"Taxa","timeoutMs":W},toast,{"action":"record","object":"Opportunity","record":"opportunityId","field":"StageName","expectUnchanged":True,"timeoutMs":8000}],3))
obj="page"
if fase=="ganha":
    nome="ganha"
    b=json.loads(json.dumps(base)); b["opp"].update({"StageName":"Apólice","DetalhesDaFase__c":None}); b["policy"]={"ContaBancaria__c":"UTAM-0001"}
    src="force-app/main/default/flows/QZ7_Close_Opportunity.flow-meta.xml"
    boas=[{"action":"set","element":"getBoasVindas","value":"Sim","timeoutMs":W},{"action":"click","element":"getConfirmar","timeoutMs":W}] if code=="VG" else []
    steps=[{"action":"click","element":"getEncerrar","timeoutMs":60000},{"action":"set","element":"getFinalizar","value":"Ganha","timeoutMs":W},{"action":"click","element":"getSalvar","timeoutMs":W}]+boas
    rules=[rule(slug+"Ganha",src,"encerrar como Ganha com apolice completa","Apólice com número e data de emissão",b,
      steps+[{"action":"hidden","element":"getFinalizar"},{"action":"record","object":"Opportunity","parent":"groupId","expectCount":1,"field":"StageName","equals":"Ganha","timeoutMs":W}],4+len(boas))]
    inc=json.loads(json.dumps(b)); inc["policy"].pop("ContaBancaria__c")
    rules.append(rule(slug+"BloqueiaGanha",src,"bloquear encerramento Ganha sem Conta Bancaria na apolice","Apólice sem ContaBancaria__c",inc,
      steps+[{"action":"text","element":"getErro","contains":"Conta Banc","timeoutMs":W},{"action":"visible","element":"getErro","timeoutMs":W},{"action":"record","object":"Opportunity","record":"opportunityId","field":"StageName","expectUnchanged":True,"timeoutMs":8000}],5+len(boas)))
    for r in rules: r["pageObject"]="pages/oppClose"; r["expected"]="visible" if "Bloqueia" in r["id"] else "hidden"
if fase=="perdida":
    nome="perdida"
    src="force-app/main/default/flows/QZ7_Close_Opportunity.flow-meta.xml"
    ini=[{"action":"click","element":"getEncerrar","timeoutMs":60000},{"action":"set","element":"getFinalizar","value":"Perdida","timeoutMs":W},{"action":"click","element":"getSalvar","timeoutMs":W}]
    com=ini+[{"action":"set","element":"getMotivo","value":"Timing","timeoutMs":W},{"action":"set","element":"getSubMotivo","value":"*","timeoutMs":W},{"action":"click","element":"getSalvar","timeoutMs":W},{"action":"hidden","element":"getMotivo"}]
    rules=[rule(slug+"Perdida",src,"encerrar como Perdida com motivo e submotivo","motivo e submotivo informados",base,
        com+[{"action":"record","object":"Opportunity","parent":"groupId","expectCount":1,"field":"StageName","equals":"Perdida","timeoutMs":W},
             {"action":"record","object":"Opportunity","parent":"groupId","expectCount":1,"field":"HU7_MotivoPerda__c","equals":"Timing","timeoutMs":W}],len(com))]
    for r in rules: r["pageObject"]="pages/oppClose"; r["expected"]="hidden"
if fase in("endosso","renovsem","renovcom"):
    nome=fase
    src="force-app/main/default/classes/QZ7_SegurosPathStageValidator.cls"
    ok=lambda stage:[{"action":"text","element":"getToast","contains":"sucesso","timeoutMs":W},toast,{"action":"record","object":"Opportunity","parent":"groupId","expectCount":1,"field":"StageName","equals":stage,"timeoutMs":W}]
    b=json.loads(json.dumps(base))
    if fase=="endosso":
        b["type"]="Endosso"; b["opp"]["TipoEndosso__c"]="Alteração de IS"
        rules=[rule(slug+"Endosso",src,"endosso salta de A Iniciar direto para Apolice","Type Endosso com TipoEndosso",b,[{"action":"click","element":"getStepApolice","timeoutMs":60000}]+ok("Apólice"),3)]
        inc=json.loads(json.dumps(b)); inc["opp"].pop("TipoEndosso__c")
        rules.append(rule(slug+"BloqueiaEndosso",src,"bloquear endosso sem Tipo de Endosso","TipoEndosso__c vazio",inc,
          [{"action":"click","element":"getStepApolice","timeoutMs":60000},{"action":"text","element":"getToast","contains":"Tipo de endosso","timeoutMs":W},toast,{"action":"record","object":"Opportunity","record":"opportunityId","field":"StageName","expectUnchanged":True,"timeoutMs":8000}],3))
    elif fase=="renovsem":
        b["type"]="Renovação"; b["opp"]["TipoRenovacao__c"]="Sem Alteração"; b["congenere"]=True
        rules=[rule(slug+"RenovSemAlteracao",src,"renovacao sem alteracao salta de A Iniciar para Apolice","Type Renovacao, TipoRenovacao Sem Alteracao",b,[{"action":"click","element":"getStepApolice","timeoutMs":60000}]+ok("Apólice"),3)]
        inc=json.loads(json.dumps(b)); inc.pop("congenere")
        rules.append(rule(slug+"BloqueiaRenovSem",src,"bloquear renovacao sem Seguradora Congenere","sem Seguradora Congenere",inc,
          [{"action":"click","element":"getStepApolice","timeoutMs":60000},{"action":"text","element":"getToast","contains":"Cong","timeoutMs":W},toast,{"action":"record","object":"Opportunity","record":"opportunityId","field":"StageName","expectUnchanged":True,"timeoutMs":8000}],3))
    else:
        b["type"]="Renovação"; b["opp"]["TipoRenovacao__c"]="Com Alteração"; b["congenere"]=True
        rules=[rule(slug+"RenovComAlteracao",src,"renovacao com alteracao segue A Iniciar para Cotacao","Type Renovacao, Com Alteracao",b,[click]+ok("Cotação"),3)]
    for r in rules: r["pageObject"]="pages/oppPath"
if fase=="cotacaoui":
    nome="cotacaoui"
    src="force-app/main/default/lwc/qz7NovaCotacao/qz7NovaCotacao.js"
    b=json.loads(json.dumps(base)); b["opp"].update({"StageName":"Cotação","DetalhesDaFase__c":None})
    abrir=[{"action":"click","element":"getTabCotacoes","timeoutMs":60000},{"action":"click","element":"getNovaCotacao","timeoutMs":W}]
    fim=[{"action":"text","element":"getToast","contains":"sucesso","timeoutMs":W},toast,
         {"action":"record","object":"Quote","parent":"opportunityId","expectCount":1,"field":"Status","equals":"Draft","timeoutMs":W}]
    modal=[{"action":"set","element":"getSeguradoras","value":"AIG","timeoutMs":W},{"action":"click","element":"getCriar","timeoutMs":W}]
    semModal=code=="DFI" or (code=="VG" and b["opp"].get("TipoCotacao__c")!="Parceiros")
    def cot(i,desc,cond,params,steps):
        r=rule(i,src,desc,cond,params,steps,len(steps)-1); r["pageObject"]="pages/novaCotacao"; r["component"]="qz7NovaCotacao"; return r
    rules=[cot(slug+"CriaCotacao","criar cotacao pela tela",("botão sem modal" if semModal else "modal de seguradoras"),b,abrir+([] if semModal else modal)+fim)]
    if code=="VG":
        prop=json.loads(json.dumps(b)); prop["opp"]["TipoCotacao__c"]="Próprio (Itaú)"
        st=abrir+[fim[0],toast,{"action":"visible","element":"getNovaCotacaoDesativado","timeoutMs":W},fim[2]]
        rules.append(cot("vgProprioCriaCotacao","VG proprio cria direto para a Itau e desativa o botao","TipoCotacao Próprio (Itaú)",prop,st))
        it=abrir+[{"action":"click","element":"getAbrirSeguradoras","timeoutMs":W},{"action":"hidden","element":"getOpcaoItau"}]
        r=cot("vgParceirosSemItau","VG parceiros nao oferece a Itau no modal","TipoCotacao Parceiros",b,it); r["resultStep"]=len(it); r["expected"]="hidden"; rules.append(r)
    if code=="DNO":
        it=abrir+[{"action":"click","element":"getAbrirSeguradoras","timeoutMs":W},{"action":"visible","element":"getOpcaoItau","timeoutMs":W}]
        r=cot("dnoModalOfereceItau","modal padrao oferece a Itau","produto sem configuracao de botao",b,it); r["resultStep"]=len(it); rules.append(r)
if fase=="endganha":
    nome="endganha"
    src="force-app/main/default/flows/QZ7_Close_Opportunity.flow-meta.xml"
    b=json.loads(json.dumps(base)); b["type"]="Endosso"; b["opp"].update({"StageName":"Apólice","DetalhesDaFase__c":None,"TipoEndosso__c":"Alteração de IS"}); b["policy"]={"ContaBancaria__c":"UTAM-0001"}
    boas=[]  # endosso não passa pela tela de boas-vindas (nem em VG)
    st=[{"action":"click","element":"getEncerrar","timeoutMs":60000},{"action":"set","element":"getFinalizar","value":"Ganha","timeoutMs":W},{"action":"click","element":"getSalvar","timeoutMs":W}]+boas
    rules=[rule(slug+"EndossoGanha",src,"encerrar endosso como Ganha","Type Endosso em Apólice com apólice",b,st+[{"action":"hidden","element":"getFinalizar"},{"action":"record","object":"Opportunity","parent":"groupId","expectCount":1,"field":"StageName","equals":"Ganha","timeoutMs":W}],4+len(boas))]
    rules[0]["pageObject"]="pages/oppClose"; rules[0]["expected"]="hidden"
if fase=="cancel":
    nome="cancel"
    src="force-app/main/default/classes/QZ7_EndorsementAttachmentValidation.cls"
    b=json.loads(json.dumps(base)); b["type"]="Endosso"; b["opp"].update({"StageName":"Apólice","DetalhesDaFase__c":None,"TipoEndosso__c":"Cancelamento de Apólice"}); b["policy"]={"ContaBancaria__c":"UTAM-0001"}
    enc={"action":"click","element":"getEncerrar","timeoutMs":60000}
    fim=[{"action":"click","element":"getSalvar","timeoutMs":W},{"action":"hidden","element":"getFinalizar"},
         {"action":"record","object":"Opportunity","parent":"groupId","expectCount":1,"field":"StageName","equals":"Ganha","timeoutMs":W},
         {"action":"record","object":"InsurancePolicy","parent":"groupId","expectCount":1,"field":"Status","equals":"Cancelada","timeoutMs":W}]
    comAnexo=json.loads(json.dumps(b)); comAnexo["anexo"]=True
    a=[enc,{"action":"visible","element":"getAvisoAnexo","timeoutMs":W}]+fim
    c=[enc,{"action":"visible","element":"getFinalizar","timeoutMs":W},{"action":"hidden","element":"getAvisoAnexo"}]+fim
    up=[{"action":"click","element":"getCarregarNovo","timeoutMs":60000},{"action":"set","element":"getTipoDocumento","value":"470","timeoutMs":W},
        {"action":"click","element":"getSelecionarTipo","timeoutMs":W},{"action":"set","element":"getArquivo","value":"utam-anexo.pdf","timeoutMs":W},
        {"action":"text","element":"getNomeArquivo","contains":"utam-anexo","timeoutMs":W},{"action":"visible","element":"getConcluirUpload","timeoutMs":W}]
    rules=[rule(slug+"CancelSemAnexo",src,"cancelamento de apolice sem anexo avisa e encerra","TipoEndosso Cancelamento, sem anexo",b,a,4),
           rule(slug+"CancelComAnexo",src,"cancelamento de apolice com anexo nao avisa e encerra","TipoEndosso Cancelamento, com anexo",comAnexo,c,5),
           rule(slug+"UploadAteConcluir",src,"selecionar arquivo no upload da tela sem enviar ao DI4","envio externo nao executado",b,up,len(up))]
    for r in rules: r["pageObject"]="pages/oppClose"; r["component"]="qz7CancelApolice"; r["expected"]="visible" if "Upload" in r["id"] else "hidden"
if fase=="pronta":
    nome="pronta"
    b=json.loads(json.dumps(base)); b["opp"].update({"StageName":"Cotação","DetalhesDaFase__c":None}); b["quote"]={"ProntoParaProposta__c":False}
    st=[{"action":"click","element":"getEditarPronta","timeoutMs":60000},{"action":"click","element":"getProntaCheckbox","timeoutMs":W},{"action":"click","element":"getSalvarEdicao","timeoutMs":W},{"action":"hidden","element":"getSalvarEdicao"},
        {"action":"reload"},{"action":"visible","element":"getEditarPronta","timeoutMs":60000},{"action":"click","element":"getEditarPronta","timeoutMs":60000},{"action":"visible","element":"getProntaMarcada","timeoutMs":60000}]
    r=rule(slug+"MarcaPronta","force-app/main/default/flexipages/QZ7_QuoteRecordPage.flexipage-meta.xml","marcar cotacao como pronta para proposta pela tela","cotação em rascunho",b,st,len(st))
    r.update({"route":"/lightning/app/{{config.segurosApp}}/r/Quote/{{quoteId}}/view","pageObject":"pages/novaCotacao","component":"qz7CotacaoPronta","expected":"visible"}); rules=[r]
json.dump({"scope":slug+"-transicao-"+fase,"mode":"execute","orgAlias":"pocseguros","allowDataWrites":True,"allowUiWrites":True,"fixtureStrategy":"./fixtures/product.js","rules":rules},open("cases/%s-%s-intake.json"%(slug,nome),"w"),indent=1,ensure_ascii=False)
json.dump({"rules.%s.expected"%r["id"]:r["expected"] for r in rules},open("cases/%s-%s-answers.json"%(slug,nome),"w"))
