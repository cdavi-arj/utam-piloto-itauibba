# Piloto UTAM Itaú BBA

Seletores, casos, fábrica e observador do Itaú BBA. O núcleo fica no kit `utam-template` e não é copiado para cá.

## Montar

Use Node 24 a partir de 24.22.1 e o kit 1.3.0 ou posterior. O kit e o piloto não são alterados.

1. Copie `piloto.local.example.json` para `piloto.local.json`. O `.gitignore` já o exclui. Sem ele, a montagem para com `Configuração não encontrada`.
2. Preencha `orgAlias` e os IDs de 18 caracteres dos apps em `routeParams`. Para consultá-los, use `sf data query -q "SELECT DurableId, DeveloperName FROM AppDefinition"`. `segurosAppId` é o de `QZ7_IBBA_360_Seguros` e `segopsAppId` o de `QZ7_OperacoesAtacado`.
3. Na pasta do kit, com o piloto ao lado dela, execute:

~~~bash
npm run utam -- assemble --consumer ../utam-piloto-itauibba \
  --include cases,fixtures,piloto,specs,src,scenarios.json \
  --config ../utam-piloto-itauibba/piloto/config.json \
  --config ../utam-piloto-itauibba/piloto.local.json \
  --dest /caminho/vazio
~~~

Mantenha `--include` e a ordem dos dois `--config`: a pasta `piloto` contém o observador de app e o arquivo local prevalece. O `assemble` confere os arquivos do kit, acrescenta os do piloto, instala as dependências, compila os dois Page Objects e confere seleção, contratos e rotas dos nove cenários sem acessar a org. `--reuse-deps` aproveita o `node_modules` do kit.

Na cópia, `npm run utam -- version` mostra a versão do kit e confere os arquivos com a origem gravada em `.utam-kit-origin.json`. Para mudar um caso ou a configuração, altere o piloto e monte de novo em outra pasta vazia.

O `utam.project.json` da cópia contém o alias e os IDs. Monte fora de um repositório Git e não versione a cópia.

A cópia começa com massa e escrita pela interface desabilitadas. Nela, execute a leitura com `npm run utam -- run --suite smoke`. Rode os testes deste piloto, na pasta dele, com `node --test test/*.test.js`. Eles exigem `npm ci` no kit. `UTAM_KIT` indica um kit em outro caminho.

## Cenários

| ID | Suíte | Precisa de massa ou escrita |
|---|---|---|
| segurosHomeCreateCard | smoke | Não |
| segopsHomeNoCreateCard | smoke | Não. O controle vem do cenário anterior, na mesma execução |
| opportunityRead | regression | Massa |
| opportunityDescription | regression | Massa e escrita. Gravação comprovada por consulta |
| opportunityDescriptionWait | regression | Massa e escrita. Gravação comprovada por consulta |
| opportunityToQuotation | regression | Massa e escrita |
| opportunitySubestipulanteRequired | regression | Massa e escrita. Nada é gravado: o salvamento é barrado |
| opportunityNegativeLives | regression | Massa e escrita. Entrada -1 recusada, 150 gravado e comprovado por consulta ao item |
| opportunityQuoteCreation | regression | Massa e escrita. Cria 1 cotação, apagada pela limpeza. Usa uma segunda oportunidade da massa, porque a fase não volta |

**Pendente: permissões.** Não há persona restrita autenticada (usuário IBBA sem PowerUser e fora da equipe). Sem ela o cenário não foi criado. Além disso, o kit cria a massa com o mesmo usuário da sessão, que passa a ser o criador da oportunidade.

Para os sete cenários de massa, com autorização, informe no arquivo local `"fixtureFactory": "./fixtures/opportunity-seguros.js"`, `"allowDataWrites": true` e, se houver escrita, `"allowUiWrites": true`.

## Pendências e observações

- **Descrição.** Na observação de 30/12/2026, a edição em linha gravou o valor e nenhum toast ou alerta apareceu. Outros tipos de indicação não foram procurados. O formulário fechou cerca de 1,6 s após salvar, mas também fecha ao cancelar, então não comprova a gravação. Uma consulta ao registro cerca de 15 s após o clique retornou o valor novo. Por isso os dois casos usam o passo `record`, que consulta a oportunidade da massa entre salvar e recarregar. Eles exigem um kit com esse passo. Cada caso grava um texto diferente, porque os dois dividem a oportunidade quando a suíte roda inteira.
- **Limpeza com membro de equipe e cotação.** Em 30/12/2026 a transição para Cotação criou um membro, e `opportunityQuoteCreation` criou uma cotação pela tela. Os dois foram apagados com a massa. Uma cotação criada pela tela é reconhecida porque `QZ7_QuoteTabController` copia o nome da oportunidade. Ao entrar em Cotação com tipo `Próprio (Itaú)`, a aplicação inclui quem criou a oportunidade como membro da equipe (`QZ7_OppVGService.applySpecialist`). A limpeza aceita só esse usuário, comparando `UserId` do membro com `CreatedById` da oportunidade sintética. Outro membro, ou dado ausente, bloqueia tudo antes de excluir e preserva o manifesto. Nesse caso, uma pessoa autorizada confere o membro, remove o que não é do teste e repete `cleanup --run`. A regra foi escolhida pelo responsável em 30/12/2026.

- **Jornadas de formulário.** Observado em 30/12/2026 em `pocseguros`: o checkbox de subestipulante tem o `input` invisível, então o clique vai no rótulo. A mensagem de campo inclui o rótulo assistivo (`Quantidade de Vidas` e o texto da regra em outra linha) e a de obrigatório vem no idioma do usuário (`Complete this field.`). Depois de alterar campos, Cancelar abre um `confirm` nativo. A coluna Seguradora da lista mostra `Itaú`. **Limitação:** o `Name` da cotação não é verificado pelo cenário. O kit não aceita o marcador da execução em `expected` e o passo `record` não consulta a Quote, criada pela tela. A limpeza bloqueia cotação com outro nome, o que só protege a massa e não é uma asserção do cenário.
- **Prova de que nada foi gravado.** O passo `record` recusa um valor igual ao anterior e só vale em `persistence`, então não há consulta negativa. `opportunitySubestipulanteRequired` e `opportunityNegativeLives` recarregam a página, o que descarta a edição, e conferem pela tela o checkbox desmarcado, os CNPJs vazios e as 100 vidas originais. O botão Cancelar não é usado: ele abre um `confirm` nativo que o kit não tem ação para aceitar.
