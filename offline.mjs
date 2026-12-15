import { readFileSync, writeFileSync } from "node:fs";
// Vite emits one self-contained JS bundle. A classic deferred script also loads under file://.
const html = readFileSync("dist/index.html", "utf8");
const js = html.match(/src="\.\/(assets\/[^"]+\.js)"/)[1];
const source = readFileSync("dist/" + js, "utf8");
if (/import\.meta|\bimport\(/.test(source))
  throw Error("Demo requires a single JS bundle");
const cssFile = html.match(/href="\.\/(assets\/[^"]+\.css)"/)[1];
const css = readFileSync("dist/" + cssFile, "utf8").replace(
  /url\(\.\/([^)]*\.woff2)\)/g,
  (_, file) =>
    "url(data:font/woff2;base64," +
    readFileSync("dist/assets/" + file).toString("base64") +
    ")",
);
const demo = html
  .replace(/<script[^>]*><\/script>/, "")
  .replace(/<link rel="stylesheet"[^>]*>/, () => "<style>" + css + "</style>")
  .replace(
    "</body>",
    () =>
      "<script>" +
      source.replaceAll("</script", "<\\/script") +
      "</script></body>",
  );
writeFileSync("dist/demo.html", demo);
