# Cobertura UTAM (sandbox de validação). Status: OK / FALHA / PEND / BLOQ / N-A

Autorização (2026-12-30): massa sintética, avançar fase, salvar, Quote/Order/InsurancePolicy com limpeza. Sem deploy/metadado/dado real/commit. Flags ligadas só durante run.
Persona (só admin existe): PEND em todos.
Fontes: contexto/06_processos_negocio/produtos_fases_personas.md; force-app/main/default/customMetadata/QZ7_RequiredFieldsValidator.*; lwc/qz7_productDetail/fieldRules.js.

## Regras por transição (comuns)
- Proposta>Apólice: Order DataEmissaoProposta,Seguradora,EffectiveDate,EndDate,ValorPremioTotal,Taxa,FormaPagamento,Comissao,Parcelamento
- Apólice>Ganha: InsurancePolicy NumeroApolice,DataEmissaoApolice
- Renovação sem alteração: À Iniciar>Apólice exige TipoRenovacao (Garantia: OLI Modalidade,Submodalidade,PlataformaAvita,CartaNomeacao; VG: Quantidade_de_Vidas)
- Endosso: À Iniciar>Apólice exige TipoEndosso; Cotação/Proposta puladas; encerramento só Ganha

## VG — Seguro de Vida em Grupo
Roteamento: Mesa VG (Parceiros) / Especialista (Próprio); Apólice: Pós-Compra
| P | Cenário | Status |
|---|---|---|
| P0 | campos visíveis/ocultos no detalhe do produto (À Iniciar) | OK (TipoCotacao/OrigemBase, CA-01..08: 9 cenários cases/vg*) |
| P0 | À Iniciar>Cotação: bloqueio sem obrigatórios (TipoCotacao__c; OLI Quantidade_de_Vidas__c) | OK |
| P0 | À Iniciar>Cotação: avanço com obrigatórios | OK |
| P0 | Cotação>Proposta com cotação escolhida (Order Draft criada) | OK |
| P0 | Quote pela UI: criar (Nova cotação) | OK |
| P1 | Quote pela UI: marcar pronta para proposta (página da cotação) | OK |
| P0 | Proposta>Apólice: bloqueio (sem Taxa) e avanço | OK (InsurancePolicy em Rascunho conferida só em VG) |
| P0 | Apólice>Ganha (avanço e bloqueio sem Conta Bancária) | OK |
| P1 | Perdida com motivo/submotivo (a partir de À Iniciar) | OK |
| P1 | Endosso: À Iniciar>Apólice e bloqueio sem Tipo de endosso | OK (inclui encerramento Ganha) |
| P1 | Renovação: sem alteração>Apólice (+bloqueio sem Congênere); com alteração>Cotação | OK |
| P2 | persona por fase | PEND (só admin) |

## GAR — Seguro Garantia
Roteamento: Mesa Garantia; IS<1,5mi: Apólice com Especialista
| P | Cenário | Status |
|---|---|---|
| P0 | campos visíveis/ocultos no detalhe do produto (À Iniciar) | OK (contexto padrão) |
| P0 | À Iniciar>Cotação: bloqueio sem obrigatórios (OLI Modalidade,Submodalidade,PlataformaAvita,CartaNomeacao) | OK |
| P0 | À Iniciar>Cotação: avanço com obrigatórios | OK |
| P0 | Cotação>Proposta com cotação escolhida (Order Draft criada) | OK |
| P0 | Quote pela UI: criar (Nova cotação) | OK |
| P1 | Quote pela UI: marcar pronta para proposta (página da cotação) | OK |
| P0 | Proposta>Apólice: bloqueio (sem Taxa) e avanço | OK (InsurancePolicy em Rascunho conferida só em VG) |
| P0 | Apólice>Ganha (avanço e bloqueio sem Conta Bancária) | OK |
| P1 | Perdida com motivo/submotivo (a partir de À Iniciar) | OK |
| P1 | Endosso: À Iniciar>Apólice e bloqueio sem Tipo de endosso | OK (inclui encerramento Ganha) |
| P1 | Renovação: sem alteração>Apólice (+bloqueio sem Congênere); com alteração>Cotação | OK |
| P2 | persona por fase | PEND (só admin) |

