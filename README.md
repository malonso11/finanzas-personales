# Finanzas personales

App de finanzas personales para usar en **claude.ai** como artifact: importas los extractos de tus bancos y te ayuda a clasificar movimientos, ver en qué se va el dinero, fijar límites, prever los gastos del mes y seguir tu patrimonio.

Es un único archivo, `index.html`. Cada persona tiene **su propia copia**, con sus datos guardados en la base de datos de su artifact: nadie más los ve, tampoco quien publica este repositorio.

## Instalarla

1. Entra en **Claude Code** en la web: <https://claude.ai/code>, y empieza una sesión (no hace falta elegir repositorio).
2. Pega este texto (incluye un instalador pequeño, así que Claude no necesita descargar nada ni tener acceso a internet):

````text
Instala la app «Finanzas personales» como artifact nuevo de claude.ai.

- Publica como artifact nuevo, tal cual, el HTML que va al final de este mensaje. Es un instalador pequeño: cópialo literal, sin cambiar, reformatear ni «mejorar» nada. No hace falta descargar nada.
- Después declara exactamente estas funciones (capabilities):
  {"artifact":{},"assets":{},"db":{},"downloads":{},"mcp":{"servers":[{"server":"Alpha Vantage MCP Server","tools":["GLOBAL_QUOTE","SYMBOL_SEARCH"]},{"server":"Google Drive","tools":["create_file","trash_file"]},{"server":"Google Calendar","tools":["list_calendars","list_events","create_event","update_event","delete_event"]}]},"sample":{"images":true},"user":{}}
- Dame el enlace del artifact. Yo lo abro y pulso «Instalar la app»: el instalador descarga desde mi navegador la última versión publicada, comprueba su sha256 y la instala en ese mismo artifact.
- Escríbeme en español de España.

```html
<!doctype html>
<html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Finanzas personales · instalador</title>
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@7.3.1/css/all.min.css">
<style>
:root{color-scheme:light dark;--fg:#1d1d1f;--muted:#6e6e73;--bg:#f5f5f7;--panel:#fff;--accent:#0071e3;--ok:#1b7a32;--bad:#d70015}
@media (prefers-color-scheme:dark){:root{--fg:#f5f5f7;--muted:#a1a1a6;--bg:#000;--panel:#1c1c1e;--accent:#0a84ff;--ok:#30d158;--bad:#ff453a}}
body{margin:0;min-height:100vh;display:grid;place-items:center;background:var(--bg);color:var(--fg);font:16px/1.5 Outfit,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif}
main{max-width:30rem;margin:1.5rem;padding:2rem;background:var(--panel);border-radius:1.25rem;box-shadow:0 1px 3px rgb(0 0 0/.08)}
h1{margin:0 0 .5rem;font-size:1.6rem;font-weight:600}p{margin:0 0 1rem}.sub{color:var(--muted)}
button{min-height:44px;padding:0 1.25rem;border:0;border-radius:999px;background:var(--accent);color:#fff;font:inherit;font-weight:600;cursor:pointer}
button:disabled{opacity:.6;cursor:default}button:focus-visible{outline:3px solid var(--accent);outline-offset:3px}
#st{margin:1rem 0 0}#st.ok{color:var(--ok)}#st.bad{color:var(--bad)}
</style></head><body><main>
<h1>Finanzas personales</h1>
<p class="sub">Este instalador descarga la última versión publicada de la app, comprueba que es la auténtica (su huella sha256) y la instala aquí mismo, en este artifact.</p>
<button type="button" id="go"><i class="fa-solid fa-download" aria-hidden="true"></i> Instalar la app</button>
<p id="st" role="status" aria-live="polite"></p>
</main><script>
const CDN="https://cdn.jsdelivr.net/npm/@malonso11_/finanzas-personales", go=document.getElementById("go"), st=document.getElementById("st");
const di=(t,c,ic)=>{ st.className=c||""; st.innerHTML=""; if(ic){ const i=document.createElement("i"); i.className="fa-solid "+ic; i.setAttribute("aria-hidden","true"); st.append(i," "); } st.append(t); };
// Carga un script de npm en un marco aislado y devuelve la variable global que define
const carga=(url,glob)=>new Promise((res,rej)=>{ const f=document.createElement("iframe"), tok=Math.random().toString(36).slice(2);
  f.setAttribute("sandbox","allow-scripts"); f.hidden=true; const t=setTimeout(()=>fin(false,"no ha contestado a tiempo"),90000);
  const oy=e=>{ if(e.source===f.contentWindow&&e.data&&e.data.tok===tok) fin(e.data.ok,e.data.ok?e.data.v:e.data.err); };
  const fin=(ok,v)=>{ clearTimeout(t); removeEventListener("message",oy); f.remove(); ok?res(v):rej(new Error(v)); };
  addEventListener("message",oy);
  f.srcdoc="<script src='"+url+"' onload='parent.postMessage({tok:\""+tok+"\",ok:true,v:window."+glob+"},\"*\")' onerror='parent.postMessage({tok:\""+tok+"\",ok:false,err:\"no se pudo descargar\"},\"*\")'><\/script>";
  document.body.append(f); });
const sha=async t=>[...new Uint8Array(await crypto.subtle.digest("SHA-256",new TextEncoder().encode(t)))].map(b=>b.toString(16).padStart(2,"0")).join("");
go.onclick=async()=>{ go.disabled=true;
  try{ if(!window.claude||!window.claude.use) throw new Error("ábrelo desde claude.ai, no como archivo suelto");
    const art=await window.claude.use("artifact");
    di("Buscando la última versión…","","fa-spinner"); const U=await carga(CDN+"@latest/ultima.js","FP_ULTIMA");
    if(!U||!/^\d+\.\d+\.\d+$/.test(U.npm||"")||!/^[0-9a-f]{64}$/.test(U.sha256||"")) throw new Error("la información de la versión no tiene el formato esperado");
    di("Descargando la versión "+U.v+"…","","fa-spinner"); const A=await carga(CDN+"@"+U.npm+"/app.js","FP_APP");
    if(!A||A.v!==U.v||typeof A.html!=="string"||!A.html.startsWith("<!doctype html>")) throw new Error("el archivo descargado no tiene el formato esperado");
    di("Comprobando la huella…","","fa-spinner"); if(await sha(A.html)!==U.sha256) throw new Error("la huella no coincide; no se instala nada");
    di("Instalando…","","fa-spinner"); await art.publish(A.html);
    di("Instalada la versión "+U.v+". Si no se abre sola, recarga esta página.","ok","fa-circle-check"); }
  catch(e){ di("No se ha podido instalar: "+(e&&(e.message||e.code)||e)+". Vuelve a pulsar el botón; si sigue fallando, pásale este mensaje a Claude.","bad","fa-circle-exclamation"); go.disabled=false; } };
</script></body></html>
```
````

