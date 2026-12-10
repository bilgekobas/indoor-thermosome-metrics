const INVENTORY = [
  {
    name: "ISO 7730 — Fanger PMV and PPD",
    time: "Point estimate",
    additional: "Time-weighted mean",
    window: "Observation, Hours",
    building: "All eligible occupied building types",
    stage: "Both",
    status: "Conditionally required",
    inputs:
      "Air temperature, Mean radiant temperature, Humidity, Air speed, Activity / metabolic rate, Clothing / bedding",
    population:
      "A group of healthy people represented by activity and clothing. PPD is a predicted population percentage.",
    cutoff:
      "2025 Annex A whole-body examples, categories I–IV: absolute PMV <0.2, <0.5, <0.7, <1.0 respectively; PPD <6%, <10%, <15%, <25%. In 2005, A/B/C used the first three pairs. Applicable local discomfort criteria also apply.",
    authority:
      "The cited edition/category governs where a code, brief or certification route incorporates it. For example, the LEED v4 ID+C alternative expressly names ISO 7730:2005 together with EN 15251:2007.",
    links: [
      "https://www.iso.org/standard/85803.html?browse=tc",
      "https://pythermalcomfort.readthedocs.io/en/stable/documentation/models.html",
      "https://ecommerce.sist.si/catalog/standards/cen/6564c624-9a02-43dd-8a93-1f212c941c50/en-iso-7730-2025",
      "https://standards.theiteh.com/catalog/standards/cen/946aa6de-6fe8-4d82-a831-7f314590cc70/en-iso-7730-2005",
      "https://www.usgbc.org/sites/default/files/LEED%20v4%20IDC_07.25.19_current.pdf#page=66",
    ],
  },
  {
    name: "ASHRAE 55 — standard PMV method and elevated air speed",
    time: "Point estimate",
    additional: "None specified",
    window: "Observation, Exposure episode",
    building: "All eligible occupied building types",
    stage: "Both",
    status: "Conditionally required",
    inputs:
      "Air temperature, Mean radiant temperature, Humidity, Air speed, Activity / metabolic rate, Clothing / bedding",
    population:
      "Majority of occupants under defined conditions. Activity and clothing distinguish representative occupants.",
    cutoff:
      "55:2023 §5.3.2 uses −0.5 < PMV < +0.5, after relevant adjustments. Local discomfort and time-variation criteria also apply within their scope.",
    authority:
      "Binding for an applicable project that adopts ASHRAE 55 and uses the standard method. Confirm the named edition. LEED v4 ID+C, for example, cites 55–2010 for one optional credit pathway.",
    links: [
      "https://www.ashrae.org/technical-resources/bookstore/standard-55-thermal-environmental-conditions-for-human-occupancy",
      "https://pythermalcomfort.readthedocs.io/en/stable/documentation/models.html",
      "https://smartairdefense.com/wp-content/uploads/2025/10/ASHRAE-Standard-55.pdf#page=27",
      "https://resourcecenter.ashrae.org/technical-resources/standards-and-guidelines/titles-purposes-and-scopes",
      "https://www.usgbc.org/sites/default/files/LEED%20v4%20IDC_07.25.19_current.pdf#page=66",
    ],
  },
  {
    name: "ASHRAE 55 — local discomfort, ramps and cycles",
    time: "Rate or amplitude of change",
    additional: "Point estimate",
    window: "Minutes, Hours",
    building: "All eligible occupied building types",
    stage: "Both",
    status: "Conditionally required",
    inputs:
      "Local thermal conditions, Floor surface temperature, Radiant temperature asymmetry",
    population:
      "Defined applicability depends on criterion, activity and clothing. Local body-region responses are only partly represented.",
    cutoff:
      "Maximum operative-temperature change for ramps: 1.1, 1.7, 2.2, 2.8 and 3.3 K over 15, 30, 60, 120 and 240 min. Cycles ≤15 min: ≤1.1 K peak-to-peak. Floor, radiant asymmetry, gradients and draught have separate local criteria.",
    authority:
      "For a project applying 55:2023, use the relevant §5.3.5 or §5.3.6 criteria. In the 2023 method the local-discomfort applicability includes clothing <0.7 clo and activity <1.3 met.",
    links: [
      "https://smartairdefense.com/wp-content/uploads/2025/10/ASHRAE-Standard-55.pdf#page=19",
      "https://www.ashrae.org/technical-resources/bookstore/standard-55-thermal-environmental-conditions-for-human-occupancy",
      "https://smartairdefense.com/wp-content/uploads/2025/10/ASHRAE-Standard-55.pdf#page=27",
    ],
  },
  {
    name: "ASHRAE 55 — adaptive comfort",
    time: "Outdoor temperature history",
    additional: "Point estimate",
    window: "Observation, Antecedent weather days",
    building: "All eligible occupied building types",
    stage: "Both",
    status: "Conditionally required",
    inputs: "Operative temperature, Outdoor temperature series",
    population:
      "Occupant-controlled naturally conditioned spaces, adjustable clothing and specified activity. 2023 permits 1.0–1.5 met within its conditions.",
    cutoff:
      "For 80% acceptability, operative temperature spans 0.31 × prevailing outdoor mean + 17.8 ± 3.5 °C before an applicable air-speed uplift. The 90% band is informative. Outdoor mean >10 and <33.5 °C is an applicability limit.",
    authority:
      "Applies when an adopted 55:2023 procedure uses §5.4 and its occupancy and operating conditions are met. The weather-history window does not create a compliance duty for all buildings.",
    links: [
      "https://smartairdefense.com/wp-content/uploads/2025/10/ASHRAE-Standard-55.pdf#page=20",
      "https://smartairdefense.com/wp-content/uploads/2025/10/ASHRAE-Standard-55.pdf#page=21",
      "https://www.ashrae.org/file%20library/technical%20resources/standards%20and%20guidelines/standards%20addenda/55_2020_b_20210430.pdf#page=2",
    ],
  },
  {
    name: "ASHRAE 55 — exceedance hours",
    time: "Time above threshold",
    additional: "Method-dependent",
    window: "Occupied periods, Assessment-defined",
    building: "All eligible occupied building types",
    stage: "Existing in use",
    status: "Conditionally required",
    inputs: "Occupancy / time in space",
    population:
      "Representative occupants and the applicable comfort method supply the reference.",
    cutoff:
      "Count time outside the applicable PMV or adaptive boundary during occupied periods. Use the criterion for the chosen comfort method. The reporting calculation alone sets no universal annual percentage allowance.",
    authority:
      "Use the reporting requirements of §7.4.2.2 when evaluating satisfaction over time under an adopted 55:2023 procedure. A contractual cap on exceedance hours requires a separate source.",
    links: [
      "https://smartairdefense.com/wp-content/uploads/2025/10/ASHRAE-Standard-55.pdf#page=26",
      "https://new.smartairdefense.com/wp-content/uploads/2025/10/ASHRAE-Standard-55.pdf#page=69",
      "https://www.ashrae.org/file%20library/technical%20resources/standards%20and%20guidelines/standards%20addenda/55_2020_b_20210430.pdf#page=2",
    ],
  },
  {
    name: "EN 16798-1 — conditioned buildings",
    time: "Design condition",
    additional: "Point estimate",
    window: "Observation, Season",
    building: "Residential and nonresidential",
    stage: "Both",
    status: "Conditionally required",
    inputs: "Activity / metabolic rate, Clothing / bedding",
    population:
      "Categories represent design expectations. Choosing a more protective category changes a band rather than estimating a person's response.",
    cutoff:
      "Default whole-body PMV bands I–IV have boundaries of ±0.2, ±0.5, ±0.7 and ±1.0. Temperature equivalents depend on clothing, activity, season and the selected national/project values.",
    authority:
      "Use the edition, national annex and category specified by the applicable national method or project brief. Publication as EN or DIN EN alone does not impose one EU-wide room limit.",
    links: [
      "https://webstore.ansi.org/standards/din/dinen167982022",
      "https://iea-ebc.org/Data/publications/EBC_Annex_69_Deliverable_2.pdf#page=17",
      "https://www.aramis.admin.ch/Default?DocumentID=73660&Load=true#page=31",
      "https://www.din.de/en/about-standards/standards-and-the-law/legal-significance-of-standards/the-legal-significance-of-standards-66876",
    ],
  },
  {
    name: "EN 16798-1 — adaptive comfort",
    time: "Outdoor temperature history",
    additional: "Point estimate",
    window: "Observation, Antecedent weather days",
    building: "Residential and nonresidential",
    stage: "Both",
    status: "Conditionally required",
    inputs: "Operative temperature, Outdoor temperature series",
    population:
      "Occupants in eligible buildings without mechanical cooling, with adaptation opportunities. Category I can be selected for elevated expectations or sensitive users.",
    cutoff:
      "For centre C = 0.33 × running outdoor mean + 18.8 °C, default upper offsets for I/II/III are +2/+3/+4 K and lower offsets −3/−4/−5 K, within the applicable outdoor range. National choices and permitted air-speed corrections matter.",
    authority:
      "A national assessment method, certification scheme or project brief must specify this pathway and the category for the resulting limits to govern that assessment.",
    links: [
      "https://edyce.eu/wp-content/uploads/2021/01/E-DYCE_D1.2_Operational_dynamic_EPC_specifications_18.12.2020_Final.pdf#page=104",
      "https://doi.org/10.1016/J.BUILDENV.2020.107313",
      "https://www.din.de/en/about-standards/standards-and-the-law/legal-significance-of-standards/the-legal-significance-of-standards-66876",
    ],
  },
  {
    name: "CEN/TR 16798-2 — long-term thermal evaluation",
    time: "Time above threshold",
    additional: "Cumulative threshold exceedance",
    window: "Occupied periods, Season, Year, Assessment-defined",
    building: "Residential and nonresidential",
    stage: "Both",
    status: "Recommended",
    inputs: "Occupancy / time in space",
    population:
      "The selected environmental category sets the reference. Occupancy can weight exposure at room level.",
    cutoff:
      "Assess the fraction of occupied time outside the selected range or integrate the temperature departure in K·h. The chosen category provides the range; the selected assessment procedure supplies any allowed total.",
    authority:
      "CEN/TR is explanatory guidance. A quoted method or permitted allowance applies when separately specified in the assessment or contract.",
    links: [
      "https://www.iteh.us/catalog/standards/cen/554e05d6-df03-4e67-8907-52a8dbd298f5/cen-tr-16798-2-2019",
      "https://susproc.jrc.ec.europa.eu/product-bureau/sites/default/files/2021-01/UM3_Indicator_4.2_v1.1_24pp.pdf#page=16",
      "https://admin.eurovent.eu/wp-content/uploads/pg-rahu-1802.156-prtr-16798-2_0.pdf#page=71",
      "https://single-market-economy.ec.europa.eu/single-market/goods/european-standards/harmonised-standards_en",
    ],
  },
  {
    name: "ISO 17772-1 — indoor environmental inputs",
    time: "Design condition",
    additional: "Method-dependent",
    window: "Occupied periods, Season, Assessment-defined",
    building: "Residential and nonresidential",
    stage: "Both",
    status: "Conditionally required",
    inputs: "Comfort or occupancy category, PMV",
    population:
      "Specified categories and use assumptions, with national or project choices. Population-specific physiology is not calculated.",
    cutoff:
      "Defaults include category II whole-body absolute PMV <0.5 and PPD <10%. Equivalent design temperatures depend on activity, clothing, season and national/project choices.",
    authority:
      "Use for conformity to the specified ISO/national energy-assessment route or brief. Check the national values and whether an annex is informative before treating a default as binding.",
    links: [
      "https://www.iso.org/standard/60498.html",
      "https://previewnorm.com/iso/ISO%2017772-1-2017%20PDF.pdf#page=40",
      "https://www.iso.org/foreword-supplementary-information.html",
    ],
  },
  {
    name: "CIBSE TM52",
    time: "Time above threshold",
    additional:
      "Cumulative threshold exceedance, Maximum, Outdoor temperature history",
    window: "Occupied periods, Day, Season, Antecedent weather days",
    building: "Nonresidential",
    stage: "Both",
    status: "Conditionally required",
    inputs:
      "Operative temperature, Outdoor temperature series, Occupancy / time in space",
    population:
      "Category selection and representative occupancy. No individual core-temperature prediction.",
    cutoff:
      "May–September: rounded operative-temperature excess ≥1 K for ≤3% of occupied hours. Daily weighted excess ≤6. Maximum excess ≤4 K. Under TM52 a room overheats when it fails two or more criteria.",
    authority:
      "UK professional guidance. For example, GLA Energy Assessment Guidance §8.6 directs major London nonresidential development proposals to TM52. Check the applicable planning policy, consent and brief.",
    links: [
      "https://assets.publishing.service.gov.uk/media/614c1c75e90e077a34ed9fb7/cooling-in-uk.pdf#page=69",
      "https://docs.planning.org.uk/20250916/40/T20R4ZCRIDK00/ftb6stzvdb7eifqi.pdf#page=21",
      "https://www.london.gov.uk/sites/default/files/gla_energy_assessment_guidance_june_2022_0.pdf#page=28",
      "https://www.cibse.org/knowledge-research/knowledge-portal/tm52-the-limits-of-thermal-comfort-avoiding-overheating-in-european-buildings/",
    ],
  },
  {
    name: "CIBSE TM59 — 2017",
    time: "Time above threshold",
    additional: "Outdoor temperature history",
    window: "Occupied periods, Night, Season, Year, Antecedent weather days",
    building: "Residential",
    stage: "New and qualifying works to existing buildings",
    status: "Conditionally required",
    inputs: "Operative temperature, Occupancy / time in space",
    population:
      "Typical domestic occupancy profiles. The 26 °C bedroom test is fixed for this route.",
    cutoff:
      "Naturally ventilated: adaptive ΔT ≥1 K for ≤3% of occupied hours in May–September, plus bedroom operative temperature >26 °C for ≤1% of annual 22:00–07:00 hours. Predominantly mechanically ventilated: >26 °C for ≤3% of annual occupied hours.",
    authority:
      "England: the approved Part O dynamic modelling route cites TM59:2017 with additional modelling provisions. Eligible projects may use the simplified route or justify an alternative. Elsewhere check the planning condition or brief.",
    links: [
      "https://planning.welhat.gov.uk/Document/Download?fileName=Approved+Doc+O+2021+Compliance+Report+24-02-2026+161835.pdf&imageId=9&isPlan=False&module=PLA&planId=2151543&recordNumber=110716#page=3",
      "https://www.cibse.org/knowledge-research/knowledge-portal/tm59-overheating-risk-in-dwellings-a-design-stage-methodology-2026",
      "https://assets.publishing.service.gov.uk/government/uploads/system/uploads/attachment_data/file/1057374/ADO.pdf#page=9",
      "https://www.cibse.org/knowledge-research/knowledge-portal/technical-memorandum-59-design-methodology-for-the-assessment-of-overheating-risk-in-homes/",
    ],
  },
  {
    name: "CIBSE TM59 — 2026",
    time: "Count of exceedance nights",
    additional:
      "Window mean, Time above threshold, Outdoor temperature history",
    window: "Occupied periods, Night, Season, Antecedent weather days",
    building: "Residential",
    stage: "New and qualifying works to existing buildings",
    status: "Recommended",
    inputs: "Operative temperature, Occupancy / time in space",
    population:
      "Category I for vulnerable occupants and II for standard occupancy. Category modifies the criterion, not a human heat-balance model.",
    cutoff:
      "May–September. A: rounded adaptive ΔT ≥1 K for ≤3% of occupied hours. B: ≤4 nights with 23:00–08:00 mean operative temperature >26 °C (I) or >27 °C (II). C: above 26 °C for ≤3% of occupied hours. D: above 28 °C for ≤3% of occupied hours. A/C permit specified air-speed adjustments.",
    authority:
      "CIBSE recommends the 2026 edition for best practice. It governs where the brief or authority specifies it. England’s published Part O dynamic route continues to cite 2017. Criterion D is pass/fail for communal circulation and an advisory risk flag within a dwelling.",
    links: [
      "https://designbuilder.co.uk/helpv2025.1/Content/CIBSE_TM59_2026.htm",
      "https://assets.publishing.service.gov.uk/media/6b08493344b16eb36a9dbfe5/EPC-overheating-metrics-report.pdf#page=34",
      "https://www.cibse.org/knowledge-research/knowledge-portal/tm59-overheating-risk-in-dwellings-a-design-stage-methodology-2026",
    ],
  },
  {
    name: "Approved Document O — England",
    time: "Method-dependent",
    additional: "Time above threshold",
    window: "Occupied periods, Season, Year",
    building: "Residential",
    stage: "New only",
    status: "Mandatory in scope",
    inputs:
      "Building geometry or envelope, Ventilation or cooling mode, Solar exposure or shading, Exposure or work schedule",
    population:
      "Specified residential uses and occupancy assumptions apply. The legal/document scope is England.",
    cutoff:
      "O1 requires limiting unwanted summer solar gains and providing a means to remove excess heat. Simplified-route glazing and openable-area limits vary by building characteristics; the dynamic route uses amended TM59:2017 criteria.",
    authority:
      "Building Regulations Schedule 1, O1 binds in-scope work, subject to commencement/transitional provisions. Approved Document O supplies routes to demonstrate compliance; an alternative must demonstrate the requirement is met.",
    links: [
      "https://www.gov.uk/government/publications/overheating-approved-document-o",
      "https://www.cibse.org/knowledge-research/knowledge-portal/tm59-overheating-risk-in-dwellings-a-design-stage-methodology-2026",
      "https://assets.publishing.service.gov.uk/government/uploads/system/uploads/attachment_data/file/1057374/ADO.pdf#page=9",
      "https://www.legislation.gov.uk/uksi/2010/2214/schedule/1/part/O/2026-09-04",
    ],
  },
  {
    name: "DIN 4108-2 — summer heat protection",
    time: "Method-dependent",
    additional: "Cumulative threshold exceedance",
    window: "Occupied periods, Year",
    building: "Residential and nonresidential",
    stage: "New and qualifying works to existing buildings",
    status: "Conditionally required",
    inputs:
      "Building geometry or envelope, Climate region, Solar exposure or shading, Exposure or work schedule, Reference threshold",
    population:
      "Building use and climate region set conditions. No age, illness or personal thermal history input.",
    cutoff:
      "2013 Table 9 dynamic route: annual excess above 25/26/27 °C operative temperature in climate regions A/B/C, respectively. Limit ≤1,200 K·h for dwellings or ≤500 K·h for nonresidential use. The simplified route uses a solar-gain limit instead.",
    authority:
      "Germany: federal §14 requires summer heat protection. The simplified and simulation routes expressly cite DIN 4108-2:2013-02; §14(5) allows specified calculation exemptions. A separate specification can cite the 2026 edition.",
    links: [
      "https://www.dinmedia.de/de/norm/din-4108-2/401017482",
      "https://www.gesetze-im-internet.de/geg/__14.html",
      "https://www.umweltbundesamt.de/sites/default/files/medien/479/publikationen/cc_14-2023_kuehle_gebaeude_im_sommer.pdf#page=74",
      "https://www.niedersachsen.de/download/93781/Nds._MBl._Nr._4_a_2015_vom_29.01.2015_Anlagenband.pdf#page=40",
    ],
  },
  {
    name: "Passive House Institute — overheating frequency",
    time: "Time above threshold",
    additional: "Method-dependent",
    window: "Year",
    building: "Residential and nonresidential",
    stage: "New and qualifying works to existing buildings",
    status: "Conditionally required",
    inputs:
      "Room temperature (unspecified), Ventilation or cooling mode, Reference threshold",
    population:
      "Same overheating-frequency test within scope. The certification method uses building-use assumptions.",
    cutoff:
      "PHI v10c: indoor temperature >25 °C for ≤10% of annual hours without active cooling. For active cooling, the criterion concerns sufficient installed cooling capacity.",
    authority:
      "Required within the PHI certification criteria applicable to the building and cooling route. External procurement or funding can require certification for a particular project.",
    links: [
      "https://passivehouse.com/downloads/03_building_criteria_en.pdf#page=49",
      "https://passivehouse.com/en/home/building-certification/",
    ],
  },
  {
    name: "Building Bulletin 101 — schools in England",
    time: "Time above threshold",
    additional:
      "Cumulative threshold exceedance, Maximum, Outdoor temperature history",
    window: "Occupied periods, Day, Season, Antecedent weather days",
    building: "Education",
    stage: "New and qualifying works to existing buildings",
    status: "Conditionally required",
    inputs:
      "Operative temperature, Outdoor temperature series, Occupancy / time in space",
    population:
      "Schoolchildren, staff and particular school uses. The occupancy setting and design criteria express group protection.",
    cutoff:
      "Core school test: ≤40 occupied hours with ΔT ≥1 K, May–September; the specified sports-hall examination schedule uses 18 h. Also report daily weighted exceedance (limit 6) and peak ΔT (limit 4 K).",
    authority:
      "BB101 is DfE guidance. In DfE projects that incorporate School Output Specification Technical Annex 2F, the annex governs and takes precedence in a discrepancy. BB101 identifies criterion 1 as the minimum test; distinguish report-only criteria.",
    links: [
      "https://www.gov.uk/government/publications/building-bulletin-101-ventilation-for-school-buildings",
      "https://dera.ioe.ac.uk/id/eprint/32469/1/BB101_Guidelines_on_ventilation_thermal_comfort_and_indoor_air_quality_in_schools.pdf#page=128",
      "https://assets.publishing.service.gov.uk/government/uploads/system/uploads/attachment_data/file/1119604/GDB_Annex_2F_MechanicalServicesAndPublicHealth-A-C12.pdf#page=111",
    ],
  },
  {
    name: "LEED passive survivability / EnergyPlus SET degree-hours",
    time: "Cumulative threshold exceedance",
    additional: "None specified",
    window: "Outage period, Assessment-defined",
    building: "Residential and nonresidential",
    stage: "New and qualifying works to existing buildings",
    status: "Conditionally required",
    inputs: "SET, Reference threshold, Exposure or work schedule",
    population:
      "Reference occupant with assigned activity and clothing. Building-use limits and person-hour weighting are distinct from age-specific physiology.",
    cutoff:
      "Cooling-side example in the documented seven-day SET pathway: sum (SET − 30 °C) × hours when positive; ≤120 °C·h for residential and ≤240 °C·h for nonresidential. The credit revision and outage scenario govern.",
    authority:
      "Applies when pursuing the relevant LEED pilot credit and SET pathway, or when a contract specifies it. An annual EnergyPlus output does not establish compliance with a seven-day credit test.",
    links: [
      "https://www.usgbc.org/credits/new-construction-core-and-shell-schools-new-construction-retail-new-construction-data-48?deviceId=cDEzNDJzbW5ncGdyODlNaWh2aVVWclh5a3dndlE5ZTd2a3I0T3dXdDRFeXRFTG9mZkJSbHBxY1FldWM5ZHc1M2h3T3h1NmVNZVhDd2o2VDFYKzBzRUhGUnFtMXlyNjZ1Z2R5UzlHa3ZxYVFuaEJCRnk2WUxwUngxNEFwUnVRckckMVo4c2VXQWgraVMxS2x5SDdtQkdIZz09&status=redirect&traceId=c47fe4f87bcfc2391fdc20d25218de88-148&url=https%3A%2F%2Fplatform-api.usgbc.org%2FOAuthClient%2Fprocess%2FaEk1SzlmZjdlQ1k2b21iRE5tMW5PV0N1MnNMandrYURsSzdSTVo3eFFWcS9jNEhPK1hLT2kxbjRHK2hVT3JwdG5Ja0FtaFRWbXE2TXZPREhiRXRXTmZUZytObnhLWDQxR1RwVmQ4VFhQN3NtakZnbEh4SzZYdmxjVDZzQm1ONW1BUFZJdHhCaEdIbnpGT1BVRFNvVW1xZXBVUjM3dXlJd09QMU0zLzlPbDN6VlN4cks3QkVJdnAyY1JaN0VPaWUzeWNlbEcwMGY0RWtueVFEOFBZbVU5clNGc1U2ZjR1SThKZEEycGZzQVBUcVhZR1Q2bmNBZ3R1VzlnZ1lwMG9rWUJIQmRxakhsUEl1YXordUwwcnQvMGRlZXVkQ3F4NElvb3RPeUJENVZBZk9XbytEOStzNWIvY3B1Ym05TkJrdjNyNmFzT0d6UGtvSDdoQ2RXT3JSeVlxcTVvd1ZGNUhheHBNSC85WVBtWkcyWjBhMWpzRjRMcW1QQUdjRHA5cW55RmV6bEE4bElheWpsMHR2VENPNzJucU9aQmhQNkhEYzlSVUNCR0tvUnNlYXNyRGc1b3M3OFQ0Uzl6Q0ZKWmVvby9tN01yZjBldEk4RWRxK3JlaGVCejZwb0g2L3JDMkpvLytES3U5cW9LTzUxWXJTQTZMQTA5RVBNM1NRWDBhN0Nkc1dLMGo2VjIyVHYrdU5EOElxZGJ6TkQxZjZhOVdLMUlyclpoTHJ4ZjBzWnlJVHBFSHd6d3JDeGdTZ0E3OFh1NWVjZkg5ODM0cnlvUjlYaVlJbkJLQnp4ZXBjL3N4Q2tuTjdEL1laT0NXUnBlMWpQT05uMUdPMEJpSlJUUCszS2pZVUM4Qjc0UDRRY0ZMalU0VkdWYUg4b3ZYRC90M2x6dDhGZjNReEUxY0xrajNkeWVwYTFtMUVyOUx6MG8wS0IkUFNRdVZBRm5ZYTNuTlNRWUFJdThjZz09",
      "https://energyplus.net/assets/nrel_custom/pdfs/pdfs_v24.1.0/EngineeringReference.pdf#page=1819",
      "https://www.pnnl.gov/main/publications/external/technical_reports/PNNL-32737.pdf#page=43",
    ],
  },
  {
    name: "IOD, AWD and OEF — overheating and climate indicators",
    time: "Cumulative threshold exceedance",
    additional: "Window mean",
    window: "Occupied periods, Assessment-defined",
    building: "Residential and nonresidential",
    stage: "Both",
    status: "Voluntary",
    inputs: "Reference threshold, Room temperature (unspecified)",
    population:
      "Occupancy and selected comfort threshold give population context. No individual physiology input.",
    cutoff:
      "IOD counts positive indoor departures from a chosen comfort limit. AWD uses a declared outdoor base; OEF compares IOD with AWD. No universal acceptable IOD or OEF value is assigned by the index.",
    authority:
      "Optional unless the project or research protocol names the indicator, baseline and decision criterion. A research benchmark does not establish a building-code limit.",
    links: [
      "https://www.sciencedirect.com/science/article/pii/S0360132317302664",
      "https://annex80.iea-ebc.org/Data/publications/International%20Energy%20Agency%20-%20Resilient%20Cooling%20of%20Buildings%20-%20Key%20Performance%20Indicators%20Report%20%28Annex%2080%29.pdf#page=18",
    ],
  },
  {
    name: "ASR A3.5 — workplace room temperature, Germany",
    time: "Action while exceeded",
    additional: "None specified",
    window: "Exposure episode",
    building: "Workplace",
    stage: "Existing in use",
    status: "Conditionally required",
    inputs: "Air temperature",
    population:
      "Employees. Specifically considers heavy work, heat-impeding clothing and people requiring extra protection, including pregnancy and some health conditions.",
    cutoff:
      "Summer rule: above 26 °C indoor air, with outdoor air >26 °C and suitable shading, additional measures should be taken. Above 30 °C, effective measures are required. Above 35 °C, the room is unsuitable during exceedance without special heat-work protections.",
    authority:
      "Germany: employers owe the workplace-protection duty. Under ArbStättV §3a, following ASR gives a presumption of compliance. An alternative must achieve equivalent safety and health protection.",
    links: [
      "https://www.baua.de/DE/Themen/Arbeitsgestaltung/Physikalische-Faktoren/Klima-am-Arbeitsplatz/Schutzmassnahmen-hohe-Raumtemperaturen",
      "https://www.baua.de/DE/Angebote/Regelwerk/ASR/pdf/ASR-A3-5.pdf?__blob=publicationFile&v=6#page=4",
      "https://www.gesetze-im-internet.de/arbst_ttv_2004/__3a.html",
    ],
  },
  {
    name: "Health Canada — upper indoor temperature",
    time: "Qualitative duration guidance",
    additional: "None specified",
    window: "Night, Exposure episode",
    building: "Residential",
    stage: "Existing in use",
    status: "Recommended",
    inputs: "Air temperature",
    population:
      "Specifically for adults aged 60+. Health Canada notes that severe frailty or multiple conditions may require cooler conditions.",
    cutoff:
      "26 °C indoor dry-bulb upper recommendation for adults aged ≥60. Sustained 26–31 °C, particularly overnight, merits attention. The guidance sets no universal permitted duration above 26 °C.",
    authority:
      "Federal health guidance. In Ontario, O. Reg. 246/22 §23.1 separately requires long-term-care licensees to operate cooling under specified conditions, including a forecast ≥26 °C or a measured indoor area ≥26 °C, with stated exceptions.",
    links: [
      "https://www.canada.ca/en/health-canada/services/publications/healthy-living/guidance-upper-indoor-temperature-limits-protecting-older-adults.html",
      "https://www.canada.ca/content/dam/hc-sc/documents/services/publications/healthy-living/guidance-upper-indoor-temperature-limits-protecting-older-adults/guidance-upper-indoor-temperature-limits-protecting-older-adults.pdf#page=4",
      "https://www.ontario.ca/laws/regulation/220246",
    ],
  },
  {
    name: "WHO Housing and Health Guidelines",
    time: "Qualitative duration guidance",
    additional: "None specified",
    window: "Season",
    building: "Residential",
    stage: "Both",
    status: "Recommended",
    inputs:
      "Room temperature (unspecified), Climate region, Individual susceptibility",
    population:
      "Health and housing context, with special consideration of vulnerable people. Higher cold-side minima may be needed for some groups.",
    cutoff:
      "High indoor heat: no global numerical WHO ceiling. Cold side: 18 °C proposed for the general population in temperate/colder climates during the cold season. Vulnerable groups may need a higher minimum.",
    authority:
      "WHO recommendations inform national housing policy. Domestic obligations arise from the applicable national or local instrument.",
    links: [
      "https://www.who.int/publications/i/item/9789241550376",
      "https://www.ncbi.nlm.nih.gov/books/NBK535281/table/fm-ch1.tab1/",
    ],
  },
  {
    name: "ISO 28803 — people with special requirements",
    time: "Method-dependent",
    additional: "None specified",
    window: "Assessment-defined",
    building: "All eligible occupied building types",
    stage: "Both",
    status: "Recommended",
    inputs: "Individual susceptibility",
    population:
      "Directly addresses people whose requirements can fall outside conventional standards, including people with disabilities.",
    cutoff:
      "No population-wide cutoff. Select or adapt the underlying environmental criterion to the functional needs of the group or person.",
    authority:
      "ISO guidance is voluntary unless referenced. Applicable accessibility or employment legislation may impose duties; identify the instrument before assigning this ISO method legal force.",
    links: [
      "https://www.iso.org/standard/44965.html",
      "https://www.iso.org/standard/39870.html",
      "https://www.iso.org/foreword-supplementary-information.html",
    ],
  },
  {
    name: "ISO 7243 — WBGT",
    time: "Time-weighted mean",
    additional: "None specified",
    window: "Hours, Work cycle or shift",
    building: "Workplace",
    stage: "Not applicable",
    status: "Conditionally required",
    inputs:
      "Natural wet-bulb temperature, Globe temperature, Activity / metabolic rate",
    population:
      "Fit adult workers. Reference levels distinguish workload and acclimatised versus unacclimatised people.",
    cutoff:
      "ISO 7243:2017 Annex A class 2 (moderate, 300 W): effective WBGT references are 28 °C acclimatised and 26 °C unacclimatised. Other workload classes and continuous-rate equations have other values; compare the time-weighted clothing-adjusted index.",
    authority:
      "Required where the specific workplace rule, contract or assessment protocol adopts ISO 7243. Legal duties to manage occupational heat can apply without specifying ISO’s particular reference table.",
    links: [
      "https://files.isec.pt/DOCUMENTOS/SERVICOS/BIBLIO/Documentos%20de%20acesso%20remoto/ISO_7243_2017.pdf#page=9",
      "https://preview.sist.si/sist-preview/67188/5a4c5553da5945aa872478c36755cded/ISO-7243-2017.pdf#page=4",
      "https://www.iso.org/standard/67188.html",
      "https://files.isec.pt/DOCUMENTOS/SERVICOS/BIBLIO/Documentos%20de%20acesso%20remoto/ISO_7243_2017.pdf#page=13",
      "https://www.iso.org/foreword-supplementary-information.html",
    ],
  },
  {
    name: "ISO 7933 — Predicted Heat Strain (PHS)",
    time: "Dynamic body-state integration",
    additional: "Time to limit",
    window: "Model time step, Minutes, Exposure episode",
    building: "Workplace",
    stage: "Not applicable",
    status: "Conditionally required",
    inputs:
      "Air temperature, Mean radiant temperature, Humidity, Air speed, Activity / metabolic rate, Clothing / bedding",
    population:
      "Models an average worker; the allowable-time criteria aim to protect 95% of the exposed population. Acclimatisation and body parameters enter; individual clinical risk is outside scope.",
    cutoff:
      "Allowable duration is limited by predicted rectal temperature reaching 38.0 °C or cumulative water loss. The 2023 implementation uses 5% of body mass with drinking available, 3% without. Report the edition and drinking assumption.",
    authority:
      "Use these limits for an assessment governed by ISO 7933, including where adopted by contract or regulation. The predicted allowable duration is specific to the defined work, clothing and environment.",
    links: [
      "https://www.iso.org/standard/78240.html",
      "https://webstore.ansi.org/preview-pages/iso/preview_iso%2B7933-2023.pdf#page=4",
      "https://pythermalcomfort.readthedocs.io/en/latest/_modules/pythermalcomfort/models/phs.html",
    ],
  },
  {
    name: "NIOSH — occupational heat criteria",
    time: "Work–rest schedule",
    additional: "Time-weighted mean, Repeated exposure",
    window: "Work cycle or shift, Multiple days",
    building: "Workplace",
    stage: "Not applicable",
    status: "Recommended",
    inputs: "Activity / metabolic rate",
    population:
      "Workers, with separate levels by acclimatisation; health, medication or other susceptibility can require individual review.",
    cutoff:
      "NIOSH 2016, M in watts: RAL = 59.9 − 14.1 log₁₀(M) °C-WBGT for unacclimatised workers; REL = 56.7 − 11.5 log₁₀(M) for acclimatised workers. Apply clothing/work–rest provisions and the stated range.",
    authority:
      "US NIOSH recommends assessment and work limits. Any enforceable requirement comes from the applicable workplace rule or adopted employer/project procedure.",
    links: [
      "https://www.cdc.gov/niosh/docs/2016-106/pdfs/2016-106.pdf?id=10.26616%2FNIOSHPUB2016106+#page=66",
      "https://www.osha.gov/otm/section-3-health-hazards/chapter-4",
      "https://www.cdc.gov/niosh/docs/2016-106/pdfs/2016-106.pdf?id=10.26616%2FNIOSHPUB2016106%3Fid%3D10.26616%2FNIOSHPUB2016106#page=125",
    ],
  },
  {
    name: "ACGIH — TLV and Action Limit for heat stress",
    time: "Work–rest schedule",
    additional: "Time-weighted mean",
    window: "Work cycle or shift",
    building: "Workplace",
    stage: "Not applicable",
    status: "Mandatory in scope",
    inputs: "Activity / metabolic rate",
    population:
      "Occupational population and susceptibility assumptions. Unacclimatised people use the more protective screening level.",
    cutoff:
      "Select effective-WBGT limits by workload, fraction of time working, acclimatisation and clothing. Use the named ACGIH edition or the regulator’s adopted table. No single °C value applies across work tasks.",
    authority:
      "Example: British Columbia OHS Regulation §§7.26–7.29 incorporates ACGIH screening limits and clothing corrections for workplaces meeting §7.27, with a specific firefighting exception. The applicable Board-recognised edition matters.",
    links: [
      "https://www.osha.gov/otm/section-3-health-hazards/chapter-4",
      "https://www.worksafebc.com/en/law-policy/occupational-health-safety/searchable-ohs-regulation/ohs-regulation/part-07-noise-vibration-radiation-and-temperature",
      "https://www.worksafebc.com/en/law-policy/occupational-health-safety/searchable-ohs-regulation/ohs-guidelines/guidelines-part-07",
    ],
  },
  {
    name: "ISO 8025 and ISO 12894 — management and supervision",
    time: "Repeated measurement",
    additional: "Method-dependent",
    window: "Exposure episode, Assessment-defined",
    building: "Workplace",
    stage: "Not applicable",
    status: "Recommended",
    inputs: "Individual susceptibility, Exposure or work schedule",
    population:
      "Workers and individuals medically assessed for extreme exposure. Medical supervision introduces a person-specific decision.",
    cutoff:
      "No shared numerical room-temperature ceiling. ISO 8025 structures management; ISO 12894 uses individual assessment and the planned extreme exposure to determine supervision needs.",
    authority:
      "Applicable where the occupational or study protocol references the standard. Statutory or ethical duties to supervise exposure can arise independently.",
    links: [
      "https://www.iso.org/standard/82986.html",
      "https://www.iso.org/standard/34755.html",
      "https://www.iso.org/foreword-supplementary-information.html",
    ],
  },
  {
    name: "Thermal Work Limit (TWL)",
    time: "Point estimate",
    additional: "None specified",
    window: "Exposure episode, Work cycle or shift",
    building: "Workplace",
    stage: "Not applicable",
    status: "Voluntary",
    inputs: "Air temperature, Air speed, Globe temperature",
    population:
      "Original formulation assumes acclimatised, adequately hydrated workers.",
    cutoff:
      "TWL gives a maximum sustainable metabolic rate (W/m²). The original formulation constrains deep-body temperature to <38.2 °C and sweat rate to <1.2 kg/h under its assumptions.",
    authority:
      "Applies operationally where the employer or competent authority adopts TWL and its work-management rules. The original paper supplies a physiological definition, not an automatic legal duty.",
    links: ["https://pubmed.ncbi.nlm.nih.gov/11871754/"],
  },
  {
    name: "Gagge / Pierce two-node and SET",
    time: "Dynamic body-state integration",
    additional: "Point estimate",
    window: "Model time step, Exposure episode",
    building: "All eligible occupied building types",
    stage: "Both",
    status: "Conditionally required",
    inputs:
      "Air temperature, Mean radiant temperature, Humidity, Air speed, Activity / metabolic rate, Clothing / bedding",
    population:
      "Reference physiology with activity/clothing and implementation-specific body parameters. Separate variants exist for particular groups.",
    cutoff:
      "SET is a continuous equivalent temperature (°C). An ASHRAE 55 elevated-air-speed assessment uses a SET-based cooling effect. A separate LEED pathway uses SET >30 °C when accumulating hot degree-hours.",
    authority:
      "Use the implementation and endpoint named by the applicable comfort standard, certification credit or project specification. SET alone assigns no maximum indoor exposure.",
    links: [
      "https://energyplus.readthedocs.io/en/stable/guides/engineering-reference/19.1-occupant-thermal-comfort.html",
      "https://pythermalcomfort.readthedocs.io/en/stable/documentation/models.html",
      "https://smartairdefense.com/wp-content/uploads/2025/10/ASHRAE-Standard-55.pdf#page=27",
      "https://www.pnnl.gov/main/publications/external/technical_reports/PNNL-32737.pdf#page=43",
    ],
  },
  {
    name: "KSU two-node comfort model",
    time: "Dynamic body-state integration",
    additional: "None specified",
    window: "Model time step, Exposure episode",
    building: "Person or task",
    stage: "Not applicable",
    status: "Voluntary",
    inputs:
      "Air temperature, Mean radiant temperature, Humidity, Air speed, Activity / metabolic rate, Clothing / bedding",
    population:
      "Reference occupant with assigned activity and clothing. No standard age-specific thresholds.",
    cutoff:
      "KSU predicts a thermal sensation response. A project may choose a reporting band or compare predictions with occupant votes; the model supplies no general acceptable exposure time or peak heat limit.",
    authority:
      "Used when chosen for a study or simulation. Any acceptance range needs a separate basis.",
    links: [
      "https://energyplus.readthedocs.io/en/stable/guides/engineering-reference/19.1-occupant-thermal-comfort.html",
    ],
  },
  {
    name: "Stolwijk multi-node model",
    time: "Dynamic body-state integration",
    additional: "None specified",
    window: "Model time step, Exposure episode",
    building: "Person or task",
    stage: "Not applicable",
    status: "Voluntary",
    inputs: "Air temperature, Humidity",
    population:
      "Reference body and fitted controls. Version and tested sample govern population transfer.",
    cutoff:
      "Tissue, skin and core temperatures are continuous outputs. The original model and later revisions do not establish an allowable indoor temperature or a universal stopping value.",
    authority:
      "Use the named implementation for the specified application. A limit applied to a predicted signal requires a separate protocol or authority.",
    links: [
      "https://ntrs.nasa.gov/archive/nasa/casi.ntrs.nasa.gov/19710023925.pdf",
      "https://www.sciencedirect.com/science/article/pii/S0306456524002535",
    ],
  },
  {
    name: "Fiala thermoregulation model",
    time: "Dynamic body-state integration",
    additional: "None specified",
    window: "Model time step, Exposure episode",
    building: "Person or task",
    stage: "Not applicable",
    status: "Voluntary",
    inputs:
      "Air temperature, Mean radiant temperature, Humidity, Air speed, Activity / metabolic rate",
    population:
      "Reference model or specifically parameterized variant. A validation in one group does not transfer automatically to another.",
    cutoff:
      "The model predicts evolving core, local skin and tissue temperatures. Discomfort or unacceptable strain requires a separately defined endpoint and an appropriate validation population.",
    authority:
      "Used where specified for a simulation. The UTCI application has its own separate weather exposure scale.",
    links: [
      "https://pubmed.ncbi.nlm.nih.gov/10562642/",
      "https://pubmed.ncbi.nlm.nih.gov/11594634/",
    ],
  },
  {
    name: "Tanabe 65MN, JOS-2 and JOS-3",
    time: "Dynamic body-state integration",
    additional: "None specified",
    window: "Model time step, Exposure episode",
    building: "Person or task",
    stage: "Not applicable",
    status: "Voluntary",
    inputs:
      "Air temperature, Mean radiant temperature, Humidity, Air speed, Activity / metabolic rate, Clothing / bedding",
    population:
      "JOS-3 accepts age, sex, height, mass and body fat among other parameters. Parameter availability is distinct from validation in frail occupants.",
    cutoff:
      "Segment and whole-body temperatures, sweat losses and heat flows are continuous. Models in the 65MN/JOS family do not themselves set a permissible core temperature, room temperature or exposure duration.",
    authority:
      "An analyst selects the version and outcome. Application to a particular age or clinical group requires matching validation.",
    links: [
      "https://www.sciencedirect.com/science/article/pii/S0378778802000142",
      "https://researchmap.jp/shinichitanabe/published_papers/30582046/attachment_file.pdf#page=1",
    ],
  },
  {
    name: "UC Berkeley physiology and Zhang sensation/comfort models",
    time: "Dynamic body-state integration",
    additional: "Rate or amplitude of change",
    window: "Model time step, Exposure episode",
    building: "Person or task",
    stage: "Not applicable",
    status: "Voluntary",
    inputs:
      "Skin temperature, Core temperature, Segment-specific boundary conditions, Initial body state",
    population:
      "Body segments are represented. Subject calibration or validation is needed for age- or disease-specific use.",
    cutoff:
      "Local and whole-body thermal sensation and comfort scores describe predicted responses. Neutral sensation or a chosen comfort rating can serve as an analytical reference; no universal heat limit is specified.",
    authority:
      "Used in simulation or research when selected. A procurement target or research protocol supplies any performance threshold.",
    links: [
      "https://www.sciencedirect.com/science/article/pii/S0360132300000615",
      "https://www.sciencedirect.com/science/article/pii/S0360132309001607",
    ],
  },
  {
    name: "Havenith individualised thermoregulation",
    time: "Dynamic body-state integration",
    additional: "None specified",
    window: "Model time step, Exposure episode",
    building: "Person or task",
    stage: "Not applicable",
    status: "Voluntary",
    inputs: "Air temperature, Humidity, Activity / metabolic rate",
    population:
      "Individual physical and fitness inputs modify the model equations; evaluation requires those characteristics to be measured or estimated.",
    cutoff:
      "Individual physiological trajectories can be compared at a defined workload or exposure time. Any limit on a predicted core temperature or sweat loss must be specified separately.",
    authority:
      "Applies when an investigator selects this individualised model. Its inclusion of acclimation does not set a minimum beneficial heat dose.",
    links: ["https://pubmed.ncbi.nlm.nih.gov/11299289/"],
  },
  {
    name: "Ji optimised two-node model",
    time: "Dynamic body-state integration",
    additional: "None specified",
    window: "Model time step, Exposure episode",
    building: "Person or task",
    stage: "Not applicable",
    status: "Voluntary",
    inputs:
      "Air temperature, Mean radiant temperature, Humidity, Air speed, Activity / metabolic rate, Clothing / bedding",
    population:
      "Evaluated using data from older adults. In the cited comparison Ji and Gagge did not take age directly as a continuous input.",
    cutoff:
      "The optimised coefficients predict temperature trajectories in older adults. The fitted relationship supplies no permissible indoor temperature, duration or age-specific safety threshold.",
    authority:
      "Use with the tested population and exposure range. Any operating threshold or decision rule needs independent support.",
    links: [
      "https://pmc.ncbi.nlm.nih.gov/articles/PMC7618561/pdf/#page=1",
      "https://pmc.ncbi.nlm.nih.gov/articles/PMC7618561/pdf/#page=33",
    ],
  },
  {
    name: "Sleeping-person thermal models",
    time: "Method-dependent",
    additional: "Point estimate, Dynamic body-state integration",
    window: "Night, Exposure episode",
    building: "Multiple settings",
    stage: "Not applicable",
    status: "Voluntary",
    inputs: "Clothing / bedding",
    population:
      "Sleeping subjects constitute a distinct exposure setting. The 2025 validation included ten people in tested bedding combinations.",
    cutoff:
      "Predicted sleeping comfort or body temperature depends on the selected model, bedding and room conditions. A bedroom overheating limit such as TM59 is a separate building assessment criterion.",
    authority:
      "A sleep study or design simulation may select a model. A building brief or applicable standard separately specifies the bedroom criterion.",
    links: [
      "https://www.sciencedirect.com/science/article/pii/S0360132306004458",
      "https://www.sciencedirect.com/science/article/pii/S0360132325003646",
    ],
  },
  {
    name: "Kingma thermoneutral-zone models",
    time: "Point estimate",
    additional: "None specified",
    window: "Observation",
    building: "Person or task",
    stage: "Not applicable",
    status: "Voluntary",
    inputs: "Activity / metabolic rate",
    population:
      "Individual morphology, physiology, clothing and activity affect the zone under the formulation used.",
    cutoff:
      "The lower and upper critical environmental temperatures bound a modelled thermoneutral zone for the specified individual and conditions. Values change with heat production, insulation and morphology.",
    authority:
      "Use to estimate thermoneutrality under declared assumptions. The boundaries do not independently prescribe allowable room temperatures.",
    links: [
      "https://pubmed.ncbi.nlm.nih.gov/22202013/",
      "https://pure.tue.nl/ws/files/3918277/570726134421505.pdf#page=2",
    ],
  },
  {
    name: "Extended PMV / ePMV",
    time: "Point estimate",
    additional: "None specified",
    window: "Observation",
    building: "All eligible occupied building types",
    stage: "Both",
    status: "Voluntary",
    inputs:
      "Air temperature, Mean radiant temperature, Humidity, Air speed, Activity / metabolic rate, Clothing / bedding",
    population:
      "Group expectations in non-air-conditioned buildings in warm climates; the factor must be justified for the setting.",
    cutoff:
      "ePMV scales predicted sensation using an expectancy factor. Applying a ±0.5 band, for example, is an additional choice unless the assessment explicitly prescribes it.",
    authority:
      "Applies where the protocol specifies ePMV. A requirement written for standard PMV does not automatically cover ePMV.",
    links: [
      "https://www.sciencedirect.com/science/article/pii/S0378778802000038",
    ],
  },
  {
    name: "Adaptive PMV / aPMV",
    time: "Point estimate",
    additional: "None specified",
    window: "Observation",
    building: "All eligible occupied building types",
    stage: "Both",
    status: "Voluntary",
    inputs: "PMV, Adaptation coefficient",
    population:
      "Calibration group, building type and climate can change λ. The coefficient is not a physiological acclimation measurement.",
    cutoff:
      "aPMV transforms PMV using a calibrated adaptation coefficient. A neutral point or chosen score band can be evaluated; its permissible range depends on the assessment and calibration.",
    authority:
      "Use when the specific formulation and coefficient are selected. Code or standard adoption of conventional PMV alone does not prescribe aPMV.",
    links: [
      "https://www.sciencedirect.com/science/article/pii/S0360132309000559",
    ],
  },
  {
    name: "Adaptive thermal heat balance / ATHB",
    time: "Outdoor temperature history",
    additional: "Point estimate",
    window: "Observation, Antecedent weather days",
    building: "All eligible occupied building types",
    stage: "Both",
    status: "Voluntary",
    inputs:
      "Air temperature, Mean radiant temperature, Humidity, Air speed, Outdoor temperature series, Activity / metabolic rate",
    population:
      "Behavioural, psychological and physiological adaptation are represented statistically or parametrically across building contexts.",
    cutoff:
      "ATHB predicts an adapted thermal response; prediction intervals or comfort-score cutoffs require the specified formulation and decision rule.",
    authority:
      "Used in research or simulation when specified. Acceptance criteria and any required compliance route must be defined separately.",
    links: [
      "https://www.sciencedirect.com/science/article/pii/S0360132315300998",
      "https://onlinelibrary.wiley.com/doi/10.1111/ina.13018",
    ],
  },
  {
    name: "Personal comfort models",
    time: "Learned exposure history",
    additional: "Method-dependent",
    window: "Assessment-defined",
    building: "Multiple settings",
    stage: "Existing in use",
    status: "Voluntary",
    inputs: "Occupant feedback, Control action",
    population:
      "Trained for individual occupants; new users and changing seasons need evaluation.",
    cutoff:
      "A classifier can use a probability or preference threshold learned for an occupant, for example when switching a fan on. The model family supplies no common probability, temperature or group limit.",
    authority:
      "Applies to the trained operational control or study. A project must specify the response, decision point and intended occupants.",
    links: [
      "https://www.sciencedirect.com/science/article/pii/S0360132317305772",
      "https://escholarship.org/uc/item/18d174zs",
    ],
  },
  {
    name: "ISO 7726 — measurement of the thermal environment",
    time: "Repeated measurement",
    additional: "None specified",
    window: "Observation, Assessment-defined",
    building: "Multiple settings",
    stage: "Not applicable",
    status: "Conditionally required",
    inputs: "Instrument characteristics, Local thermal conditions",
    population:
      "Measurement protocol. The same instrument can serve different populations. Placement should represent the exposed person.",
    cutoff:
      "Instrument class, accuracy, response time and placement govern whether a measurement is adequate. These are measurement specifications; they assign no permissible room or body temperature.",
    authority:
      "The measurement rules apply when a parent method, tender, laboratory protocol or applicable regulation calls up ISO 7726 and its edition.",
    links: [
      "https://www.iso.org/standard/78238.html",
      "https://cdn.standards.iteh.ai/samples/iso/iso-7726-2025/2a5ecf16449d43b4b78fcd9fe4acf012/iso-7726-2025.pdf#page=5",
      "https://www.iso.org/foreword-supplementary-information.html",
    ],
  },
  {
    name: "Operative temperature",
    time: "Point estimate",
    additional: "None specified",
    window: "Observation",
    building: "All eligible occupied building types",
    stage: "Both",
    status: "Conditionally required",
    inputs: "Air temperature, Mean radiant temperature",
    population:
      "Representative person and posture determine exchange assumptions. Age or health does not set the result.",
    cutoff:
      "Operative temperature combines air and mean radiant temperature using heat-transfer weights. No inherent cutoff. For example, TM59:2017 uses 26 °C operative temperature in the bedroom night-hour test.",
    authority:
      "The adopting comfort, overheating or simulation method determines the threshold, time window and required use. A thermostat air-temperature reading alone need not represent this quantity.",
    links: [
      "https://cdn.standards.iteh.ai/samples/sist/sist-en-iso-7726-2026/63ec590024a64261907fd9cf377f4fe5/sist-en-iso-7726-2026.pdf#page=15",
      "https://eta-publications.lbl.gov/sites/default/files/2pge_radiantsystems_for_commbuildings.pdf#page=63",
      "https://www.cibse.org/knowledge-research/knowledge-portal/technical-memorandum-59-design-methodology-for-the-assessment-of-overheating-risk-in-homes/",
    ],
  },
  {
    name: "ISO 8996 — metabolic rate",
    time: "Time-weighted mean",
    additional: "Method-dependent",
    window: "Exposure episode, Work cycle or shift, Assessment-defined",
    building: "Person or task",
    stage: "Not applicable",
    status: "Conditionally required",
    inputs: "Task observation, Heart rate, Exposure or work schedule",
    population:
      "Generic activity tables or measurements of an individual. Heart-rate methods require interpretation and calibration.",
    cutoff:
      "Metabolic rates (W or W/m²) or task classes feed comfort and heat-stress assessments. A metabolic-rate class alone supplies no maximum indoor temperature or acceptable exposure time.",
    authority:
      "Applies when an assessment or specification requires metabolic rate to be determined by ISO 8996. The downstream heat assessment sets any environmental limit.",
    links: [
      "https://www.iso.org/standard/74443.html",
      "https://www.iso.org/foreword-supplementary-information.html",
    ],
  },
  {
    name: "ISO 9920 — clothing insulation and vapour resistance",
    time: "Point estimate",
    additional: "None specified",
    window: "Observation",
    building: "Person or task",
    stage: "Not applicable",
    status: "Conditionally required",
    inputs: "Clothing / bedding",
    population:
      "Clothing and movement can differ by person. Age and illness are outside the calculation.",
    cutoff:
      "Clothing insulation and evaporative resistance are inputs to heat-balance models. An ensemble value in clo or m²·K/W carries no standalone upper indoor temperature limit.",
    authority:
      "Use when ISO 9920 is specified for estimating clothing properties. Required protection or thermal limits come from the downstream assessment.",
    links: [
      "https://www.iso.org/standard/39257.html",
      "https://www.iso.org/foreword-supplementary-information.html",
    ],
  },
  {
    name: "ISO 9886 — measured physiological strain",
    time: "Repeated measurement",
    additional: "Baseline comparison",
    window: "Exposure episode, Assessment-defined",
    building: "Person or task",
    stage: "Not applicable",
    status: "Conditionally required",
    inputs: "Physiological measurement",
    population:
      "Measures an individual; sensor choice, consent, interpretation and susceptibility matter.",
    cutoff:
      "Annex C gives conditional interpretation guidance for physiological strain. A conservative core-temperature reference is 38 °C or about 1 K increase under the stated monitoring conditions. Check the measurement site and supervision before applying a criterion.",
    authority:
      "Applies when an occupational assessment or study uses ISO 9886. The specified monitoring conditions, individual status and local safety protocol govern decisions.",
    links: [
      "https://www.iso.org/standard/34110.html",
      "https://mediatum.ub.tum.de/doc/1620187/document.pdf#page=16",
    ],
  },
  {
    name: "ISO 10551 — subjective judgement scales",
    time: "Time-referenced survey",
    additional: "None specified",
    window: "Observation, Assessment-defined",
    building: "Multiple settings",
    stage: "Not applicable",
    status: "Conditionally required",
    inputs: "Occupant feedback",
    population:
      "The respondent gives the rating; language, scale wording and sampling population shape interpretation.",
    cutoff:
      "Response categories measure sensation, comfort, preference, acceptability or tolerance. A midpoint, scale endpoint or proportion reporting discomfort is meaningful only with the stated question and scoring rule.",
    authority:
      "Used when the survey or assessment specifies ISO 10551. The scoring and administration method can be required without imposing a room-temperature limit.",
    links: [
      "https://www.iso.org/standard/67186.html",
      "https://www.iso.org/foreword-supplementary-information.html",
    ],
  },
  {
    name: "Moran Physiological Strain Index (PSI)",
    time: "Baseline comparison",
    additional: "Point estimate",
    window: "Observation, Personal baseline",
    building: "Person or task",
    stage: "Not applicable",
    status: "Voluntary",
    inputs: "Physiological measurement",
    population:
      "Individual baseline, but fixed upper reference values. Original calibration population constrains transfer.",
    cutoff:
      "Original PSI uses a nominal 0–10 scale based on changes from individual baseline. 39.5 °C rectal temperature and 180 beats/min are equation reference values; the index supplies no universal stop-at score.",
    authority:
      "Applies where the research or occupational protocol chooses PSI. A study stopping rule requires an independent basis.",
    links: ["https://pubmed.ncbi.nlm.nih.gov/9688970/"],
  },
  {
    name: "Body heat storage / partitional calorimetry",
    time: "Signed heat accumulation",
    additional: "None specified",
    window: "Exposure episode, Assessment-defined",
    building: "Person or task",
    stage: "Not applicable",
    status: "Voluntary",
    inputs: "Activity / metabolic rate",
    population:
      "Metabolism and exchange can be measured for the actual person; body size and workload affect absolute values.",
    cutoff:
      "Zero net heat storage marks balance over the defined interval; positive storage indicates body heat gain and negative storage loss. No universal acceptable positive accumulated storage is prescribed by the balance equation.",
    authority:
      "Chosen by the study to quantify heat storage in declared units. Required action or physiological limits must be set by the relevant protocol.",
    links: ["https://pubmed.ncbi.nlm.nih.gov/30496710/"],
  },
  {
    name: "Critical environmental limits — PSU HEAT",
    time: "Inflection detection",
    additional: "Rate or amplitude of change",
    window: "Exposure episode, Minutes",
    building: "Laboratory",
    stage: "Not applicable",
    status: "Voluntary",
    inputs:
      "Air temperature, Humidity, Activity / metabolic rate, Physiological measurement",
    population:
      "Age groups and workload tested directly. Published adult-age comparisons permit group-specific estimates.",
    cutoff:
      "Identifies the environmental condition at the inflection where core temperature begins to rise persistently during a controlled ramp. The critical temperature–humidity combination depends on workload, participant and test conditions.",
    authority:
      "The detected limit is a study result for the tested conditions. Applying it to buildings or untested groups requires additional evidence.",
    links: [
      "https://pmc.ncbi.nlm.nih.gov/articles/PMC8799392/",
      "https://pmc.ncbi.nlm.nih.gov/articles/PMC11389895/",
    ],
  },
  {
    name: "Controlled hyperthermia and acclimation protocols",
    time: "Repeated exposure",
    additional: "Baseline comparison, Fixed-duration exposure",
    window: "Exposure episode, Minutes, Multiple days",
    building: "Laboratory",
    stage: "Not applicable",
    status: "Voluntary",
    inputs: "Physiological measurement",
    population:
      "Predominantly exercising participants in much of the evidence. Transfer to passive indoor exposure or older adults needs direct evidence.",
    cutoff:
      "Controlled-hyperthermia protocols may target approximately 38.5 °C core temperature. The precise target, time at target, repeat schedule and stopping criteria belong to the approved protocol.",
    authority:
      "Applies only within the selected study or supervised protocol. This target does not prescribe a safe or beneficial indoor heat dose for the general population.",
    links: [
      "https://pmc.ncbi.nlm.nih.gov/articles/PMC6422510/",
      "https://pmc.ncbi.nlm.nih.gov/articles/PMC5775394/pdf/#page=1",
    ],
  },
  {
    name: "UTCI — Universal Thermal Climate Index",
    time: "Point estimate",
    additional: "None specified",
    window: "Observation",
    building: "Outdoor",
    stage: "Not applicable",
    status: "Voluntary",
    inputs: "Air temperature, Mean radiant temperature, Humidity, Air speed",
    population:
      "Standard walking reference person. The operational index has no switch for age, disease, sleeping posture or a sedentary office worker.",
    cutoff:
      "Warm UTCI classes change at 26, 32, 38 and 46 °C UTCI, corresponding to moderate, strong, very strong and extreme heat stress. Values are equivalent temperatures for the reference person.",
    authority:
      "Used by weather services or studies that adopt UTCI. Building compliance requires an explicit applicable rule and appropriate exposure conditions.",
    links: [
      "https://pstorage-loughborough-53465.s3.amazonaws.com/coversheet/16956833/1/PeterBrodeIJBM2011derivingoperationalprocedure.pdf#page=4",
      "https://pmc.ncbi.nlm.nih.gov/articles/PMC10295525/",
      "https://pstorage-loughborough-53465.s3.amazonaws.com/coversheet/16956833/1/PeterBrodeIJBM2011derivingoperationalprocedure.pdf#page=88",
    ],
  },
  {
    name: "PET and modified PET",
    time: "Point estimate",
    additional: "None specified",
    window: "Observation",
    building: "Outdoor",
    stage: "Not applicable",
    status: "Voluntary",
    inputs: "Air temperature, Mean radiant temperature, Humidity, Air speed",
    population:
      "Depends on reference activity, clothing and personal inputs in the chosen formulation. Standard scales rely on assumptions about people and climate.",
    cutoff:
      "Common Central European PET warm-class boundaries are 23, 29, 35 and 41 °C PET. Climate-specific scales and modified PET (mPET) require their own stated interpretation.",
    authority:
      "Thresholds apply when the relevant PET interpretation scale is selected. An mPET calculation alone does not adopt the classical PET classification.",
    links: [
      "https://pubmed.ncbi.nlm.nih.gov/10552310/",
      "https://www.heat-island.jp/web_journal/Special_Issue_7JGM/15_chen.pdf#page=1",
      "https://revistas.rcaap.pt/finisterra/article/download/6453/4969#page=4",
    ],
  },
  {
    name: "NOAA/NWS Heat Index",
    time: "Point estimate",
    additional: "Action while exceeded",
    window: "Observation, Exposure episode",
    building: "Multiple settings",
    stage: "Existing in use",
    status: "Mandatory in scope",
    inputs: "Air temperature, Humidity",
    population:
      "Population communication with fixed assumptions. No age or clinical input changes the value.",
    cutoff:
      "US weather-chart warm categories begin around 80, 90, 103 and 125 °F heat index. California §3396 generally applies at indoor air ≥82 °F. Assessment/control provisions apply at air temperature or heat index ≥87 °F, or air ≥82 °F with restrictive clothing or high radiant heat.",
    authority:
      "California Title 8 §3396(a)(1) sets scope; (a)(2) sets additional assessment/control triggers. Use the higher of measured air temperature or heat index where required. The NOAA chart categories serve a different decision.",
    links: [
      "https://www.weather.gov/arx/heat_index",
      "https://www.dir.ca.gov/title8/3396.html",
      "https://www.weather.gov/media/okx/20240622_heat_pm.pdf#page=4",
    ],
  },
  {
    name: "Humidex",
    time: "Point estimate",
    additional: "None specified",
    window: "Observation",
    building: "Outdoor",
    stage: "Not applicable",
    status: "Recommended",
    inputs: "Air temperature, Humidity",
    population:
      "General public interpretation; fixed index without person-level physiological inputs.",
    cutoff:
      "Canada’s Humidex guidance uses 20–29, 30–39, 40–45, and ≥46. The categories describe increasing discomfort and hazard; publication of the scale alone creates no national indoor limit.",
    authority:
      "Applies in Environment and Climate Change Canada public communication. Any occupational action plan or local adoption must be identified separately.",
    links: [
      "https://www.canada.ca/en/services/environment/weather/severeweather/humidex.html",
      "https://energyplus.net/assets/nrel_custom/pdfs/pdfs_v24.1.0/EngineeringReference.pdf#page=1819",
    ],
  },
  {
    name: "Excess Heat Factor (EHF)",
    time: "Outdoor temperature history",
    additional: "Window mean",
    window: "Multiple days, Antecedent weather days, Climatological baseline",
    building: "Outdoor",
    stage: "Not applicable",
    status: "Voluntary",
    inputs: "Air temperature, Outdoor temperature series",
    population:
      "Population/location weather indicator; local climate sets the reference. Individual health and indoor cooling are absent.",
    cutoff:
      "EHF >0 identifies heatwave conditions using a three-day mean, the local long-term 95th-percentile temperature and recent 30-day warmth. Climatic references set location-specific thresholds.",
    authority:
      "Applies when a warning system or research protocol selects the EHF definition; no general building temperature cutoff follows from the index.",
    links: [
      "https://www.bom.gov.au/sites/default/files/2024-03/foi30-123-released-documents-set-2.pdf#page=17",
    ],
  },
  {
    name: "Distributed lag non-linear models (DLNM)",
    time: "Lagged exposure–response",
    additional: "None specified",
    window: "Hours, Day, Assessment-defined",
    building: "Study-defined",
    stage: "Not applicable",
    status: "Voluntary",
    inputs:
      "Exposure series, Health outcome, Statistical covariates, Reference period or baseline",
    population:
      "Age, vulnerability and location can enter through strata, covariates or interactions when data allow.",
    cutoff:
      "Reference exposure, lag window and outcome are selected or estimated. A minimum-mortality temperature can be inferred from a fitted curve; the modelling framework gives no general temperature cutoff.",
    authority:
      "Applies to the fitted data and protocol. Use for decision-making requires an explicit externally justified action threshold.",
    links: ["https://pubmed.ncbi.nlm.nih.gov/20812303/"],
  },
  {
    name: "ISO 11079 — IREQ",
    time: "Time to limit",
    additional: "Work–rest schedule",
    window: "Exposure episode, Work cycle or shift",
    building: "Workplace",
    stage: "Not applicable",
    status: "Conditionally required",
    inputs:
      "Air temperature, Mean radiant temperature, Humidity, Air speed, Activity / metabolic rate, Clothing / bedding",
    population:
      "Occupational reference assumptions, with activity and clothing adjustments.",
    cutoff:
      "Compare available clothing insulation with calculated IREQmin and IREQneutral. Where available insulation is inadequate, calculate a duration-limited exposure for the actual environment, clothing and activity.",
    authority:
      "Applies when the specified cold-work assessment uses ISO 11079. Its calculated insulation and duration criteria depend on the work scenario.",
    links: [
      "https://www.iso.org/cms/live/live/en/sites/isoorg/contents/data/standard/03/89/38900.html",
      "https://www.iso.org/foreword-supplementary-information.html",
    ],
  },
  {
    name: "NWS wind chill",
    time: "Point estimate",
    additional: "None specified",
    window: "Observation",
    building: "Outdoor",
    stage: "Not applicable",
    status: "Recommended",
    inputs: "Air temperature, Air speed",
    population:
      "Reference exposed face/skin and stated outdoor range. No individual core-temperature prediction.",
    cutoff:
      "NWS defines wind chill for air temperature ≤50 °F (10 °C) and wind speed >3 mph (about 1.3 m/s). Those boundaries define formula applicability. Frostbite times are separate chart estimates.",
    authority:
      "Used by the US National Weather Service for outdoor cold communication. Indoor cold-work assessment requires a method appropriate to the workplace.",
    links: [
      "https://www.weather.gov/safety/cold-faqs",
      "https://www.weather.gov/safety/cold-wind-chill-chart",
    ],
  },
];
