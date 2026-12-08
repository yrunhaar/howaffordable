---
slug: what-changed-this-release
title: "Was sich in den jüngsten Preisdaten verändert hat: die erste Ausgabe"
description: "Unsere Ausgabe vom 8. Dezember 2026 fügte 27 Datensätze hinzu und revidierte einen, ohne geänderte Werte. Was aufgenommen wurde, welches Land fehlt und wie künftige Hinweise funktionieren."
---

# Was sich in den jüngsten Preisdaten verändert hat: die erste Ausgabe

**In short:** Die Ausgabe vom 8. Dezember 2026 ist unsere erste. Ihr Änderungsprotokoll hat **28 Einträge**: **27 Ergänzungen** und **1 Revision**, dazu **0 geänderte Werte**, weil es nichts Früheres zum Vergleich gab. Dieser Beitrag listet auf, was aufgenommen wurde. In späteren Monaten wird er berichten, was sich bewegt hat.

## Wie ein Hinweis zu einer Ausgabe funktioniert
Jedes Mal, wenn eine Datenquelle aktualisiert wird, vergleichen wir die neue Datei mit der vorherigen Momentaufnahme und schreiben eine Zeile in ein Änderungsprotokoll: den Datensatz, das Datum, die Ausgabe (Vintage; der Zeitraum, den die Daten abdecken), die Zahl der Zeilen und ob er *hinzugefügt*, *revidiert* oder *unverändert* ist. Eine *Revision* bedeutet, dass die Quelle Daten für Zeiträume erneut veröffentlicht hat, die wir bereits hatten; die Zahl der *Änderungen* gibt an, wie viele Werte abwichen. Das Protokoll ist öffentlich: siehe [unser Änderungsprotokoll](/changelog).

Das ist wichtig, weil amtliche Statistiken revidiert werden. Ein Hauspreisindex oder eine Einkommensschätzung kann sich nach der Erstveröffentlichung verändern. Wenn sich eine Zahl auf dieser Website ändert, sollten Sie sehen können, warum.

## Was am 8. Dezember 2026 aufgenommen wurde
| Gruppe | Einträge | Datensätze (Ausgabe) |
|---|---|---|
| Hauspreisniveaus | 13 | USA (Q3 2026), Vereinigtes Königreich (Sep. 2026), Irland (Sep. 2026), Niederlande (Okt. 2026; dazu ein Reihenbeginn 1995-01), Schweden (Nov. 2026), Australien (Q3 2026), Belgien (Q2 2026), Finnland (Okt. 2026), Portugal (Q2 2026), Norwegen (2024), Frankreich (2021 bis 2025), Dänemark (Sep. 2025) |
| Hypothekenzinsen | 7 | USA (3. Dez. 2026), Vereinigtes Königreich (Nov. 2026), Euroraum über die EZB (7 Zeilen, Okt. 2026), Schweden, Norwegen, Australien, Dänemark (Okt. 2026) |
| Einkommen | 5 | USA (2025), Eurostat (2025; 9 und 3 Zeilen), OECD-Einkommensverteilung (2023; 2 Zeilen), australischer Lohnpreisindex (11 Zeilen) |
| Hauspreisindizes | 3 | OECD: zwei Ergänzungen (je 1.939 Zeilen) und eine Revision (2.103 Zeilen) |

*Quelle: Änderungsprotokoll von howaffordable, 8. Dez. 2026 (data/changes.jsonl).*

Einiges ist zu beachten:

- **Gemischtes Alter.** Das Niveau Norwegens ist ein Wert von 2024 und das Frankreichs umfasst Verkäufe von 2021 bis 2025, während das US-Niveau für Q3 2026 gilt. Wir zeigen die Ausgabe neben jeder Zahl; wo ein Niveau älter ist, bringt eine Fortschreibung mit einem Index es auf einen vergleichbaren Stichtag.
- **Einkommen hinken hinterher.** Die meisten Einkommen gelten für 2025, das des Vereinigten Königreichs für 2023 (OECD). Einkommen werden später veröffentlicht als Preise.
- **Eine Revision.** Die Datei des OECD-Hauspreisindex wurde zweimal geladen und dann revidiert; sie wuchs von 1.939 auf 2.103 Zeilen. Das Protokoll zählt 0 geänderte Werte, die Revision hat also keinen bestehenden Wert verändert.

