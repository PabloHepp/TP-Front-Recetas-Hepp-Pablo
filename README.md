# 🍽️ Aplicación de Recetas de Cocina - Hepp Pablo Nicolás

Una aplicación web moderna para descubrir y explorar deliciosas recetas de cocina de diferentes culturas y niveles de dificultad.

## 📋 Descripción

Esta es una aplicación React para un TP sobre frontend para la asignatura Progamación 4 de Tecnicatura Universitaria en Programación de la UTN Frp que permite a los usuarios navegar por un catálogo de recetas de cocina. Cuenta con un listado interactivo de recetas con filtros visuales y páginas detalladas que incluyen ingredientes y pasos de preparación.

## 🛠️ Tecnologías Utilizadas

- **React** 19.1.1 - Librería de JavaScript para interfaz de usuario
- **React Router DOM** 7.8.2 - Enrutamiento en la aplicación
- **Material-UI (MUI)** 7.3.2 - Componentes de UI profesionales y responsivos
- **Vite** 6.0.5 - Herramienta de construcción rápida

## 🚀 Instalación

### Requisitos Previos
- Node.js (versión 14 o superior)
- npm o yarn

### Pasos de Instalación

1. **Clonar o descargar el proyecto**
   ```bash
   cd "c:\TUP 2025\Prog 4\TP Front"
   ```

2. **Instalar las dependencias**
   ```bash
   npm install
   ```

3. **Ejecutar la aplicación en modo desarrollo**
   ```bash
   npm run dev
   ```

4. **Abrir en el navegador**
   - La aplicación estará disponible en: `http://localhost:5173`

### Compilar para Producción
```bash
npm run build
```

Esto generará una carpeta `dist` con los archivos optimizados listos para desplegar.

## 📁 Estructura del Proyecto

```
src/
├── components/
│   ├── animations/
│   │   └── Animations.jsx          # Componentes de animación con Framer Motion
│   ├── layout/
│   │   ├── Navbar.jsx              # Barra de navegación con dark mode toggle
│   │   └── Footer.jsx              # Footer con información de contacto
│   └── recetas/
│       ├── RecetaCard.jsx          # Tarjeta individual con favoritos
│       ├── RecetasList.jsx         # Grid de recetas
│       ├── RecetaModal.jsx         # Modal para vista rápida
│       ├── RecetaRating.jsx        # Sistema de calificación con estrellas
│       ├── SearchBar.jsx           # Barra de búsqueda
│       ├── FiltrosRecetas.jsx      # Filtros por categoría y dificultad
│       └── IngredientesList.jsx    # Lista de ingredientes
├── contexts/
│   ├── RecetasContext.jsx          # Context para recetas
│   ├── FavoritosContext.jsx        # Context para favoritos con localStorage
│   └── ThemeContext.jsx            # Context para dark/light mode
├── data/
│   └── recetas.json                # 8 recetas completas
├── pages/
│   ├── HomePage.jsx                # Página de inicio con hero
│   ├── RecetasListPage.jsx         # Listado con búsqueda y filtros
│   ├── RecetaDetallePage.jsx       # Detalle completo con share y print
│   └── NotFoundPage.jsx            # Página 404
├── App.jsx                         # Rutas y providers
├── main.jsx                        # Punto de entrada
└── print.css                       # Estilos para impresión
```

## ✨ Funcionalidades Principales

### 🏠 Página de Inicio (`/`)
- **Hero section** atractivo con descripción de la aplicación
- Tarjetas informativas sobre las características principales
- Sección "Sobre esta aplicación" con detalles del proyecto
- Botones de navegación rápida a recetas
- **Animaciones suaves** al cargar la página

### 📋 Página de Listado de Recetas (`/recetas`)
- Visualización de todas las recetas disponibles en formato de tarjetas
- **Pestañas** para ver: "Todas las Recetas" o "Mis Favoritas"
- **Buscador en tiempo real** por título o descripción
- **Filtros avanzados:**
  - Por categoría (Platos Principales, Ensaladas, Postres)
  - Por dificultad (Fácil, Media, Difícil)
- Contador de recetas encontradas
- Cada tarjeta muestra:
  - Imagen de la receta
  - Botón de ❤️ favorito (superpuesto en la imagen)
  - Título y descripción breve
  - Tiempo de preparación
  - Nivel de dificultad (con código de colores)
  - Número de porciones
  - Botón "Ver Receta"
- **Modal de vista rápida** para ver detalles sin cambiar de página

### 📖 Página de Detalle de Receta (`/recetas/:id`)
- Información completa de una receta específica
- **Barra de acción superior** con:
  - Botón "Volver al Listado"
  - Botón ❤️ para agregar/quitar de favoritos
  - Botón 🔗 **Compartir** (copia link al portapapeles)
  - Botón 🖨️ **Imprimir** (optimizado para papel)
- Imagen destacada en tamaño grande
- Descripción detallada
- **Sistema de calificación con estrellas** (⭐ guardado en localStorage)
- **Información general** con chips:
  - Tiempo de preparación
  - Dificultad
  - Porciones
  - Categoría
