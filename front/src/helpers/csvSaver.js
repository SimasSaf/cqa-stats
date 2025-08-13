import { logToVisualConsole } from "../components/visualConsoleBus";

export function toCSV(data, opts = {}) {
  const { headers, delimiter = ",", includeBOM = true } = opts;

  if (!Array.isArray(data) || data.length === 0) {
    logToVisualConsole("No data to convert to CSV", "error");
    return includeBOM ? "\uFEFF" : "";
  }

  const rows = [];
  const isArrayOfArrays = Array.isArray(data[0]);
  let cols = headers;
  if (!isArrayOfArrays && !cols) {
    cols = Object.keys(data[0]);
  }

  if (!isArrayOfArrays && cols && cols.length) {
    rows.push(cols);
  }

  if (isArrayOfArrays) {
    for (const arr of data) rows.push(arr);
  } else {
    for (const obj of data) rows.push((cols || Object.keys(obj)).map(k => obj[k]));
  }

  const csv = rows.map(r => r.map(v => csvEscape(v, delimiter)).join(delimiter)).join("\n");
  logToVisualConsole(`CSV created with ${rows.length - (cols ? 1 : 0)} rows`, "success");
  return (includeBOM ? "\uFEFF" : "") + csv;
}

export async function saveCSV(data, filename = "data.csv", opts = {}) {
  try {
    const csv = toCSV(data, opts);
    if (!csv || csv.trim() === "") {
      logToVisualConsole("No CSV generated, nothing to save", "error");
      return;
    }

    const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });

    if (window.showSaveFilePicker) {
      try {
        const handle = await window.showSaveFilePicker({
          suggestedName: filename,
          types: [{ description: "CSV file", accept: { "text/csv": [".csv"] } }],
        });
        const writable = await handle.createWritable();
        await writable.write(blob);
        await writable.close();
        logToVisualConsole(`CSV saved as ${filename}`, "success");
        return;
      } catch (e) {
        if (e && e.name === "AbortError") {
          logToVisualConsole("CSV save canceled by user", "error");
          return;
        }
        throw e;
      }
    }

    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);

    logToVisualConsole(`CSV downloaded as ${filename}`, "success");
  } catch (err) {
    logToVisualConsole(`Error saving CSV: ${err.message}`, "error");
  }
}

function csvEscape(value, delimiter) {
  if (value == null) return "";
  let s = String(value);
  s = s.replace(/\r\n/g, "\n").replace(/\r/g, "\n");
  const mustQuote =
    s.includes('"') ||
    s.includes("\n") ||
    s.includes("\r") ||
    s.includes(delimiter) ||
    /^\s|\s$/.test(s);
  if (s.includes('"')) s = s.replace(/"/g, '""');
  return mustQuote ? `"${s}"` : s;
}
