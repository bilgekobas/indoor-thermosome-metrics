/* Time values remain continuous instants. Schedules use the local civil clock. */
const HOUR = 3600000,
  DAY = 24 * HOUR;
const finite = Number.isFinite;
const fields = {
  stamp: [
    "Timestamp",
    "timestamp|datetime|date_time|time_stamp|hour_start|local_time|date|time",
  ],
  room: [
    "Room / sensor ID",
    "room|room_id|room_name|zone|zone_id|sensor_id|location_id|participant_id",
  ],
  air: [
    "Indoor air temperature",
    "indoor_air|indoor_temp|room_temp|temperature|temp|t_air|air_temperature|tdb|ta|t_in",
  ],
  op: [
    "Operative temperature",
    "operative_temperature|operative_temp|t_operative|t_op|top",
  ],
  rad: ["Mean radiant temperature", "mean_radiant|radiant_temp|mrt|t_r|tr"],
  out: [
    "Outdoor temperature",
    "outdoor_daily_TMK|outdoor_temperature|outdoor_temp|outdoor_air|outdoor|t_out|tout",
  ],
  prev: [
    "Prevailing outdoor mean · ASHRAE",
    "preceding7_outdoor_mean|prevailing_outdoor|prevailing_mean|t_prevailing",
  ],
  run: [
    "Running outdoor mean · EN / CIBSE",
    "preceding_outdoor_EWMA|running_mean_outdoor|running_outdoor|trm|t_rm",
  ],
  rh: ["Relative humidity (%)", "relative_humidity|indoor_rh|humidity|rh"],
  vel: ["Air speed (m/s)", "air_speed|air_velocity|airspeed|velocity|vel"],
  clo: ["Clothing (clo)", "clothing|clo"],
  met: ["Activity (met)", "metabolic_rate|met"],
  pmv: ["Precalculated PMV", "pmv|pmv_assumed_inputs"],
  set: [
    "Precalculated SET",
    "set|set_assumed_inputs|standard_effective_temperature",
  ],
  wbgt: ["WBGT (indoor)", "wbgt|wbgt_indoor"],
  wet: ["Natural wet-bulb temperature", "natural_wet_bulb|tnwb|tnw"],
  globe: ["Globe temperature", "globe_temperature|globe_temp|tg"],
};
const tempFields = new Set([
  "air",
  "op",
  "rad",
  "out",
  "prev",
  "run",
  "set",
  "wbgt",
  "wet",
  "globe",
]);
const STATES = [
  "Outside window",
  "Evaluated · clear",
  "Flagged",
  "Missing input / coverage",
  "Outside model range",
];
function colKey(s) {
  return String(s)
    .trim()
    .toLowerCase()
    .replace(/°/g, "")
    .replace(/[^a-z0-9]+/g, "_")
    .replace(/^_|_$/g, "");
}
function guess(head, key) {
  const aliases = fields[key][1].toLowerCase().split("|");
  for (const name of aliases) {
    const i = head.findIndex((s) => {
      const h = colKey(s);
      return (
        h === name ||
        h === name + "_c" ||
        h === name + "_f" ||
        h === name + "_pct" ||
        (name.length > 4 && h.startsWith(name + "_"))
      );
    });
    if (i >= 0) return i;
  }
  return -1;
}
function num(v) {
  if (v === null || v === undefined || String(v).trim() === "") return NaN;
  let s = String(v).trim();
  if (/^[-+]?\d+,\d+$/.test(s)) s = s.replace(",", ".");
  const n = Number(s);
  return finite(n) ? n : NaN;
}
function utcParts(y, m, d, h, mi, se) {
  const epoch = Date.UTC(y, m - 1, d, h, mi, se),
    v = new Date(epoch);
  return v.getUTCFullYear() === y &&
    v.getUTCMonth() === m - 1 &&
    v.getUTCDate() === d &&
    h < 24 &&
    mi < 60 &&
    se < 60
    ? epoch
    : NaN;
}
function stamp(raw, order) {
  if (raw instanceof Date)
    return { epoch: raw.valueOf(), offset: 0, explicit: false };
  if (typeof raw === "number" || /^\d{5}(\.\d+)?$/.test(String(raw).trim())) {
    const n = Number(raw);
    return n > 20000 && n < 110000
      ? {
          epoch: Math.round(((n - 25569) * DAY) / 1000) * 1000,
          offset: 0,
          explicit: false,
        }
      : null;
  }
  let s = String(raw ?? "").trim(),
    m = s.match(
      /^(\d{4})[-/](\d{1,2})[-/](\d{1,2})(?:[ T](\d{1,2}):(\d{2})(?::(\d{2})(?:[.,]\d+)?)?)?\s*(Z|[+-]\d{2}:?\d{2})?$/i,
    );
  if (!m) {
    const a = s.match(
      /^(\d{1,2})[./-](\d{1,2})[./-](\d{4})(?:[ T](\d{1,2}):(\d{2})(?::(\d{2}))?)?$/,
    );
    if (!a) return null;
    m = [
      null,
      a[3],
      order === "mdy" ? a[1] : a[2],
      order === "mdy" ? a[2] : a[1],
      a[4],
      a[5],
      a[6],
      null,
    ];
  }
  const wall = utcParts(
    +m[1],
    +m[2],
    +m[3],
    +(m[4] || 0),
    +(m[5] || 0),
    +(m[6] || 0),
  );
  if (!finite(wall) || +m[1] < 1900 || +m[1] > 2200) return null;
  let offset = 0;
  if (m[7] && m[7].toUpperCase() !== "Z") {
    const off = m[7].replace(":", "");
    if (+off.slice(1, 3) > 14 || +off.slice(3) > 59) return null;
    offset =
      (off[0] === "-" ? -1 : 1) * (+off.slice(1, 3) * 60 + +off.slice(3));
  }
  return { epoch: wall - offset * 60000, offset, explicit: Boolean(m[7]) };
}
function median(a) {
  a.sort((x, y) => x - y);
  return a.length ? a[Math.floor((a.length - 1) / 2)] : NaN;
}
function civil(epoch, offset) {
  const d = new Date(epoch + offset * 60000);
  return {
    date: d.toISOString().slice(0, 10),
    h: d.getUTCHours(),
    weekday: d.getUTCDay(),
    month: d.getUTCMonth() + 1,
  };
}
function dateShift(date, n) {
  return new Date(Date.parse(date + "T00:00Z") + n * DAY)
    .toISOString()
    .slice(0, 10);
}
function zoneReader(zone) {
  if (!zone) return null;
  const format = new Intl.DateTimeFormat("en-GB", {
    timeZone: zone,
    timeZoneName: "longOffset",
    hour: "2-digit",
    hourCycle: "h23",
  });
  return (epoch) => {
    const z = format
      .formatToParts(new Date(epoch))
      .find((p) => p.type === "timeZoneName").value;
    const m = z.match(/GMT([+-])(\d+):(\d+)/);
    return m ? (m[1] === "-" ? -1 : 1) * (Number(m[2]) * 60 + Number(m[3])) : 0;
  };
}
function aggregate(table, cfg) {
  const map = cfg.map,
    records = new Map(),
    tz = zoneReader(cfg.zone);
  let rejected = 0,
    duplicates = 0,
    skipped = 0,
    explicit,
    firstOffset;
  const active = Object.keys(fields).filter(
    (k) => !["stamp", "room"].includes(k) && map[k] >= 0,
  );
  for (const source of table) {
    if (map.room >= 0 && String(source[map.room] ?? "") !== cfg.room) {
      skipped++;
      continue;
    }
    const dt = stamp(source[map.stamp], cfg.order);
    if (!dt) {
      rejected++;
      continue;
    }
    if (explicit === undefined) explicit = dt.explicit;
    if (explicit !== dt.explicit)
      throw Error(
        "The timestamp column mixes zoned and unzoned times. Use a consistent convention before importing.",
      );
    if (tz && !dt.explicit)
      throw Error(
        "A named time-zone conversion needs timestamps with Z or a UTC offset. For unzoned local timestamps select “Clock as written”.",
      );
    let vals = records.get(dt.epoch);
    if (vals) duplicates++;
    else {
      vals = { off: dt.offset, sum: {}, n: {} };
      records.set(dt.epoch, vals);
    }
    for (const k of active) {
      let v = num(source[map[k]]);
      if (!finite(v)) continue;
      if (cfg.unit === "F" && tempFields.has(k)) v = ((v - 32) * 5) / 9;
      if (
        (tempFields.has(k) && (v < -90 || v > 120)) ||
        (k === "rh" && (v < 0 || v > 100)) ||
        (k === "vel" && (v < 0 || v > 30)) ||
        (k === "met" && (v <= 0 || v > 15)) ||
        (k === "clo" && (v < 0 || v > 10))
      )
        continue;
      vals.sum[k] = (vals.sum[k] || 0) + v;
      vals.n[k] = (vals.n[k] || 0) + 1;
    }
  }
  const times = [...records.keys()].sort((a, b) => a - b);
  if (!times.length)
    throw Error(
      "No readable timestamps for this series. Check the timestamp column and date order.",
    );
  const gaps = [];
  for (let i = 1; i < times.length; i++) {
    const gap = (times[i] - times[i - 1]) / 60000;
    if (gap > 0) gaps.push(gap);
  }
  const cadence = cfg.cadence || median(gaps);
  if (!finite(cadence) || cadence <= 0 || cadence > 60.01)
    throw Error(
      "Hourly tags need observations at least once per hour. If this file has gaps, specify its nominal sample interval.",
    );
  const required = Math.max(1, Math.ceil((60 / cadence) * cfg.coverage - 1e-8));
  const hmap = new Map();
  let offPrior = null;
  for (const ms of times) {
    const v = records.get(ms),
      off = tz ? tz(ms) : v.off;
    if (firstOffset === undefined) firstOffset = off;
    if ((off - firstOffset) % 60 !== 0)
      throw Error(
        "This series changes its local UTC offset by a fraction of an hour. Use a fixed clock for hourly assessment.",
      );
    const slot = Math.floor((ms + off * 60000) / HOUR) * HOUR - off * 60000;
    let bin = hmap.get(slot);
    if (!bin) {
      bin = { offset: off, sum: {}, n: {} };
      hmap.set(slot, bin);
    }
    for (const k of active) {
      if (v.n[k]) {
        bin.sum[k] = (bin.sum[k] || 0) + v.sum[k] / v.n[k];
        bin.n[k] = (bin.n[k] || 0) + 1;
      }
    }
  }
  const slots = [...hmap.keys()].sort((a, b) => a - b);
  if ((slots.at(-1) - slots[0]) / HOUR > 24 * 366 * 12)
    throw Error(
      "The timestamps span over 12 years. Select one room and a shorter monitoring period.",
    );
  const hours = [];
  offPrior = hmap.get(slots[0]).offset;
  for (let epoch = slots[0]; epoch <= slots.at(-1); epoch += HOUR) {
    const b = hmap.get(epoch);
    offPrior = b?.offset ?? offPrior;
    const off = tz ? tz(epoch) : offPrior;
    const c = civil(epoch, off);
    const x = { ...c, epoch, offset: off };
    for (const k of Object.keys(fields)) {
      if (!["room", "stamp"].includes(k))
        x[k] = b?.n[k] >= required ? b.sum[k] / b.n[k] : NaN;
    }
    x.rawCount = b ? Math.max(0, ...Object.values(b.n)) : 0;
    hours.push(x);
  }
  return {
    hours,
    meta: {
      cadence,
      required,
      rejected,
      duplicates,
      skipped,
      rows: times.length,
      explicit,
    },
  };
}
function assess(input, cfg) {
  const h = input.hours,
    n = h.length,
    days = new Map(),
    nights = new Map();
  const make = (map, key) => {
    if (!map.has(key)) map.set(key, []);
    return map.get(key);
  };
  h.forEach((v, i) => {
    make(days, v.date).push(i);
    if (v.h >= 23 || v.h < 8)
      make(nights, v.h < 8 ? dateShift(v.date, -1) : v.date).push(i);
    v.top = finite(v.op) ? v.op : cfg.proxy && finite(v.air) ? v.air : NaN;
  });
  const daysList = [...days.keys()],
    outDaily = new Map(),
    adaptive = new Map();
  let ew = NaN;
  for (const date of daysList) {
    const ii = days.get(date);
    const current = h[ii[0]],
      allDay =
        current.h === 0 &&
        h[ii.at(-1)].h === 23 &&
        ii.length >= 23 &&
        ii.length <= 25;
    const archive = cfg.weather?.get(date);
    const observed = ii.map((i) => h[i].out);
    const daily = finite(archive)
      ? archive
      : allDay && observed.every(finite)
        ? observed.reduce((a, b) => a + b) / ii.length
        : NaN;
    if (finite(daily)) outDaily.set(date, daily);
  }
  if (cfg.weather)
    for (const [d, t] of cfg.weather) if (finite(t)) outDaily.set(d, t);
  const earliest = cfg.weather?.size
    ? [...outDaily.keys(), daysList[0]].sort()[0]
    : daysList[0];
  for (let d = earliest; d <= daysList.at(-1); d = dateShift(d, 1)) {
    const prior = Array.from({ length: 7 }, (_, i) =>
      outDaily.get(dateShift(d, -1 - i)),
    );
    const good = prior.every(finite);
    const prevailing = good ? prior.reduce((a, b) => a + b) / 7 : NaN;
    if (finite(ew) && finite(prior[0])) ew = 0.8 * ew + 0.2 * prior[0];
    else if (good) {
      const weights = [1, 0.8, 0.6, 0.5, 0.4, 0.3, 0.2];
      ew = prior.reduce((a, v, i) => a + v * weights[i], 0) / 3.8;
    } else ew = NaN;
    if (days.has(d)) adaptive.set(d, { prev: prevailing, run: ew });
  }
  const state = CRITERIA.map(() => new Uint8Array(n)),
    weight = CRITERIA.map(() => new Float64Array(n).fill(NaN)),
    idx = Object.fromEntries(CRITERIA.map((r, j) => [r.id, j]));
  function rule(k, i, on, val, cut = 0, valid = true) {
    if (!on) return;
    const j = idx[k];
    if (!valid) {
      state[j][i] = 4;
      return;
    }
    if (!finite(val)) {
      state[j][i] = 3;
      return;
    }
    state[j][i] = val > cut + 1e-9 ? 2 : 1;
    weight[j][i] = val;
  }
  const limDIN = { A: 25, B: 26, C: 27 }[cfg.region];
  let nAssumed = 0;
  for (let i = 0; i < n; i++) {
    const x = h[i],
      weekday = x.weekday !== 0 && x.weekday !== 6,
      office = weekday && x.h >= cfg.officeStart && x.h < cfg.officeEnd,
      school = weekday && x.h >= 9 && x.h < 16,
      living = x.h >= 9 && x.h < 22,
      season = x.month >= 5 && x.month <= 9;
    const ad = adaptive.get(x.date),
      p = finite(x.prev) ? x.prev : ad.prev,
      r = finite(x.run) ? x.run : ad.run;
    x.ash = finite(p) ? 0.31 * p + 21.3 : NaN;
    x.en = finite(r) ? 0.33 * r + 21.8 : NaN;
    const validA = !finite(p) || (p > 10 && p < 33.5),
      validE = !finite(r) || (r > 10 && r < 30);
    const a = x.top - x.ash,
      e = x.top - x.en,
      round = finite(e) ? Math.max(0, Math.floor(e + 0.5)) : NaN;
    const met = finite(x.met) ? x.met : cfg.met,
      clo = finite(x.clo) ? x.clo : cfg.clo,
      rh = finite(x.rh) ? x.rh : cfg.rh,
      v = finite(x.vel) ? x.vel : cfg.vel;
    const tr = finite(x.rad) ? x.rad : cfg.proxy ? x.air : NaN;
    const core = [x.air, tr, v, rh, met, clo].every(finite);
    const event =
      cfg.event && x.date >= cfg.event && x.date < dateShift(cfg.event, 7);
    let pm = x.pmv,
      st = x.set,
      pmInvalid = false,
      setInvalid = false;
    if (!finite(pm) && core) {
      try {
        pm = ThermalModels.pmv_ppd_iso(
          x.air,
          tr,
          v + Math.max(0, 0.3 * (met - 1)),
          rh,
          met,
          clo,
          0,
          { limit_inputs: true, round_output: false },
        ).pmv;
        pmInvalid = !finite(pm);
      } catch {
        pmInvalid = true;
      }
    }
    if (!finite(st) && core) {
      try {
        st = ThermalModels.set_tmp(
          x.air,
          tr,
          v,
          rh,
          met,
          clo,
          0,
          1.8258,
          101325,
          "sitting",
          "SI",
          true,
          { round: false },
        ).set;
        setInvalid = !finite(st);
      } catch {
        setInvalid = true;
      }
    }
    if (
      (!finite(x.pmv) || !finite(x.set)) &&
      core &&
      (!finite(x.rh) || !finite(x.vel) || !finite(x.met) || !finite(x.clo))
    )
      nAssumed++;
    x.modelPMV = pm;
    x.modelPPD = finite(pm)
      ? 100 - 95 * Math.exp(-0.03353 * pm ** 4 - 0.2179 * pm ** 2)
      : NaN;
    x.modelSET = st;
    rule(
      "pmv",
      i,
      office,
      pm,
      0.5,
      !pmInvalid && (!finite(pm) || Math.abs(pm) <= 2),
    );
    rule("ash", i, office, a, 0, validA);
    for (const k of ["en", "iso17"]) rule(k, i, office, e, 0, validE);
    for (const [prefix, sched] of [
      ["tm", office],
      ["bb", school],
    ]) {
      rule(prefix + "1", i, season && sched, round, 0, validE);
      rule(prefix + "3", i, season && sched, round, 4, validE);
    }
    rule("living", i, season && living, round, 0, validE);
    const night17 = x.h >= 22 || x.h < 7;
    for (const k of ["tm17", "ado", "fr"]) rule(k, i, night17, x.top - 26);
    rule("din", i, weekday && x.h >= 7 && x.h < 18, x.top - limDIN);
    rule("dinres", i, true, x.top - limDIN);
    rule("phi", i, true, x.top - 25);
    rule("hc", i, true, x.air - 26);
    if (cfg.event) rule("leed", i, event, st - 30, 0, !setInvalid);
    else state[idx.leed][i] = 3;
  }
  for (const [date, ii] of days) {
    const x = h[ii[0]];
    if (x.month < 5 || x.month > 9 || x.weekday === 0 || x.weekday === 6)
      continue;
    for (const [prefix, start, end] of [
      ["tm", cfg.officeStart, cfg.officeEnd],
      ["bb", 9, 16],
    ]) {
      const use = ii.filter((i) => h[i].h >= start && h[i].h < end);
      const j = idx[prefix + "1"];
      const complete =
        use.length === end - start &&
        use.every((i) => state[j][i] === 1 || state[j][i] === 2);
      const sum = complete ? use.reduce((a, i) => a + weight[j][i], 0) : NaN;
      for (const i of ii) rule(prefix + "2", i, true, sum, 6);
    }
  }
  for (const [night, ii] of nights) {
    const month = Number(night.slice(5, 7));
    if (month < 5 || month > 9) continue;
    const expected = 9 + (h[ii[0]].offset - h[ii.at(-1)].offset) / 60;
    const complete =
      h[ii[0]].h === 23 &&
      h[ii.at(-1)].h === 7 &&
      ii.length === expected &&
      ii.every((i) => finite(h[i].top));
    const mean = complete
      ? ii.reduce((a, i) => a + h[i].top, 0) / ii.length
      : NaN;
    for (const i of ii) {
      rule("tm26i", i, true, mean, 26);
      rule("tm26ii", i, true, mean, 27);
    }
  }
  return {
    h,
    state,
    weight,
    idx,
    days: daysList,
    meta: { ...input.meta, nAssumed },
    cfg,
  };
}
function unitKey(id, x) {
  const early =
    id === "tm17" || id === "ado" || id === "fr"
      ? 7
      : id === "tm26i" || id === "tm26ii"
        ? 8
        : 0;
  return x.h < early ? dateShift(x.date, -1) : x.date;
}
function summarize(result, j, from = 0, to = result.h.length) {
  const r = CRITERIA[j],
    flags = new Set(),
    usable = new Set(),
    unknown = new Set();
  let hit = 0,
    seen = 0,
    lost = 0,
    dose = 0;
  for (let i = from; i < to; i++) {
    const s = result.state[j][i];
    if (!s) continue;
    const key = unitKey(r.id, result.h[i]);
    if (s >= 3) {
      lost++;
      unknown.add(key);
      continue;
    }
    seen++;
    usable.add(key);
    if (s === 2) {
      hit++;
      flags.add(key);
      if (finite(result.weight[j][i])) dose += result.weight[j][i];
    }
  }
  return {
    hit: r.unit === "hour" ? hit : flags.size,
    seen: r.unit === "hour" ? seen : usable.size,
    missing: r.unit === "hour" ? lost : unknown.size,
    dose,
  };
}
