"use strict";
const $ = (id) => document.getElementById(id);
function element(tag, value, cls) {
  const node = document.createElement(tag);
  if (value !== undefined) node.textContent = value;
  if (cls) node.className = cls;
  return node;
}
function show(id, visible) {
  $(id).hidden = !visible;
}
function message(msg = "") {
  $("error").textContent = msg;
  show("error", Boolean(msg));
}
const fmt = (n, dec = 1) =>
  finite(n) ? n.toLocaleString("en-GB", { maximumFractionDigits: dec }) : "—";
const hourLabel = (x) => x.date + " " + String(x.h).padStart(2, "0") + ":00";
function timestamp(x) {
  const off = Math.abs(x.offset),
    sign = x.offset < 0 ? "-" : "+";
  const base = hourLabel(x).replace(" ", "T");
  return result.meta.explicit
    ? base +
        sign +
        String(Math.floor(off / 60)).padStart(2, "0") +
        ":" +
        String(off % 60).padStart(2, "0")
    : base;
}
function save(name, bytes, type) {
  const url = URL.createObjectURL(new Blob([bytes], { type })),
    a = element("a");
  a.href = url;
  a.download = name;
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
}
function options(sel, choices, selected) {
  const frag = document.createDocumentFragment();
  for (const [value, title] of choices) frag.append(new Option(title, value));
  sel.replaceChildren(frag);
  if (selected !== undefined) sel.value = String(selected);
}
function mapping(parent, id, title, headers, choice) {
  const label = element("label", title),
    sel = element("select");
  sel.id = id;
  options(
    sel,
    [[-1, "— Unmapped —"], ...headers.map((v, i) => [i, v])],
    choice,
  );
  label.append(sel);
  $(parent).append(label);
}
function sourceLink(url, title = "Source ↗") {
  const a = element("a", title);
  a.href = url;
  a.target = "_blank";
  a.rel = "noopener noreferrer";
  return a;
}
let file = null,
  headers = [],
  rows = [],
  weather = null,
  result = null,
  view = null,
  chosen = 0,
  generation = 0,
  weatherVersion = 0,
  loadingWeather = false;
