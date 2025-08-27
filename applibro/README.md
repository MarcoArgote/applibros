# 📚 App Búsqueda de Libros

Una aplicación móvil híbrida moderna para buscar y gestionar libros favoritos, desarrollada con **Ionic + React + TypeScript**.

![Ionic](https://img.shields.io/badge/Ionic-3880FF?style=for-the-badge&logo=ionic&logoColor=white)
![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)

## ✨ Características Principales

### 🔍 **Búsqueda Inteligente**
- Campo de búsqueda intuitivo
- Integración con **Google Books API**
- Resultados en tiempo real
- Información completa de cada libro

### 📖 **Detalles del Libro**
- Portada en alta calidad
- Información completa (autor, fecha, páginas, editorial)
- Descripción detallada
- Categorías y géneros

### ⭐ **Sistema de Favoritos**
- Agregar libros a favoritos
- Almacenamiento local persistente
- Lista dedicada de favoritos
- Acceso rápido a libros guardados

### 🎨 **Diseño Moderno**
- **Modo oscuro elegante**
- Interfaz responsive
- Animaciones suaves
- Navegación por tabs
- Gradientes y sombras modernas

### 📱 **Experiencia Móvil**
- Optimizada para dispositivos móviles
- Navegación táctil intuitiva
- Carga rápida y eficiente
- Estados de carga y error

## 🚀 Tecnologías Utilizadas

- **Frontend**: Ionic 8 + React 18
- **Lenguaje**: TypeScript
- **Build Tool**: Vite
- **API**: Google Books API
- **Almacenamiento**: Ionic Storage
- **Navegación**: React Router v5
- **HTTP Client**: Axios
- **Iconos**: Ionicons

## 📋 Requisitos Previos

- Node.js 16+
- npm o yarn
- Ionic CLI

```bash
npm install -g @ionic/cli
```

## 🛠️ Instalación

1. **Clonar el repositorio**
```bash
git clone https://github.com/MarcoArgote/app-b-squeda-de-libros.git
cd app-b-squeda-de-libros
```

2. **Navegar al directorio de la aplicación**
```bash
cd applibro/applibro
```

3. **Instalar dependencias**
```bash
npm install
```

4. **Ejecutar en modo desarrollo**
```bash
npm run dev
```

5. **Abrir en el navegador**
```
http://localhost:5173
```

## 📱 Comandos Disponibles

```bash
# Desarrollo
npm run dev

# Build para producción
npm run build

# Vista previa de build
npm run preview

# Tests unitarios
npm run test.unit

# Tests E2E
npm run test.e2e

# Linting
npm run lint
```

## 🏗️ Estructura del Proyecto

```
applibro/applibro/
├── src/
│   ├── pages/
│   │   ├── Home.tsx           # Pantalla de búsqueda
│   │   ├── BookDetail.tsx     # Detalles del libro
│   │   └── Favorites.tsx      # Lista de favoritos
│   ├── utils/
│   │   └── storage.ts         # Gestión de almacenamiento
│   ├── theme/
│   │   ├── variables.css      # Variables de Ionic
│   │   └── custom.css         # Estilos personalizados
│   └── App.tsx                # Componente principal
├── public/
└── package.json
```

## 🌟 Funcionalidades Implementadas

### ✅ Cumple con todos los requisitos:

- [x] **Aplicación móvil híbrida** (Ionic + React)
- [x] **Consumo de API compleja** (Google Books API)
- [x] **Pantalla principal** con búsqueda y lista
- [x] **Navegación entre pantallas** (3 pantallas principales)
- [x] **Pantalla de detalles** con información completa
- [x] **Sistema de favoritos** con almacenamiento local
- [x] **Manejo de errores** y estados de carga
- [x] **Integración datos API** con storage local

## 🎯 Pantallas de la Aplicación

### 1. **🏠 Pantalla Principal**
- Campo de búsqueda
- Lista de resultados
- Navegación a detalles

### 2. **📖 Detalles del Libro**
- Información completa
- Botón "Añadir a Favoritos"
- Navegación de regreso

### 3. **⭐ Favoritos**
- Lista de libros guardados
- Acceso rápido a detalles
- Estado vacío informativo

## 🔧 Configuración API

La aplicación utiliza la **Google Books API** pública, no requiere configuración adicional de API keys.

**Endpoint utilizado:**
```
https://www.googleapis.com/books/v1/volumes?q={query}
```

## 🎨 Temas y Estilos

- **Modo oscuro** por defecto
- Paleta de colores moderna
- Gradientes elegantes
- Sombras y efectos suaves
- Responsive design

## 📄 Licencia

Este proyecto está bajo la Licencia MIT - ver el archivo [LICENSE](LICENSE) para detalles.

## 👨‍💻 Autor

**Marco Argote**
- GitHub: [@MarcoArgote](https://github.com/MarcoArgote)

## 🤝 Contribuir

Las contribuciones son bienvenidas. Por favor:

1. Haz fork del proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

---

⭐ ¡Si te gusta este proyecto, dale una estrella en GitHub!
