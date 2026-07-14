# CinemaApp 

CinemaApp es una aplicación web Full-Stack moderna diseñada para la gestión integral de un catálogo de películas y registros de directores de cine. El sistema cuenta con un panel de control avanzado que ofrece análisis estadísticos en tiempo real, segmentación de datos jerárquica y flujos operativos eficientes.

Construido bajo una arquitectura desacoplada que separa un backend empresarial robusto de un frontend responsivo, dinámico y optimizado.

---

## Características Principales

### Dashboard de Analíticas
* **Tarjetas Métricas:** Conteo automatizado de películas y directores totales registrados en la base de datos.
* **Películas por Género (Vista de Árbol):** Desglose dinámico y colapsable (Expand/Collapse) que agrupa las películas por su categoría, permitiendo explorar títulos y directores asociados de forma jerárquica.
* **Métricas por Director:** Gráficos de barras de progreso sutiles que miden volumétricamente la cantidad de películas producidas por cada director registrado.
* **Accesos Rápidos:** Atajos de navegación directa hacia los módulos operativos.

### 👥 Gestión de Directores (CRUD Completo)
* **Formulario Inteligente:** Sistema de alta y edición con validaciones nativas.
* **Cálculo Automático de Edad:** Procesamiento en tiempo real que calcula la edad exacta del director a partir de su fecha de nacimiento seleccionada (`Birth Date`), evitando redundancia de captura.
* **Control de Estado:** Switch dinámico para activar/desactivar directores en el catálogo general.
* **Filtros Avanzados:** Barra de búsqueda en tiempo real por nombres o apellidos y paginación integrada.

### Gestión de Películas
* **Integración Relacional:** Vinculación directa de películas con su respectivo director mediante claves foráneas y carga eficiente en base de datos.

---

## Stack Tecnológico

| Capa | Tecnología | Descripción |
| :--- | :--- | :--- |
| **Backend** | .NET | Framework empresarial para la creación de la REST API. |
| **ORM** | Entity Framework Core | Mapeo objeto-relacional para consultas eficientes a la BD mediante Code-First / Database-First. |
| **Base de Datos** | SQL Server | Motor de base de datos relacional robusto. |
| **Frontend** | React + Vite | Entorno de desarrollo ultra rápido y librería basada en componentes para la UI. |
| **HTTP Client** | Axios | Consumo asíncrono de los Endpoints de la API de C#. |
| **Diseño / Estilo** | Custom Dark Theme | Interfaz de usuario moderna con paleta de colores oscura, optimizada para scannability visual. |

---

## Estructura del Proyecto

El repositorio está organizado en un monorepo limpio dividiendo claramente las responsabilidades:

```text
PracticaCinemaJabil/
├── backend/
│   └── CinemaPracticeBackend/       # Solución .NET, Controladores, Modelos y Contexto de BD
├── frontend/
│   └── CinemaApp/                   # Aplicación React construida con Vite
│       ├── src/
│       │   ├── components/          # Componentes modulares (Dashboard, Home, etc.)
│       │   └── App.jsx              # Orquestador de vistas y estado global de la UI
└── .gitignore                       # Filtro global de Git para exclusión de basura/temporales


## Guía de Uso e Instalación Paso a Paso

Sigue estas instrucciones para descargar, configurar y ejecutar el proyecto localmente en tu entorno de evaluación.

---

### 1. Descarga del Proyecto
Si vas a probar el proyecto, puedes clonar el repositorio o descargar el código fuente en formato `.zip`:

### 2. Ejecución del Backend (C# .NET)
El backend está diseñado para ejecutarse de forma nativa utilizando Visual Studio.

Abre Visual Studio (se recomienda la versión 2022 o superior).

Selecciona la opción "Abrir un proyecto o una solución" y busca el archivo de solución (.sln) dentro de la carpeta backend/.

Una vez cargado el proyecto, asegúrate de que el perfil de inicio seleccionado sea CinemaPracticeBackend (o IIS Express/Kestrel).

Presiona F5 o haz clic en el botón "Play / Iniciar" en la barra superior.

El navegador se abrirá automáticamente desplegando la interfaz de Swagger UI en la siguiente dirección:
https://localhost:7258/index.html

La API cuenta con una política de CORS completamente abierta (AllowAnyOrigin, AllowAnyMethod, AllowAnyHeader), lo que garantiza que el frontend se comunicará con los endpoints inmediatamente sin bloqueos de seguridad de red

### 3. Descarga del Proyecto
¿Cómo probar la aplicación?
Con ambas aplicaciones corriendo simultáneamente, entra a la URL de React (http://localhost:5173/).

El Dashboard principal procesará de manera asíncrona la información del backend y mostrará los gráficos de barras y de árbol jerárquico dinámicamente con los datos reales.

Si deseas probar los Endpoints de forma aislada, puedes realizar peticiones GET, POST, PUT y DELETE directamente desde la documentación interactiva de Swagger en https://localhost:7258/index.html.
