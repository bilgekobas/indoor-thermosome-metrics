const CRITERIA = [
  {
    id: "pmv",
    name: "ISO 7730 · PMV > +0.5",
    unit: "hour",
    scope: "Office hours",
    source:
      "https://gso-sims-preview-doc-aws.s3-eu-west-1.amazonaws.com/iso-7730-2025-en.html",
    group: "building",
    notes:
      "Warm-side Category II, PMV > +0.5. Uses a supplied PMV or the model with environmental and personal inputs. The 2005 Annex H percentage-outside method can count these hours. ISO 7730:2025 removed that long-term method.",
  },
  {
    id: "ash",
    name: "ASHRAE 55 · adaptive 80%",
    unit: "hour",
    scope: "Office hours",
    source:
      "https://smartairdefense.com/wp-content/uploads/2025/10/ASHRAE-Standard-55.pdf#page=20",
    group: "building",
    notes:
      "Hour above 0.31 × the preceding 7-day outdoor mean + 21.3 °C. Only the warm side is shown.",
  },
  {
    id: "en",
    name: "EN 16798 · Category II",
    unit: "hour",
    scope: "Office hours",
    source:
      "https://iris.polito.it/retrieve/handle/11583/2990562/d8aebf0e-d6f4-4283-ac84-a0d5eaa1a60c/International-Energy-Agency-Resilient-Cooling-of-Buildings-Key-Performance-Indicators-Report-Annex-80.pdf#page=18",
    group: "building",
    notes:
      "Hour strictly above 0.33 × the prior outdoor running mean + 21.8 °C. Method A counts it; Method B weights it by its unrounded excess. Both flag the same hours under the selected options.",
  },
  {
    id: "iso17",
    name: "ISO 17772 · Category II",
    unit: "hour",
    scope: "Office hours",
    source:
      "https://previewnorm.com/iso/ISO%20TR%2017772-2-2018%20PDF.pdf#page=60",
    group: "building",
    notes:
      "Hour strictly above 0.33 × the prior outdoor running mean + 21.8 °C. Method A counts it; Method B weights it by its unrounded excess. Both flag the same hours under the selected options.",
  },
  {
    id: "tm1",
    name: "TM52 · hot hours",
    unit: "hour",
    scope: "Office hours",
    source:
      "https://assets.publishing.service.gov.uk/media/614c1c75e90e077a34ed9fb7/cooling-in-uk.pdf#page=69",
    group: "building",
    notes:
      "Category II adaptive excess rounded to the nearest kelvin. Criterion 1 counts occupied hours with rounded excess ≥1 K.",
  },
  {
    id: "tm2",
    name: "TM52 · daily severity",
    unit: "day",
    scope: "Day sum >6",
    source:
      "https://assets.publishing.service.gov.uk/media/614c1c75e90e077a34ed9fb7/cooling-in-uk.pdf#page=69",
    group: "building",
    notes:
      "Category II adaptive excess rounded to the nearest kelvin. Criterion 2 flags the date when the positive rounded excess sums to more than 6 over its assessed hours. The full date is coloured. For BB101 this is supplementary.",
  },
  {
    id: "tm3",
    name: "TM52 · peak excess",
    unit: "hour",
    scope: "Peak excess >4 K",
    source:
      "https://assets.publishing.service.gov.uk/media/614c1c75e90e077a34ed9fb7/cooling-in-uk.pdf#page=69",
    group: "building",
    notes:
      "Category II adaptive excess rounded to the nearest kelvin. Criterion 3 has a 4 K upper limit. Coloured hours breach it. For BB101 this is supplementary.",
  },
  {
    id: "living",
    name: "TM59 · living room A, both editions",
    unit: "hour",
    scope: "09:00–22:00",
    source:
      "https://designbuilder.co.uk/helpv2025.1/Content/CIBSE_TM59_2026.htm",
    group: "building",
    notes:
      "Naturally ventilated living-room scenario for TM59:2017 and 2026 Category II. Rounded adaptive excess ≥1 K, daily 09:00–22:00 in May–September, with a 3% seasonal allowance. Still-air route with no fan uplift.",
  },
  {
    id: "tm17",
    name: "TM59:2017 · bedroom",
    unit: "hour",
    scope: "22:00–07:00",
    source:
      "https://www.cibse.org/media/qrghaiib/cibse-decarbonisation-session-one-zoe-de-grussa-cibse.pdf#page=13",
    group: "building",
    notes:
      "2017 naturally ventilated bedroom test. Counts individual hours above 26 °C from 22:00 to 07:00 across the year. The allowance is 1% of annual night hours.",
  },
  {
    id: "ado",
    name: "Part O · TM59:2017 bedroom",
    unit: "hour",
    scope: "22:00–07:00",
    source:
      "https://www.gov.uk/government/publications/overheating-approved-document-o",
    group: "building",
    notes:
      "England’s Approved Document O dynamic route references the 2017 TM59 bedroom test. Counts separate 22:00–07:00 hours above 26 °C across the year. It also requires building-design assumptions.",
  },
  {
    id: "tm26i",
    name: "TM59:2026 · vulnerable (I)",
    unit: "night",
    scope: "23:00–08:00",
    source:
      "https://designbuilder.co.uk/helpv2025.1/Content/CIBSE_TM59_2026.htm",
    group: "building",
    notes:
      "A full nine-hour night is marked when its unrounded mean is strictly above 26 °C. The criterion allows four nights in May–September. A coloured night may include individual hours below the threshold.",
  },
  {
    id: "tm26ii",
    name: "TM59:2026 · standard (II)",
    unit: "night",
    scope: "23:00–08:00",
    source:
      "https://designbuilder.co.uk/helpv2025.1/Content/CIBSE_TM59_2026.htm",
    group: "building",
    notes:
      "A full nine-hour night is marked when its unrounded mean is strictly above 27 °C. The criterion allows four nights in May–September. A coloured night may include individual hours below the threshold.",
  },
  {
    id: "bb1",
    name: "BB101 · hot hours",
    unit: "hour",
    scope: "School hours",
    source:
      "https://dera.ioe.ac.uk/id/eprint/32469/1/BB101_Guidelines_on_ventilation_thermal_comfort_and_indoor_air_quality_in_schools.pdf#page=128",
    group: "building",
    notes:
      "Category II adaptive excess rounded to the nearest kelvin. Criterion 1 counts hours with rounded excess ≥1 K. The classroom limit is 40 hours across May–September, weekdays 09:00–16:00.",
  },
  {
    id: "bb2",
    name: "BB101 · daily severity",
    unit: "day",
    scope: "Day sum >6",
    source:
      "https://dera.ioe.ac.uk/id/eprint/32469/1/BB101_Guidelines_on_ventilation_thermal_comfort_and_indoor_air_quality_in_schools.pdf#page=128",
    group: "building",
    notes:
      "Category II adaptive excess rounded to the nearest kelvin. Criterion 2 flags the date when the positive rounded excess sums to more than 6 over its assessed hours. The full date is coloured. For BB101 this is supplementary.",
  },
  {
    id: "bb3",
    name: "BB101 · peak excess",
    unit: "hour",
    scope: "Peak excess >4 K",
    source:
      "https://dera.ioe.ac.uk/id/eprint/32469/1/BB101_Guidelines_on_ventilation_thermal_comfort_and_indoor_air_quality_in_schools.pdf#page=128",
    group: "building",
    notes:
      "Category II adaptive excess rounded to the nearest kelvin. Criterion 3 has a 4 K upper limit. Coloured hours breach it. For BB101 this is supplementary.",
  },
  {
    id: "din",
    name: "DIN 4108-2 · nonresidential",
    unit: "hour",
    scope: "Weekdays 07:00–18:00",
    source: "https://www.niedersachsen.de/download/93781#page=38",
    group: "building",
    notes:
      "DIN 4108-2:2013-02 simulation route. Sum positive operative-temperature excess above 25, 26 or 27 °C in region A, B or C. Annual limits are 500 K·h for nonresidential use and 1,200 K·h for dwellings.",
  },
  {
    id: "dinres",
    name: "DIN 4108-2 · residential",
    unit: "hour",
    scope: "All hours",
    source: "https://www.niedersachsen.de/download/93781#page=38",
    group: "building",
    notes:
      "DIN 4108-2:2013-02 simulation route. Sum positive operative-temperature excess above 25, 26 or 27 °C in region A, B or C. Annual limits are 500 K·h for nonresidential use and 1,200 K·h for dwellings.",
  },
  {
    id: "phi",
    name: "PHI · Passive House / EnerPHit",
    unit: "hour",
    scope: "All hours",
    source: "https://passivehouse.com/downloads/03_building_criteria_en.pdf",
    group: "building",
    notes:
      "No-active-cooling route, v10c. Every hour above 25 °C counts towards the 10% annual allowance.",
  },
  {
    id: "leed",
    name: "LEED pilot · SET above 30 °C",
    unit: "hour",
    scope: "User-selected seven-day event",
    source:
      "https://www.pnnl.gov/main/publications/external/technical_reports/PNNL-32737.pdf#page=43",
    group: "building",
    notes:
      "Positive SET excess above 30 °C during a user-selected seven-day event. Pilot pathway allowances are 120 °C·h residential and 240 °C·h nonresidential. The event is specified by the user.",
  },
  {
    id: "hc",
    name: "Health Canada · indoor air >26 °C",
    unit: "hour",
    scope: "All hours",
    source:
      "https://www.canada.ca/en/health-canada/services/publications/healthy-living/guidance-upper-indoor-temperature-limits-protecting-older-adults.html",
    group: "context",
    notes:
      "Reference for older adults. Coloured hours exceed the recommended indoor temperature. There is no allowed count of hours in this guidance.",
  },
  {
    id: "fr",
    name: "France RE2020 · fixed night term",
    unit: "hour",
    scope: "22:00–07:00",
    source:
      "https://www.ecologie.gouv.fr/sites/default/files/documents/guide_re2020_version_janvier_2024.pdf#page=63",
    group: "context",
    notes:
      "Fixed night term of RE2020 only. Assumes occupancy from 22:00 to 07:00. The full annual indicator includes weather-dependent daytime limits and prescribed modelling conditions.",
  },
];
