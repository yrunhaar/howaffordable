---
slug: what-changed-this-release
title: "Che cosa è cambiato negli ultimi dati sui prezzi: il primo aggiornamento"
description: "L'aggiornamento dell'8 dicembre 2026 ha aggiunto 27 dataset e ne ha rivisto uno, senza valori modificati. Che cosa è entrato e cosa manca."
---

# Che cosa è cambiato negli ultimi dati sui prezzi: il primo aggiornamento

**In short:** l'aggiornamento dell'8 dicembre 2026 è il nostro primo. Il suo registro delle modifiche ha **28 voci**: **27 aggiunte** e **1 revisione**,
e **0 valori modificati**, perché non c'era nulla di precedente con cui confrontare. Questo articolo elenca che cosa è entrato. Nei mesi successivi
riporterà che cosa si è mosso.

## Come funziona una nota di aggiornamento
Ogni volta che una fonte di dati viene aggiornata, confrontiamo il nuovo file con l'istantanea precedente e scriviamo una riga nel registro delle modifiche:
il dataset, la data, l'edizione (il periodo coperto dai dati), il numero di righe e se è stato *aggiunto*, *rivisto*
o *invariato*. Una *revisione* significa che la fonte ha ripubblicato dati per periodi che già avevamo; il conteggio delle *modifiche* è il numero di valori
che differivano. Il registro è pubblico: vedi [il nostro registro delle modifiche](/changelog).

Conta perché le statistiche ufficiali vengono riviste. Un indice dei prezzi delle case o una stima del reddito può cambiare dopo
la prima pubblicazione. Se un numero di questo sito cambia, dovresti poterne vedere il motivo.

## Che cosa è entrato l'8 dicembre 2026
| Gruppo | Voci | Dataset (edizione) |
|---|---|---|
| Livelli dei prezzi delle case | 13 | Stati Uniti (T3 2026), Regno Unito (set 2026), Irlanda (set 2026), Paesi Bassi (ott 2026; più l'avvio della serie 1995-01), Svezia (nov 2026), Australia (T3 2026), Belgio (T2 2026), Finlandia (ott 2026), Portogallo (T2 2026), Norvegia (2024), Francia (2021-2025), Danimarca (set 2025) |
| Tassi sui mutui | 7 | Stati Uniti (3 dic 2026), Regno Unito (nov 2026), area euro tramite BCE (7 righe, ott 2026), Svezia, Norvegia, Australia, Danimarca (ott 2026) |
| Redditi | 5 | Stati Uniti (2025), Eurostat (2025; 9 e 3 righe), distribuzione del reddito OCSE (2023; 2 righe), indice dei salari dell'Australia (11 righe) |
| Indici dei prezzi delle case | 3 | OCSE: due aggiunte (1.939 righe ciascuna) e una revisione (2.103 righe) |

*Fonte: registro delle modifiche di howaffordable, 8 dic 2026 (data/changes.jsonl).*

Alcune cose da notare:

- **Età miste.** Il livello della Norvegia è un valore del 2024 e quello della Francia copre le vendite dal 2021 al 2025, mentre quello degli Stati Uniti è per il T3 2026.
  Mostriamo l'edizione accanto a ogni numero; dove un livello è più vecchio, un aggiornamento tramite un indice lo porta a una data comparabile.
- **I redditi sono in ritardo.** La maggior parte dei redditi è del 2025, e quello del Regno Unito è del 2023 (OCSE). I redditi vengono pubblicati più tardi dei prezzi.
- **Una revisione.** Il file dell'indice dei prezzi delle case dell'OCSE è stato caricato due volte e poi rivisto, passando da 1.939 a 2.103 righe. Il
  registro conta 0 valori modificati, quindi nessun valore esistente è stato alterato dalla revisione.

## Che cosa manca
Il Lussemburgo è indicato come in sospeso, con il livello dei prezzi come elemento mancante, quindi non lo pubblichiamo. Preferiamo
lasciare fuori un paese piuttosto che stimarlo. L'elenco dei paesi in sospeso fa parte del file di dati ed è mostrato nella [pagina dei dati](/data).

## Perché «0 modifiche» è la risposta giusta oggi
Zero valori modificati non è segno di dati stabili; è segno di un primo caricamento. Nel prossimo aggiornamento aspettati voci come:

- un nuovo trimestre per i prezzi di Stati Uniti, Regno Unito, Australia, Belgio o Portogallo;
- un nuovo tasso mensile per ciascuno dei 12 paesi, che permetterà all'[articolo sui tassi](/insights/rates-this-month) di riportare una variazione rispetto al mese precedente;
- revisioni di periodi passati, con il conteggio dei valori che differiscono.

Riporteremo i numeri così come sono, anche quando nulla si è mosso.

## Come leggere l'edizione
Un'*edizione* (vintage) è il periodo coperto da un dataset, non il giorno in cui lo abbiamo scaricato. Tutte le 28 voci hanno la stessa data di aggiornamento, l'8 dicembre 2026, ma le loro edizioni vanno dal 1995 (l'inizio della serie dei prezzi olandese) al 3 dicembre 2026 (l'ultimo tasso sui mutui statunitense). Quando due numeri di una pagina hanno edizioni diverse, la pagina lo dice. Quando il divario è grande, come per il livello della Norvegia del 2024, lo diciamo e mostriamo come la cifra è stata portata avanti.

## Che cosa significa per te
Se usi il calcolatore o hai salvato un risultato, la data e l'edizione stampate con esso ti dicono da quale aggiornamento
proviene. Una cifra che hai salvato a dicembre 2026 non è sbagliata a gennaio 2027 a causa di questo processo; è datata.

## FAQ
**Dove posso vedere il registro completo?** Nel [registro delle modifiche](/changelog) e nei file di dati aperti nella [pagina dei dati](/data).

**Correggete gli errori?** Sì. Una correzione compare come revisione nel registro con il numero di valori modificati.

**Perché alcune fonti sono più vecchie di altre?** Gli istituti di statistica pubblicano secondo i propri calendari.

## Sources
1. Statistics Netherlands (CBS), https://opendata.cbs.nl/ (consultato l'8 dic 2026).
2. Eurostat, Mean and median income (ilc_di03), https://ec.europa.eu/eurostat/databrowser/view/ilc_di03 (consultato l'8 dic 2026).
3. OECD Data Explorer, https://data-explorer.oecd.org/ (consultato l'8 dic 2026).
4. European Central Bank, MFI interest rate statistics, https://data.ecb.europa.eu/data/datasets/MIR (consultato l'8 dic 2026).
5. Australian Bureau of Statistics, Wage Price Index, https://www.abs.gov.au/statistics/economy/price-indexes-and-inflation/wage-price-index-australia (consultato l'8 dic 2026).
6. Bank of England, Interactive Database, https://www.bankofengland.co.uk/boeapps/database/ (consultato l'8 dic 2026).
7. HM Land Registry, UK House Price Index, https://landregistry.data.gov.uk/app/ukhpi (consultato l'8 dic 2026).
