function csvEscape(value, delimiter = ",") {
  if (value == null) return "";
  let s = String(value).replace(/\r\n/g, "\n").replace(/\r/g, "\n");
  const mustQuote =
    s.includes('"') || s.includes("\n") || s.includes("\r") || s.includes(delimiter) || /^\s|\s$/.test(s);
  if (s.includes('"')) s = s.replace(/"/g, '""');
  return mustQuote ? `"${s}"` : s;
}
function csvRow(arr, delimiter = ",") {
  return arr.map(v => csvEscape(v, delimiter)).join(delimiter) + "\n";
}
module.exports = { csvEscape, csvRow };
