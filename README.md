# Casa Vázquez · Landing Next.js

Landing page del grupo industrial **Casa Vázquez**, que agrupa tres divisiones:
**Pinturas Prisa**, **Grupo Constructor Heyna** y **Disensa**.

Stack: **Next.js 15 (App Router) · TypeScript · Tailwind CSS · Google Sheets API**.
Pendiente: integración con **Brevo** (email transaccional + marketing).

---

## 🏗️ Arquitectura: Screaming Architecture

La estructura del proyecto _grita_ sobre el negocio, no sobre el framework.
En vez de carpetas tipo `components/`, `services/`, `utils/`, las carpetas están
nombradas por **dominio del negocio**:

```
src/
├── empresas/            # Datos de cada división
│   ├── casa-vazquez/
│   ├── pinturas-prisa/
│   ├── grupo-heyna/
│   └── disensa/
├── cotizaciones/        # Formularios, validación, casos de uso
├── catalogo/            # (vacío por ahora) Productos/maquinaria
├── marketing/           # SEO, OpenGraph, Schema.org
├── ui-compartida/       # Componentes UI (Hero, Navbar, FAQ, etc.)
├── infraestructura/     # Integraciones externas
│   ├── google-sheets/   # Base de datos
│   └── brevo/           # Email (PENDIENTE)
└── lib/                 # Utilidades genéricas
```

**Ventaja:** cualquier desarrollador entra al repo y entiende el negocio sin abrir un solo archivo.

---

## 🚀 Setup local

```bash
# 1. Instalar dependencias
npm install

# 2. Copiar variables de entorno
cp .env.example .env.local

# 3. Llenar las variables (ver sección Google Sheets más abajo)

# 4. Correr en desarrollo
npm run dev

# Abre http://localhost:3000
```

---

## 📊 Configurar Google Sheets como base de datos

### Paso 1 — Crear la hoja