## FIA — Seguro Fiança locatícia
Roteamento: Mesa Fiança; IS<1,5mi: Apólice com Especialista
| P | Cenário | Status |
|---|---|---|
| P0 | campos visíveis/ocultos no detalhe do produto (À Iniciar) | OK (contexto padrão) |
| P0 | À Iniciar>Cotação: bloqueio sem obrigatórios (-) | OK |
| P0 | À Iniciar>Cotação: avanço com obrigatórios | OK |
| P0 | Cotação>Proposta com cotação escolhida (Order Draft criada) | OK |
| P0 | Quote pela UI: criar (Nova cotação) | OK |
| P1 | Quote pela UI: marcar pronta para proposta (página da cotação) | OK |
| P0 | Proposta>Apólice: bloqueio (sem Taxa) e avanço | OK (InsurancePolicy em Rascunho conferida só em VG) |
| P0 | Apólice>Ganha (avanço e bloqueio sem Conta Bancária) | OK |
| P1 | Perdida com motivo/submotivo (a partir de À Iniciar) | OK |
| P1 | Endosso: À Iniciar>Apólice e bloqueio sem Tipo de endosso | OK (inclui encerramento Ganha) |
| P1 | Renovação: sem alteração>Apólice (+bloqueio sem Congênere); com alteração>Cotação | OK |
| P2 | persona por fase | PEND (só admin) |

## CRED — Seguro Crédito
Roteamento: Mesa Crédito (renovação: Mesa LF)
| P | Cenário | Status |
|---|---|---|
| P0 | campos visíveis/ocultos no detalhe do produto (À Iniciar) | OK (contexto padrão) |
| P0 | À Iniciar>Cotação: bloqueio sem obrigatórios (OLI FaturamentoSeguravel__c) | OK |
| P0 | À Iniciar>Cotação: avanço com obrigatórios | OK |
| P0 | Cotação>Proposta com cotação escolhida (Order Draft criada) | OK |
| P0 | Quote pela UI: criar (Nova cotação) | OK |
| P1 | Quote pela UI: marcar pronta para proposta (página da cotação) | OK |
| P0 | Proposta>Apólice: bloqueio (sem Taxa) e avanço | OK (InsurancePolicy em Rascunho conferida só em VG) |
| P0 | Apólice>Ganha (avanço e bloqueio sem Conta Bancária) | OK |
| P1 | Perdida com motivo/submotivo (a partir de À Iniciar) | OK |
| P1 | Endosso: À Iniciar>Apólice e bloqueio sem Tipo de endosso | OK (inclui encerramento Ganha) |
| P1 | Renovação: sem alteração>Apólice (+bloqueio sem Congênere); com alteração>Cotação | OK |
| P2 | persona por fase | PEND (só admin) |

## DFI — Seguro DFI - Danos Físicos Imóveis
Roteamento: Mesa Crédito
| P | Cenário | Status |
|---|---|---|
| P0 | campos visíveis/ocultos no detalhe do produto (À Iniciar) | OK (contexto padrão) |
| P0 | À Iniciar>Cotação: bloqueio sem obrigatórios (ver QZ7_DfiRequiredFieldsValidator.cls) | OK |
| P0 | À Iniciar>Cotação: avanço com obrigatórios | OK |
| P0 | Cotação>Proposta com cotação escolhida (Order Draft criada) | OK |
| P0 | Quote pela UI: criar (Nova cotação) | OK |
| P1 | Quote pela UI: marcar pronta para proposta (página da cotação) | OK |
| P0 | Proposta>Apólice: bloqueio (sem Taxa) e avanço | OK (InsurancePolicy em Rascunho conferida só em VG) |
| P0 | Apólice>Ganha (avanço e bloqueio sem Conta Bancária) | OK |
| P1 | Perdida com motivo/submotivo (a partir de À Iniciar) | OK |
| P1 | Endosso: À Iniciar>Apólice e bloqueio sem Tipo de endosso | OK (inclui encerramento Ganha) |
| P1 | Renovação sem/com alteração | N-A (não renova) |
| P2 | persona por fase | PEND (só admin) |

