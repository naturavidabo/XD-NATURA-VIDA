# Natura Vida XD — Motor de Autenticación (Fase 1)

Este es el "core" del sistema: login, registro, roles y estados de cuenta,
ya conectado a Supabase. Todavía no tiene los módulos de ventas/inventario —
esos se enchufan sobre esta misma base en los próximos pasos.

## Qué incluye este paquete

- Conexión única a Supabase (`src/lib/supabaseClient.ts`)
- Motor de sesión y perfil (`src/context/AuthContext.tsx`)
- Rutas protegidas por rol y estado de cuenta (`src/routes/ProtectedRoute.tsx`)
- Pantallas: Login, Registro, Pendiente de aprobación, Bloqueado, Dashboard inicial

## Cómo correrlo en tu computadora

1. Instalá [Node.js](https://nodejs.org) (versión 18 o superior) si no lo tenés.
2. Abrí una terminal dentro de esta carpeta y ejecutá:
   ```
   npm install
   ```
3. Copiá el archivo `.env.example` y renombralo a `.env`.
4. Completá `.env` con los datos de tu proyecto Supabase (Configuración del
   proyecto → API → `Project URL` y `anon public key`).
5. Ejecutá:
   ```
   npm run dev
   ```
6. Abrí en el navegador la dirección que te muestre la terminal
   (normalmente `http://localhost:5173`).

## Cómo probarlo

1. Andá a "Creá tu cuenta" y registrate SIN poner la clave maestra → tu
   cuenta debería quedar "pendiente de aprobación".
2. Registrate de nuevo (otro correo) CON la clave maestra del CEO → esa
   cuenta debería entrar directo como CEO, activa.
3. Iniciá sesión con la cuenta CEO → deberías ver el Dashboard.
4. Iniciá sesión con la cuenta pendiente → deberías ver la pantalla de
   "pendiente de aprobación", no el Dashboard.

Si algo de esto no pasa así, avisame el error exacto y lo corregimos antes
de seguir construyendo módulos encima.
