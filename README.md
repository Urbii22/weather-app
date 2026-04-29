# Weather App

Aplicación web del tiempo centrada en `Burgos`, con búsqueda manual de ciudades, datos en tiempo real desde `Open-Meteo` y una interfaz responsive.

## Requisitos

- `Node.js 20+`
- `npm 10+`

Si no tienes Node instalado, puedes descargarlo desde [nodejs.org](https://nodejs.org/).

## Instalar dependencias

Desde la raíz del proyecto:

```bash
npm install
```

## Levantar la app en local

```bash
npm run dev
```

Después abre en el navegador la URL que muestre Vite, normalmente:

```text
http://localhost:5173
```

## Ejecutar tests

```bash
npm test
```

Para lanzar una pasada única de tests:

```bash
npx vitest run
```

## Generar build de producción

```bash
npm run build
```

## Vista previa de producción

```bash
npm run preview
```

## Cómo usar la app

1. Al abrirla por primera vez, carga `Burgos` por defecto.
2. Si ya buscaste otra ciudad antes, la app recuerda esa última ciudad.
3. Usa el buscador superior para escribir una ciudad.
4. Pulsa `Buscar`.
5. Elige explícitamente una ciudad de los resultados para cambiar el pronóstico.

## Datos usados ahora mismo

- Geocodificación: `Open-Meteo Geocoding API`
- Tiempo actual y pronóstico: `Open-Meteo Forecast API`

## Estructura principal

- `src/app`: arranque y composición principal
- `src/features`: bloques de UI por funcionalidad
- `src/services`: adaptadores de APIs externas
- `src/lib`: utilidades compartidas
- `src/domain`: tipos del dominio meteorológico

## Nota sobre este entorno

En este workspace de Codex, el `node.exe` por defecto puede dar problemas de permisos desde PowerShell. Si te pasara aquí dentro, se puede usar el runtime alternativo del workspace, pero para desarrollo normal en tu máquina lo esperado es trabajar con tu instalación local de `Node.js` y `npm`.