- **Sección de Ingredientes:**
  - Formato visual claro: cantidad, unidad y nombre
  - Diseño de lista optimizado
- **Sección de Preparación:**
  - Pasos numerados con círculos de color
  - Instrucciones detalladas para cada paso
  - Fácil de seguir mientras cocinas
- **Estilos optimizados para impresión** (oculta navegación, optimiza layout)

### 🧭 Navegación
- Barra de navegación (navbar) presente en todas las páginas
- Logo y nombre de la aplicación
- Enlaces: Inicio, Recetas
- **Botón toggle para Modo Oscuro/Claro** 🌙☀️
- Diseño responsive que se adapta a dispositivos móviles

### 💾 Características de Persistencia
- **Favoritos guardados en localStorage** (persisten entre sesiones)
- **Modo claro/oscuro guardado** (recuerda tu preferencia)
- **Calificaciones por receta guardadas** (tus ratings se mantienen)

### 🎨 Características Avanzadas de UX

#### ⭐ Nivel Básico (Implementado)
- ✅ Página de inicio con descripción de la aplicación
- ✅ Footer con información de contacto y redes sociales
- ✅ Componente 404 para recetas no encontradas

#### 🌟 Nivel Intermedio (Implementado)
- ✅ Buscador de recetas por título en tiempo real
- ✅ Filtros por categoría y dificultad
- ✅ Sistema de favoritos con localStorage
- ✅ Botón "Compartir" que copia link al portapapeles

#### 🚀 Nivel Avanzado (Implementado)
- ✅ Modal/Dialog para ver recetas sin cambiar de página
- ✅ Sistema de calificación con estrellas (Rating)
- ✅ Modo oscuro/claro (Dark Mode) con persistencia
- ✅ Animaciones con Framer Motion (transiciones suaves)
- ✅ Print-friendly CSS para imprimir recetas

## 🎨 Diseño y UX

- **Responsive Design:** La aplicación se ve perfectamente en dispositivos de todos los tamaños (móvil, tablet, desktop)
- **Material-UI:** Utiliza componentes modernos y accesibles de Material Design
- **Tema Personalizado:** Paleta de colores naranja/rojo para temática culinaria
- **Animaciones Sutiles:** Efectos hover en las tarjetas para mejor interacción
- **Accesibilidad:** Estructura semántica y navegación intuitiva

## 📊 Datos de Recetas

La aplicación incluye **8 deliciosas recetas** con información completa:

1. **Pasta Carbonara** - Dificultad Media
2. **Ensalada César** - Dificultad Fácil
3. **Pizza Margarita** - Dificultad Media
4. **Brownie de Chocolate** - Dificultad Fácil
5. **Tacos al Pastor** - Dificultad Media
6. **Sushi Rolls California** - Dificultad Difícil
7. **Tiramisú Clásico** - Dificultad Media
8. **Pad Thai** - Dificultad Media

Cada receta contiene ingredientes detallados y pasos claros de preparación.

## 🎯 Características Técnicas

### Context API
- Gestión centralizada de estado de recetas
- Hook personalizado `useRecetas()` para acceso fácil
- Carga asincrónica de datos

### React Router
- Navegación fluida sin recargas de página
- Rutas dinámicas con parámetros (`/recetas/:id`)
- Componentes de página bien organizados

### Material-UI Componentes Utilizados
- `Container`, `Grid` - Layouts responsivos
- `Card`, `CardMedia`, `CardContent` - Tarjetas de contenido
- `Typography` - Tipografía consistente
- `Button`, `Chip` - Elementos interactivos
- `Stack` - Organización flexible de elementos
- `Navbar` personalizado con `AppBar` y `Toolbar`
- Iconos de `@mui/icons-material`

## 🚀 Cómo Usar

1. **En la página principal:**
   - Desplázate por todas las recetas disponibles
   - Lee la descripción breve de cada una
   - Haz clic en "Ver Receta" para ver los detalles completos

2. **En la página de detalle:**
   - Lee la descripción completa
   - Consulta todos los ingredientes necesarios
   - Sigue los pasos numerados para preparar la receta
   - Usa el botón "Volver al Listado" para regresar

## 📱 Compatibilidad

- ✅ Chrome (último)
- ✅ Firefox (último)
- ✅ Safari (último)
- ✅ Edge (último)
- ✅ Navegadores móviles (iOS Safari, Chrome Mobile)

## 🔧 Resolución de Problemas

### Problema: `npm install` falla
**Solución:** Elimina `node_modules` e `package-lock.json`, luego intenta de nuevo:
```bash
rm -r node_modules package-lock.json
npm install
```

### Problema: Puerto 5173 ya está en uso
**Solución:** Vite asignará automáticamente otro puerto, o puedes especificar uno:
```bash
npm run dev -- --port 3000
```

### Problema: Las recetas no cargan
**Solución:** Verifica que el archivo `src/data/recetas.json` exista y contenga datos válidos en formato JSON.

Trabajo Práctico - Programación IV - Hepp Pablo Nicolás
TUP 2025


