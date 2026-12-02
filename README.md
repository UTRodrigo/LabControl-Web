# LabControl Web

Sistema de Control de Laboratorios de Cómputo.

Proyecto Final Integrador Transversal — Universidad Tecnológica El Retoño (UTR).

## Desarrollador

- Rodrigo Zamacona De la Concha
- ID: 4256
- Ingeniería en Desarrollo y Gestión de Software
- 9.º Cuatrimestre

## Descripción

Aplicación web para la consulta, administración y asignación de computadoras y periféricos dentro de laboratorios universitarios, mediante el consumo de una API REST con autenticación JWT.

## Tecnologías

- React JS
- Vite
- React Router DOM
- JavaScript
- CSS
- REST API y JWT
- Git y GitHub
- Vercel

## Funcionalidades

- Registro e inicio de sesión.
- Autenticación mediante doble token.
- Rutas protegidas y control de roles.
- Catálogo de computadoras y periféricos.
- Búsqueda y filtros.
- Registro y administración de computadoras.
- Registro de periféricos.
- Asignación y liberación de computadoras.
- Reporte de fallas y mantenimiento.
- Monitor de asignaciones para administradores.
- Gestión de usuarios y roles.
- Diseño responsivo inspirado en la identidad visual de la UTR.

## Instalación

```bash
npm ci
```

Crear un archivo `.env` tomando como referencia `.env.example` y configurar las variables proporcionadas para el proyecto.

## Variables de entorno

- `VITE_API_BASE_URL`
- `VITE_API_APP_TOKEN`

## Ejecución en desarrollo

```bash
npm run dev
```

## Validación y compilación

```bash
npm run lint
npm run build
```

## Despliegue

La aplicación está preparada para su despliegue en Vercel utilizando el framework Vite.

- Build Command: `npm run build`
- Output Directory: `dist`
- Production Branch: `main`

El archivo `vercel.json` configura las redirecciones necesarias para el funcionamiento de las rutas de la SPA.

## Control de versiones

Metodología GitFlow mediante ramas `main`, `develop`, `feature/*` y `fix/*`, con commits y Pull Requests documentados.

## Aplicación móvil

https://github.com/UTRodrigo/LabControl-Mobile