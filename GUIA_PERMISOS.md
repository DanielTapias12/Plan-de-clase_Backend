# 🔐 Guía de Permisos: Docente y Administrador

## Convenciones
| Símbolo | Significado |
|---|---|
| ✅ | Permitido |
| ❌ | Prohibido (403 Forbidden) |
| ⚠️ | Solo los propios registros |

---

## 1. Autenticación (Público — sin token)

| Endpoint | Método | Docente | Admin | Descripción |
|---|---|---|---|---|
| `/auth/register` | POST | ✅ | ✅ | Registrar nueva cuenta |
| `/auth/login` | POST | ✅ | ✅ | Iniciar sesión, obtiene JWT |

---

## 2. Catálogos Curriculares (MEN — solo lectura para Docente)

> **IMPORTANTE**: El **Administrador** es el único que puede crear, editar y eliminar estos catálogos. El **Docente** solo puede consultarlos para construir su plan de clase.

### Orientaciones Curriculares — `/orientaciones`

| Método | Endpoint | Docente | Admin | Descripción |
|---|---|---|---|---|
| GET | `/orientaciones` | ✅ | ✅ | Ver todas las orientaciones |
| GET | `/orientaciones/:id` | ✅ | ✅ | Ver una orientación con sus componentes |
| POST | `/orientaciones` | ❌ | ✅ | Crear orientación |
| PATCH | `/orientaciones/:id` | ❌ | ✅ | Editar orientación |
| DELETE | `/orientaciones/:id` | ❌ | ✅ | Eliminar orientación |

### Componentes — `/componentes`

| Método | Endpoint | Docente | Admin | Descripción |
|---|---|---|---|---|
| GET | `/componentes` | ✅ | ✅ | Ver todos (con orientación y competencias) |
| GET | `/componentes/:id` | ✅ | ✅ | Ver uno |
| POST | `/componentes` | ❌ | ✅ | Crear componente (con `orientacionId`, `competenciasIds`) |
| PATCH | `/componentes/:id` | ❌ | ✅ | Editar componente |
| DELETE | `/componentes/:id` | ❌ | ✅ | Eliminar componente |

### Competencias — `/competencias`

| Método | Endpoint | Docente | Admin | Descripción |
|---|---|---|---|---|
| GET | `/competencias` | ✅ | ✅ | Ver catálogo completo |
| GET | `/competencias/:id` | ✅ | ✅ | Ver una competencia con sus componentes |
| POST | `/competencias` | ❌ | ✅ | Crear competencia |
| PATCH | `/competencias/:id` | ❌ | ✅ | Editar competencia |
| DELETE | `/competencias/:id` | ❌ | ✅ | Eliminar competencia |

---

## 3. Catálogos de Apoyo (solo lectura para Docente)

### Metodologías — `/metodologias`

| Método | Endpoint | Docente | Admin | Descripción |
|---|---|---|---|---|
| GET | `/metodologias` | ✅ | ✅ | Ver todas |
| GET | `/metodologias/:id` | ✅ | ✅ | Ver una |
| POST | `/metodologias` | ❌ | ✅ | Crear metodología |
| PATCH | `/metodologias/:id` | ❌ | ✅ | Editar metodología |
| DELETE | `/metodologias/:id` | ❌ | ✅ | Eliminar metodología |

### Recursos — `/recursos`

| Método | Endpoint | Docente | Admin | Descripción |
|---|---|---|---|---|
| GET | `/recursos` | ✅ | ✅ | Ver todos |
| GET | `/recursos/:id` | ✅ | ✅ | Ver uno |
| POST | `/recursos` | ✅ | ✅ | Crear recurso (`nombre` + `tipoRecursoId`) |
| PATCH | `/recursos/:id` | ✅ | ✅ | Editar recurso |
| DELETE | `/recursos/:id` | ✅ | ✅ | Eliminar recurso |

### Tipos de Recurso — `/tipos-recursos`

| Método | Endpoint | Docente | Admin | Descripción |
|---|---|---|---|---|
| GET | `/tipos-recursos` | ✅ | ✅ | Ver catálogo de tipos |
| POST | `/tipos-recursos` | ❌ | ✅ | Crear nuevo tipo (Admin) |
| PATCH | `/tipos-recursos/:id` | ❌ | ✅ | Editar tipo (Admin) |
| DELETE | `/tipos-recursos/:id` | ❌ | ✅ | Eliminar tipo (Admin) |

### Tipos de Discapacidad — `/tipos-discapacidad`

| Método | Endpoint | Docente | Admin | Descripción |
|---|---|---|---|---|
| GET | `/tipos-discapacidad` | ✅ | ✅ | Ver catálogo |
| GET | `/tipos-discapacidad/:id` | ✅ | ✅ | Ver uno |
| POST | `/tipos-discapacidad` | ❌ | ✅ | Crear tipo |
| PATCH | `/tipos-discapacidad/:id` | ❌ | ✅ | Editar tipo |
| DELETE | `/tipos-discapacidad/:id` | ❌ | ✅ | Eliminar tipo |

---

## 4. Recursos Específicos — `/recursos`

> **NOTA**: A diferencia de los catálogos, los **Recursos específicos** (ej. "Documental del Océano") pueden ser gestionados por ambos roles.

