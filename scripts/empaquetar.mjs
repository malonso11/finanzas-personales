// Prepara el paquete de npm a partir de index.html: ultima.js (versión, novedades, permisos y huella) y app.js (la app entera).
// La app de cada uno carga ultima.js para saber si hay versión nueva, y app.js al pulsar «Actualizar».
// Uso: node scripts/empaquetar.mjs [etiqueta]   (la etiqueta, por ejemplo v1.30.0.0, es opcional: si se da, se comprueba que coincide)
import fs from "node:fs";
import crypto from "node:crypto";

const html = fs.readFileSync("index.html", "utf8");
const v = (html.match(/const APP_VERSION="(\d+\.\d+\.\d+\.\d+)"/) || [])[1];
if (!v) throw new Error("No encuentro APP_VERSION en index.html");
const etiqueta = process.argv[2];
if (etiqueta && etiqueta !== "v" + v) throw new Error(`La etiqueta ${etiqueta} no coincide con la versión de index.html (v${v})`);

const literal = (re, que) => { const m = html.match(re); if (!m) throw new Error("No encuentro " + que); return Function('"use strict";return (' + m[1] + ")")(); };
const caps = literal(/const CAPACIDADES=(\{.*?\});\n/, "CAPACIDADES");
const cambios = literal(/const CHANGELOG=(\[[\s\S]*?\]\]);/, "CHANGELOG").slice(0, 40);

// npm usa tres números: 1.30.0.0 → 1.30.0; 1.29.1.0 → 1.29.100; 1.30.0.2 → 1.30.2
const [a, b, c, d] = v.split(".").map(Number);
if (d > 99) throw new Error("El cuarto número de la versión no puede pasar de 99");
const npm = `${a}.${b}.${c * 100 + d}`;
const sha256 = crypto.createHash("sha256").update(html, "utf8").digest("hex");
const fecha = new Date().toISOString().slice(0, 10);

fs.mkdirSync("npm", { recursive: true });
fs.copyFileSync("index.html", "npm/index.html");
fs.writeFileSync("npm/ultima.js", "window.FP_ULTIMA=" + JSON.stringify({ v, npm, fecha, sha256, caps, cambios }) + ";\n");
fs.writeFileSync("npm/app.js", "window.FP_APP=" + JSON.stringify({ v, html }) + ";\n");
const pkg = JSON.parse(fs.readFileSync("npm/package.json", "utf8"));
pkg.version = npm;
fs.writeFileSync("npm/package.json", JSON.stringify(pkg, null, 2) + "\n");
console.log(`Versión ${v} → npm ${npm} · ${html.length} caracteres · sha256 ${sha256}`);
