# Lecker AR - Red Social de Reseñas Gastronómicas

Aplicación web PWA (Progressive Web App) para una red social de reseñas gastronómicas enfocada en el mercado argentino.

## Características

- **Registro y Autenticación**: Creación de cuenta con usuario y contraseña
- **Registro de Ubicación**: Captura de datos de ubicación del usuario
- **Home Principal**: 
  - Buscador con filtros avanzados (categoría, puntaje, distancia, extras)
  - Mapa con locales cercanos (5km)
  - Carruseles de categorías y locales recomendados
  - Actividad de amigos
- **Nueva Reseña**: Formulario completo para crear reseñas con:
  - Información del local
  - Puntuaciones (general y servicio)
  - Fotos y productos
  - Precio promedio
  - Extras (Pet Friendly, Celiaco, Vegano, etc.)
- **Perfil de Usuario**:
  - Biografía editable
  - Mapa de locales reseñados
  - Categorías principales
  - Seguidos y seguidores
  - Actividad reciente
- **Chats**: Sistema de mensajería entre usuarios
- **Notificaciones**: Actividad de usuarios seguidos

## Tecnologías

- **Next.js 14** (App Router)
- **React 18**
- **TypeScript**
- **Tailwind CSS**
- **React Icons**

## Estructura del Proyecto

```
mvp/
├── app/                    # Páginas Next.js (App Router)
│   ├── login/             # Página de login/registro
│   ├── registro-ubicacion/ # Registro de ubicación
│   ├── home/              # Página principal
│   ├── nueva-resena/      # Crear nueva reseña
│   ├── perfil/            # Perfil de usuario
│   ├── chats/             # Sistema de chats
│   ├── notificaciones/    # Notificaciones
│   └── configuracion/     # Configuración
├── components/            # Componentes reutilizables
│   ├── common/           # Componentes comunes
│   ├── home/             # Componentes de home
│   └── perfil/           # Componentes de perfil
├── hooks/                # Hooks personalizados
├── types/                # Tipos TypeScript
├── utils/                # Funciones utilitarias
└── public/               # Archivos estáticos
```

## Instalación

1. Instalar dependencias:
```bash
npm install
```

2. Ejecutar en desarrollo:
```bash
npm run dev
```

3. Abrir en el navegador:
```
http://localhost:3000
```

## Scripts Disponibles

- `npm run dev` - Inicia el servidor de desarrollo
- `npm run build` - Construye la aplicación para producción
- `npm run start` - Inicia el servidor de producción
- `npm run lint` - Ejecuta el linter

## Características PWA

La aplicación está configurada como PWA y puede ser instalada en dispositivos móviles. El archivo `manifest.json` contiene la configuración necesaria.

## Estado del Proyecto

Este es un MVP (Minimum Viable Product) con las siguientes características implementadas:

✅ Flujos de navegación completos
✅ Autenticación y registro
✅ Gestión de ubicación
✅ Home con buscador y filtros
✅ Creación de reseñas
✅ Perfil de usuario
✅ Sistema de chats
✅ Notificaciones
✅ Configuración de categorías

## Próximos Pasos

- Integración con API backend
- Integración con servicio de mapas (Google Maps, Mapbox)
- Sistema de subida de imágenes
- Búsqueda de usuarios para chats
- Sistema de seguimiento de usuarios
- Mejoras en la experiencia de usuario

## Notas de Desarrollo

- El proyecto usa localStorage para persistencia de datos en esta versión MVP
- Los datos se almacenan localmente y no se sincronizan con un servidor
- Se requiere implementar un backend para funcionalidad completa



