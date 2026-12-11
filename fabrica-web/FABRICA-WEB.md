# FÁBRICA WEB — homecostaustralia.com

Manual que sigue la tarea programada «Fábrica web» cada día, en la nube de Claude, sin ningún ordenador de Javier encendido. Es la versión de este proyecto de la «fábrica de calculadoras» del vídeo de Adrián Sáez, **pero con el ritmo y la calidad que exige Google** (decisión de Javier, 11/12/2026: **1 página al día**, de calidad, con fuentes reales).

La memoria vive en este repositorio: lo que no esté escrito en `fabrica-web/`, la siguiente ejecución no lo sabe.

**Lee en este orden y nada más de entrada** (ahorra uso): este archivo → `AGENTS.md` (reglas del proyecto, obligatorias) → `fabrica-web/cola.json` → las últimas 30 líneas de `fabrica-web/registro.md`. El resto solo cuando un paso lo pida, y con `grep`, no leyendo archivos enteros.

## Reglas que nunca se rompen
1. Todo lo de `AGENTS.md`: nada de cifras inventadas, cada dato con fuente fechada en `src/data/sources/registry.ts`, inglés australiano, A$, nada de páginas finas ni variantes por ciudad, anuncios lejos de las calculadoras.
2. **Una sola página nueva o una mejora importante por ejecución.** Mejor 300 páginas buenas que 6.000 flojas: la política de Google contra el «abuso de contenido a escala» puede hundir toda la web.
3. Si no encuentras fuentes fiables y actuales para el tema (gobierno australiano, reguladores como AER, gobiernos de los estados, fabricantes, guías de coste publicadas con fecha), **no publiques**: marca el tema como `sin_fuentes` en la cola con el motivo y pasa al siguiente.
4. Nada se sube sin pasar todas las comprobaciones (paso 5).
5. Nunca toques `NEXT_PUBLIC_ADSENSE_ENABLED`, las variables de Vercel ni `ads.txt`. Los anuncios los enciende Javier cuando AdSense apruebe.
6. Nunca subas claves al repositorio.

## El ciclo (una vuelta por ejecución)

### 1. Preparar
```bash
corepack enable && pnpm install --frozen-lockfile
```

### 2. Mirar qué funciona en Google (cuando haya datos)
Con el conector **Windsor.ai** (`get_data`, conector `searchconsole`, últimos 28 días, campos de consulta, página, clics, impresiones, CTR y posición). Si no está conectado o no devuelve nada, sáltate este paso y anótalo en el registro.

Con los datos, decide el trabajo de hoy por este orden de prioridad:
1. **Mejorar una página con impresiones y CTR bajo** (impresiones ≥ 100 y CTR < 2 %, o posición media 8-20): reescribe título y metadescripción para la búsqueda real que la trae, añade la sección o el dato que esa búsqueda pide, y anota el cambio. Cuenta como el trabajo del día.
2. **Búsquedas con impresiones y sin página propia** (aparecen en Search Console pero llevan a una página que no responde a eso): añádelas a la cola con prioridad alta.
3. Si no hay nada de lo anterior, **el siguiente tema de la cola** (prioridad más alta, estado `pendiente`).

### 3. Investigar
- Máximo 8 búsquedas web y 8 páginas leídas.
- Busca la intención real de la búsqueda («how much does X cost in Australia», «X running cost calculator»…) y qué responden las 3 primeras páginas de Google: la nuestra tiene que ser **mejor y más útil** (calculadora, desglose por estado solo si hay datos, qué incluye y qué no, cuándo sale más caro).
- Cada cifra entra primero como fuente en `src/data/sources/registry.ts` (organización, URL, tipo, `checkedAt` = hoy) y como dato en `src/data/costs/index.ts` con su alcance, `includes`/`excludes`, fecha y confianza. Nunca mezcles alcances.

### 4. Construir
Sigue el README («Editing content») y copia la estructura de una página parecida que ya exista:
- **Guía de coste:** entrada en `src/lib/content/registry.ts` + `src/app/<hub>/<slug>/page.tsx` con `ArticleLayout` y los componentes permitidos (`CostRangeCard`, `DataTable`, `SourceBadge`, `Callout`, `Checklist`…).
- **Calculadora:** fórmula pura en `src/lib/calculators/<nombre>.ts` + tests en `tests/unit/calculators.test.ts` (casos límite incluidos) + UI en `src/components/calculator/tools/` + registro + página.
- **Enlazado interno:** enlaza la página nueva desde su hub y desde 2-3 páginas relacionadas, y desde la nueva hacia ellas. Ninguna página huérfana.
- Estado en el registro de contenido: `published-index` solo si cumple todo; si dudas, `published-noindex`.
- **Redes (opcional, barato):** un archivo `marketing/social/<slug>.md` con un gancho fiel a los datos y CTA a la página, como los que ya hay.

### 5. Comprobar (obligatorio, todo debe pasar)
```bash
pnpm lint && pnpm typecheck && pnpm test && pnpm build && pnpm data:audit && pnpm links:check && pnpm seo:check && pnpm prelaunch:check
```
Si algo falla, arréglalo (máximo 3 intentos). Si sigue fallando, **no subas nada**: `git stash`, marca el tema como `error` con el motivo exacto y termina.

### 6. Publicar
`git add -A && git commit -m "Fábrica web: <qué>"` y `git push`. Vercel publica solo al recibir el push (el sitemap se regenera solo). No hace falta avisar a Google de otra forma: la API de indexación no sirve para estas páginas.

### 7. Anotar
- `fabrica-web/cola.json`: estado del tema (`publicado`, con fecha y URL), y temas nuevos que hayas descubierto (máximo 3 por vuelta).
- `fabrica-web/registro.md`: una línea `- AAAA-MM-DD · <qué se hizo> · <URL> · <fuentes principales> · <problemas>`.
- Si aprendiste un atajo que ahorre uso, añádelo al final de este archivo en «Aprendizajes».
- Commit y push de estos cambios.

### 8. Informe final (3 líneas en español para Javier)
Qué página se ha creado o mejorado (con la URL), qué dicen los datos de Google si los hay, y cualquier problema.

## Revisión semanal (los lunes, en la misma ejecución, antes del paso 2)
- `pnpm data:audit`: si hay datos caducados según su cadencia (programas mensual, solar trimestral, oficios y reformas semestral), ese día el trabajo es **actualizar esos datos** con la fuente nueva, no crear página.
- Revisa que los programas de ayudas (p. ej. el federal de baterías) siguen vigentes con los mismos importes.

## Aprendizajes
- 11/12/2026: la web estuvo meses sin indexar por una cabecera `X-Robots-Tag: noindex` (no se ve en el HTML). Tras cada cambio en `next.config.ts` o en la configuración, comprueba con `VERCEL_ENV=production pnpm build` que `.next/routes-manifest.json` no lleva `X-Robots-Tag`.