| Método | Endpoint | Docente | Admin | Descripción |
|---|---|---|---|---|
| GET | `/recursos` | ✅ | ✅ | Ver todos |
| GET | `/recursos/:id` | ✅ | ✅ | Ver uno |
| POST | `/recursos` | ✅ | ✅ | Crear recurso (con `tipoRecursoId`) |
| PATCH | `/recursos/:id` | ⚠️ Solo el suyo | ⚠️ Solo el suyo | Editar recurso |
| DELETE | `/recursos/:id` | ⚠️ Solo el suyo | ⚠️ Solo el suyo | Eliminar recurso |

---

## 5. Planes de Clase — `/planes-de-clase`

> **ADVERTENCIA**: Un **Docente** solo puede ver y modificar **sus propios** planes. El **Admin** tiene visibilidad y control total.

| Método | Endpoint | Docente | Admin | Descripción |
|---|---|---|---|---|
| GET | `/planes-de-clase` | ⚠️ Solo los suyos | ✅ Todos | Listar planes |
| GET | `/planes-de-clase/:id` | ⚠️ Solo el suyo | ✅ Todos | Ver un plan con relaciones |
| POST | `/planes-de-clase` | ✅ | ✅ | Crear plan |
| PATCH | `/planes-de-clase/:id` | ⚠️ Solo el suyo | ⚠️ Solo el suyo | Actualizar plan |
| DELETE | `/planes-de-clase/:id` | ⚠️ Solo el suyo | ⚠️ Solo el suyo | Eliminar plan |

**Campos del Plan de Clase:**
```json
{
  "objetivo": "...",         // obligatorio
  "duracion": "...",         // obligatorio
  "grado": "...",            // obligatorio
  "tema": "...",             // obligatorio
  "competenciaId": 1,        // obligatorio
  "metodologiaId": 1,        // opcional
  "discapacidadesIds": [1]   // opcional
}
```

---

## 6. Actividades — `/actividades`

> **ADVERTENCIA**: Un docente solo puede gestionar actividades de **sus propios planes**.

| Método | Endpoint | Docente | Admin | Descripción |
|---|---|---|---|---|
| GET | `/actividades` | ⚠️ Solo las suyas | ✅ Todas | Listar actividades |
| GET | `/actividades/:id` | ⚠️ Solo la suya | ✅ Todas | Ver actividad con recursos |
| POST | `/actividades` | ✅ (propios planes) | ✅ (propios planes) | Crear actividad |
| PATCH | `/actividades/:id` | ⚠️ Solo la suya | ⚠️ Solo la suya | Actualizar actividad |
| DELETE | `/actividades/:id` | ⚠️ Solo la suya | ⚠️ Solo la suya | Eliminar actividad |

**Campos de Actividad:**
```json
{
  "nombre": "...",           // obligatorio
  "descripcion": "...",      // obligatorio
  "momento": "Inicio",       // obligatorio (Inicio / Desarrollo / Cierre)
  "duracion": "...",         // obligatorio
  "planId": 1,               // obligatorio
  "recursosIds": [1, 2]      // opcional
}
```

---

## 7. Evidencias — `/evidencias`

> **ADVERTENCIA**: Un docente solo puede gestionar evidencias de actividades de **sus propios planes**.

| Método | Endpoint | Docente | Admin | Descripción |
|---|---|---|---|---|
| GET | `/evidencias` | ⚠️ Solo las suyas | ✅ Todas | Listar evidencias |
| GET | `/evidencias/:id` | ⚠️ Solo la suya | ✅ Todas | Ver evidencia |
| POST | `/evidencias` | ✅ (propios planes) | ✅ (propios planes) | Crear evidencia |
| PATCH | `/evidencias/:id` | ⚠️ Solo la suya | ⚠️ Solo la suya | Actualizar evidencia |
| DELETE | `/evidencias/:id` | ⚠️ Solo la suya | ⚠️ Solo la suya | Eliminar evidencia |

**Campos de Evidencia:**
```json
{
  "nombre": "...",                   // obligatorio
  "descripcion": "...",              // obligatorio
  "criterios_evaluacion": "...",     // obligatorio
  "actividadId": 1,                  // obligatorio
  "competenciaId": 1                 // opcional
}
```

---

## 8. 🖼️ Multimedia y Perfil

### Multimedia (Cloudinary) — `/upload`
| Método | Endpoint | Docente | Admin | Descripción |
|---|---|---|---|---|
| POST | `/upload` | ✅ | ✅ | Subir imagen o archivo a Cloudinary |

### Perfil de Usuario — `/user`
| Método | Endpoint | Docente | Admin | Descripción |
|---|---|---|---|---|
| GET | `/auth/profile` | ✅ | ✅ | Ver información extendida del perfil |
| PATCH | `/user/:id` | ⚠️ Solo el suyo | ✅ | Actualizar Bio, Teléfono o Avatar |

> **Nota Técnica**: El perfil es una relación **OneToOne** con el usuario. Al actualizar el usuario con el campo `perfil`, los cambios se guardan automáticamente.

---

## 8. Resumen Visual

```
ADMINISTRADOR
├── Gestión completa de catálogos (MEN):
│   ├── Orientaciones → Componentes → Competencias
│   ├── Metodologías, Tipos de Recurso, Discapacidad
└── Gestión exclusiva de SUS propios registros:
    ├── Sus Planes de Clase, Actividades y Evidencias
    └── Sus Recursos pedagógicos
    └── 👁️ Visibilidad global de todos los registros del sistema

DOCENTE
├── Consulta (solo lectura) de todos los catálogos
└── Gestión exclusiva de SUS propios registros:
    ├── Sus Planes de Clase, Actividades y Evidencias
    └── Sus Recursos pedagógicos
```
