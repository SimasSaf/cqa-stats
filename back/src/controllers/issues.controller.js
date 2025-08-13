const path = require("path");
const { fetchAllIssues } = require("../services/jira.service");
const { writeIssuesCsv } = require("../services/csv.service");

exports.fetchSaveAndSend = async (req, res) => {
  const jql = req.body?.jql || "status = Confirmed ORDER BY created DESC";
  const filename = (req.body?.filename || `issues-${new Date().toISOString().slice(0,10)}.csv`)
    .replace(/[^\w.-]/g, "_");

  const { issues, total } = await fetchAllIssues({ jql });

  const filePath = await writeIssuesCsv({
    issues,
    filename,
    dir: path.join(__dirname, "..", "..", "csv"),
  });

  res.json({
    ok: true,
    totalReportedByJira: total,
    rows: issues.length,
    fileUrl: `/files/${filename}`,
    filePath,
    issues,
  });
};