## VI — Seguro Vida Individual
Roteamento: Mesa VG/Especialista
| P | Cenário | Status |
|---|---|---|
| P0 | campos visíveis/ocultos no detalhe do produto (À Iniciar) | OK (contexto padrão) |
| P0 | À Iniciar>Cotação: bloqueio sem obrigatórios (TipoCotacao__c; OLI Segurado__c) | OK |
| P0 | À Iniciar>Cotação: avanço com obrigatórios | OK |
| P0 | Cotação>Proposta com cotação escolhida (Order Draft criada) | OK |
| P0 | Quote pela UI: criar (Nova cotação) | OK |
| P1 | Quote pela UI: marcar pronta para proposta (página da cotação) | OK |
| P0 | Proposta>Apólice: bloqueio (sem Taxa) e avanço | OK (InsurancePolicy em Rascunho conferida só em VG) |
| P0 | Apólice>Ganha (avanço e bloqueio sem Conta Bancária) | OK |
| P1 | Perdida com motivo/submotivo (a partir de À Iniciar) | OK |
| P1 | Endosso: À Iniciar>Apólice e bloqueio sem Tipo de endosso | OK (inclui encerramento Ganha) |
| P1 | Renovação sem/com alteração | N-A (não renova) |
| P2 | persona por fase | PEND (só admin) |

## D&O — Seguro D&O
Roteamento: Mesa LF
| P | Cenário | Status |
|---|---|---|
| P0 | campos visíveis/ocultos no detalhe do produto (À Iniciar) | OK (contexto padrão) |
| P0 | À Iniciar>Cotação: bloqueio sem obrigatórios (-) | N-A (sem obrigatório no CMDT/validator) |
| P0 | À Iniciar>Cotação: avanço com obrigatórios | OK |
| P0 | Cotação>Proposta com cotação escolhida (Order Draft criada) | OK |
| P0 | Quote pela UI: criar (Nova cotação) | OK |
| P1 | Quote pela UI: marcar pronta para proposta (página da cotação) | OK |
| P0 | Proposta>Apólice: bloqueio (sem Taxa) e avanço | OK (InsurancePolicy em Rascunho conferida só em VG) |
| P0 | Apólice>Ganha (avanço e bloqueio sem Conta Bancária) | OK |
| P1 | Perdida com motivo/submotivo (a partir de À Iniciar) | OK |
| P1 | Endosso: À Iniciar>Apólice e bloqueio sem Tipo de endosso | OK (inclui encerramento Ganha) |
| P1 | Renovação: sem alteração>Apólice (+bloqueio sem Congênere); com alteração>Cotação | OK |
| P2 | persona por fase | PEND (só admin) |

## E&O — Seguro E&O
Roteamento: Mesa LF
| P | Cenário | Status |
|---|---|---|
| P0 | campos visíveis/ocultos no detalhe do produto (À Iniciar) | OK (contexto padrão) |
| P0 | À Iniciar>Cotação: bloqueio sem obrigatórios (-) | N-A (sem obrigatório no CMDT/validator) |
| P0 | À Iniciar>Cotação: avanço com obrigatórios | OK |
| P0 | Cotação>Proposta com cotação escolhida (Order Draft criada) | OK |
| P0 | Quote pela UI: criar (Nova cotação) | OK |
| P1 | Quote pela UI: marcar pronta para proposta (página da cotação) | OK |
| P0 | Proposta>Apólice: bloqueio (sem Taxa) e avanço | OK (InsurancePolicy em Rascunho conferida só em VG) |
| P0 | Apólice>Ganha (avanço e bloqueio sem Conta Bancária) | OK |
| P1 | Perdida com motivo/submotivo (a partir de À Iniciar) | OK |
| P1 | Endosso: À Iniciar>Apólice e bloqueio sem Tipo de endosso | OK (inclui encerramento Ganha) |
| P1 | Renovação: sem alteração>Apólice (+bloqueio sem Congênere); com alteração>Cotação | OK |
| P2 | persona por fase | PEND (só admin) |

