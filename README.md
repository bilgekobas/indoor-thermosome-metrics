# Indoor Thermal Exposure Metrics

A browser-based comparison of heat-exposure criteria applied to one indoor time series. The initial page contains no measurement data. Uploaded files stay in browser memory. The application uses local JavaScript libraries and makes no measurement or analytics requests.

## Run

Open `index.html` in a modern browser or serve this directory as a static site. [Open the live explorer on GitHub Pages](https://bilgekobas.github.io/indoor-thermosome-metrics/). The publishing source for this repository is the root of `gh-pages`. After updating `main`, fast-forward `gh-pages` to the release commit to deploy it. The site has no build step, API keys or backend.

## Import

Choose a CSV, TSV or XLSX file with column headings. Select a workbook sheet, map the timestamp and measurements, and select one room or sensor series. A blank CSV header is available on the page. A separate date and clock field is also supported. Use offset-bearing timestamps for records crossing daylight-saving changes. Unzoned records use wall time as written and cannot distinguish repeated clock hours. Samples denote the start of their interval.

Temperature may be supplied in Celsius or Fahrenheit. Every temperature field, including imported daily weather, uses the selected unit. RH is in percent, air velocity in m/s, metabolic rate in met and clothing in clo. The optional weather file contains one date and mean outdoor temperature per day. For adaptive methods, the site also accepts precomputed prevailing and running means. Recorded operative temperature takes priority over an optional air-temperature proxy. Inspect mappings and assumptions, particularly for elevated air movement, radiant asymmetry, multiple rooms, and naturally ventilated versus cooled spaces.

## Time and missing data

The evaluator averages observations in hourly bins. Duplicate timestamps are averaged first. By default an hourly variable needs 75% of expected observations, based on the median positive sample interval. The minimum coverage and nominal interval can be set explicitly. This is sample-count coverage for regularly sampled records. Gaps remain missing. An unzoned time series across a clock change should be converted to offset-bearing timestamps before use.

The ASHRAE pathway uses the arithmetic mean of the preceding seven complete outdoor days. The European running mean uses alpha 0.8, initialized after seven complete prior means using weights 1, 0.8, 0.6, 0.5, 0.4, 0.3 and 0.2. Missing weather interrupts the recursive calculation. Mapped running or prevailing means take precedence. No future measurements enter the history. The adaptive pathways use still-air upper limits and the displayed model domains. Office hours can be edited. The classroom window is weekdays 09:00–16:00 throughout May–September, and the living-room scenario uses 09:00–22:00 every day in that season. Input is interpreted using northern-hemisphere assessment seasons.

The TM59:2017 bedroom row flags individual hot hours from 22:00 to 07:00. TM59:2026 uses complete 23:00–08:00 night means from May through September. Flags for a day or night span its displayed hours. A night is assigned to its start date for totals. The matched-night table requires both editions' windows in full within the selected display period. The daily overview bins by civil date, so one night can colour two date cells. View the hourly plot to inspect its exact extent.

## Coverage and interpretation

The 21 timeline rows cover the selected warm-side pathways of ISO 7730, ASHRAE 55, EN 16798, ISO 17772, CIBSE TM52, CIBSE TM59 (2017 and 2026), England's Approved Document O, BB101, DIN 4108-2, Passive House/EnerPHit and the LEED passive-survivability pilot, plus Health Canada's indoor guidance and the fixed night term of France's RE2020. A separate occupational panel calculates a user-specified WBGT / moderate work–rest screen, a NIOSH acclimatization schedule and a single constant-exposure ISO 7933:2023 PHS scenario. Do not interpret that scenario as a physiological trajectory through the uploaded record.

The searchable-by-selection reference matrix describes 60 standard, guidance and model entries, with edition-specific thresholds, populations and sources. It includes descriptive and physiological models with no universal exceedance cutoff. The temporal-feature chart counts framework families, not criterion rows. Regulatory status depends on jurisdiction, edition and project. A flagged interval is a contribution to the selected criterion. Building certification and health decisions require information outside this tool, including prescribed weather, occupancy, designs, exposure context and applicable assessment periods.

## Export and implementation

Export writes the displayed window and selected method rows. Status is outside window, clear, flagged, missing/insufficient coverage or outside model range. Each quantity is the value used by its criterion. PMV is dimensionless. Adaptive, DIN, PHI, Health Canada, RE2020 and 2017 bedroom hourly quantities are signed temperature excesses. TM52, BB101 and the living-room hot-hour test use nonnegative rounded excesses. Daily-severity quantities are daily rounded degree-hour sums. The 2026 bedroom quantity is the full night mean (°C). The LEED quantity is SET excess in °C. Daily and nighttime quantities repeat across their tagged slots and should be counted once per assessment unit.

- `criteria.js` lists the timeline methods and sources.
- `catalogue.js` contains the reference matrix.
- `engine.js` handles time, aggregation, applicability and assessment.
- `app.js` handles file import, mapping, visualization, workplace scenarios and export.
- `vendor/NOTICES.txt` identifies the software and licenses for local file readers and thermal models.
