# Pokémon Explorer

Aplicación web desarrollada en **React + TypeScript** que consume la API pública de PokéAPI para visualizar Pokémon con paginación y búsqueda.

El objetivo del proyecto es demostrar habilidades en desarrollo frontend moderno utilizando buenas prácticas, manejo de estado global y consumo de APIs.

---

# Demo del Proyecto

La aplicación permite:

* Visualizar Pokémon en tarjetas.
* Mostrar **6 Pokémon por página**.
* Navegar entre páginas mediante paginación.
* Buscar Pokémon por nombre dentro de los resultados visibles.
* Visualizar la aplicación de forma **responsive**.

Los datos se obtienen desde la API pública:

https://pokeapi.co

---

# Tecnologías Utilizadas

* **React**
* **TypeScript**
* **Redux Toolkit**
* **Tailwind CSS**
* **Vite**
* **PokéAPI**

---

# Arquitectura del Proyecto

El proyecto sigue una estructura modular para separar responsabilidades.

```
src
 ├── components
 │    ├── PokemonCard.tsx
 │    ├── PokemonList.tsx
 │    ├── Pagination.tsx
 │    └── SearchBar.tsx
 │
 ├── pages
 │    └── Home.tsx
 ├── redux
 │    ├── hooks.ts
 │    ├── pokemonSlice.ts
 │    └── store.ts
 │
 ├── services
 │    └── pokemonApi.ts
 |    └── pokemonMapper.ts
 │
 ├── types
 │    └── pokemon.ts
 │
 ├── App.tsx
 └── main.tsx
```

### Descripción

**components**

Contiene los componentes visuales reutilizables de la aplicación.

**pages**

Páginas de la aplicación

**redux**

Implementa el estado global utilizando Redux Toolkit.

**services**

Contiene la lógica de consumo de la API externa.

**types**

Define las interfaces de TypeScript utilizadas en la aplicación.

---

# Funcionalidades Implementadas

### Listado de Pokémon

Los Pokémon se obtienen desde la API usando paginación (`limit` y `offset`).

Cada tarjeta muestra:

* Nombre
* Imagen oficial del Pokémon

---

### Paginación

Se implementó un sistema de paginación dinámico que:

* Calcula el número total de páginas.
* Muestra grupos de páginas numeradas.
* Permite navegar entre páginas sin recargar la aplicación.

---

### Búsqueda

Se incluye un buscador que permite filtrar Pokémon por nombre dentro de los resultados cargados.

---

### Diseño Responsivo

La interfaz utiliza **Tailwind CSS** para crear un layout adaptable:

* 2 columnas en pantallas pequeñas
* 3 columnas en pantallas medianas o mayores

---

# Instalación y Ejecución Local

1. Clonar el repositorio

```
git clone <URL_DEL_REPOSITORIO>
```

2. Entrar al directorio del proyecto

```
cd pokemon-explorer
```

3. Instalar dependencias

```
npm install
```

4. Ejecutar la aplicación

```
npm run dev
```

5. Abrir el navegador en

```
http://localhost:5173
```

---

# Scripts Disponibles

```
npm run dev
```

Inicia el servidor de desarrollo.

```
npm run build
```

Genera la versión de producción.

```
npm run preview
```

Previsualiza la versión de producción localmente.

---

# Autor

Proyecto desarrollado como parte de una **prueba técnica para posición de Frontend Developer**.