## CYB — Seguro Cyber
Roteamento: Mesa LF
| P | Cenário | Status |
|---|---|---|
| P0 | campos visíveis/ocultos no detalhe do produto (À Iniciar) | OK (contexto padrão) |
| P0 | À Iniciar>Cotação: bloqueio sem obrigatórios (-) | N-A (sem obrigatório no CMDT/validator) |
| P0 | À Iniciar>Cotação: avanço com obrigatórios | OK |
| P0 | Cotação>Proposta com cotação escolhida (Order Draft criada) | OK |
| P0 | Quote pela UI: criar (Nova cotação) | OK |
| P1 | Quote pela UI: marcar pronta para proposta (página da cotação) | OK |
| P0 | Proposta>Apólice: bloqueio (sem Taxa) e avanço | OK (InsurancePolicy em Rascunho conferida só em VG) |
| P0 | Apólice>Ganha (avanço e bloqueio sem Conta Bancária) | OK |
| P1 | Perdida com motivo/submotivo (a partir de À Iniciar) | OK |
| P1 | Endosso: À Iniciar>Apólice e bloqueio sem Tipo de endosso | OK (inclui encerramento Ganha) |
| P1 | Renovação: sem alteração>Apólice (+bloqueio sem Congênere); com alteração>Cotação | OK |
| P2 | persona por fase | PEND (só admin) |

## FRA — Seguro Fraude Corporativa
Roteamento: Mesa LF
| P | Cenário | Status |
|---|---|---|
| P0 | campos visíveis/ocultos no detalhe do produto (À Iniciar) | OK (contexto padrão) |
| P0 | À Iniciar>Cotação: bloqueio sem obrigatórios (-) | N-A (sem obrigatório no CMDT/validator) |
| P0 | À Iniciar>Cotação: avanço com obrigatórios | OK |
| P0 | Cotação>Proposta com cotação escolhida (Order Draft criada) | OK |
| P0 | Quote pela UI: criar (Nova cotação) | OK |
| P1 | Quote pela UI: marcar pronta para proposta (página da cotação) | OK |
| P0 | Proposta>Apólice: bloqueio (sem Taxa) e avanço | OK (InsurancePolicy em Rascunho conferida só em VG) |
| P0 | Apólice>Ganha (avanço e bloqueio sem Conta Bancária) | OK |
| P1 | Perdida com motivo/submotivo (a partir de À Iniciar) | OK |
| P1 | Endosso: À Iniciar>Apólice e bloqueio sem Tipo de endosso | OK (inclui encerramento Ganha) |
| P1 | Renovação: sem alteração>Apólice (+bloqueio sem Congênere); com alteração>Cotação | OK |
| P2 | persona por fase | PEND (só admin) |

## RC — Seguro Responsabilidade Civil
Roteamento: Mesa LF
| P | Cenário | Status |
|---|---|---|
| P0 | campos visíveis/ocultos no detalhe do produto (À Iniciar) | OK (contexto padrão) |
| P0 | À Iniciar>Cotação: bloqueio sem obrigatórios (-) | N-A (sem obrigatório no CMDT/validator) |
| P0 | À Iniciar>Cotação: avanço com obrigatórios | OK |
| P0 | Cotação>Proposta com cotação escolhida (Order Draft criada) | OK |
| P0 | Quote pela UI: criar (Nova cotação) | OK |
| P1 | Quote pela UI: marcar pronta para proposta (página da cotação) | OK |
| P0 | Proposta>Apólice: bloqueio (sem Taxa) e avanço | OK (InsurancePolicy em Rascunho conferida só em VG) |
| P0 | Apólice>Ganha (avanço e bloqueio sem Conta Bancária) | OK |
| P1 | Perdida com motivo/submotivo (a partir de À Iniciar) | OK |
| P1 | Endosso: À Iniciar>Apólice e bloqueio sem Tipo de endosso | OK (inclui encerramento Ganha) |
| P1 | Renovação: sem alteração>Apólice (+bloqueio sem Congênere); com alteração>Cotação | OK |
| P2 | persona por fase | PEND (só admin) |

