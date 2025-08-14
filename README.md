### 📌 Introducción

Este proyecto es una tienda en línea de equipos de escalada, donde los usuarios pueden explorar productos, agregarlos a su carrito y realizar compras. La aplicación está construida utilizando Next.js y TypeScript, lo que garantiza una experiencia de desarrollo fluida y un código robusto. Realizamos este proyecto debido a que Santiago es fanático de la escalada y queríamos crear una plataforma que facilite el acceso a equipos de calidad.

**Gestor de Paquetes: pnpm**

Utilizamos `pnpm` como gestor de paquetes para una instalación más rápida y eficiente de dependencias, aprovechando su capacidad de compartir módulos entre proyectos.

### 📦 Estructura del Proyecto

**Estructura de carpetas: Feature-based Modular Architecture + Layered Structure**

```
mi-proyecto/
├── app/ # Rutas principales de la aplicación (Next.js App Router)
│   ├── profile/
│   │   └── page.tsx
│   └── api/ # Rutas API
│       └── auth/
│           └── route.ts
├── features/ # Módulos por funcionalidad
│   └── users/
│       ├── components/
│       ├── hooks/
│       ├── services/
│       ├── types/
│       └── utils/
├── lib/ # Funciones generales (fetchers, helpers, utilidades compartidas)
├── components/ # Componentes de UI reutilizables (no específicos de una funcionalidad)
├── constants/ # Valores constantes (enums, roles, rutas, etc.)
├── styles/ # Estilos globales o por módulo (CSS, SASS, etc.)
├── public/ # Archivos estáticos (imágenes, fuentes, etc.)
├── next.config.js # Configuración de Next.js
├── tsconfig.json # Configuración de TypeScript
├── package.json # Dependencias y scripts del proyecto
└── tailwind.config.js # Configuración de Tailwind CSS
```

### Decisiones de Diseño

- **Estructura Modular**: La estructura modular por funcionalidades permite una mejor organización del código, facilitando la escalabilidad y el mantenimiento.
- **Uso de TypeScript**: TypeScript proporciona tipado estático, lo que mejora la calidad del código y reduce errores en tiempo de ejecución.
- **Tailwind CSS**: Utilizamos Tailwind CSS para un diseño rápido y eficiente, permitiendo una personalización sencilla de los estilos.

### API

- **Cloudinary**: Utilizamos Cloudinary para el manejo de imágenes y archivos estáticos, lo que nos permite una integración sencilla y eficiente con Next.js.
- **Google OAuth**: Implementamos la autenticación con Google OAuth para una experiencia de usuario fluida y segura.

### Notificaciones push

Implementamos notificaciones push para mantener a los administradores informados sobre actualizaciones de productos o usuarios.
**Importante**: Las notificaciones push funcionan solo en Chrome.

### IA Generativa

**Gemini**: Utilizamos la API de Gemini para generar descripciones de productos automáticamente, mejorando la eficiencia en la creación de contenido.

### Cuenta de Administrador

Username: admin
Password: admin

### Link de Despliegue

https://climbgear.vercel.app
