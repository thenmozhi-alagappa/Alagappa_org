// Builds the site for GitHub Pages and publishes dist/ to the gh-pages branch.
// Usage: npm run deploy
import { execSync } from "child_process";
import fs from "fs";

const repo = "https://github.com/thenmozhi-alagappa/Alagappa_org.git";
const run = (cmd, opts = {}) => execSync(cmd, { stdio: "inherit", ...opts });

fs.rmSync("dist", { recursive: true, force: true });
run("npx vite build", { env: { ...process.env, BASE_PATH: "/Alagappa_org/", MSYS_NO_PATHCONV: "1" } });
fs.writeFileSync("dist/.nojekyll", ""); // serve files as-is (no Jekyll processing)

const git = (args) => run(`git ${args}`, { cwd: "dist" });
git("init -q -b gh-pages");
git("add -A");
git('-c user.name="Alagappa Deploy" -c user.email="noreply@alagappa.org" commit -q -m "Deploy site"');
git(`push -f ${repo} gh-pages`);
console.log("\nPublished: https://thenmozhi-alagappa.github.io/Alagappa_org/");