## AMB — Seguro Riscos Ambientais
Roteamento: Mesa LF
| P | Cenário | Status |
|---|---|---|
| P0 | campos visíveis/ocultos no detalhe do produto (À Iniciar) | OK (contexto padrão) |
| P0 | À Iniciar>Cotação: bloqueio sem obrigatórios (-) | N-A (sem obrigatório no CMDT/validator) |
| P0 | À Iniciar>Cotação: avanço com obrigatórios | OK |
| P0 | Cotação>Proposta com cotação escolhida (Order Draft criada) | OK |
| P0 | Quote pela UI: criar (Nova cotação) | OK |
| P1 | Quote pela UI: marcar pronta para proposta (página da cotação) | OK |
| P0 | Proposta>Apólice: bloqueio (sem Taxa) e avanço | OK (InsurancePolicy em Rascunho conferida só em VG) |
| P0 | Apólice>Ganha (avanço e bloqueio sem Conta Bancária) | OK |
| P1 | Perdida com motivo/submotivo (a partir de À Iniciar) | OK |
| P1 | Endosso: À Iniciar>Apólice e bloqueio sem Tipo de endosso | OK (inclui encerramento Ganha) |
| P1 | Renovação: sem alteração>Apólice (+bloqueio sem Congênere); com alteração>Cotação | OK |
| P2 | persona por fase | PEND (só admin) |

## PATR — Seguro Patrimonial Rural
Roteamento: Mesa Rurais (muted)
| P | Cenário | Status |
|---|---|---|
| P0 | campos visíveis/ocultos no detalhe do produto (À Iniciar) | OK (contexto padrão) |
| P0 | À Iniciar>Cotação: bloqueio sem obrigatórios (-) | OK |
| P0 | À Iniciar>Cotação: avanço com obrigatórios | OK |
| P0 | Cotação>Proposta com cotação escolhida (Order Draft criada) | OK |
| P0 | Quote pela UI: criar (Nova cotação) | OK |
| P1 | Quote pela UI: marcar pronta para proposta (página da cotação) | OK |
| P0 | Proposta>Apólice: bloqueio (sem Taxa) e avanço | OK (InsurancePolicy em Rascunho conferida só em VG) |
| P0 | Apólice>Ganha (avanço e bloqueio sem Conta Bancária) | OK |
| P1 | Perdida com motivo/submotivo (a partir de À Iniciar) | OK |
| P1 | Endosso: À Iniciar>Apólice e bloqueio sem Tipo de endosso | OK (inclui encerramento Ganha) |
| P1 | Renovação: sem alteração>Apólice (+bloqueio sem Congênere); com alteração>Cotação | OK |
| P2 | persona por fase | PEND (só admin) |

## PENR — Seguro Penhor Rural
Roteamento: Mesa Rurais (muted)
| P | Cenário | Status |
|---|---|---|
| P0 | campos visíveis/ocultos no detalhe do produto (À Iniciar) | OK (contexto padrão) |
| P0 | À Iniciar>Cotação: bloqueio sem obrigatórios (-) | OK |
| P0 | À Iniciar>Cotação: avanço com obrigatórios | OK |
| P0 | Cotação>Proposta com cotação escolhida (Order Draft criada) | OK |
| P0 | Quote pela UI: criar (Nova cotação) | OK |
| P1 | Quote pela UI: marcar pronta para proposta (página da cotação) | OK |
| P0 | Proposta>Apólice: bloqueio (sem Taxa) e avanço | OK (InsurancePolicy em Rascunho conferida só em VG) |
| P0 | Apólice>Ganha (avanço e bloqueio sem Conta Bancária) | OK |
| P1 | Perdida com motivo/submotivo (a partir de À Iniciar) | OK |
| P1 | Endosso: À Iniciar>Apólice e bloqueio sem Tipo de endosso | OK (inclui encerramento Ganha) |
| P1 | Renovação: sem alteração>Apólice (+bloqueio sem Congênere); com alteração>Cotação | OK |
| P2 | persona por fase | PEND (só admin) |

