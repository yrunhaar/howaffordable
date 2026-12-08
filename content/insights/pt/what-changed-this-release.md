---
slug: what-changed-this-release
title: "O que mudou nos dados de preços mais recentes: a primeira edição"
description: "A nossa edição de 8 de dezembro de 2026 acrescentou 27 conjuntos de dados e reviu um, sem valores alterados. O que entrou, que país falta e como funcionarão as futuras notas de edição."
---

# O que mudou nos dados de preços mais recentes: a primeira edição

**In short:** a edição de 8 de dezembro de 2026 é a nossa primeira. O seu registo de alterações tem **28 entradas**: **27 adições** e **1 revisão**,
e **0 valores alterados**, porque não havia nada anterior com que comparar. Este artigo lista o que entrou. Nos meses seguintes,
indicará o que mudou.

## Como funciona uma nota de edição
Sempre que uma fonte de dados é atualizada, comparamos o novo ficheiro com o instantâneo anterior e escrevemos uma linha num registo de alterações:
o conjunto de dados, a data, a edição (o período que os dados abrangem), o número de linhas e se foi *adicionado*, *revisto*
ou *inalterado*. Uma *revisão* significa que a fonte voltou a publicar dados de períodos que já tínhamos; a contagem de *alterações* é o número de valores que
diferiram. O registo é público: veja [o nosso registo de alterações](/changelog).

Isto importa porque as estatísticas oficiais são revistas. Um índice de preços da habitação ou uma estimativa de rendimento pode mudar depois da
primeira publicação. Se um número neste site mudar, deve poder ver porquê.

## O que entrou a 8 de dezembro de 2026
| Grupo | Entradas | Conjuntos de dados (edição) |
|---|---|---|
| Níveis de preços da habitação | 13 | EUA (3.º trim. 2026), Reino Unido (set. 2026), Irlanda (set. 2026), Países Baixos (out. 2026; mais um início de série em 1995-01), Suécia (nov. 2026), Austrália (3.º trim. 2026), Bélgica (2.º trim. 2026), Finlândia (out. 2026), Portugal (2.º trim. 2026), Noruega (2024), França (2021 a 2025), Dinamarca (set. 2025) |
| Taxas do crédito à habitação | 7 | EUA (3 dez. 2026), Reino Unido (nov. 2026), área do euro via BCE (7 linhas, out. 2026), Suécia, Noruega, Austrália, Dinamarca (out. 2026) |
| Rendimentos | 5 | EUA (2025), Eurostat (2025; 9 e 3 linhas), distribuição do rendimento da OCDE (2023; 2 linhas), índice de preços dos salários da Austrália (11 linhas) |
| Índices de preços da habitação | 3 | OCDE: duas adições (1 939 linhas cada) e uma revisão (2 103 linhas) |

*Fonte: registo de alterações da howaffordable, 8 dez. 2026 (data/changes.jsonl).*

Alguns pontos a notar:

- **Idades diferentes.** O nível da Noruega é um valor de 2024 e o da França abrange vendas de 2021 a 2025, enquanto o nível dos EUA é do 3.º trimestre de 2026.
  Mostramos a edição junto a cada número; quando um nível é mais antigo, uma projeção com um índice leva-o a uma data comparável.
- **Os rendimentos atrasam-se.** A maioria dos rendimentos é de 2025, e o do Reino Unido é de 2023 (OCDE). Os rendimentos são publicados mais tarde do que os preços.
- **Uma revisão.** O ficheiro do índice de preços da habitação da OCDE foi carregado duas vezes e depois revisto, passando de 1 939 para 2 103 linhas. O
  registo conta 0 valores alterados, pelo que nenhum valor existente foi modificado pela revisão.

## O que falta
O Luxemburgo está listado como pendente, faltando o nível de preços, pelo que não o publicamos. Preferimos
deixar um país de fora a fazer uma estimativa. A lista de pendentes faz parte do ficheiro de dados e é mostrada na [página de dados](/data).

## Porque «0 alterações» é a resposta certa hoje
Zero valores alterados não é sinal de dados estáveis; é sinal de um primeiro carregamento. Na próxima edição, espere entradas como:

- um novo trimestre para os preços dos EUA, do Reino Unido, da Austrália, da Bélgica ou de Portugal;
- uma nova taxa mensal para cada um dos 12 países, que permitirá ao [artigo sobre taxas](/insights/rates-this-month) indicar uma variação mês a mês;
- revisões de períodos passados, com o número de valores que diferem.

Comunicaremos os números tal como são, incluindo quando nada se moveu.

## Como ler a edição (vintage)
Uma *edição* (vintage) é o período que um conjunto de dados abrange, não o dia em que o descarregámos. Todas as 28 entradas têm a mesma data de edição, 8 de dezembro de 2026, mas as suas edições vão de 1995 (o início da série de preços dos Países Baixos) a 3 de dezembro de 2026 (a taxa mais recente do crédito à habitação nos EUA). Quando dois números numa página têm edições diferentes, a página di-lo. Quando a diferença é grande, como no nível da Noruega de 2024, di-lo também e mostramos como o valor foi atualizado.

## O que isto significa para si
Se usa a calculadora ou guardou um resultado, a data e a edição impressas com ele indicam de que
edição provém. Um valor que guardou em dezembro de 2026 não está errado em janeiro de 2027 por causa deste processo; está datado.

## FAQ
**Onde posso ver o registo em bruto?** No [registo de alterações](/changelog) e nos ficheiros de dados abertos na [página de dados](/data).

**Corrigem erros?** Sim. Uma correção aparece como revisão no registo, com o número de valores alterados.

**Porque são algumas fontes mais antigas do que outras?** Os institutos de estatística publicam segundo os seus próprios calendários.

## Sources
1. Statistics Netherlands (CBS), https://opendata.cbs.nl/ (acedido em 8 dez. 2026).
2. Eurostat, Mean and median income (ilc_di03), https://ec.europa.eu/eurostat/databrowser/view/ilc_di03 (acedido em 8 dez. 2026).
3. OECD Data Explorer, https://data-explorer.oecd.org/ (acedido em 8 dez. 2026).
4. European Central Bank, MFI interest rate statistics, https://data.ecb.europa.eu/data/datasets/MIR (acedido em 8 dez. 2026).
5. Australian Bureau of Statistics, Wage Price Index, https://www.abs.gov.au/statistics/economy/price-indexes-and-inflation/wage-price-index-australia (acedido em 8 dez. 2026).
6. Bank of England, Interactive Database, https://www.bankofengland.co.uk/boeapps/database/ (acedido em 8 dez. 2026).
7. HM Land Registry, UK House Price Index, https://landregistry.data.gov.uk/app/ukhpi (acedido em 8 dez. 2026).
