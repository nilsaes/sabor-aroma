# Sabor & Aroma

Aplicación móvil desarrollada con Ionic, Angular standalone y Capacitor para consultar el menú de un restaurante, gestionar un pedido y revisar las sucursales disponibles.

## Alumna

| Nilsa Salvadora Palacios Escobar


## Funcionalidades

### Menú

- Muestra los productos cargados desde un archivo JSON local.
- Permite buscar productos por nombre o descripción.
- Permite filtrar productos por categoría.
- Permite agregar productos al pedido.
- Muestra un indicador de carga y un estado de error con opción de reintentar.

### Pedido

- Muestra los productos agregados al pedido.
- Permite aumentar o disminuir la cantidad.
- Permite eliminar productos individualmente.
- Permite vaciar todo el pedido.
- Calcula el subtotal y el total.

### Sucursales

- Muestra las sucursales cargadas desde un archivo JSON local.
- Presenta cada sucursal en un acordeón.
- Muestra dirección, horario y teléfono.

## Tecnologías

- Ionic Framework
- Angular standalone
- TypeScript
- RxJS
- Angular Signals
- HttpClient
- Capacitor
- CSS
- JSON local

## Navegación

La aplicación utiliza una plantilla `tabs` con tres pestañas:

| Pestaña | Ruta | Icono |
|---|---|---|
| Menú | `/tabs/menu` | `restaurant-outline` |
| Pedido | `/tabs/pedido` | `cart-outline` |
| Sucursales | `/tabs/sucursales` | `location-outline` |

## Fuente de datos

Los datos se almacenan localmente en:

- `src/assets/data/menu.json`
- `src/assets/data/sucursales.json`

Las rutas se configuran en ambos archivos de entorno:

- `src/environments/environment.ts`
- `src/environments/environment.prod.ts`

Los servicios correspondientes son:

- `src/app/services/menu.service.ts`
- `src/app/services/pedido.service.ts`
- `src/app/services/sucursales.service.ts`

## Componentes de Ionic utilizados

Los componentes principales utilizados, aparte de `ion-header`, `ion-toolbar`, `ion-content` y `ion-tabs`, son:

- `ion-searchbar`
- `ion-segment`
- `ion-segment-button`
- `ion-card`
- `ion-card-header`
- `ion-card-title`
- `ion-card-subtitle`
- `ion-card-content`
- `ion-badge`
- `ion-button`
- `ion-icon`
- `ion-img`
- `ion-spinner`
- `ion-skeleton-text`
- `ion-accordion-group`
- `ion-accordion`
- `ion-item`
- `ion-label`
- `ion-alert`
- `ion-toast`

## Requisitos

- Node.js
- npm
- Ionic CLI
- Git

Para comprobar las herramientas instaladas:

```bash
node --version
npm --version
ionic --version
```

## Instalación

1. Clonar el repositorio:

```bash
git clone https://github.com/nilsaes/sabor-aroma.git
cd sabor-aroma
```

2. Instalar las dependencias:

```bash
npm install
```

3. Ejecutar la aplicación:

```bash
npm start
```

La aplicación normalmente estará disponible en:

```text
http://localhost:4200
```

También puede ejecutarse con Ionic:

```bash
ionic serve
```

Si el proyecto reconoce el destino antiguo `app:serve`, usar directamente:

```bash
npm start
```

## Compilar

Para generar el build de producción:

```bash
npm run build
```

Los archivos generados se encuentran en la carpeta `www/`.

## Ejecutar en Android con Capacitor

Antes de iniciar, verificar que estén instalados Android Studio y el SDK de Android:

```bash
npm run build
npx cap sync android
npx cap open android
```

Desde Android Studio se puede ejecutar la aplicación en un emulador o dispositivo conectado.

## Capturas de pantalla

Agregar aquí las capturas antes de entregar:

### Menú

![Captura de la pestaña Menú](image.png)
### Pedido

![Captura de la pestaña Pedido](image-1.png)

### Sucursales

![Captura de la pestaña Sucursales](image-2.png)

## Estructura principal

```text
src/
├── app/
│   ├── models/
│   ├── pages/
│   │   ├── menu/
│   │   ├── pedido/
│   │   └── sucursales/
│   ├── services/
│   └── tabs/
├── assets/
│   └── data/
├── environments/
├── theme/
├── styles.css
└── main.ts
```

## Historial de Git

El repositorio utiliza commits progresivos para documentar cada avance: configuración inicial, páginas, modelos, datos JSON, servicios, estilos y navegación.

Ejemplo de flujo:

```bash
git status
git add .
git commit -m "feat: describe el cambio realizado"
git push
```

## Uso de IA

Este proyecto utilizó GitHub Copilot como herramienta de asistencia durante la implementación y revisión. Los cambios generados fueron revisados y adaptados al proyecto.

La evidencia detallada de herramientas, prompts y modificaciones debe completarse en `IA.md`.