## EMP — Seguro Empresarial
Roteamento: fora da matriz de persona
| P | Cenário | Status |
|---|---|---|
| P0 | campos visíveis/ocultos no detalhe do produto (À Iniciar) | OK (contexto padrão) |
| P0 | À Iniciar>Cotação: bloqueio sem obrigatórios (-) | N-A (sem obrigatório no CMDT/validator) |
| P0 | À Iniciar>Cotação: avanço com obrigatórios | OK |
| P0 | Cotação>Proposta com cotação escolhida (Order Draft criada) | OK |
| P0 | Quote pela UI: criar (Nova cotação) | OK |
| P1 | Quote pela UI: marcar pronta para proposta (página da cotação) | OK |
| P0 | Proposta>Apólice: bloqueio (sem Taxa) e avanço | OK (InsurancePolicy em Rascunho conferida só em VG) |
| P0 | Apólice>Ganha (avanço e bloqueio sem Conta Bancária) | OK |
| P1 | Perdida com motivo/submotivo (a partir de À Iniciar) | OK |
| P1 | Endosso: À Iniciar>Apólice e bloqueio sem Tipo de endosso | OK (inclui encerramento Ganha) |
| P1 | Renovação: sem alteração>Apólice (+bloqueio sem Congênere); com alteração>Cotação | OK |
| P2 | persona por fase | PEND (só admin) |

## PAT — Seguro Patrimonial
Roteamento: fora da matriz de persona
| P | Cenário | Status |
|---|---|---|
| P0 | campos visíveis/ocultos no detalhe do produto (À Iniciar) | OK (contexto padrão) |
| P0 | À Iniciar>Cotação: bloqueio sem obrigatórios (-) | N-A (sem obrigatório no CMDT/validator) |
| P0 | À Iniciar>Cotação: avanço com obrigatórios | OK |
| P0 | Cotação>Proposta com cotação escolhida (Order Draft criada) | OK |
| P0 | Quote pela UI: criar (Nova cotação) | OK |
| P1 | Quote pela UI: marcar pronta para proposta (página da cotação) | OK |
| P0 | Proposta>Apólice: bloqueio (sem Taxa) e avanço | OK (InsurancePolicy em Rascunho conferida só em VG) |
| P0 | Apólice>Ganha (avanço e bloqueio sem Conta Bancária) | OK |
| P1 | Perdida com motivo/submotivo (a partir de À Iniciar) | OK |
| P1 | Endosso: À Iniciar>Apólice e bloqueio sem Tipo de endosso | OK (inclui encerramento Ganha) |
| P1 | Renovação: sem alteração>Apólice (+bloqueio sem Congênere); com alteração>Cotação | OK |
| P2 | persona por fase | PEND (só admin) |

## Premissas
- Obrigatórios além do CMDT (descobertos no run): Fiança exige >=1 cobertura com valor (QZ7_CoberturaSeguro__c); Rurais exigem ObjetoSeguro e NumeroBens.
- Seguro Patrimonial não está na picklist restrita OLI.Product__c (massa usa Product__c nulo). Achado para Davi avaliar.
- "Seguros Vida Individual" (duplicado do VI) não testado em separado.
- Avanço para Cotação chama PLD real da sandbox com AccountNumber sintético.
- Regras de transição vêm do CMDT/código, sem aceite de negócio: usadas como esperado por delegação (2026-12-30).
- Scripts: cases/gen.py (intake por produto), cases/run.sh, fixtures/product.js, src/oppPath.utam.json.
- Tipo de Cotação fora de PME: LWC oculta; o campo da flexipage (seção Informações da Oportunidade) é exibido por produto, sem olhar modalidade. Tratado como configuração atual, não como falha (Davi não sabe a regra).

