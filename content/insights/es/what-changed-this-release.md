---
slug: what-changed-this-release
title: "Qué cambió en los últimos datos de precios: la primera edición"
description: "La edición del 8 de diciembre de 2026 añadió 27 conjuntos de datos y revisó uno, sin valores modificados. Qué entró, qué país falta y cómo serán las notas."
---

# Qué cambió en los últimos datos de precios: la primera edición

**In short:** la edición del 8 de diciembre de 2026 es la primera. Su registro de cambios tiene **28 entradas**: **27 altas** y **1 revisión**,
y **0 valores modificados**, porque no había nada anterior con lo que comparar. Este artículo enumera lo que entró. En los próximos meses
informará de lo que se movió.

## Cómo funciona una nota de edición
Cada vez que se actualiza una fuente de datos, comparamos el archivo nuevo con la instantánea anterior y escribimos una línea en un registro de cambios:
el conjunto de datos, la fecha, la edición (vintage, el periodo que cubren los datos), el número de filas y si fue *añadido*, *revisado*
o *sin cambios*. Una *revisión* significa que la fuente volvió a publicar datos de periodos que ya teníamos; el recuento de *cambios* es cuántos valores
diferían. El registro es público: consulta [nuestro registro de cambios](/changelog).

Esto importa porque las estadísticas oficiales se revisan. Un índice de precios de la vivienda o una estimación de ingresos pueden moverse después de
su primera publicación. Si una cifra de este sitio cambia, debes poder ver por qué.

## Qué entró el 8 de diciembre de 2026
| Grupo | Entradas | Conjuntos de datos (edición) |
|---|---|---|
| Niveles de precios de la vivienda | 13 | EE. UU. (T3 2026), Reino Unido (sep 2026), Irlanda (sep 2026), Países Bajos (oct 2026; más un inicio de serie en 1995-01), Suecia (nov 2026), Australia (T3 2026), Bélgica (T2 2026), Finlandia (oct 2026), Portugal (T2 2026), Noruega (2024), Francia (2021 a 2025), Dinamarca (sep 2025) |
| Tipos hipotecarios | 7 | EE. UU. (3 dic 2026), Reino Unido (nov 2026), zona del euro a través del BCE (7 filas, oct 2026), Suecia, Noruega, Australia, Dinamarca (oct 2026) |
| Ingresos | 5 | EE. UU. (2025), Eurostat (2025; 9 y 3 filas), distribución del ingreso de la OCDE (2023; 2 filas), índice de precios de salarios de Australia (11 filas) |
| Índices de precios de la vivienda | 3 | OCDE: dos altas (1939 filas cada una) y una revisión (2103 filas) |

*Fuente: registro de cambios de howaffordable, 8 dic 2026 (data/changes.jsonl).*

Conviene tener en cuenta varias cosas:

- **Antigüedades dispares.** El nivel de Noruega es un valor de 2024 y el de Francia abarca ventas de 2021 a 2025, mientras que el nivel de EE. UU. es del T3 de 2026.
  Mostramos la edición junto a cada cifra; cuando un nivel es más antiguo, una actualización mediante un índice lo lleva a una fecha comparable.
- **Los ingresos van con retraso.** La mayoría de los ingresos son de 2025, y los del Reino Unido, de 2023 (OCDE). Los ingresos se publican más tarde que los precios.
- **Una revisión.** El archivo del índice de precios de la vivienda de la OCDE se cargó dos veces y después se revisó, pasando de 1939 a 2103 filas. El
  registro cuenta 0 valores modificados, de modo que la revisión no alteró ningún valor existente.

## Qué falta
Luxemburgo figura como pendiente, y le falta el nivel de precios, por lo que no lo publicamos. Preferimos
dejar fuera un país antes que estimarlo. La lista de pendientes forma parte del archivo de datos y se muestra en la [página de datos](/data).

## Por qué «0 cambios» es hoy la respuesta correcta
Cero valores modificados no es señal de datos estables; es señal de una primera carga. En la próxima edición cabe esperar entradas como:

- un nuevo trimestre de precios de EE. UU., el Reino Unido, Australia, Bélgica o Portugal;
- un nuevo tipo mensual para cada uno de los 12 países, lo que permitirá que [el artículo sobre los tipos](/insights/rates-this-month) informe de una variación mensual;
- revisiones de periodos pasados, con el recuento de valores que difieren.

Informaremos de las cifras tal como son, incluso cuando no se haya movido nada.

## Cómo leer la edición
Una *edición* (vintage) es el periodo que cubre un conjunto de datos, no el día en que lo descargamos. Las 28 entradas llevan la misma fecha de edición, el 8 de diciembre de 2026, pero sus periodos van desde 1995 (el inicio de la serie de precios neerlandesa) hasta el 3 de diciembre de 2026 (el último tipo hipotecario de EE. UU.). Cuando dos cifras de una página tienen ediciones distintas, la página lo indica. Cuando la diferencia es grande, como con el nivel de 2024 de Noruega, también lo indicamos y mostramos cómo se actualizó la cifra.

## Qué significa para ti
Si usas la calculadora o has guardado un resultado, la fecha y la edición impresas con él indican de qué edición
procede. Una cifra que guardaste en diciembre de 2026 no es errónea en enero de 2027 por este proceso; está fechada.

## FAQ
**¿Dónde puedo ver el registro en bruto?** En el [registro de cambios](/changelog) y en los archivos de datos abiertos de la [página de datos](/data).

**¿Corrigen los errores?** Sí. Una corrección aparece como una revisión en el registro, con el número de valores modificados.

**¿Por qué algunas fuentes son más antiguas que otras?** Las oficinas de estadística publican según su propio calendario.

## Sources
1. Statistics Netherlands (CBS), https://opendata.cbs.nl/ (consultado el 8 dic 2026).
2. Eurostat, Mean and median income (ilc_di03), https://ec.europa.eu/eurostat/databrowser/view/ilc_di03 (consultado el 8 dic 2026).
3. OECD Data Explorer, https://data-explorer.oecd.org/ (consultado el 8 dic 2026).
4. European Central Bank, MFI interest rate statistics, https://data.ecb.europa.eu/data/datasets/MIR (consultado el 8 dic 2026).
5. Australian Bureau of Statistics, Wage Price Index, https://www.abs.gov.au/statistics/economy/price-indexes-and-inflation/wage-price-index-australia (consultado el 8 dic 2026).
6. Bank of England, Interactive Database, https://www.bankofengland.co.uk/boeapps/database/ (consultado el 8 dic 2026).
7. HM Land Registry, UK House Price Index, https://landregistry.data.gov.uk/app/ukhpi (consultado el 8 dic 2026).
