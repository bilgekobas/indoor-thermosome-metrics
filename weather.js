let archiveData = null;
let places = [];
let archiveVersion = 0;
const archiveHint = "Dates come from the selected room, including 30 earlier days for adaptive calculations.";

function clearArchive(clearPlaces = true) {
  archiveVersion++;
  archiveData = null;
  $("archiveStatus").textContent = archiveHint;
  if (clearPlaces) {
    places = [];
    show("placeBox", false);
  }
}

async function weatherJSON(endpoint, params) {
  const response = await fetch(endpoint + "?" + new URLSearchParams(params));
  if (!response.ok) throw Error("Weather service returned HTTP " + response.status + ". Try again or upload daily weather.");
  return response.json();
}

function setupArchive() {
  $("weatherCity").oninput = () => { clearArchive(); invalidate(); };
  $("findPlace").onclick = async () => {
    clearArchive();
    invalidate();
    const version = archiveVersion;
    try {
      const name = $("weatherCity").value.trim();
      if (name.length < 2) throw Error("Enter a city or town first.");
      $("archiveStatus").textContent = "Searching locations…";
      const data = await weatherJSON("https://geocoding-api.open-meteo.com/v1/search", {name, count: 8, language: "en"});
      if (version !== archiveVersion) return;
      places = data.results || [];
      if (!places.length) throw Error("No matching location. Try a nearby town.");
      options($("placeList"), places.map((p, i) => [String(i), [p.name, p.admin1, p.country].filter(Boolean).join(", ")]));
      show("placeBox", true);
      $("archiveStatus").textContent = "Select the matching location, then fetch its weather.";
    } catch (e) { if (version === archiveVersion) $("archiveStatus").textContent = e.message; }
  };
  $("getArchive").onclick = async () => {
    clearArchive(false);
    invalidate();
    const version = archiveVersion;
    try {
      const place = places[Number($("placeList").value)];
      const cfg = config();
      const hours = aggregate(combineDateTime(rows, cfg), cfg).hours;
      const first = hours[0].date, last = hours[hours.length - 1].date;
      const from = dateShift(first, -30);
      $("archiveStatus").textContent = "Fetching daily temperatures for " + from + " through " + last + "…";
      const data = await weatherJSON("https://archive-api.open-meteo.com/v1/archive", {
        latitude: place.latitude, longitude: place.longitude, start_date: from, end_date: last,
        daily: "temperature_2m_mean", timezone: cfg.zone || place.timezone || "auto", models: "era5"
      });
      if (version !== archiveVersion) return;
      const values = data.daily.time.map((day, i) => [day, data.daily.temperature_2m_mean[i]]).filter(pair => Number.isFinite(pair[1]));
      if (!values.length) throw Error("No historical temperatures available for this range.");
      archiveData = new Map(values);
      weatherVersion++; loadingWeather = false; weather = null; $("weather").value = ""; show("wmap", false);
      invalidate();
      $("archiveStatus").textContent = place.name + " · " + data.timezone + " · " + from + " through " + last + " · " + values.length + " of " + (1 + Math.round((Date.parse(last)-Date.parse(from))/86400000)) + " daily means available. Ready to evaluate.";
    } catch (e) { if (version === archiveVersion) $("archiveStatus").textContent = e.message; }
  };
  $("configure").addEventListener("change", e => {
    if (["room","placeList","zone","zoneName","order","clock-column","map-stamp","map-room"].includes(e.target.id)) clearArchive(false);
  });
}
