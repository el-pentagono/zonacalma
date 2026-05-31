# Zonacalma

Parte del ecosistema **El Pentágono Digital**.

## Stack

| Capa         | Tecnología                                      |
|--------------|-------------------------------------------------|
| Framework    | NestJS 10 + TypeScript 5                        |
| Auth         | JWT · Passport                                  |
| Validación   | class-validator · class-transformer             |
| SDKs         | @el-pentagono/shieldai-sdk · @el-pentagono/tramitexpress-sdk |

## Estructura

```
src/
├── config/
│   ├── shieldai.config.ts
│   └── tramitexpress.config.ts
├── common/
│   ├── decorators/
│   │   └── roles.decorator.ts
│   ├── filters/
│   │   └── global-exception.filter.ts
│   └── guards/
│       └── roles.guard.ts
├── modules/
│   ├── auth/
│   │   ├── auth.module.ts
│   │   ├── auth.controller.ts
│   │   └── auth.service.ts
│   └── users/
│       ├── users.module.ts
│       ├── users.controller.ts
│       └── users.service.ts
├── app.module.ts
├── health.controller.ts
└── main.ts
```

## Inicio rápido

```bash
cp .env.example .env
# Completar variables en .env
npm install
npm run start:dev
```

## Endpoints base

| Método | Ruta                  | Descripción             |
|--------|-----------------------|-------------------------|
| GET    | /api/v1/health        | Health check            |
| POST   | /api/v1/auth/login    | Login — devuelve JWT    |
| GET    | /api/v1/users         | Listar usuarios         |
| GET    | /api/v1/users/:id     | Obtener usuario por ID  |

## SDKs El Pentágono Digital

### ShieldAI
Módulo de seguridad e IA. Configurar `SHIELDAI_API_KEY` en `.env`.

### TramitExpress
Gestión de trámites digitales. Configurar `TRAMITEXPRESS_API_KEY` en `.env`.

## Autor

**Gustavo Gastón González Alfonzo**
Organización: [El Pentágono Digital](https://github.com/el-pentagono)
