# SDD de hornet-app

SDD (Spec Driven Development): antes de programar algo, se escribe qué se va a hacer.
Esta carpeta es la fuente de verdad del proyecto para el equipo Full Stack y para Claude.

```
sdd/
├── README.md              Este archivo
├── rules/                 REGLAS: se cumplen siempre
│   ├── proyecto.md        Stack, estructura de carpetas y convenciones
│   └── seguridad.md       Lo que exige la guía de Ciberseguridad
└── specs/                 ESPECIFICACIONES: qué se construye
    ├── proyecto.md        Qué es la app, pantallas, endpoints y tablas
    ├── decisiones.md      Lo decidido y lo pendiente con Data y Ciber
    ├── tests.md           Qué comprueba cada test y por qué
    └── features/          Una spec corta por funcionalidad
        ├── _plantilla.md
        ├── 001-login.md
        ├── 002-usuarios.md
        ├── 003-mapa.md
        └── 004-ssrf-guard.md
```

## Cómo se trabaja

1. **Spec:** copiar `specs/features/_plantilla.md` como `NNN-nombre.md` y rellenarla.
2. **Plan:** qué archivos se tocan y por qué. Se aprueba antes de escribir código.
3. **Código:** con comentarios cortos en lo importante.
4. **Comprobar:** `npm run typecheck` y `npm test` en el backend; probar en el navegador.
5. **Actualizar:** si algo cambia, se actualiza la spec o `decisiones.md`.

`[POR CONFIRMAR]` = pendiente de acordar con Data, Ciberseguridad o el cliente. No se programa como si estuviera decidido.