3. Abre el enlace que te dé Claude y pulsa **«Instalar la app»**. La app empieza vacía y te guía para elegir tus bancos e importar tus extractos.

## Actualizarla

Cada versión publicada está en [Releases](https://github.com/malonso11/finanzas-personales/releases), con lo que trae. La app comprueba sola, al abrirla, si hay una versión nueva. Si la hay, te avisa arriba con lo que trae y la instalas con **«Actualizar»**: el código nuevo se publica encima de tu artifact y tus datos no se tocan. También puedes buscarla a mano en *Ajustes › Copias y ayuda › Versión y actualizaciones*.

Si una versión necesita un permiso de Claude que tu app aún no tiene, la propia app te da el texto para pedírsela a Claude Code.

## Copias de seguridad

Tus datos solo están en tu artifact. Haz copias de vez en cuando desde *Ajustes › Copias y ayuda* («Copia completa», o la copia automática en Google Drive).

## Conectores (opcionales)

- **Alpha Vantage**: cotizaciones de fondos en Patrimonio.
- **Google Drive**: copias de seguridad.
- **Google Calendar**: tus gastos previstos en tu calendario.

Se conectan en claude.ai › Ajustes › Conectores. La app explica los pasos en cada sitio donde se usan. Si no los conectas, lo suyo no aparece.

## Para quien la mantiene

Cada versión que se comparte se sube a `main`. Al cambiar `index.html`, GitHub Actions (`.github/workflows/publicar.yml`):

1. crea la Release `vX.Y.Z.W`, con lo que trae (sacado de la CHANGELOG de la app) y el `index.html` adjunto;
2. publica la misma versión en npm (`@malonso11_/finanzas-personales`). Las apps leen ahí si hay versión nueva porque claude.ai les deja cargar código de jsDelivr, pero no leer GitHub. Solo llega a npm lo que tiene Release.