1. Ve a [Google Sheets](https://sheets.google.com) y crea una hoja nueva.
2. Renómbrala a algo como **"Casa Vázquez — Cotizaciones"**.
3. La primera pestaña debe llamarse exactamente **`Cotizaciones`** (con C mayúscula).
4. Copia el ID de la hoja desde la URL:
   `https://docs.google.com/spreadsheets/d/`**`ESTE_ES_EL_ID`**`/edit`

### Paso 2 — Crear Service Account en Google Cloud

1. Ve a [Google Cloud Console](https://console.cloud.google.com).
2. Crea un proyecto nuevo (o usa uno existente).
3. En el menú lateral: **APIs y servicios → Biblioteca**.
4. Busca **"Google Sheets API"** y habilítala.
5. Ve a **APIs y servicios → Credenciales**.
6. Click en **"+ Crear credenciales" → "Cuenta de servicio"**.
7. Dale un nombre (ej: `casa-vazquez-sheets`), continúa, asigna rol **Editor** (o ninguno, no importa para Sheets).
8. Una vez creada, click en la cuenta de servicio → pestaña **"Claves"** → **"Agregar clave" → "Crear clave nueva" → JSON**.
9. Descarga el archivo JSON. Contiene `client_email` y `private_key`.

### Paso 3 — Compartir la hoja con la Service Account

1. Abre el JSON descargado, copia el valor de `client_email`
   (algo como `casa-vazquez-sheets@tu-proyecto.iam.gserviceaccount.com`).
2. Vuelve a tu hoja de Google Sheets.
3. Click en **"Compartir"** (esquina superior derecha).
4. Pega ese email, dale permiso de **Editor**, desmarca "Notificar".
5. Click en **"Compartir"**.

### Paso 4 — Llenar `.env.local`

```env
GOOGLE_SHEETS_CLIENT_EMAIL=casa-vazquez-sheets@tu-proyecto.iam.gserviceaccount.com
GOOGLE_SHEETS_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\nAQUÍ_VA_LA_CLAVE_LARGA\n-----END PRIVATE KEY-----\n"
GOOGLE_SHEETS_SPREADSHEET_ID=el_ID_largo_que_copiaste_de_la_URL
```

> ⚠️ **Importante:** la `GOOGLE_SHEETS_PRIVATE_KEY` debe ir entre comillas dobles
> y los saltos de línea quedan como `\n` literales (así viene en el JSON). El código se encarga de convertirlos.

### Paso 5 — Inicializar encabezados

Abre tu hoja y agrega manualmente esta primera fila (fila 1):

| ID | Fecha | División | Nombre | Email | Teléfono | Empresa | Mensaje | Origen |
|----|-------|----------|--------|-------|----------|---------|---------|--------|

O ejecuta una sola vez:

```typescript
import { inicializarHoja } from "@/infra/google-sheets/cliente";
await inicializarHoja();
```

---

## 📧 Pendiente: Brevo

La integración con Brevo está **stubeada** (no implementada) en
`src/infraestructura/brevo/cliente.ts`. El flujo de cotización guarda
correctamente en Google Sheets aunque Brevo no esté configurado.

### Cuando lo implementes:

```bash
npm install @getbrevo/brevo
```

Luego completa los TODO en `src/infraestructura/brevo/cliente.ts`:

1. **`enviarConfirmacionAlProspecto`** — correo automático "Recibimos tu solicitud, folio CV-..."
2. **`notificarAlEquipo`** — correo interno con los datos del prospecto al área correspondiente
3. **`agregarContactoALista`** — añadir el contacto a la lista de email marketing por división

---

## 🎨 Sistema de diseño

**Aesthetic:** industrial-editorial. Tipografía **Fraunces** (serif italiana editorial)
+ **Inter Tight** (sans humanista) + **Space Mono** (display monospace para "metadatos").

**Paleta principal (Casa Vázquez):**
- `cv-obsidian` `#0A0E13` — fondo principal
- `cv-paper` `#F4F1EB` — texto sobre oscuro
- `cv-ember` `#E5572B` — acento (CTAs, dots, highlights)
- `cv-rust` `#B84118` — acento profundo

**Paletas por división:**
- `prisa-*` — rojo y blanco
- `heyna-*` — gris oscuro
- `disensa-*` — pizarra industrial

Ver `tailwind.config.ts` para todos los tokens.

---

## 📁 Componentes principales

| Componente | Responsabilidad |
|---|---|
| `Navbar` | Navegación sticky con CTA principal |
| `Hero` | Encabezado editorial con headline grande y stats |
| `SobreNosotros` | Storytelling de la marca (capítulo 02) |
| `Marcas` | Marquee infinito de fabricantes y colaboradores |
| `Divisiones` | Tres tarjetas grandes — una por división, con su identidad visual |
| `Proceso` | Cinco pasos numerados del flujo de trabajo |
| `Testimonios` | Tres citas de clientes con autor y cargo |
| `Blog` | Tres posts destacados |
| `FAQ` | Acordeón de preguntas frecuentes |
| `Contacto` | Formulario + datos directos + mapa |
| `Footer` | Footer ampliado con legales, certificaciones y trust signals |
| `WhatsAppFlotante` | Botón flotante con mensaje contextual por sección |
| `BannerCookies` | Aviso de cookies LFPDPPP |

---

## ✅ Cumplimiento legal

- **LFPDPPP**: aviso de privacidad, banner de cookies, derechos ARCO mencionados.
- Páginas legales **pendientes de redactar**: `/aviso-de-privacidad`, `/terminos`, `/cookies`, `/derechos-arco`, `/acreditaciones`.
- Recomendado revisar con asesor legal antes de producción.

---

## 🚢 Despliegue

### Opción recomendada: Vercel

```bash
# Instala Vercel CLI
npm i -g vercel

# Deploy
vercel
```

En el dashboard de Vercel agrega las mismas variables de entorno
que tienes en `.env.local`.

> ⚠️ **Importante con Google Sheets en Vercel:** la `GOOGLE_SHEETS_PRIVATE_KEY` se pega
> tal cual (con los `\n`). Vercel los maneja correctamente.

### Alternativas

- **Railway** / **Render** — soportan Next.js sin problema.
- **VPS propio (Hetzner, DigitalOcean)** — usa PM2 + Nginx.

---

## 📋 Siguientes pasos sugeridos

1. **Redactar páginas legales** (Aviso de privacidad, Términos, Cookies, ARCO).
2. **Implementar Brevo** (ver sección arriba).
3. **Subir logos optimizados** en `public/logos/` (las URLs actuales apuntan a WordPress).
4. **Sustituir el mapa OpenStreetMap** por uno con la dirección real del cliente.
5. **Agregar Google Analytics 4 + Tag Manager** en `app/layout.tsx`.
6. **Generar OG image** real (`public/og-default.jpg`, 1200x630).
7. **Conectar el dominio** `mycasavazquez.com` en Vercel/host elegido.
8. **Probar reCAPTCHA invisible** en el formulario para anti-spam.
9. **Crear página dedicada** `/acreditaciones` con documentos descargables (CSF SAT, IMSS, etc.).
10. **Configurar email transaccional con dominio verificado** en Brevo.

---

## 🧪 Testing manual

- Envía una cotización desde `/#contacto` y verifica que aparezca en Google Sheets.
- Cambia la sección y verifica que el botón de WhatsApp cambia el mensaje.
- En móvil: prueba el menú hamburguesa.
- Acepta cookies y refresca: el banner no debe volver a aparecer.

---

Hecho con cuidado para Casa Vázquez 🇲🇽
