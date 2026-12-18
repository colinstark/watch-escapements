import { readFileSync, writeFileSync } from "node:fs";
const html = readFileSync("dist/index.html", "utf8");
const asset = (ext) =>
  readFileSync(
    "dist" + html.match(new RegExp('/assets/[^"]+\\.' + ext))[0],
    "utf8",
  );
const page = html
  .replace(/<script .*?<\/script>/, "")
  .replace(
    /<link rel="stylesheet".*?>/,
    () => "<style>" + asset("css") + "</style>",
  )
  .replace(
    "</body>",
    () =>
      '<script type="module">' +
      asset("js").replaceAll("</script", "<\\/script") +
      "</script></body>",
  );
writeFileSync("dist/Escapement.html", page);
