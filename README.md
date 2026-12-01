# 🏪 Plantilla Demo — E-commerce para Farmacias Chile

Tienda online **white-label** para farmacias independientes: catálogo, carrito con cotización PDF a WhatsApp, cotizador de despacho por comuna, pagos Transbank Webpay Plus / Flow.cl y flujo regulatorio ISP (medicamentos por etapas).

> ⚠️ **Demo:** todos los datos (nombre, teléfonos, dirección, emails) son ficticios. Este proyecto se personaliza por cliente en minutos.

**Arquitectura de referencia en producción:** [maitico.cl](https://maitico.cl/)

---

## ✨ Qué incluye

| Módulo | Detalle |
|---|---|
| 🛒 Catálogo | Seed de 50 productos reales de farmacia (dermocosmética, higiene, bienestar) + proveedor Prisma o Google Sheets |
| 📋 Carrito → WhatsApp | Cotización en PDF + mensaje estructurado al WhatsApp de ventas |
| 🚚 Última milla | Cotizador de despacho por dirección exacta (RM) y envío regional Starken / Blue Express |
| 💳 Pagos | Transbank Webpay Plus REST v1.2 + Flow.cl (sandbox integration incluido) |
| 💊 Modo regulatorio | `PRE_ISP` / `FULL_ISP`: fármacos solo en mesón hasta habilitación ISP, con módulo de recetas |
| 📍 GEO SEO | OpenGraph dinámico por producto/categoría, sitemap, feed Google Shopping XML, schema LocalBusiness |
| 🏦 Herramientas | Páginas `/propuesta` y `/brief` para levantamiento comercial con el cliente |

## ⚙️ Stack

Next.js (App Router) · TypeScript · Tailwind · Prisma · Vitest · Vercel + Cloudflare

## 🎨 Personalización por cliente (checklist 15 min)

1. **Variables en `.env`** (copia desde `.env.example`):
   ```env
   NEXT_PUBLIC_SITE_NAME="Mi Farmacia"
   NEXT_PUBLIC_SITE_URL="https://mifarmacia.cl"
   NEXT_PUBLIC_WHATSAPP_NUMBER="569XXXXXXXX"
   PHARMACY_ORIGIN_ADDRESS="Dirección del local, Comuna, Chile"
   ```
2. **Logo:** reemplazar archivos en `public/brand/`.
3. **Marca en el código:** buscar y reemplazar `Farmacia Demo` → nombre del cliente (y slogan `Precios que alivian` si corresponde).
4. **Catálogo inicial:** cargar productos en `src/lib/data/seed-catalog.ts` o conectar `GOOGLE_SHEETS_CSV_URL`.
5. **Deploy:** conectar el repo en Vercel → variables de entorno → deploy.

## 🚀 Desarrollo local

```bash
npm install
cp .env.example .env
npm run dev
```

## 🧪 Tests

```bash
npm run test
```

---

**Consultoría e implementación:** MarketingCloud Chile · Cristián Díaz · [+56 9 4943 8288](https://wa.me/56949438288)