## Was fehlt
Luxemburg ist als ausstehend geführt, wobei das Preisniveau das fehlende Stück ist; wir veröffentlichen es daher nicht. Wir lassen lieber ein Land weg, als zu schätzen. Die Liste der ausstehenden Länder ist Teil der Datendatei und steht auf der [Datenseite](/data).

## Warum „0 Änderungen“ heute die richtige Antwort ist
Null geänderte Werte sind kein Zeichen stabiler Daten, sondern ein Zeichen für ein erstes Laden. In der nächsten Ausgabe sind Einträge wie diese zu erwarten:

- ein neues Quartal für die Preise der USA, des Vereinigten Königreichs, Australiens, Belgiens oder Portugals;
- ein neuer Monatszins für jedes der 12 Länder, mit dem der [Beitrag zu den Zinsen](/insights/rates-this-month) eine Veränderung gegenüber dem Vormonat angeben kann;
- Revisionen vergangener Zeiträume, mit der Zahl der abweichenden Werte.

Wir berichten die Zahlen, wie sie sind, auch wenn sich nichts bewegt hat.

## Wie die Ausgabe (Vintage) zu lesen ist
Eine *Ausgabe* (Vintage) ist der Zeitraum, den ein Datensatz abdeckt, nicht der Tag, an dem wir ihn heruntergeladen haben. Alle 28 Einträge tragen dasselbe Ausgabedatum, den 8. Dezember 2026, aber ihre Vintages reichen von 1995 (der Beginn der niederländischen Preisreihe) bis zum 3. Dezember 2026 (der jüngste US-Hypothekenzins). Haben zwei Zahlen auf einer Seite unterschiedliche Vintages, sagt die Seite das. Ist der Abstand groß, wie beim Niveau Norwegens von 2024, sagen wir auch das und zeigen, wie der Wert fortgeschrieben wurde.

## Was das für Sie bedeutet
Wenn Sie den Rechner nutzen oder ein Ergebnis gespeichert haben, zeigt das mitgedruckte Datum samt Vintage, aus welcher Ausgabe es stammt. Eine im Dezember 2026 gespeicherte Zahl ist im Januar 2027 nicht wegen dieses Verfahrens falsch; sie ist datiert.

## FAQ
**Wo kann ich das Rohprotokoll sehen?** Im [Änderungsprotokoll](/changelog) und in den offenen Datendateien auf der [Datenseite](/data).

**Korrigieren Sie Fehler?** Ja. Eine Korrektur erscheint im Protokoll als Revision mit der Zahl der geänderten Werte.

**Warum sind manche Quellen älter als andere?** Statistikämter veröffentlichen nach ihrem eigenen Zeitplan.

## Sources
1. Statistics Netherlands (CBS), https://opendata.cbs.nl/ (abgerufen am 8. Dez. 2026).
2. Eurostat, Mean and median income (ilc_di03), https://ec.europa.eu/eurostat/databrowser/view/ilc_di03 (abgerufen am 8. Dez. 2026).
3. OECD Data Explorer, https://data-explorer.oecd.org/ (abgerufen am 8. Dez. 2026).
4. European Central Bank, MFI interest rate statistics, https://data.ecb.europa.eu/data/datasets/MIR (abgerufen am 8. Dez. 2026).
5. Australian Bureau of Statistics, Wage Price Index, https://www.abs.gov.au/statistics/economy/price-indexes-and-inflation/wage-price-index-australia (abgerufen am 8. Dez. 2026).
6. Bank of England, Interactive Database, https://www.bankofengland.co.uk/boeapps/database/ (abgerufen am 8. Dez. 2026).
7. HM Land Registry, UK House Price Index, https://landregistry.data.gov.uk/app/ukhpi (abgerufen am 8. Dez. 2026).
