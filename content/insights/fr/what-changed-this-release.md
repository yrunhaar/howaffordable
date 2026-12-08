---
slug: what-changed-this-release
title: "Ce qui a changé dans les dernières données de prix : la première version"
description: "La version du 8 décembre 2026 a ajouté 27 jeux de données et en a révisé un, sans valeur modifiée. Ce qui a été intégré, quel pays manque, et la suite."
---

# Ce qui a changé dans les dernières données de prix : la première version

**In short:** la version du 8 décembre 2026 est la première. Son journal des modifications comporte **28 entrées** : **27 ajouts** et **1 révision**, et **0 valeur modifiée**, faute de point de comparaison antérieur. Cet article énumère ce qui a été intégré. Les mois suivants, il indiquera ce qui a bougé.

## Comment fonctionne une note de version
Chaque fois qu'une source de données est actualisée, nous comparons le nouveau fichier à l'instantané précédent et écrivons une ligne dans un journal des modifications : le jeu de données, la date, le millésime (la période couverte par les données), le nombre de lignes, et s'il a été *ajouté*, *révisé* ou *inchangé*. Une *révision* signifie que la source a republié des données pour des périodes que nous détenions déjà ; le nombre de *modifications* indique combien de valeurs différaient. Le journal est public : voir [notre journal des modifications](/changelog).

C'est important, car les statistiques officielles sont révisées. Un indice des prix des logements ou une estimation de revenu peut bouger après sa première publication. Si un chiffre de ce site change, vous devez pouvoir voir pourquoi.

## Ce qui a été intégré le 8 décembre 2026
| Groupe | Entrées | Jeux de données (millésime) |
|---|---|---|
| Niveaux de prix des logements | 13 | États-Unis (T3 2026), Royaume-Uni (sept. 2026), Irlande (sept. 2026), Pays-Bas (oct. 2026 ; plus un début de série en 1995-01), Suède (nov. 2026), Australie (T3 2026), Belgique (T2 2026), Finlande (oct. 2026), Portugal (T2 2026), Norvège (2024), France (2021 à 2025), Danemark (sept. 2025) |
| Taux hypothécaires | 7 | États-Unis (3 déc. 2026), Royaume-Uni (nov. 2026), zone euro via la BCE (7 lignes, oct. 2026), Suède, Norvège, Australie, Danemark (oct. 2026) |
| Revenus | 5 | États-Unis (2025), Eurostat (2025 ; 9 et 3 lignes), distribution des revenus de l'OCDE (2023 ; 2 lignes), indice des salaires de l'Australie (11 lignes) |
| Indices des prix des logements | 3 | OCDE : deux ajouts (1 939 lignes chacun) et une révision (2 103 lignes) |

*Source : journal des modifications de howaffordable, 8 déc. 2026 (data/changes.jsonl).*

Plusieurs points à noter :

- **Des âges différents.** Le niveau de la Norvège est une valeur de 2024 et celui de la France couvre des ventes de 2021 à 2025, tandis que le niveau des États-Unis correspond au T3 2026. Nous indiquons le millésime à côté de chaque chiffre ; lorsqu'un niveau est plus ancien, une projection à l'aide d'un indice le ramène à une date comparable.
- **Les revenus sont en retard.** La plupart des revenus concernent 2025, et celui du Royaume-Uni 2023 (OCDE). Les revenus sont publiés plus tard que les prix.
- **Une révision.** Le fichier de l'indice des prix des logements de l'OCDE a été chargé deux fois puis révisé, passant de 1 939 à 2 103 lignes. Le journal compte 0 valeur modifiée : aucune valeur existante n'a donc été altérée par la révision.

## Ce qui manque
Le Luxembourg figure comme en attente, le niveau de prix étant l'élément manquant ; nous ne le publions donc pas. Nous préférons laisser un pays de côté plutôt que l'estimer. La liste des pays en attente fait partie du fichier de données et s'affiche sur la [page des données](/data).

## Pourquoi « 0 modification » est la bonne réponse aujourd'hui
Zéro valeur modifiée n'est pas le signe de données stables ; c'est le signe d'un premier chargement. Dans la prochaine version, attendez-vous à des entrées telles que :

- un nouveau trimestre pour les prix aux États-Unis, au Royaume-Uni, en Australie, en Belgique ou au Portugal ;
- un nouveau taux mensuel pour chacun des 12 pays, ce qui permettra à [l'article sur les taux](/insights/rates-this-month) d'indiquer une variation d'un mois à l'autre ;
- des révisions de périodes passées, avec le nombre de valeurs qui diffèrent.

Nous rapporterons les chiffres tels qu'ils sont, y compris lorsque rien n'a bougé.

## Comment lire le millésime
Un *millésime* est la période couverte par un jeu de données, non le jour où nous l'avons téléchargé. Les 28 entrées portent la même date de version, le 8 décembre 2026, mais leurs millésimes vont de 1995 (le début de la série de prix néerlandaise) au 3 décembre 2026 (le dernier taux hypothécaire américain). Lorsque deux chiffres d'une page ont des millésimes différents, la page le dit. Lorsque l'écart est grand, comme pour le niveau de 2024 de la Norvège, nous le disons aussi et montrons comment le chiffre a été ramené à une date récente.

## Ce que cela signifie pour vous
Si vous utilisez le calculateur ou avez enregistré un résultat, la date et le millésime imprimés avec lui indiquent de quelle version il provient. Un chiffre enregistré en décembre 2026 n'est pas faux en janvier 2027 à cause de ce processus ; il est daté.

## FAQ
**Où puis-je voir le journal brut ?** Dans le [journal des modifications](/changelog) et dans les fichiers de données ouverts de la [page des données](/data).

**Corrigez-vous les erreurs ?** Oui. Une correction apparaît comme une révision dans le journal, avec le nombre de valeurs modifiées.

**Pourquoi certaines sources sont-elles plus anciennes que d'autres ?** Les instituts de statistique publient selon leur propre calendrier.

## Sources
1. Statistics Netherlands (CBS), https://opendata.cbs.nl/ (consulté le 8 déc. 2026).
2. Eurostat, Mean and median income (ilc_di03), https://ec.europa.eu/eurostat/databrowser/view/ilc_di03 (consulté le 8 déc. 2026).
3. OECD Data Explorer, https://data-explorer.oecd.org/ (consulté le 8 déc. 2026).
4. European Central Bank, MFI interest rate statistics, https://data.ecb.europa.eu/data/datasets/MIR (consulté le 8 déc. 2026).
5. Australian Bureau of Statistics, Wage Price Index, https://www.abs.gov.au/statistics/economy/price-indexes-and-inflation/wage-price-index-australia (consulté le 8 déc. 2026).
6. Bank of England, Interactive Database, https://www.bankofengland.co.uk/boeapps/database/ (consulté le 8 déc. 2026).
7. HM Land Registry, UK House Price Index, https://landregistry.data.gov.uk/app/ukhpi (consulté le 8 déc. 2026).
