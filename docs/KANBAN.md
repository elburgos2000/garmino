# Tablero Kanban & Arquitectura Operativa — GARMINO Sublimación & Estampados

> **Marca:** GARMINO — Sublimación & Estampados (WhatsApp oficial: `320 854 5981`)  
> **Enfoque Estético:** Atelier femenino editorial armonizado con la identidad oficial CMYK + Azul Marino (`#0B254E`) y Magenta Rosa (`#D61977`) del logotipo de Garmino.  
> **Metodología:** Agile Kanban con cortes verticales (*vertical slices*) y límites WIP.

## Reglas de Flujo
- **WIP máximo en `En Progreso`:** 2 historias simultáneas.
- **Definition of Ready (DoR):** Contrato Zod/TS definido, casos borde listados (DPI, tallas, concurrencia) y criterios de aceptación verificables.
- **Definition of Done (DoD):** `npm run test` verde, `npm run build` sin errores, validación responsive móvil/desktop, separación `design_json` / `preview_url` / `print_asset_url` intacta.

---

## Tablero Activo (Fase 0 + Fase 1 Web 2D-First)

### Done (Completado en este Sprint)
- [x] **G-01:** Inicialización Next.js App Router + TypeScript + Tailwind + Vitest en `D:\Entorno_Profesional_IA\Proyectos\garmino`.
- [x] **G-02:** Integración del logotipo oficial de **GARMINO**, WhatsApp real (`320 854 5981`) y generación de *blanks* 2D estéticos (Camiseta Rosa Empolvado/Marfil/Negro, Tote Bag Lienzo, Buso Hoodie Malva/Crema/Negro, Mug 11 oz Asa Rosa/Blanco, Termo 20 oz, Gorra).
- [x] **G-03:** Contrato `design_json` v1 con Zod, cálculo de preprensa 300 DPI, semáforo DPI y descuentos por volumen para regalos, eventos y B2B.
- [x] **G-04:** Catálogo multi-categoría femenino-chic (Floral & Botánico, Frases & Self-Love, Mamá & Fechas, Anime & Coquette, Momazos & Café, Familia & Parejas, Religioso & Fe, Sakura JDM & Motor) con matrices reales de tallas XS–XXL + Infantil + Tote Bags.
- [x] **G-05:** Estudio 2D multi-dispositivo con toggle *Vista Cliente* vs *Vista Plantilla*, texto curvo, drag táctil/mouse, Estudio IA con presets editoriales y exportación limpia a 300 DPI.
- [x] **G-06:** Bolsa de pedido persistente, guía de tallas interactiva, cotización por volumen, aprobación directa al WhatsApp oficial `320 854 5981` + SEO técnico (JSON-LD, sitemap, robots).
- [x] **G-07:** Pruebas automatizadas (`vitest` + E2E navegador real Desktop y Móvil) y repositorio privado en GitHub.

### Ready (Siguiente Sprint — Fase 2 Backend Transaccional)
- [ ] **G-08:** Servicio FastAPI + PostgreSQL (`kardex_movimientos`, reservas con `SELECT FOR UPDATE`, órdenes de venta con estados explícitos).
- [ ] **G-09:** Pasarela Wompi / Nequi con tabla `payment_webhooks` idempotente y conciliación automática.
- [ ] **G-10:** Persistencia real de `print_asset_url` en S3/R2 mediante worker `Pillow`/`CairoSVG` a 300 DPI reales.

### Backlog (Fase 2–3 Operación, BI y Omnicanal)
- [ ] **G-11:** Órdenes de compra de insumos, costo promedio ponderado y control de mermas.
- [ ] **G-12:** Tablero de ganancias por colección, eventos y fechas especiales (Día de la Madre, Amor y Amistad, Navidad).
- [ ] **G-13:** Asistente omnicanal conectado a WhatsApp (`320 854 5981`) e Instagram DM con memoria de diseño y carrito.
