// front/src/api/fetchSaveIssues.js
import axios from "axios";
import { logToVisualConsole } from "../components/visualConsoleBus";

export async function fetchSaveIssues() {
  try {
    logToVisualConsole("Fetching Jira issues and saving CSV...");
    const { data } = await axios.post("/api/issues/fetch-save", {
      // optional: jql, filename
      // jql: "status = Confirmed ORDER BY created DESC",
      // filename: "issues-custom.csv"
    });
    if (data?.ok) {
      logToVisualConsole(
        `Done. Jira total: ${data.totalReportedByJira}, rows saved: ${data.rows}`,
        "success"
      );
      // If you want to download the saved file from server:
      // window.open(data.fileUrl, "_blank");
      return data.issues;
    }
    logToVisualConsole(`Server returned unexpected payload`, "error");
    return [];
  } catch (e) {
    const msg = e?.response
      ? `HTTP ${e.response.status}: ${JSON.stringify(e.response.data)}`
      : e?.message || String(e);
    logToVisualConsole(`Request error: ${msg}`, "error");
    return [];
  }
}
