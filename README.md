# Finanzas personales

App de finanzas personales para usar en **claude.ai** como artifact: importas los extractos de tus bancos y te ayuda a clasificar movimientos, ver en qué se va el dinero, fijar límites, prever los gastos del mes y seguir tu patrimonio.

Es un único archivo, `index.html`. Cada persona tiene **su propia copia**, con sus datos guardados en la base de datos de su artifact: nadie más los ve, tampoco quien publica este repositorio.

## Instalarla

1. Entra en **Claude Code** en la web: <https://claude.ai/code>, y empieza una sesión (no hace falta elegir repositorio).
2. Pega este texto:

```text
Instala la app «Finanzas personales» como artifact nuevo de claude.ai.

- Descarga el archivo de la última Release: https://github.com/malonso11/finanzas-personales/releases/latest/download/index.html
- Publícalo como artifact tal cual: es un único archivo autocontenido de 1,5 MB; no lo reescribas, reformatees ni «mejores».
- Declara exactamente estas funciones (capabilities):
  {"artifact":{},"assets":{},"db":{},"downloads":{},"mcp":{"servers":[{"server":"Alpha Vantage MCP Server","tools":["GLOBAL_QUOTE","SYMBOL_SEARCH"]},{"server":"Google Drive","tools":["create_file","trash_file"]},{"server":"Google Calendar","tools":["list_calendars","list_events","create_event","update_event","delete_event"]}]},"sample":{"images":true},"user":{}}
- Al terminar, dame el enlace del artifact, la versión, el tamaño y el sha256 del archivo publicado.
- Escríbeme en español de España.
```

3. Abre el enlace que te dé Claude. La app empieza vacía y te guía para elegir tus bancos e importar tus extractos.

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
