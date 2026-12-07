// Builds the static redirect site for ose.forwardedu.com from short-links.csv.
// Each row becomes dist/<slug>/index.html, which forwards to the MakeCode tutorial.
// Fails if a slug is malformed or duplicated, or if its tutorial .md is missing
// from the repo or from pxt.json "files". No dependencies: run with `node build.js`.

const fs = require("fs");
const path = require("path");

const HERE = __dirname;
const REPO = path.join(HERE, "..");
const DIST = path.join(HERE, "dist");
const BASE = "https://makecode.microbit.org/#tutorial:github:forward-education/pxt-openscied/tutorials/";

const pxtFiles = new Set(JSON.parse(fs.readFileSync(path.join(REPO, "pxt.json"), "utf8")).files);
const rows = fs.readFileSync(path.join(HERE, "short-links.csv"), "utf8")
    .split(/\r?\n/).slice(1).map(l => l.trim()).filter(Boolean);

const esc = s => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const page = (url, title) => `<!doctype html>
<html lang="en"><head><meta charset="utf-8">
<title>${esc(title)}</title>
<meta name="robots" content="noindex">
<meta http-equiv="refresh" content="0; url=${esc(url)}">
<script>window.location.replace(${JSON.stringify(url)});</script>
</head><body><p>Opening <a href="${esc(url)}">${esc(title)}</a>...</p></body></html>
`;

const errors = [];
const seen = new Set();
const links = [];
for (const row of rows) {
    const [slug, tutorial] = row.split(",").map(s => s.trim());
    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug || "")) errors.push(`bad slug: "${slug}"`);
    if (seen.has(slug)) errors.push(`duplicate slug: ${slug}`);
    seen.add(slug);
    const md = `tutorials/${tutorial}.md`;
    if (!fs.existsSync(path.join(REPO, md))) errors.push(`${slug}: missing ${md}`);
    else if (!pxtFiles.has(md)) errors.push(`${slug}: ${md} is not in pxt.json files`);
    links.push({ slug, url: BASE + tutorial });
}
if (errors.length) {
    console.error(errors.join("\n"));
    process.exit(1);
}

fs.rmSync(DIST, { recursive: true, force: true });
fs.mkdirSync(DIST);
for (const { slug, url } of links) {
    fs.mkdirSync(path.join(DIST, slug));
    fs.writeFileSync(path.join(DIST, slug, "index.html"), page(url, "OpenSciEd tutorial"));
}
// Unknown links (and the bare domain, which has no index.html) get the host's 404
// with this page, so a mistyped link shows an error instead of landing somewhere else.
fs.writeFileSync(path.join(DIST, "404.html"), `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><title>Link not found</title>
<meta name="robots" content="noindex"></head>
<body><h1>Link not found</h1><p>Check the link on the slide and type it again.</p></body></html>
`);
console.log(`Built ${links.length} short links in ${DIST}`);
