const fetchAllIssues = async ({ jql }) => {
  const { JIRA_DOMAIN, EMAIL, API_TOKEN } = process.env;
  if (!JIRA_DOMAIN || !EMAIL || !API_TOKEN) throw new Error("Missing JIRA_DOMAIN/EMAIL/API_TOKEN");

  const auth = Buffer.from(`${EMAIL}:${API_TOKEN}`).toString("base64");
  const base = `https://${JIRA_DOMAIN}/rest/api/3/search`;
  const maxResults = 50;
  let startAt = 0;
  let total = null;
  const all = [];

  while (true) {
    const url = new URL(base);
    url.searchParams.set("jql", jql);
    url.searchParams.set("maxResults", String(maxResults));
    url.searchParams.set("startAt", String(startAt));
    url.searchParams.set("fields", "summary,status,created,assignee,priority");

    const r = await fetch(url, { headers: { Authorization: `Basic ${auth}`, Accept: "application/json" } });
    if (!r.ok) throw new Error(`Jira HTTP ${r.status}: ${await r.text()}`);

    const data = await r.json();
    if (total == null && Number.isFinite(data?.total)) total = data.total;

    const issues = data?.issues ?? [];
    if (issues.length === 0) break;

    all.push(...issues);
    if (issues.length < maxResults) break;
    startAt += maxResults;
  }

  return { issues: all, total: total ?? all.length };
};

module.exports = { fetchAllIssues };
