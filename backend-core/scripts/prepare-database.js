const { spawnSync } = require("node:child_process");
const result = spawnSync("npm run db:prepare", { shell: true, stdio: "inherit" });
process.exitCode = result.status ?? 1;