## Resultados
- 2026-12-30 À Iniciar>Cotação: 16 avanços + 8 bloqueios OK (um run por cenário; .utam-state/evidence/<run>). Reexecutar: bash cases/sweep.sh product <ids>.
- Próximo: Cotação>Proposta (Quote aceita gera Order: investigar QZ7_QuoteButtonConfig / botão de cotação).
- 2026-12-30 Cotação>Proposta: 16/16 OK (massa já em Cotação com Quote ProntoParaProposta=true; Quote criada por API).
- 2026-12-30 Proposta>Apólice 16/16 avanço e 16/16 bloqueio com texto; 8 bloqueios de Cotação repetidos com texto. D&O teve 1 flake ("Elemento ausente" no click).
- CORREÇÃO: SourceOpportunityId é preenchido pelo código; aparecia nulo só porque a limpeza apagou a Opportunity (não é achado). Name da apólice vem de Order.Name (Order sem nome falha com "Required fields are missing: [Name]").
- Próximo: Apólice>Ganha (flow QZ7_Close_Opportunity) e Perdida; depois Nova cotação pela UI, endosso, renovação.
- 2026-12-30 Apólice>Ganha 16/16 avanço + 16/16 bloqueio. VG tem tela extra de boas-vindas (só marca Boas_Vindas_Enviado__c; sem envio de e-mail no código). pages/oppClose.js trata select do flow.
- 2026-12-30 Perdida 16/16 (bloqueio sem motivo não testado: admin contorna a VR).
- 2026-12-31 Endosso 16/16 (+16 bloqueios); renovação 14/14 sem alteração (+14 bloqueios) e 14/14 com alteração. pages/oppPath.js grava toasts no clique.
- 2026-12-31 Campos do detalhe: 16/16 (cases/gen-fields.mjs; esperado = fieldRules.js, só contexto padrão: sem quoteType/modalidade/congênere/subestipulante). Cada um dos 14 campos é visível em ao menos um produto (controle positivo).
- 2026-12-31 Cotação criada pela tela 16/16 (VG: Próprio direto+botão desativado; Parceiros sem Itaú no modal; DFI sem modal).
- 2026-12-31 Encerramento de endosso Ganha 16/16 (select FinalizarEndorsement; sem boas-vindas).
- 2026-12-31 Encerramento de endosso Ganha 16/16 com anexo criado por API na massa (`anexo: true`), para passar com ou sem a QZ7_EndorsementAttachmentValidation; a regra do anexo fica fora do escopo por ora.

## Pendências
- Persona por fase: o kit 1.8.0 aceita persona por Login As (`"loginAs": true`), mas o perfil IBBA tem faixas de IP de login; fora da rede do banco a org recusa a sessão da persona. Rodar no notebook do banco. Usuários de teste: Teste Seguros (Especialista); mesas sem usuário de teste.
- Bloqueio "endosso Ganha sem anexo" não testável como admin: o usuário da sessão tem o permission set QZ7_PowerUser, que ignora a QZ7_EndorsementAttachmentValidation. Vale também para outros gates que liberam PowerUser. Em 2026-12-31, como Teste Seguros (sem PowerUser, IP liberado temporariamente), o endosso VG também fechou Ganha com 0 documentos: causa provável é o toggle `qz7_attachment_validations` (Feature Manager) desligado na sandbox de validação; confirmar com o negócio antes de criar o cenário.
- Upload pela tela só até o botão Concluir: concluir envia o arquivo ao DI4 (sistema externo, via Named Credential), que a limpeza do UTAM não apaga. Cancelamento com anexo testado com arquivo criado por API (ContentDocument limpo).
- Perdida só a partir de À Iniciar e um motivo (Timing); bloqueio sem motivo não testado.
- Campos do detalhe só no contexto padrão.
- InsurancePolicy criada pelo avanço conferida só em VG.

## Registro 2
- Marcar pronta pela tela 16/16 (registro conferido também por SOQL).
- Cancelamento de Apólice (D&O): encerra com e sem anexo (regra: cancelamento é isento); apólice vai para Cancelada.
- 2026-12-31 Regressão completa: 273/273 passed, por componente (cancelamento 3, marcar pronta 16, nova cotação 19, campos 16, detalhe VG 9, path 210). O 1º run do path caiu por disco cheio (não conta) e foi repetido inteiro: run 44edb4e1a953b7a202c9036b, 210/210, limpeza completed. Massa órfã do run caído (80b04018f18535b87dac4b1e) removida com `utam-kit cleanup --run`. Resíduo 0 (Account, Opportunity, Quote, Order, InsurancePolicy, ContentDocument); flags false. Persona segue pendente.
- 2027-01-01 Regressão completa com o kit 1.10.0 (cópia montada): 273/273 passed na primeira execução; cancelamento 3, marcar pronta 16, nova cotação 19, campos 16, detalhe VG 9, path 210; limpeza completed em todas.
