const fs = require("fs");
const fsp = require("fs/promises");
const path = require("path");
const { csvRow } = require("../utils/csv");

async function writeIssuesCsv({ issues, filename, dir }) {
  await fsp.mkdir(dir, { recursive: true });
  const filePath = path.join(dir, filename);
  const ws = fs.createWriteStream(filePath, { encoding: "utf8" });

  ws.write("\uFEFF");
  const cols = ["key", "summary", "status", "created", "assignee", "priority"];
  ws.write(csvRow(cols));

  for (const issue of issues) {
    const f = issue.fields || {};
    ws.write(
      csvRow([
        issue.key ?? "",
        f.summary ?? "",
        f.status?.name ?? "",
        f.created ?? "",
        f.assignee?.displayName ?? "",
        f.priority?.name ?? "",
      ])
    );
  }

  await new Promise((resolve, reject) => ws.end(err => (err ? reject(err) : resolve())));
  return filePath;
}

module.exports = { writeIssuesCsv };
