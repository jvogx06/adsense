# FÁBRICA WEB — homecostaustralia.com

Manual que siguen las tareas programadas «Fábrica web» varias veces al día, en la nube de Claude, sin ningún ordenador de Javier encendido. Es la «fábrica de calculadoras» del vídeo de Adrián Sáez aplicada a esta web: **plantilla + datos**, a escala, con investigación, revisión, publicación, aviso a Google y poda.

**La web:** calculadoras y guías de «cuánto cuesta» llevar, arreglar y mejorar una casa en **Australia** (energía y luz, placas solares y baterías, aire acondicionado, electrodomésticos, reformas, oficios). Público: propietarios e inquilinos australianos que buscan en Google en inglés australiano. Monetización: Google AdSense (y afiliación más adelante). Cada cifra con fuente fechada: es lo que la hace fiable frente a preguntarle a una IA.

**Lee en este orden y nada más de entrada** (ahorra uso): este archivo → `fabrica-web/cola.json` → las últimas 20 líneas de `fabrica-web/registro.md`. `AGENTS.md` solo la primera vez que dudes de una regla. El resto con `grep`, nunca archivos enteros.

## Panel en directo (obligatorio, barato)
Javier mira el **Panel web** (https://claude.ai/artifact/5Qt46NAmCFFukXSaPztwvV). Lee tres hojas del libro de Claude Sheets «Fábrica de reels · en directo» con el conector **Claude Docs**. Si no escribes, el panel parece parado. Un fallo del panel nunca para la fábrica.
- S = `ref: {"object":"node","id":"c7f4f6c5-db02"}`, `container: {"kind":"project","id":"985c6420-764f-474c-9c6a-73c415ef66ff"}`, `engine: "workbook"`. Antes de la primera llamada: `guide(items=["topic.sheets"])` del conector Claude Docs.
- Fechas como texto con apóstrofo y hora de Madrid: `"'2026-12-12 13:20"`.
- **Al empezar cada paso** del ciclo: `read(S, {"kind":"readSheets"})` → revisión R, y `update(S, {"kind":"applyEdits","base":R,"edits":[ {"kind":"writeCells","sheet":"Web Ahora","topLeft":"B2","rows":[["Fábrica web"],["<paso>"],["<lote, p. ej. 3/5 · fridge>"],["'<hora inicio>"],[<0-100>],["<siguiente>"]]}, {"kind":"insertRows","sheet":"Web Actividad","besideRow":2,"side":"above","count":1}, {"kind":"writeCells","sheet":"Web Actividad","topLeft":"A2","rows":[["'<hora>","Fábrica web","<paso>","<ruta de página o —>","<detalle corto>","En marcha|Hecho|Error"]]} ]})`.
- Nombres de paso (el panel los reconoce): **Mirar Google** 10 · **Buscar temas** 20 · **Investigar** 40 · **Crear** 60 · **Revisar** 80 · **Publicar** 95. Al acabar: Tarea «En espera», Paso «—», Progreso 0, Siguiente la próxima hora.
- **Al publicar**: por cada página nueva, `insertRows` encima de la fila 2 de `Web Publicadas` y `writeCells` A2 `[["'AAAA-MM-DD","https://www.homecostaustralia.com/<ruta>","<título>","<familia>","Nueva (fábrica)","Sí|No"]]` (Sí si es `published-index`). Si una página pasa a noindex en la poda, cambia su columna F a «No».
- Si el `update` falla por `baseIsNotTheRevision`, vuelve a leer y reintenta UNA vez.

## Reglas que nunca se rompen
1. **Nada inventado.** Cada número sale de una fuente con URL y fecha (en `sources` del JSON de la página o ya en `src/data/sources/registry.ts`). Si no hay fuente fiable, la página no se publica: el tema pasa a `sin_fuentes`.
2. **Cada página responde a una búsqueda distinta de verdad.** Como en el vídeo (la misma calculadora para cada país porque cada país tiene datos distintos): aquí cada electrodoméstico, cada estado con su tarifa o ayuda propia, cada oficio. **Prohibido** clonar una página cambiando una palabra (p. ej. «heater cost Sydney» y «heater cost Melbourne» con los mismos datos). Google castiga el «abuso de contenido a escala» y puede hundir toda la web.
3. Inglés australiano, A$, nada de reseñas, expertos ni credenciales inventadas, nada de marcado FAQ/HowTo.
4. Nunca se sube nada sin pasar todas las comprobaciones (paso 5).
5. No tocar AdSense, `ads.txt` ni variables de Vercel. No subir claves.

## Cómo se crea una página (el motor)
Una página = **un archivo JSON** en `src/content/programmatic/<familia>/<slug>.json`. La web genera sola la página, su calculadora, el sitemap, el buscador y los enlaces desde el hub. Esquema y reglas de cada campo: `src/content/programmatic/schema.ts`. Ejemplo completo y bueno: `src/content/programmatic/running-costs/electric-heater.json` (cópialo como molde).

Familias disponibles:
| Familia | URL | Qué responde | Fuentes típicas |
|---|---|---|---|
| `running-costs` | `/running-costs/<aparato>` | «How much does it cost to run a X in Australia» | CHOICE (tests), energyrating.gov.au, Energy Rating Calculator, fichas técnicas de fabricantes, guías del gobierno (energy.gov.au, state energy saver) |

Para crear una **familia nueva** (por ejemplo precios de la luz por estado con las tarifas oficiales DMO/VDO, ayudas de cada estado, coste por oficio, placas solares por ciudad): añade su esquema en `schema.ts` (al `discriminatedUnion` y a `FAMILIES`), su ruta `src/app/<hub>/[slug]/page.tsx` y su hub `src/app/<hub>/page.tsx` copiando los de `running-costs`, una entrada de hub en `src/lib/content/registry.ts`, un enlace al hub desde `/calculators` o el hub temático, y tests. Es un trabajo de una ejecución entera: hazlo solo cuando la cola de la familia actual esté casi vacía o Search Console muestre demanda.

## El ciclo (cada ejecución)

### 0. Preparar
```bash
corepack enable && pnpm install --frozen-lockfile
```

### 1. Mirar qué funciona en Google
Conector **Windsor.ai** → `get_data`, conector `searchconsole`, últimos 28 días: consulta, página, clics, impresiones, CTR, posición. Si no está conectado, sáltalo y anótalo.
- **Lo que funciona** (páginas con clics o muchas impresiones): crea más del mismo tipo (otros aparatos parecidos, la misma idea en otra familia).
- **Búsquedas sin página propia** con impresiones: a la cola con prioridad alta.
- **Páginas con impresiones y CTR < 2 % o posición 8-20**: mejora título, descripción y contenido para esa búsqueda (cuenta como 1 página del lote).

### 2. Rellenar la cola si quedan menos de 15 temas `pendiente`
Investiga con WebSearch qué busca la gente en Australia sobre el tema que funciona («how much does it cost to run a …», «… running cost australia», «… cost australia 2026») y añade temas concretos a `fabrica-web/cola.json` (sin duplicar `publicado` ni `sin_fuentes`).

### 3. Producir el lote
**Tamaño del lote: hasta 5 páginas por ejecución** (`lote_por_ejecucion` en `cola.json`). Para cada tema, por prioridad:
1. Investiga (máximo 4 búsquedas y 4 páginas leídas por tema). Prefiere fuentes oficiales y tests independientes; anota el alcance exacto de cada cifra (medido, nominal, rango de un fabricante…).
2. Escribe el JSON con el molde. `answer` responde directamente en 2-4 frases. Mínimo 2 secciones útiles y distintas de las de otras páginas (qué cambia el coste, comparativa con alternativas, consejos concretos de ese aparato). Enlaza 2-3 páginas relacionadas que existan.
3. Si el tema no tiene datos fiables: `sin_fuentes` con el motivo y siguiente.
4. Después del lote: `pnpm gen`.

### 4. Enlazado
Cada página nueva aparece sola en su hub. Además, si hay una guía relacionada a mano (p. ej. aire acondicionado), añade en su `related` el enlace a la página nueva cuando aporte.

### 5. Comprobar (obligatorio, todo debe pasar)
```bash
pnpm gen:check && pnpm lint && pnpm typecheck && pnpm test && pnpm build && pnpm data:audit && pnpm links:check && pnpm seo:check && pnpm prelaunch:check
```
Además: `VERCEL_ENV=production pnpm build` y comprobar que `.next/routes-manifest.json` **no** contiene `X-Robots-Tag` (en 2026 la web estuvo meses sin indexar por eso).
Si falla una página, quítala del lote (muévela a `error` con el motivo) y vuelve a comprobar. Máximo 3 intentos; si sigue fallando, no subas nada.

### 6. Publicar
`git add -A && git commit -m "Fábrica web: <n> páginas (<slugs>)" && git push`. Vercel (proyecto **adsense-ompx**) publica solo. El sitemap se regenera solo y Google lo lee: no hay otra forma automática válida de avisar a Google (la API de indexación no sirve para estas páginas).

### 7. Podar y mejorar (como en el vídeo: «añadir y quitar»)
Una vez al día (la ejecución de la tarde) y solo con datos de Search Console:
- Página con **más de 60 días y 0 impresiones**: mejórala a fondo una vez; si a los 30 días sigue igual, pásala a `published-noindex` y anótalo (no se borra: se puede recuperar).
- Dos páginas que compiten por la misma búsqueda: fusiona en la mejor y deja la otra en `noindex` con `related` hacia la buena.
- Lunes: `pnpm data:audit` y actualiza los datos caducados antes de crear nada.

### 8. Anotar e informar
- `fabrica-web/cola.json`: estado de cada tema (`publicado` con fecha y URL).
- `fabrica-web/registro.md`: una línea por ejecución `- AAAA-MM-DD HH:MM · <n> páginas · <URLs> · <Search Console en 1 frase> · <problemas>`.
- Atajos que ahorren uso → «Aprendizajes» al final de este archivo.
- Commit y push.
- Informe final para Javier en 3 líneas: páginas publicadas (URLs), qué dice Google, problemas.

## Ritmo y uso
Cada ejecución gasta uso del plan de Claude de Javier, el mismo que la fábrica de reels. Si una ejecución termina por límite de uso, la siguiente sigue donde quedó (la cola lo dice). Si Javier sube de plan, se aumenta `lote_por_ejecucion` y el número de ejecuciones al día; si las páginas no se indexan (Search Console), se baja el ritmo y se mejora calidad antes de publicar más.

## Aprendizajes
- 11/12/2026: la web estuvo meses sin indexar por una cabecera `X-Robots-Tag: noindex` (no se ve en el HTML). Tras cada cambio en `next.config.ts` o en la configuración, comprueba con `VERCEL_ENV=production pnpm build` que `.next/routes-manifest.json` no lleva `X-Robots-Tag`.
- 11/12/2026: motor de páginas por datos creado (familia `running-costs`). Una página = un JSON; `pnpm gen` y listo. No crear páginas `.tsx` a mano salvo hubs y plantillas.
- 11/12/2026: Sustainability Victoria («Reduce fridge and freezer costs at home», «clothes-dryers») tiene tablas oficiales de kWh/año o coste/año por tamaño y estrellas: buena fuente gubernamental. Aparatos que funcionan 24 h (nevera, congelador) → vatios medios = kWh/año ÷ 8,76, con hoursPerDay 24 y la conversión explicada en `note`.
- 11/12/2026: las páginas de CHOICE dan las tablas por modelo solo a socios; el texto libre trae cifras sueltas y metodología (tarifa 40c/kWh). Leer con WebFetch pidiendo «quote exact sentences».
- 11/12/2026: secadora, lavadora y lavavajillas se miden POR CICLO; no publicarlas con vatios inventados. Primero añadir un preset `kWhPerCycle` al esquema.
- 12/12/2026: Sustainability Victoria «Compare water heating running costs» da $/año por tamaño de hogar y tarifa (29,2c pico): kWh/año = $ ÷ tarifa. Varias fuentes (CHOICE) solo dan coste anual a 40c/kWh: vatios = $ ÷ 0,40 ÷ horas/año, explicándolo en `note`. Antes de un tema `rc-*` mirar si ya hay página propia (split system, piscina): no duplicar.
- 12/12/2026: SA Gov «Saving energy in the kitchen» (id `sa-gov-kitchen-energy-2024`) trae vatios típicos de hervidor, microondas, horno y placa por fuego: reutilizar el id. Fabricantes con consumo medido publicado: Sony (playstation.com/…/legal/ecodesign) y Microsoft (learn.microsoft.com «lab platform baselines») → sourceType `industry`. Sustainability Victoria cerró en 2026: sus URLs redirigen a DEECA, no usarlas como fuente nueva.
- 15/12/2026: una fuente que ya está en el `sources` de otra página se cita solo con `sourceIds` (y `"sources": []`); repetir el objeto rompe los tests («Duplicate source id»). SA Gov «other-appliances» (id `sa-gov-other-appliances-2023`, en desktop-computer.json) trae vatios de ordenador, portátil e impresora; la de cocina trae tostadora y fuego eléctrico. WebFetch de URLs que no salen de un WebSearch pide permiso y caduca: buscar primero.
- 16/12/2026: Ergon «Appliance Running Costs» (PDF) solo da c/hora sin tarifa ni fecha: no sirve para vatios. ActewAGL «styling-your-hair» y Canstar Blue (?p=73333) dan vatios de secador. Fuentes oficiales para oficios: energy.nsw.gov.au/households/upgrades/switchboard (A$1.500-4.000) y Yellow Pages «Australian Plumbing Cost Guide [2026]». `entry()` de `src/lib/content/registry.ts` acepta ahora `updatedAt` en `extra` para fechar las mejoras. Antes de un `rc-*` mirar también `src/app/calculators/` (EV ya tenía calculadora).
- 17/12/2026: `running-costs` acepta ahora `cyclePresets` (`kWhPerCycle`, `cyclesPerWeek`) en lugar de `presets` para aparatos medidos por carga (lavavajillas, lavadora, secadora); la página usa `CycleCostCalculator`. Uno de los dos y solo uno. Canstar Blue publica coste por carga o kWh/año del registro E3 con su tarifa (dishwasher ?p=73209 a 32c, lavadora ?p=73671 a 33,2c y 3 lavados/semana, secadora …/how-much-energy-does-a-clothes-dryer-use a 33c): kWh = céntimos ÷ tarifa. SA Gov «clothes-washers-and-dryers» (id `sa-gov-washers-dryers-2023`) da coste por ciclo sin tarifa: solo para comparar. NSW «washing-machines» (id `nsw-washing-machines-2026`) da ahorros de lavadora frontal y secadora de bomba de calor.
- 18/12/2026: SA Gov «swimming-pools-and-spas» (id `sa-gov-pools-spas-2023`) da bomba de spa 900 W y calentador pequeño 1 kW. Canstar Blue tiene kWh/año por tamaño de acuario (?p=77209, 32,8c) y coste por carga de robot aspirador (?p=73927, 32,9c → `cyclePresets`). Selectra (≈150 W/m²) y Comfort Heat en ArchiPro (factor 0,65 de termostato) para suelo radiante eléctrico.
- 22/12/2026: Canstar Blue ?p=878832 da vatios de enfriadores evaporativos (portátil 65 W; conductos 413/734/1.064 W por capacidad, 32,8c). CHOICE guía de aire portátil da $/verano por capacidad (4 h × 90 días a 40c): vatios = $ ÷ 0,40 ÷ 360. SA Gov «lighting» (id `sa-gov-lighting-2024`) trae tabla de vatios equivalentes LED/CFL/incandescente y halógenos 35-50 W + 10 W de transformador. Para aire por conductos no hay fuente abierta con kW de entrada (solo coste anual por zona climática).
- 23/12/2026: CHOICE «Which cooking appliances are the cheapest to use?» (id `choice-cooking-appliances-cheapest-2022`, en slow-cooker.json) da $/año a 30c: olla lenta $32-98 (bajo) y $23-84 (alto) a 8 h × 3 días/semana; inducción $32-56 y vitrocerámica $33-53 a 30 min × 3/semana; también horno, freidora y microondas. SA Gov «electronics» = mismo contenido que el id `sa-gov-other-appliances-2023` (tabla de standby pasivo/activo).
- 24/12/2026: guías a mano (`src/app/<hub>/<slug>/page.tsx`) sin datos en `src/data/costs`: basta `DataTable` con `sourceId` (como `/trades/plumber-cost`), la fuente en `registry.ts`, `entry()` en `src/lib/content/registry.ts`, `LinkCard` en el hub y el icono en `CategoryIcon.tsx`. Enlaces internos en el cuerpo con `<Link>` de next/link (lint rechaza `<a>`). Yellow Pages «hot-water-system-prices» (id `yellowpages-hot-water-prices-2026`) da precio de unidad e instalación por tipo; Solar Victoria «hot-water» (rebate hasta A$1.000) y energy.vic.gov.au «insulation-discounts» (VEU hasta A$1.500/2.100) son oficiales y actualizadas en dic. 2026.
