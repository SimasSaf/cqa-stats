const path = require("path");
require("dotenv").config({ path: path.join(__dirname, "..", ".env") });

const express = require("express");
const issuesRouter = require("./routes/issues.routes");

const app = express();
const PORT = process.env.PORT || 3001;

app.use(express.json());
app.use("/files", express.static(path.join(__dirname, "..", "csv")));
app.use("/api/issues", issuesRouter);

app.get("/api/health", (_req, res) => res.json({ ok: true }));

app.listen(PORT, () => console.log(`API running at http://localhost:${PORT}`));
