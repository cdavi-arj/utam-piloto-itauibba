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

Mantenha `--include` e a ordem dos dois `--config`: a pasta `piloto` contém o observador de app e o arquivo local prevalece. O `assemble` confere os arquivos do kit, acrescenta os do piloto, instala as dependências, compila os dois Page Objects e confere seleção, contratos e rotas dos seis cenários sem acessar a org. `--reuse-deps` aproveita o `node_modules` do kit.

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

Para os quatro últimos, com autorização, informe no arquivo local `"fixtureFactory": "./fixtures/opportunity-seguros.js"`, `"allowDataWrites": true` e, se houver escrita, `"allowUiWrites": true`.

## Pendências e observações

- **Descrição.** Na observação de 30/12/2026, a edição em linha gravou o valor e nenhum toast ou alerta apareceu. Outros tipos de indicação não foram procurados. O formulário fechou cerca de 1,6 s após salvar, mas também fecha ao cancelar, então não comprova a gravação. Uma consulta ao registro cerca de 15 s após o clique retornou o valor novo. Por isso os dois casos usam o passo `record`, que consulta a oportunidade da massa entre salvar e recarregar. Eles exigem um kit com esse passo. Cada caso grava um texto diferente, porque os dois dividem a oportunidade quando a suíte roda inteira.
- **Limpeza com membro de equipe e cotação.** Em 30/12/2026 a transição para Cotação criou um membro, que foi apagado com a massa. Nenhuma cotação foi criada, então a exclusão dela ainda não foi exercitada. Uma cotação criada pela tela é reconhecida porque `QZ7_QuoteTabController` copia o nome da oportunidade. Ao entrar em Cotação com tipo `Próprio (Itaú)`, a aplicação inclui quem criou a oportunidade como membro da equipe (`QZ7_OppVGService.applySpecialist`). A limpeza aceita só esse usuário, comparando `UserId` do membro com `CreatedById` da oportunidade sintética. Outro membro, ou dado ausente, bloqueia tudo antes de excluir e preserva o manifesto. Nesse caso, uma pessoa autorizada confere o membro, remove o que não é do teste e repete `cleanup --run`. A regra foi escolhida pelo responsável em 30/12/2026.
