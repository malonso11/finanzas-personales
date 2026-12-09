// Escribe las notas de la Release de GitHub a partir de npm/ultima.js (que genera empaquetar.mjs):
// los cambios de esta versión y de las anteriores que aún no tenían Release.
import fs from "node:fs";
const t = fs.readFileSync("npm/ultima.js", "utf8");
const U = JSON.parse(t.slice(t.indexOf("=") + 1, t.lastIndexOf(";")));
const prev = (process.env.PREV || "").replace(/^v/, "");
const cmp = (a, b) => { const x = a.split(".").map(Number), y = b.split(".").map(Number); for (let i = 0; i < 4; i++) if ((x[i] || 0) !== (y[i] || 0)) return (x[i] || 0) - (y[i] || 0); return 0; };
const lista = U.cambios.filter(c => cmp(c[0], U.v) <= 0 && (prev ? cmp(c[0], prev) > 0 : c[0] === U.v));
const out = [`## Qué trae`, ""];
for (const [v, txt] of (lista.length ? lista : U.cambios.slice(0, 1))) out.push(`- **${v}** · ${txt}`);
out.push("", "## Cómo instalarla o actualizarla", "",
  "- **Ya tienes la app:** al abrirla te avisa de esta versión y la instalas con «Actualizar», sin perder tus datos.",
  "- **Es la primera vez:** sigue los pasos del [README](https://github.com/malonso11/finanzas-personales#readme).",
  "", `Archivo: \`index.html\` · ${Buffer.byteLength(fs.readFileSync("index.html"))} bytes · sha256 \`${U.sha256}\``);
console.log(out.join("\n"));
