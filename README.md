# Testes UTAM do QZ7 (IBBA Seguros)

Cenários UTAM da jornada de oportunidades de seguros do QZ7: 273 cenários em 16 produtos. São a base para recriar os testes nos repositórios do Itaú. O kit `utam-template` não faz parte deste pacote: ele é instalado à parte, e estes arquivos são o que o projeto acrescenta a ele.

Origem: o `.utam-kit` do repositório `itauibba` em 31/12/2026, com o kit 1.9.0. Revalidado em 01/01/2027 na sandbox de validação, montado com o kit 1.10.0: na regressão completa, os 273 cenários passaram, com a limpeza concluída em todas as execuções.

Para levar ao repositório kb do QZ7 na máquina do Itaú, use o [prompt para o Devin](#prompt-para-o-devin).

## Conteúdo

| Caminho | O que é |
|---|---|
| `cases/` | Um JSON por cenário (rota, passos e massa), os questionários (`*-intake.json`) de onde eles foram gerados, sem alias de org, e os scripts de execução (`run.sh`, `sweep.sh`, `regressao.sh`), que rodam na cópia montada com Node 24 e `jq` |
| `specs/` | Um spec por cenário, gerado a partir do caso |
| `src/` | Page Objects UTAM: `novaCotacao`, `oppClose`, `oppPath`, `vgProductDetail` |
| `pages/` | Extensões em JavaScript dos Page Objects: o combobox do flow de encerramento, os toasts do Path de fases e o modal de nova cotação |
| `fixtures/` | Fábricas de massa sintética: `product.js` (padrão) e `vg.js` (os cenários de VG que a declaram) |
| `scenarios.json` | Catálogo dos 273 cenários |
| `scenarios.generated.json` | Registro do `generate-plan` com o que cada questionário gerou. Versione junto com o catálogo |
| `COBERTURA.md` | Matriz de cobertura por produto e fase, com status, premissas e pendências |
| `piloto/config.json` | Configuração do projeto, sem dados da org |
| `piloto.local.example.json` | Modelo da configuração local: alias da org e IDs |
| `test/` | Testes da montagem, sem acesso à org |

Produtos (prefixo do ID): VG (Vida em Grupo), GAR (Garantia), FIA (Fiança locatícia), CRED (Crédito), DFI (Danos Físicos Imóveis), VI (Vida Individual), DNO (D&O), ENO (E&O), CYB (Cyber), FRA (Fraude Corporativa), RC (Responsabilidade Civil), AMB (Riscos Ambientais), PATR (Patrimonial Rural), PENR (Penhor Rural), EMP (Empresarial) e PAT (Patrimonial).

Os cenários cobrem os campos do detalhe do produto, o avanço e o bloqueio de cada fase, a criação de cotação pela tela, o encerramento como Ganha ou Perdida, as renovações e os endossos. 267 cenários criam massa sintética e 254 gravam pela tela; a limpeza apaga tudo o que a execução criou.

## Configuração local

Copie `piloto.local.example.json` para `piloto.local.json` (o `.gitignore` já o exclui) e preencha:

- `orgAlias`: o alias do Salesforce CLI da sandbox.
- `routeParams.segurosApp`: o ID de 18 caracteres do app `QZ7_IBBA_360_Seguros`. Consulte com `sf data query -q "SELECT DurableId, DeveloperName FROM AppDefinition"`.
- `routeParams.vgPmeProprio`, `vgPmeParceiros` e `vgForaPme`: IDs de oportunidades de VG que já existem na org. Seis cenários de VG abrem esses registros em vez da massa: uma VG PME com tipo Próprio (Itaú), uma VG PME com tipo Parceiros e uma VG fora de PME.

Não versione esse arquivo, nem o `utam.project.json` gerado a partir dele.

## Montar e validar com o kit

Use Node 24 a partir de 24.22.1 e o kit 1.10.0 ou posterior. As dependências do catálogo são relativas à cópia montada (`cases/`, `src/`, `pageObjects/`), como a 1.10.0 exige. Na pasta do kit, com o piloto ao lado dela:

~~~bash
npm run utam -- assemble --consumer ../utam-piloto-itauibba \
  --include cases,fixtures,pages,specs,src,scenarios.json,scenarios.generated.json \
  --config ../utam-piloto-itauibba/piloto/config.json \
  --config ../utam-piloto-itauibba/piloto.local.json \
  --dest /caminho/vazio
~~~

O `assemble` copia os arquivos do kit e os do piloto para uma pasta vazia, instala as dependências, compila os Page Objects e confere seleção, contratos e rotas dos 273 cenários sem acessar a org. Monte fora de um repositório Git e não versione a cópia. Para mudar um caso, altere o piloto e monte de novo.

A cópia começa com massa e escrita pela tela desligadas. Para executar, ligue `allowDataWrites` e `allowUiWrites` no `utam.project.json` da cópia só durante a execução e rode `npm run utam -- run --suite regression` (ou `--scenario <id>`). Acompanhe com `npm run utam -- monitor`.

Os testes deste piloto rodam na pasta dele, com `node --test test/*.test.js`. Eles usam o kit em `../utam-template`, com `npm ci` feito; `UTAM_KIT` indica outro caminho.

## Pendências

- **Personas.** Todos os cenários rodam como administrador. O kit 1.8.0 ou posterior aceita persona por Login As (`"loginAs": true`), mas o perfil IBBA tem faixas de IP de login: a persona só funciona da rede do banco. Falta um usuário de teste por mesa; hoje só há um usuário de teste, com o PSG de Especialista.
- **Anexo no endosso.** Os 16 cenários de endosso Ganha anexam um documento direto pela API, para passar com ou sem a `QZ7_EndorsementAttachmentValidation`. Na sandbox de validação, o endosso fechou como Ganha sem anexo também como Especialista; a causa provável é o toggle `qz7_attachment_validations` desligado. A regra fica fora do escopo até o negócio confirmar.
- **Seguro Patrimonial** não está na lista de produtos do item da oportunidade (`Product__c` do `OpportunityLineItem`).
- **Registros fixos de VG.** Os 6 cenários de VG que usam `routeParams` dependem de oportunidades que já existem na org. O ideal é passá-los para a massa da fábrica `vg.js`.
- **Hashes de geração dos endossos.** Os 16 cenários `*EndossoGanha` ganharam `fixtureParams.anexo` depois de gerados, e `scenarios.generated.json` guarda o hash anterior. Antes de regerar esses casos com `generate-plan --replace`, concilie o registro.
- **Cenários instáveis.** `dnoCriaCotacao`, `dnoModalOfereceItau` e `empCriaCotacao` falharam uma vez com "clique interceptado" no passo 1 em 31/12/2026 e passaram ao rodar de novo. Na regressão de 01/01/2027 passaram de primeira; vale observar se voltam a falhar.

As demais pendências por produto estão em `COBERTURA.md`.

## Prompt para o Devin

Copie o bloco abaixo e cole no Devin, na máquina do Itaú, com este pacote disponível. Troque o que está entre `<>`.

~~~text
Objetivo: agregar os testes UTAM do QZ7 (IBBA Seguros) ao repositório kb do projeto QZ7, a partir do pacote utam-piloto-itauibba em <CAMINHO_DO_PACOTE>.

Contexto:
- O pacote traz só os arquivos do projeto: cases/, specs/, src/, pages/, fixtures/, scenarios.json, scenarios.generated.json, COBERTURA.md, piloto/config.json, piloto.local.example.json e test/. São 273 cenários em 16 produtos, validados numa sandbox externa com o kit utam-template 1.10.0 (regressão completa, 273 de 273). Leia o README.md e o COBERTURA.md do pacote antes de começar.
- O kit utam-template não vem no pacote e fica num lugar diferente neste ambiente: <ONDE_ESTÁ_O_KIT, ou "localize-o e me pergunte se não encontrar">. Não copie o kit para dentro do kb e não altere os arquivos dele.

Tarefas:
1. Antes de alterar qualquer coisa, rode git status no repositório kb e preserve o que não for desta tarefa. Trabalhe numa branch nova.
2. Copie o conteúdo do pacote para <PASTA_NO_KB, por exemplo testes/utam>, mantendo a estrutura de pastas. Não traga node_modules, .utam-state, pageObjects compilados nem arquivos *.local.json.
3. Ajuste ao kit deste ambiente só o que for preciso para montar: o caminho do kit, a versão do Node (24.22.1 ou posterior) e o comando de montagem do README. Se o kit estiver numa versão anterior à 1.10.0, pare e me avise.
4. Crie piloto.local.json a partir de piloto.local.example.json, fora do controle de versão, com o orgAlias da sandbox que eu indicar (<ALIAS_DA_SANDBOX>), o ID do app QZ7_IBBA_360_Seguros e os IDs das três oportunidades de VG descritas no README. Consulte esses IDs na sandbox com o Salesforce CLI, só com leitura. Se não houver oportunidades equivalentes, me pergunte.
5. Monte uma cópia com o assemble do kit numa pasta vazia, fora de qualquer repositório Git, e rode nela, sem acessar a org: npm run compile, npm run evaluate, npm run utam -- selectors --strict e npm run utam -- check. Rode também node --test test/*.test.js na pasta do pacote, com UTAM_KIT apontando para o kit. O resultado esperado é 273 cenários selecionados, nenhum pendente e todas as verificações sem erro.
6. Me mostre o resultado antes de qualquer execução na org. Só rode cenários com a minha autorização, apenas na sandbox e nunca em produção, e ligue allowDataWrites e allowUiWrites só durante a execução. Depois de cada execução, confirme que a limpeza terminou como concluída e que não há manifestos pendentes em .utam-state/runs; se houver, use npm run utam -- cleanup --run <id>.
7. Atualize o README da pasta no kb com os caminhos e comandos deste ambiente e mantenha a seção de pendências.

Regras:
- Não versione credenciais, alias, IDs da org, estado de autenticação, cookies, HARs, evidências nem relatórios de execução (.utam-state, *.local.json, utam.project.json da cópia).
- Não faça deploy nem altere metadados ou dados da org.
- Não contorne MFA, OAuth, restrição de IP nem outras confirmações de segurança; se aparecerem, pare e me chame.
- Só faça commit, push ou PR quando eu pedir.

Ao terminar, me entregue: os arquivos adicionados ao kb, os comandos executados com o resultado de cada um, o que ficou diferente do pacote e por quê, e as pendências.
~~~