function invalidate() {
  result = null;
  view = null;
  show("timeline", false);
  show("navResults", false);
  $("workResult").replaceChildren();
  $("busy").textContent = "";
  message();
}
function reset() {
  clearArchive();
  generation++;
  weatherVersion++;
  file = null;
  headers = [];
  rows = [];
  weather = null;
  loadingWeather = false;
  invalidate();
  $("file").value = "";
  $("weather").value = "";
  show("wmap", false);
  show("configure", false);
  show("sheetBox", false);
  $("run").disabled = false;
}
function dataRows(data) {
  if (!Array.isArray(data) || data.length < 2)
    throw Error("Include a header and at least one observation.");
  const hdr = data[0].map(
    (s, i) =>
      String(s ?? "")
        .replace(/^\uFEFF/, "")
        .trim() || "Column " + (i + 1),
  );
  if (hdr.length < 2)
    throw Error(
      "At least two columns are required. Separate text columns with commas, semicolons or tabs.",
    );
  const entries = data
    .slice(1)
    .filter((row) => row.some((v) => v !== null && String(v).trim() !== ""));
  if (!entries.length)
    throw Error("The file has column names but no observations.");
  if (entries.some((r) => r.length > hdr.length))
    throw Error(
      "A row has more cells than the header. Check delimiters and quoted values.",
    );
  return [hdr, entries];
}
async function textTable(f) {
  const parsed = FileReaders.csv.parse(await f.text(), {
    skipEmptyLines: "greedy",
    delimitersToGuess: [",", ";", "\t"],
  });
  if (parsed.errors.some((e) => e.type === "Quotes"))
    throw Error(
      "An unclosed or invalid quotation mark prevents reading this file.",
    );
  return dataRows(parsed.data);
}
function rooms() {
  const ri = +$("map-room").value;
  show("roomBox", ri >= 0);
  if (ri >= 0)
    options(
      $("room"),
      [...new Set(rows.map((r) => String(r[ri] ?? "")))].map((s) => [
        s,
        s || "(blank ID)",
      ]),
    );
}
async function readFile(f, reuse = false) {
  if (!f) return;
  if (!reuse) reset();
  else clearArchive();
  const ticket = ++generation;
  file = f;
  invalidate();
  show("configure", false);
  try {
    let data;
    if (/\.xlsx$/i.test(f.name)) {
      if (!reuse) {
        const names = await FileReaders.readSheetNames(f);
        if (ticket !== generation) return;
        options(
          $("sheet"),
          names.map((n) => [n, n]),
        );
      }
      show("sheetBox", true);
      const excel = await FileReaders.readXlsx(f, { sheet: $("sheet").value });
      data = dataRows(excel);
    } else if (/\.(csv|tsv|txt)$/i.test(f.name)) data = await textTable(f);
    else throw Error("Choose a CSV, TSV or .xlsx workbook.");
    if (ticket !== generation) return;
    [headers, rows] = data;
    $("fileTitle").textContent = f.name;
    $("filemeta").textContent =
      fmt(rows.length, 0) +
      " input rows · " +
      headers.length +
      " columns. Check the detected fields before evaluating.";
    $("basic").replaceChildren();
    $("other").replaceChildren();
    for (const [k, [name]] of Object.entries(fields))
      mapping(
        ["stamp", "room", "air", "op"].includes(k) ? "basic" : "other",
        "map-" + k,
        name,
        headers,
        guess(headers, k),
      );
    mapping(
      "other",
      "clock-column",
      "Separate time-of-day column (optional)",
      headers,
      -1,
    );
    rooms();
    $("map-room").onchange = rooms;
    show("configure", true);
  } catch (e) {
    if (ticket === generation) {
      message(e.message);
      if (/\.xlsx$/i.test(f.name) && !$("sheetBox").hidden) {
        show("configure", true);
        $("fileTitle").textContent = f.name;
        $("filemeta").textContent =
          "Select a worksheet with a header and observations.";
        $("basic").replaceChildren();
        $("other").replaceChildren();
        show("roomBox", false);
      }
      rows = [];
    }
  }
}
async function readWeather(f) {
  clearArchive();
  const ticket = ++weatherVersion;
  invalidate();
  weather = null;
  show("wmap", false);
  loadingWeather = Boolean(f);
  if (!f) return;
  try {
    const data = await textTable(f);
    if (ticket !== weatherVersion) return;
    weather = data;
    $("wmap").replaceChildren();
    mapping(
      "wmap",
      "wd",
      "Weather date",
      data[0],
      Math.max(0, guess(data[0], "stamp")),
    );
    const ti = guess(data[0], "out");
    mapping(
      "wmap",
      "wt",
      "Daily mean outdoor temperature",
      data[0],
      ti >= 0 ? ti : 1,
    );
    show("wmap", true);
  } catch (e) {
    if (ticket === weatherVersion) message(e.message);
  } finally {
    if (ticket === weatherVersion) loadingWeather = false;
  }
}
function config() {
  const cfg = {
    map: {},
    unit: $("unit").value,
    order: $("order").value,
    zone:
      $("zone").value === "custom"
        ? $("zoneName").value.trim()
        : $("zone").value,
    room: $("room").value,
    proxy: $("proxy").checked,
    event: $("event").value,
    region: $("region").value,
    weather: new Map(),
  };
  for (const k of Object.keys(fields)) cfg.map[k] = +$("map-" + k).value;
  if (
    cfg.map.stamp < 0 ||
    !Object.keys(fields).some(
      (k) =>
        !["stamp", "room", "out", "prev", "run"].includes(k) && cfg.map[k] >= 0,
    )
  )
    throw Error("Map a timestamp and at least one indoor measurement.");
  for (const k of ["officeStart", "officeEnd", "cadence", "coverage"])
    cfg[k] = num($(k).value);
  if (
    !Number.isInteger(cfg.officeStart) ||
    !Number.isInteger(cfg.officeEnd) ||
    cfg.officeEnd <= cfg.officeStart ||
    cfg.officeStart < 0 ||
    cfg.officeEnd > 24
  )
    throw Error(
      "Choose valid office hours with closing time after opening time.",
    );
  if ($("cadence").value !== "" && !(cfg.cadence > 0 && cfg.cadence <= 60))
    throw Error(
      "The nominal interval must be greater than zero and at most 60 minutes.",
    );
  for (const k of ["rh", "vel", "clo", "met"]) {
    cfg[k] = $("assume").checked ? num($(k).value) : NaN;
    if ($("assume").checked && !$(k).checkValidity())
      throw Error("Check the reference value for " + fields[k][0] + ".");
  }
  if (loadingWeather)
    throw Error("Wait for the outdoor weather file to finish loading.");
  if (weather) {
    const di = +$("wd").value,
      ti = +$("wt").value;
    if (di < 0 || ti < 0 || di === ti)
      throw Error("Choose distinct weather date and temperature columns.");
    for (const row of weather[1]) {
      const t = stamp(row[di], cfg.order);
      let v = num(row[ti]);
      if (!t || !finite(v)) continue;
      if (cfg.unit === "F") v = ((v - 32) * 5) / 9;
      const d = civil(t.epoch, t.offset).date;
      if (cfg.weather.has(d))
        throw Error(
          "The weather file has repeated dates. Supply one daily mean per date.",
        );
      if (v >= -90 && v <= 65) cfg.weather.set(d, v);
    }
    if (!cfg.weather.size)
      throw Error(
        "No valid daily outdoor means could be read from the weather file.",
      );
  }
  if (archiveData) cfg.weather = new Map(archiveData);
  return cfg;
}
function timeOfDay(v) {
  if (v instanceof Date) return v.toISOString().slice(11, 19);
  if (typeof v === "number" && v >= 0 && v < 1)
    return new Date(Math.round(v * 86400) * 1000).toISOString().slice(11, 19);
  return String(v ?? "").trim();
}
function combineDateTime(data, cfg) {
  const c = +$("clock-column").value;
  if (c < 0) return data;
  if (c === cfg.map.stamp)
    throw Error("Choose distinct date and time columns.");
  const d = cfg.map.stamp;
  cfg.map.stamp = headers.length;
  return data.map((r) => {
    const out = r.slice();
    const parsed = stamp(r[d], cfg.order);
    out[headers.length] = parsed
      ? civil(parsed.epoch, parsed.offset).date + "T" + timeOfDay(r[c])
      : "";
    return out;
  });
}
async function evaluate() {
  if (!rows.length) {
    message("Select a sheet with observations or upload another file.");
    return;
  }
  invalidate();
  $("run").disabled = true;
  $("busy").textContent = "Evaluating intervals…";
  const ticket = generation;
  await new Promise((resolve) => setTimeout(resolve, 25));
  try {
    if (ticket !== generation) return;
    const cfg = config(),
      table = combineDateTime(rows, cfg);
    result = assess(aggregate(table, cfg), cfg);
    const { h, meta, days } = result;
    if (!h.some((x) => x.rawCount > 0))
      throw Error(
        "No hourly values meet the selected sample coverage. Check the field mapping, units and nominal interval.",
      );
    $("date").min = days[0];
    $("date").max = days.at(-1);
    $("date").value = days[0];
    $("zoom").value = "all";
    $("summary").textContent =
      (cfg.map.room >= 0 ? cfg.room + " · " : "") +
      days[0] +
      " to " +
      days.at(-1) +
      " · " +
      fmt(h.length) +
      " hourly intervals · " +
      CRITERIA.length +
      " criteria.";
    const proxyHours = h.filter((x) => !finite(x.op) && finite(x.top)).length;
    $("quality").textContent =
      "Nominal interval " +
      fmt(meta.cadence, 2) +
      " min. Each hourly variable requires " +
      meta.required +
      " sample(s). " +
      fmt(meta.rejected) +
      " unreadable timestamps and " +
      fmt(meta.duplicates) +
      " duplicate timestamps (averaged). Operative temperature uses the air proxy in " +
      fmt(proxyHours) +
      " hours. Schedule clock: " +
      (cfg.zone || "as written") +
      ".";
    $("workHour").min = days[0] + "T00:00";
    $("workHour").max = days.at(-1) + "T23:59";
    $("workHour").value = hourLabel(h[0]).replace(" ", "T");
    show("timeline", true);
    show("navResults", true);
    chosen = result.idx.tm17;
    renderView();
    $("timeline").scrollIntoView();
    $("busy").textContent = "Evaluation complete.";
  } catch (e) {
    invalidate();
    message(e.message);
  } finally {
    $("run").disabled = false;
  }
}
const colors = ["#f0efe8", "#b9cebb", "#a13f25", "#c4c6cf", "#776880"];
const nightRows = new Set(["tm17", "ado", "tm26i", "tm26ii", "fr"]);
const doseRows = new Set(["ash", "en", "iso17", "din", "dinres", "leed", "fr"]);
const indexed = CRITERIA.map((r, j) => ({ ...r, j }));
function groupState(j, ids) {
  let clear = false,
    missing = false,
    outside = false;
  for (const i of ids) {
    const s = result.state[j][i];
    if (s === 2) return 2;
    if (s === 1) clear = true;
    if (s === 3) missing = true;
    if (s === 4) outside = true;
  }
  return missing ? 3 : outside ? 4 : clear ? 1 : 0;
}
const traceFields = {
  top: ["Operative temperature","°C"], air: ["Indoor air temperature","°C"],
  rad: ["Mean radiant temperature","°C"], out: ["Outdoor air (uploaded)","°C"],
  rh: ["Relative humidity","%"], vel: ["Air speed","m/s"], modelPMV: ["PMV",""],
  modelPPD: ["PPD","%"], modelSET: ["SET","°C"],
  ash: ["ASHRAE adaptive upper limit","°C"], en: ["EN adaptive upper limit","°C"]
};
function renderView() {
  if (!result) return;
  const { h } = result,
    zoom = $("zoom").value,
    overview = zoom === "all",
    date = $("date").value || result.days[0],
    end = overview ? null : dateShift(date, zoom === "day" ? 1 : 7);
  show("startBox", !overview);
  let lo = overview ? 0 : h.findIndex((x) => x.date >= date),
    hi = overview ? h.length : h.findIndex((x) => x.date >= end);
  if (lo < 0) lo = h.length;
  if (hi < 0) hi = h.length;
  const bins = [];
  for (let i = lo; i < hi; i++) {
    const prev = bins.at(-1);
    if (overview && prev && h[prev[0]].date === h[i].date) prev.push(i);
    else bins.push([i]);
  }
  const selected = indexed.filter(
    (r) =>
      ({
        all: true,
        hour: r.unit === "hour",
        day: r.unit === "day",
        night: nightRows.has(r.id),
      })[$("filter").value],
  );
  if (!selected.some((r) => r.j === chosen) && selected.length)
    chosen = selected[0].j;
  const rowStates = new Map(
    selected.map((r) => [r.j, bins.map((b) => groupState(r.j, b))]),
  );
  view = { lo, hi, bins, overview, selected, rowStates, canvas: [], trace: [] };
  $("pos").max = Math.max(0, bins.length - 1);
  $("pos").value = 0;
  const key = $("traceVar").value || "top";
  const [label,unit] = traceFields[key];
  $("hoverValues").textContent = "";
  const chart = $("chart");
  chart.replaceChildren();
  $("results").replaceChildren();
  const tip = element("div", undefined, "timeline-tip");
  tip.hidden = true;
  chart.append(tip);
  function chartRow(title, count, kind, j) {
    const row = element("div", undefined, "row"),
      name = element(j === undefined ? "span" : "button", title, "label"),
      c = element("canvas", undefined, kind),
      n = element("span", count, "count");
    c.setAttribute("aria-hidden", "true");
    if (j !== undefined)
      name.onclick = () => {
        chosen = j;
        inspect();
      };
    function hover(e) {
      if (!bins.length) return;
      const rect = c.getBoundingClientRect();
      const bin = Math.max(0, Math.min(bins.length - 1, Math.floor((e.clientX - rect.left) * bins.length / rect.width)));
      const ids = bins[bin], x = h[ids[0]], trace = view.trace[bin];
      const lines = [overview ? x.date : timestamp(x).replace("T", " ")];
      if (j !== undefined) {
        lines.push(title);
        if (overview) {
          const counts = Array(STATES.length).fill(0);
          for (const i of ids) counts[result.state[j][i]]++;
          lines.push(counts.map((v,k) => v ? v + " h " + STATES[k] : "").filter(Boolean).join(" · "));
        } else lines.push(STATES[result.state[j][ids[0]]]);
      }
      if (overview) {
        lines.push(trace ? label + " " + unit + " · mean " + fmt(trace.avg,2) + " · range " + fmt(trace.min,2) + "–" + fmt(trace.max,2) : label + " unavailable");
      } else {
        lines.push(label + "  " + (finite(x[key]) ? fmt(x[key],2) + " " + unit : "unavailable"));
        for (const [label, value, unit] of [["Air",x.air," °C"], [finite(x.op) ? "Operative" : "Operative (air proxy)",x.top," °C"], ["RH",x.rh,"%"], ["PMV",x.modelPMV,""], ["PPD",x.modelPPD,"%"], ["SET",x.modelSET," °C"]]) {
          if (finite(value)) lines.push(label + "  " + fmt(value, label === "PMV" ? 2 : 1) + unit);
        }
        if (!finite(x.top)) lines.push("Operative temperature unavailable");
      }
      $("hoverValues").textContent = lines.join(" · ");
      tip.textContent = lines.join("\n");
      tip.hidden = false;
      tip.style.left = Math.max(4, Math.min(e.clientX + 14, window.innerWidth - tip.offsetWidth - 6)) + "px";
      tip.style.top = (e.clientY + 12 + tip.offsetHeight < window.innerHeight ? e.clientY + 12 : Math.max(4, e.clientY - tip.offsetHeight - 10)) + "px";
      return bin;
    }
    c.onpointerenter = hover;
    c.onmousemove = hover;
    c.onpointermove = hover;
    c.onpointerleave = (e) => { if (e.pointerType !== "touch") tip.hidden = true; };
    c.onpointerdown = (e) => {
      const bin = hover(e);
      if (bin === undefined) return;
      if (j !== undefined) chosen = j;
      $("pos").value = bin;
      inspect();
    };
    row.append(name, c, n);
    chart.append(row);
    view.canvas.push({ c, kind, j });
  }
  chartRow(label + (unit ? " · " + unit : ""), "", "trace");
  chartRow(overview ? "Civil date" : "Local clock", "", "axis");
  if (!bins.length) {
    chart.append(element("p", "No intervals in this window."));
    comparison();
    inspect();
    return;
  }
  for (const ids of bins) {
    const t = ids.map((i) => h[i][key]),
      valid = t.filter(finite);
    view.trace.push(
      valid.length
        ? {
            min: Math.min(...valid),
            max: Math.max(...valid),
            avg: valid.reduce((a, b) => a + b) / valid.length,
          }
        : null,
    );
  }
  const bounds = view.trace.reduce(
    (a, t) => (t ? [Math.min(a[0], t.min), Math.max(a[1], t.max)] : a),
    [Infinity, -Infinity],
  );
  const step = key === "vel" ? 0.05 : key === "modelPMV" ? 0.25 : 1;
  view.min = Math.floor(bounds[0] / step) * step;
  view.max = Math.max(view.min + step, Math.ceil(bounds[1] / step) * step);
  view.unit = unit;
  for (const r of selected) {
    const s = summarize(result, r.j, lo, hi);
    chartRow(
      r.name,
      fmt(s.hit, 0) + " " + { hour: "h", day: "d", night: "n" }[r.unit],
      "band",
      r.j,
    );
    const tr = element("tr");
    for (const v of [
      r.name,
      fmt(s.hit) + " " + r.unit + (s.hit === 1 ? "" : "s"),
      fmt(s.seen),
      fmt(s.missing),
      doseRows.has(r.id) ? fmt(s.dose, 2) + " K·h" : "—",
    ])
      tr.append(element("td", v));
    $("results").append(tr);
  }
  comparison();
  inspect();
}
function draw() {
  if (!view || !result) return;
  const { bins } = view,
    n = bins.length;
  if (!n) return;
  for (const { c, kind, j } of view.canvas) {
    const w = Math.max(1, c.clientWidth),
      h = c.clientHeight,
      scale = Math.min(2, window.devicePixelRatio || 1);
    c.width = Math.round(w * scale);
    c.height = Math.round(h * scale);
    const ctx = c.getContext("2d");
    ctx.scale(scale, scale);
    const dx = w / n;
    if (kind === "band") {
      const statuses = view.rowStates.get(j);
      // At subpixel resolution keep any flagged interval visible within its pixel.
      for (let pixel = 0; pixel < w; pixel++) {
        const start = Math.floor((pixel * n) / w),
          end = Math.min(
            n,
            Math.max(start + 1, Math.floor(((pixel + 1) * n) / w)),
          );
        let code = 0;
        for (let i = start; i < end; i++) {
          const s = statuses[i];
          if (s === 2) {
            code = 2;
            break;
          }
          if (s === 3 || (!code && s) || (s === 4 && code === 1)) code = s;
        }
        ctx.fillStyle = colors[code];
        ctx.fillRect(pixel, 1, 1, h - 2);
      }
    } else if (kind === "axis") {
      ctx.font = "10px Arial";
      ctx.fillStyle = "#45574f";
      if (view.overview) {
        const count = Math.min(n, Math.max(1, Math.floor(w / 75)));
        for (let k = 0; k < count; k++) {
          const i = Math.floor(k * n / count);
          ctx.fillText(result.h[bins[i][0]].date.slice(5), i * dx + 2, 15);
        }
      } else {
        const step = [1, 2, 3, 6, 12, 24].find(v => v * dx >= 39) || 24;
        let dateEnd = -1, timeEnd = -1;
        bins.forEach((ids, i) => {
          const x = result.h[ids[0]], left = i * dx + 2;
          if ((!i || x.h === 0) && left > dateEnd && left + 31 <= w) {
            ctx.fillText(x.date.slice(5), left, 11);
            dateEnd = left + 30;
          }
          if (x.h % step === 0 && left > timeEnd && left + 27 <= w) {
            ctx.fillText(String(x.h).padStart(2, "0") + ":00", left, 26);
            timeEnd = left + 29;
          }
        });
      }
    } else if (finite(view.min) && finite(view.max)) {
      const y = (t) =>
        5 + (h - 18) * (1 - (t - view.min) / (view.max - view.min));
      ctx.strokeStyle = "#d7dfd7";
      ctx.fillStyle = "#596c62";
      ctx.font = "10px Arial";
      for (const t of [view.min, (view.min + view.max) / 2, view.max]) {
        ctx.beginPath();
        ctx.moveTo(0, y(t));
        ctx.lineTo(w, y(t));
        ctx.stroke();
        ctx.fillText(fmt(t, 2) + " " + view.unit, 2, y(t) + 9);
      }
      ctx.strokeStyle = "#a7c0ac";
      view.trace.forEach((v, i) => {
        if (v) {
          ctx.beginPath();
          ctx.moveTo((i + 0.5) * dx, y(v.min));
          ctx.lineTo((i + 0.5) * dx, y(v.max));
          ctx.stroke();
        }
      });
      ctx.strokeStyle = "#205847";
      let begun = false;
      ctx.beginPath();
      view.trace.forEach((v, i) => {
        if (!v) {
          begun = false;
          return;
        }
        const x = (i + 0.5) * dx;
        if (begun) ctx.lineTo(x, y(v.avg));
        else ctx.moveTo(x, y(v.avg));
        begun = true;
      });
      ctx.stroke();
      if (n === 1 && view.trace[0])
        ctx.fillRect(w / 2 - 2, y(view.trace[0].avg) - 2, 4, 4);
    }
    if (kind !== "axis") {
      const cursor = (Number($("pos").value) + 0.5) * dx;
      ctx.strokeStyle = "#172f28";
      ctx.beginPath();
      ctx.moveTo(cursor, 0);
      ctx.lineTo(cursor, h);
      ctx.stroke();
    }
  }
}
function inspect() {
  if (!view || !view.bins.length) {
    $("modelReadout").textContent = "";
    $("readout").textContent = "";
    $("detail").textContent = "";
    return;
  }
  const ids = view.bins[+$("pos").value] || view.bins[0],
    x = result.h[ids[0]],
    r = CRITERIA[chosen],
    values = ids.map((i) => result.state[chosen][i]),
    flagged = values.filter((v) => v === 2).length,
    missing = values.filter((v) => v >= 3).length;
  const modelValues = [["PMV", "modelPMV", ""], ["PPD", "modelPPD", "%"], ["SET", "modelSET", " °C"]];
  $("modelReadout").textContent = (view.overview ? "Daily range of hourly estimates: " : "Hourly estimates: ") +
    modelValues.map(([label, key, unit]) => {
      const vals = ids.map(i => result.h[i][key]).filter(finite);
      if (!vals.length) return label + " unavailable";
      const low = Math.min(...vals), high = Math.max(...vals);
      return label + " " + fmt(low, 2) + (high > low ? " to " + fmt(high, 2) : "") + unit;
    }).join(" · ");
  $("readout").textContent = view.overview ? x.date : timestamp(x);
  $("detail").textContent = view.overview
    ? r.name +
      " · " +
      flagged +
      " flagged hour slots, " +
      values.filter((v) => v === 1).length +
      " clear, " +
      missing +
      " missing or outside range, " +
      values.filter((v) => v === 0).length +
      " outside window."
    : r.name +
      " · " +
      STATES[values[0]] +
      ". Operative temperature " +
      fmt(x.top) +
      " °C. " +
      r.scope +
      ".";
  draw();
}
function comparison() {
  if (!view) return;
  const { lo, hi } = view,
    A = result.idx[$("pairA").value],
    B = result.idx[$("pairB").value],
    counts = [0, 0, 0, 0],
    nights = new Map();
  for (let i = lo; i < hi; i++) {
    const a = result.state[A][i],
      b = result.state[B][i],
      x = result.h[i];
    if (a > 0 && a < 3 && b > 0 && b < 3)
      counts[(a === 2 ? 1 : 0) + (b === 2 ? 2 : 0)]++;
    if (x.h >= 22 || x.h < 8) {
      const key = x.h < 8 ? dateShift(x.date, -1) : x.date;
      if (!nights.has(key)) nights.set(key, []);
      nights.get(key).push(i);
    }
  }
  function describe(c, unit) {
    const total = c.reduce((a, b) => a + b, 0);
    return (
      fmt(total) +
      " matched " +
      unit +
      ". Both flagged " +
      fmt(c[3]) +
      ", A only " +
      fmt(c[1]) +
      ", B only " +
      fmt(c[2]) +
      ", neither " +
      fmt(c[0]) +
      "."
    );
  }
  $("pairResult").textContent = describe(counts, "hours");
  $("pairBar").replaceChildren();
  [3, 1, 2, 0].forEach((k, i) => {
    const s = element("span");
    s.style.flex = String(counts[k]);
    s.style.background = ["#8c452e", "#ce9058", "#557e87", "#bed1c2"][i];
    $("pairBar").append(s);
  });
  const disagreements = [];
  const ncounts = [0, 0, 0, 0],
    bIdx = result.idx[$("nightCat").value];
  for (const ids of nights.values()) {
    const x = result.h[ids[0]],
      y = result.h[ids.at(-1)];
    if (
      x.h !== 22 ||
      y.h !== 7 ||
      ids.length !== 10 + (x.offset - y.offset) / 60
    )
      continue;
    const old = ids
      .filter((i) => result.h[i].h !== 7)
      .map((i) => result.state[result.idx.tm17][i]);
    const fresh = ids
      .filter((i) => result.h[i].h !== 22)
      .map((i) => result.state[bIdx][i]);
    if (![...old, ...fresh].every((s) => s === 1 || s === 2)) continue;
    const code = (old.includes(2) ? 1 : 0) + (fresh.includes(2) ? 2 : 0);
    ncounts[code]++;
    if (code === 1 || code === 2)
      disagreements.push(
        x.date + " · " + (code === 1 ? "2017 only" : "2026 only"),
      );
  }
  $("nightDates").textContent = disagreements.length
    ? disagreements.join("  /  ")
    : "No disagreements among the matched nights in this window.";
  $("nightResult").textContent = describe(ncounts, "nights")
    .replace("A only", "2017 only")
    .replace("B only", "2026 only");
}
function exportCSV() {
  if (!view) return;
  const metrics = view.selected,
    header = [
      "local_hour_start",
      "operative_C",
      "operative_source",
      "air_C",
      "outdoor_C",
      "adaptive_ASHRAE_upper_C",
      "adaptive_EN_upper_C",
      "PMV",
      "PPD_pct",
      "SET_C",
      "clock",
      "nominal_interval_min",
      "minimum_hourly_samples",
      "DIN_region",
      "office_start",
      "office_end",
      "seven_day_event_start",
      "reference_RH_pct",
      "reference_velocity_m_s",
      "reference_met",
      "reference_clo",
      ...metrics.flatMap((r) => [r.id + "_status", r.id + "_quantity"]),
    ];
  const lines = [header.join(",")],
    cfg = result.cfg;
  const v = (n) => (finite(n) ? Number(n.toFixed(5)) : "");
  for (let i = view.lo; i < view.hi; i++) {
    const x = result.h[i],
      row = [
        timestamp(x),
        v(x.top),
        finite(x.op) ? "measured" : finite(x.top) ? "air proxy" : "missing",
        v(x.air),
        v(x.out),
        v(x.ash),
        v(x.en),
        v(x.modelPMV),
        v(x.modelPPD),
        v(x.modelSET),
        cfg.zone || "as written",
        result.meta.cadence,
        result.meta.required,
        cfg.region,
        cfg.officeStart,
        cfg.officeEnd,
        cfg.event,
        v(cfg.rh),
        v(cfg.vel),
        v(cfg.met),
        v(cfg.clo),
      ];
    for (const r of metrics)
      row.push(STATES[result.state[r.j][i]], v(result.weight[r.j][i]));
    lines.push(row.join(","));
  }
  save(
    "thermal-exposure-tags.csv",
    lines.join("\r\n") + "\r\n",
    "text/csv;charset=utf-8",
  );
}
function workScenario() {
  const host = $("workResult");
  host.replaceChildren();
  const append = (label, txt, url) => {
    const p = element("p");
    p.append(
      element("strong", label + " · "),
      document.createTextNode(txt + " "),
    );
    if (url) p.append(sourceLink(url));
    host.append(p);
  };
  if (!result) return;
  const at = $("workHour").value.replace("T", " "),
    matching = result.h.filter((x) => hourLabel(x) === at),
    minutes = num($("workMin").value),
    rest = num($("rest").value),
    shift = num($("shift").value);
  if (matching.length !== 1) {
    host.textContent = matching.length
      ? "This clock hour is repeated at a time-zone transition. Choose an unambiguous hour."
      : "Choose an hour from the uploaded time series.";
    return;
  }
  if (
    !Number.isInteger(minutes) ||
    minutes < 1 ||
    minutes > 60 ||
    !Number.isInteger(shift) ||
    shift < 1 ||
    shift > 1440
  ) {
    host.textContent =
      "Enter a work duration of 1–60 whole minutes and a usual daily duration of 1–1,440 minutes.";
    return;
  }
  const x = matching[0],
    wg = finite(x.wbgt) ? x.wbgt : 0.7 * x.wet + 0.3 * x.globe,
    avg = minutes === 60 ? wg : (wg * minutes + rest * (60 - minutes)) / 60;
  append(
    "ISO 7243",
    finite(wg)
      ? "Work-area WBGT " +
          fmt(wg, 2) +
          " °C. " +
          (finite(avg)
            ? "Work–rest weighted mean " + fmt(avg, 2) + " °C."
            : "Supply a rest-area WBGT for the time-weighted mean.")
      : "Requires measured WBGT, or natural wet-bulb and globe temperature for an environment without direct solar load.",
    "https://www.iso.org/standard/67188.html",
  );
  const [tlv, al] =
    minutes >= 45
      ? [28, 25]
      : minutes >= 30
        ? [29, 26]
        : minutes >= 15
          ? [30, 27]
          : [31.5, 29];
  const threshold = (v, t) => (v > t ? "above" : v === t ? "at" : "below");
  append(
    "ACGIH moderate-work screening",
    finite(avg)
      ? "The weighted WBGT is " +
          threshold(avg, tlv) +
          " the acclimatized screen (" +
          tlv +
          " °C) and " +
          threshold(avg, al) +
          " the unacclimatized screen (" +
          al +
          " °C)."
      : "Needs a work–rest weighted WBGT.",
    "https://www.ccohs.ca/oshanswers/phys_agents/heat/heat_control.html",
  );
  host.append(
    element(
      "p",
      "The screen assumes conventional light work clothing with zero clothing adjustment, moderate work, normal breaks and an eight-hour workday. A boundary between two work fractions uses the higher work fraction.",
      "hint",
    ),
  );
  const stages =
    $("experience").value === "new"
      ? [0.2, 0.4, 0.6, 0.8, 1]
      : [0.5, 0.6, 0.8, 1];
  append(
    "NIOSH acclimatization schedule",
    stages
      .map((s, i) => "day " + (i + 1) + " ≤" + fmt(shift * s, 1) + " min")
      .join(", ") +
      ". Maximum scheduled exposure based on the entered usual hot-work duration.",
    "https://www.cdc.gov/niosh/heat-stress/recommendations/acclimatization.html",
  );
  const met = num($("workMet").value),
    clo = num($("workClo").value),
    tr = finite(x.rad) ? x.rad : result.cfg.proxy ? x.air : NaN;
  const vel = finite(x.vel) ? x.vel : result.cfg.vel,
    rh = finite(x.rh) ? x.rh : result.cfg.rh;
  let msg =
    "Needs air and radiant temperature, air speed, humidity, work clothing and metabolic rate.";
  if (
    [x.air, tr, vel, rh, met, clo].every(finite) &&
    $("workMet").checkValidity() &&
    $("workClo").checkValidity()
  ) {
    try {
      const ph = ThermalModels.phs(
        x.air,
        tr,
        vel,
        rh,
        met,
        clo,
        "standing",
        0,
        "7933-2023",
        { acclimatized: +$("phsAccl").value, duration: minutes, round: false },
      );
      msg = finite(ph.t_re)
        ? "Predicted end rectal temperature " +
          fmt(ph.t_re, 2) +
          " °C and total water loss " +
          fmt(ph.sweat_loss_g, 0) +
          " g."
        : "Inputs fall outside the model domain.";
    } catch {
      msg = "The PHS model could not evaluate these inputs.";
    }
  }
  append(
    "ISO 7933:2023 PHS",
    msg +
      " Single constant exposure segment, standing, 75 kg, 1.80 m, initial core temperature 36.8 °C. Previous heat exposure and recovery are excluded.",
    "https://www.iso.org/standard/78240.html",
  );
}
function inventory() {
  const item = INVENTORY[Number($("inventoryPick").value)],
    host = $("inventoryInfo");
  host.replaceChildren();
  const grid = element("dl", undefined, "inventory");
  const fields = {
    time: "Time calculation",
    additional: "Other time calculations",
    window: "Time window",
    inputs: "Direct inputs / other variables",
    building: "Building typology",
    stage: "New / existing",
    status: "Status",
    population: "Population",
    cutoff: "Threshold or decision rule",
    authority: "When it applies",
  };
  for (const [k, v] of Object.entries(fields)) {
    grid.append(element("dt", v), element("dd", item[k] || "—"));
  }
  host.append(grid);
  const p = element("p");
  item.links.forEach((url, i) =>
    p.append(
      sourceLink(url, "Source " + (i + 1) + " ↗"),
      document.createTextNode("  "),
    ),
  );
  host.append(p);
}
function init() {
  $("file").onchange = (e) => readFile(e.target.files[0]);
  $("sheet").onchange = () => readFile(file, true);
  setupArchive();
  $("clear").onclick = reset;
  const drop = $("drop");
  for (const type of ["dragenter", "dragover"])
    drop.addEventListener(type, (e) => {
      e.preventDefault();
      drop.classList.add("over");
    });
  drop.ondragleave = () => drop.classList.remove("over");
  drop.ondrop = (e) => {
    e.preventDefault();
    drop.classList.remove("over");
    readFile(e.dataTransfer.files[0]);
  };
  $("template").onclick = () =>
    save(
      "indoor-exposure-header.csv",
      "timestamp,room,indoor_air_C,operative_temperature_C,mean_radiant_C,outdoor_temperature_C,relative_humidity_pct,air_speed,met,clo\r\n",
      "text/csv",
    );
  $("weather").onchange = (e) => readWeather(e.target.files[0]);
  $("zone").onchange = () => show("zcustom", $("zone").value === "custom");
  $("assume").onchange = () => show("refs", $("assume").checked);
  $("configure").addEventListener("change", (e) => {
    if (!["sheet", "weather"].includes(e.target.id)) invalidate();
  });
  $("run").onclick = evaluate;
  options($("traceVar"), Object.entries(traceFields).map(([k,[name]])=>[k,name]));
  $("traceVar").onchange = renderView;
  $("zoom").onchange = renderView;
  $("date").onchange = renderView;
  $("filter").onchange = renderView;
  $("pos").oninput = inspect;
  $("export").onclick = exportCSV;
  $("worker").onclick = workScenario;
  $("work").addEventListener("input", () => $("workResult").replaceChildren());
  const counts = [
    ["Hours over a limit", 9],
    ["Accumulated exceedance (degree-hours)", 7],
    ["Prior outdoor temperature history", 7],
    ["Fixed clock hours", 4],
    ["Separate nighttime test", 2],
    ["Count of hot nights", 1],
    ["Consecutive hot nights", 0],
    ["Overnight physiological carryover", 0],
    ["Individual circadian phase", 0],
  ];
  for (const [name, n] of counts) {
    const line = element("div", undefined, "feature"),
      bar = element("meter");
    bar.min = 0;
    bar.max = 11;
    bar.value = n;
    bar.setAttribute("aria-label", name);
    line.append(element("span", name), bar, element("b", n + " / 11"));
    $("features").append(line);
  }
  const choices = CRITERIA.map((r) => [r.id, r.name]);
  options($("pairA"), choices, "tm17");
  options($("pairB"), choices, "tm26ii");
  for (const id of ["pairA", "pairB", "nightCat"]) $(id).onchange = comparison;
  STATES.forEach((s, i) => {
    const item = element("span"),
      sw = element("i", undefined, "swatch");
    sw.style.background = colors[i];
    item.append(sw, document.createTextNode(s));
    $("legend").append(item);
  });
  for (const r of CRITERIA) {
    const div = element("div", undefined, "method");
    div.append(
      element("b", r.name),
      element("p", r.notes),
      sourceLink(r.source),
    );
    $("methodList").append(div);
  }
  options(
    $("inventoryPick"),
    INVENTORY.map((r, j) => [j, r.name]),
    0,
  );
  $("inventoryPick").onchange = inventory;
  inventory();
  let timer;
  window.addEventListener("resize", () => {
    clearTimeout(timer);
    timer = setTimeout(draw, 100);
  });
}
init();
