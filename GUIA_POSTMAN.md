# 📬 Guía Completa de Postman — API Plan de Clase
**Base URL:** `http://localhost:8010`

> Todos los endpoints (excepto `/auth`) requieren el header:
> ```
> Authorization: Bearer <tu_token_jwt>
> ```

---

## ⚙️ CONFIGURACIÓN INICIAL EN POSTMAN

1. Crea una **Collection** llamada `Plan de Clase API`
2. En la pestaña **Variables** de la colección, agrega:

| Variable | Valor inicial |
|---|---|
| `base_url` | `http://localhost:8010` |
| `token_admin` | *(se llena después del login)* |
| `token_docente` | *(se llena después del login)* |

3. En cada request, usa el header:
   - **Key:** `Authorization`
   - **Value:** `Bearer {{token_admin}}` o `Bearer {{token_docente}}`

---

## 1. 🔓 AUTENTICACIÓN

### Registrar usuario
- **Método:** `POST`
- **URL:** `{{base_url}}/auth/register`
- **Body (JSON):**
```json
{
  "nombre": "Juan Pérez",
  "email": "juan@colegio.edu.co",
  "contrasena": "Admin123!",
  "institucion": "Colegio Nacional",
  "rol": "DOCENTE"
}
```
> Para crear un Admin, cambia `"rol": "ADMIN"`

---

### Iniciar sesión
- **Método:** `POST`
- **URL:** `{{base_url}}/auth/login`
- **Body (JSON):**
```json
{
  "email": "juan@colegio.edu.co",
  "contrasena": "Admin123!"
}
```
> ✅ **Copia el `access_token` de la respuesta** y pégalo en la variable `token_docente` o `token_admin`.

---

## 2. 📚 ORIENTACIONES CURRICULARES
*(Solo Admin puede crear/editar/eliminar)*

### Crear orientación
- **Método:** `POST`
- **URL:** `{{base_url}}/orientaciones`
- **Auth:** `Bearer {{token_admin}}`
- **Body (JSON):**
```json
{
  "nombre": "Orientaciones Curriculares T&I 2022",
  "anio_publicacion": 2022,
  "vigencia": "Vigente",
  "descripcion": "Lineamientos oficiales del MEN para Tecnología e Informática."
}
```

### Ver todas las orientaciones
- **Método:** `GET`
- **URL:** `{{base_url}}/orientaciones`
- **Auth:** `Bearer {{token_docente}}`

### Ver orientación por ID
- **Método:** `GET`
- **URL:** `{{base_url}}/orientaciones/1`
- **Auth:** `Bearer {{token_docente}}`

### Editar orientación
- **Método:** `PATCH`
- **URL:** `{{base_url}}/orientaciones/1`
- **Auth:** `Bearer {{token_admin}}`
- **Body (JSON):**
```json
{
  "vigencia": "En revisión"
}
```

### Eliminar orientación
- **Método:** `DELETE`
- **URL:** `{{base_url}}/orientaciones/1`
- **Auth:** `Bearer {{token_admin}}`

---

## 3. 🧩 COMPONENTES
*(Solo Admin puede crear/editar/eliminar)*

### Crear componente
- **Método:** `POST`
- **URL:** `{{base_url}}/componentes`
- **Auth:** `Bearer {{token_admin}}`
- **Body (JSON):**
```json
{
  "nombre": "Naturaleza y evolución de la tecnología",
  "descripcion": "Reconoce las características y objetivos de los procesos tecnológicos.",
  "orientacionId": 1,
  "competenciasIds": [1, 2]
}
```

### Ver todos los componentes
- **Método:** `GET`
- **URL:** `{{base_url}}/componentes`

### Ver componente por ID
- **Método:** `GET`
- **URL:** `{{base_url}}/componentes/1`

### Editar componente
- **Método:** `PATCH`
- **URL:** `{{base_url}}/componentes/1`
- **Auth:** `Bearer {{token_admin}}`
- **Body (JSON):**
```json
{
  "descripcion": "Descripción actualizada",
  "competenciasIds": [1, 2, 3]
}
```

### Eliminar componente
- **Método:** `DELETE`
- **URL:** `{{base_url}}/componentes/1`
- **Auth:** `Bearer {{token_admin}}`

---

## 4. 🎯 COMPETENCIAS
*(Solo Admin puede crear/editar/eliminar)*

### Crear competencia
- **Método:** `POST`
- **URL:** `{{base_url}}/competencias`
- **Auth:** `Bearer {{token_admin}}`
- **Body (JSON):**
```json
{
  "nombre": "Identifico y describo artefactos tecnológicos",
  "descripcion": "El estudiante reconoce y clasifica artefactos del entorno.",
  "habilidades_especificas": "Observación, análisis, clasificación y descripción.",
  "componentesIds": [1]
}
```

### Ver todas las competencias
- **Método:** `GET`
- **URL:** `{{base_url}}/competencias`

### Ver competencia por ID
- **Método:** `GET`
- **URL:** `{{base_url}}/competencias/1`

### Editar competencia
- **Método:** `PATCH`
- **URL:** `{{base_url}}/competencias/1`
- **Auth:** `Bearer {{token_admin}}`
- **Body (JSON):**
```json
{
  "habilidades_especificas": "Observación crítica y análisis comparativo."
}
```

### Eliminar competencia
- **Método:** `DELETE`
- **URL:** `{{base_url}}/competencias/1`
- **Auth:** `Bearer {{token_admin}}`

---

## 5. 📋 METODOLOGÍAS
*(Solo Admin puede crear/editar/eliminar)*

### Crear metodología
- **Método:** `POST`
- **URL:** `{{base_url}}/metodologias`
- **Auth:** `Bearer {{token_admin}}`
- **Body (JSON):**
```json
{
  "nombre": "Aprendizaje Basado en Proyectos",
  "descripcion": "Los estudiantes adquieren conocimientos mediante la elaboración de proyectos reales.",
  "tipo_enfoque": "Constructivista"
}
```

### Ver todas las metodologías
- **Método:** `GET`
- **URL:** `{{base_url}}/metodologias`

### Ver metodología por ID
- **Método:** `GET`
- **URL:** `{{base_url}}/metodologias/1`

### Editar metodología
- **Método:** `PATCH`
- **URL:** `{{base_url}}/metodologias/1`
- **Auth:** `Bearer {{token_admin}}`
- **Body (JSON):**
```json
{
  "tipo_enfoque": "Activo-Participativo"
}
```

### Eliminar metodología
- **Método:** `DELETE`
- **URL:** `{{base_url}}/metodologias/1`
- **Auth:** `Bearer {{token_admin}}`

---

## 6. 📦 RECURSOS
*(Admin y Docente pueden gestionar sus propios recursos)*

> **REGLA DE SEGURIDAD**: Tanto Admin como Docente solo pueden **editar o eliminar** los recursos que ellos mismos hayan creado. El Admin puede ver todos los recursos, pero no modificarlos si no es el propietario.

### Crear recurso
- **Método:** `POST`
- **URL:** `{{base_url}}/recursos`
- **Auth:** `Bearer {{token_docente}}`
- **Body (JSON):**
```json
{
  "nombre": "Documental: El mundo de la tecnología",
  "tipoRecursoId": 1
}
```
> ⚠️ `tipoRecursoId` debe ser un ID válido del catálogo de Tipos de Recurso.

### Ver todos los recursos
- **Método:** `GET`
- **URL:** `{{base_url}}/recursos`

### Ver recurso por ID
- **Método:** `GET`
- **URL:** `{{base_url}}/recursos/1`

### Editar recurso
- **Método:** `PATCH`
- **URL:** `{{base_url}}/recursos/1`
- **Auth:** `Bearer {{token_docente}}`
- **Body (JSON):**
```json
{
  "nombre": "Documental: El mundo de la tecnología (actualizado)",
  "tipoRecursoId": 2
}
```

### Eliminar recurso
- **Método:** `DELETE`
- **URL:** `{{base_url}}/recursos/1`
- **Auth:** `Bearer {{token_docente}}`

---

## 7. 🏷️ TIPOS DE RECURSOS
*(Solo Admin puede crear/editar/eliminar)*

### Crear tipo de recurso
- **Método:** `POST`
- **URL:** `{{base_url}}/tipos-recursos`
- **Auth:** `Bearer {{token_admin}}`
- **Body (JSON):**
```json
{
  "nombre": "Video"
}
```

### Ver todos los tipos de recursos
- **Método:** `GET`
- **URL:** `{{base_url}}/tipos-recursos`

### Editar tipo de recurso
- **Método:** `PATCH`
- **URL:** `{{base_url}}/tipos-recursos/1`
- **Auth:** `Bearer {{token_admin}}`
- **Body (JSON):**
```json
{
  "nombre": "Video Interactivo"
}
```

### Eliminar tipo de recurso
- **Método:** `DELETE`
- **URL:** `{{base_url}}/tipos-recursos/1`
- **Auth:** `Bearer {{token_admin}}`

---

## 8. ♿ TIPOS DE DISCAPACIDAD
*(Solo Admin puede crear/editar/eliminar)*

### Crear tipo de discapacidad
- **Método:** `POST`
- **URL:** `{{base_url}}/tipos-discapacidad`
- **Auth:** `Bearer {{token_admin}}`
- **Body (JSON):**
```json
{
  "nombre": "Discapacidad Visual",
  "descripcion": "Dificultad o ausencia total de la visión. Requiere materiales en braille o audio."
}
```

### Ver todos los tipos de discapacidad
- **Método:** `GET`
- **URL:** `{{base_url}}/tipos-discapacidad`

### Ver tipo de discapacidad por ID
- **Método:** `GET`
- **URL:** `{{base_url}}/tipos-discapacidad/1`

### Editar tipo de discapacidad
- **Método:** `PATCH`
- **URL:** `{{base_url}}/tipos-discapacidad/1`
- **Auth:** `Bearer {{token_admin}}`
- **Body (JSON):**
```json
{
  "descripcion": "Pérdida parcial o total de la visión."
}
```

### Eliminar tipo de discapacidad
- **Método:** `DELETE`
- **URL:** `{{base_url}}/tipos-discapacidad/1`
- **Auth:** `Bearer {{token_admin}}`

---

## 9. 👤 GESTIÓN DE USUARIOS Y PERFIL

### Crear usuario (Alternativa a Register)
- **Método:** `POST`
- **URL:** `{{base_url}}/users`
- **Body (JSON):**
```json
{
  "nombre": "Ana Gómez",
  "email": "ana@colegio.edu.co",
  "contrasena": "Secreta123!",
  "institucion": "Colegio Sur",
  "rol": "DOCENTE"
}
```

### Ver todos los usuarios
- **Método:** `GET`
- **URL:** `{{base_url}}/users`

### Ver usuario por ID
- **Método:** `GET`
- **URL:** `{{base_url}}/users/1`

### Ver mi perfil
- **Método:** `GET`
- **URL:** `{{base_url}}/auth/profile`
- **Auth:** `Bearer {{token_docente}}`

### Actualizar usuario/perfil (incluye Bio y Teléfono)
- **Método:** `PATCH`
- **URL:** `{{base_url}}/users/{{mi_id}}`
- **Auth:** `Bearer {{token_docente}}`
- **Body (JSON):**
```json
{
  "perfil": {
    "bio": "Docente apasionado por la tecnología y la innovación educativa.",
    "telefono": "+57 300 123 4567",
    "avatar_url": "https://res.cloudinary.com/..."
  }
}
```
> 💡 Gracias a la relación **OneToOne** con `cascade: true`, puedes actualizar el perfil directamente a través del usuario.

### Eliminar usuario
- **Método:** `DELETE`
- **URL:** `{{base_url}}/users/1`

---

## 10. 📝 PLANES DE CLASE

### Crear plan de clase *(Docente)*
- **Método:** `POST`
- **URL:** `{{base_url}}/planes-de-clase`
- **Auth:** `Bearer {{token_docente}}`
- **Body (JSON):**
```json
{
  "objetivo": "Reconocer los artefactos tecnológicos del entorno cotidiano.",
  "duracion": "2 horas",
  "grado": "1-3",
  "tema": "Introducción a la Tecnología",
  "competenciasIds": [1, 2],
  "metodologiaId": 1,
  "discapacidadesIds": [1]
}
```
> ⚠️ `competenciasIds` es **obligatorio** y acepta uno o varios IDs. `metodologiaId` y `discapacidadesIds` son opcionales.

### Ver mis planes *(Docente — solo los suyos)*
- **Método:** `GET`
- **URL:** `{{base_url}}/planes-de-clase`
- **Auth:** `Bearer {{token_docente}}`

### Ver todos los planes *(Admin — todos)*
- **Método:** `GET`
- **URL:** `{{base_url}}/planes-de-clase`
- **Auth:** `Bearer {{token_admin}}`

### Ver plan por ID
- **Método:** `GET`
- **URL:** `{{base_url}}/planes-de-clase/1`
- **Auth:** `Bearer {{token_docente}}`

### Actualizar plan *(Solo el propietario)*
- **Método:** `PATCH`
- **URL:** `{{base_url}}/planes-de-clase/1`
- **Auth:** `Bearer {{token_docente}}` o `Bearer {{token_admin}}`
- **Body (JSON):**
```json
{
  "tema": "Tecnología y sociedad",
  "competenciasIds": [1, 2, 3],
  "discapacidadesIds": []
}
```

### Eliminar plan *(Solo el propietario)*
- **Método:** `DELETE`
- **URL:** `{{base_url}}/planes-de-clase/1`
- **Auth:** `Bearer {{token_docente}}` o `Bearer {{token_admin}}`

---

## 11. 🎬 ACTIVIDADES

### Crear actividad *(Docente — sobre su propio plan)*
- **Método:** `POST`
- **URL:** `{{base_url}}/actividades`
- **Auth:** `Bearer {{token_docente}}`
- **Body (JSON):**
```json
{
  "nombre": "Observación de artefactos",
  "descripcion": "Los estudiantes observan objetos del salón e identifican cuáles son tecnológicos.",
  "momento": "Inicio",
  "duracion": "15 min",
  "planId": 1,
  "recursosIds": [1]
}
```
> `momento` sugerido: `"Inicio"`, `"Desarrollo"`, `"Cierre"`

### Ver mis actividades *(Docente)*
- **Método:** `GET`
- **URL:** `{{base_url}}/actividades`
- **Auth:** `Bearer {{token_docente}}`

### Ver todas las actividades *(Admin)*
- **Método:** `GET`
- **URL:** `{{base_url}}/actividades`
- **Auth:** `Bearer {{token_admin}}`

### Ver actividad por ID
- **Método:** `GET`
- **URL:** `{{base_url}}/actividades/1`
- **Auth:** `Bearer {{token_docente}}`

### Actualizar actividad
- **Método:** `PATCH`
- **URL:** `{{base_url}}/actividades/1`
- **Auth:** `Bearer {{token_docente}}`
- **Body (JSON):**
```json
{
  "duracion": "20 min",
  "recursosIds": [1, 2]
}
```

### Eliminar actividad *(Solo el propietario del plan)*
- **Método:** `DELETE`
- **URL:** `{{base_url}}/actividades/1`
- **Auth:** `Bearer {{token_docente}}` o `Bearer {{token_admin}}`

---

## 12. 📊 EVIDENCIAS

### Crear evidencia *(Docente — sobre su actividad)*
- **Método:** `POST`
- **URL:** `{{base_url}}/evidencias`
- **Auth:** `Bearer {{token_docente}}`
- **Body (JSON):**
```json
{
  "nombre": "Lista de cotejo de observación",
  "descripcion": "El estudiante identifica y clasifica al menos 5 artefactos tecnológicos del entorno.",
  "criterios_evaluacion": "Identifica correctamente el artefacto, justifica su clasificación, trabaja en equipo.",
  "actividadId": 1,
  "competenciaId": 1
}
```
> `competenciaId` es opcional.

### Ver mis evidencias *(Docente)*
- **Método:** `GET`
- **URL:** `{{base_url}}/evidencias`
- **Auth:** `Bearer {{token_docente}}`

### Ver todas las evidencias *(Admin)*
- **Método:** `GET`
- **URL:** `{{base_url}}/evidencias`
- **Auth:** `Bearer {{token_admin}}`

### Ver evidencia por ID
- **Método:** `GET`
- **URL:** `{{base_url}}/evidencias/1`
- **Auth:** `Bearer {{token_docente}}`

### Actualizar evidencia
- **Método:** `PATCH`
- **URL:** `{{base_url}}/evidencias/1`
- **Auth:** `Bearer {{token_docente}}`
- **Body (JSON):**
```json
{
  "criterios_evaluacion": "Identifica el artefacto, describe su función y propone mejoras."
}
```

### Eliminar evidencia *(Solo el propietario del plan)*
- **Método:** `DELETE`
- **URL:** `{{base_url}}/evidencias/1`
- **Auth:** `Bearer {{token_docente}}` o `Bearer {{token_admin}}`

---

## 🗺️ FLUJO COMPLETO RECOMENDADO

Sigue este orden para poblar el sistema desde cero:

```
1. POST /auth/register         → Crear Admin
2. POST /auth/login            → Login Admin → guardar token_admin

3. POST /orientaciones         → Crear la orientación base (Admin)
4. POST /metodologias          → Crear metodologías (Admin)
5. POST /tipos-recursos        → Crear tipos de recurso (Admin)
6. POST /tipos-discapacidad    → Crear tipos de discapacidad (Admin)
7. POST /competencias          → Crear competencias (Admin)
8. POST /componentes           → Crear componentes y vincular competencias (Admin)

9. POST /auth/register         → Crear Docente
10. POST /auth/login            → Login Docente → guardar token_docente

11. POST /recursos             → Crear recurso (nombre + tipo texto) (Docente)
12. POST /planes-de-clase      → Crear plan (Docente, competenciaId obligatorio)
13. POST /actividades          → Crear actividades del plan (Docente)
14. POST /evidencias           → Crear evidencias de cada actividad (Docente)
```

---

## 13. 🖼️ MULTIMEDIA (CLOUDINARY)

### Subir imagen/archivo
- **Método:** `POST`
- **URL:** `{{base_url}}/upload`
- **Auth:** `Bearer {{token_docente}}`
- **Body (form-data):**
   - **Key:** `file`
   - **Value:** *(selecciona un archivo de tu PC)*
   - **Type:** `File`

> 💡 **Respuesta:** Obtendrás un JSON con la `secure_url`. Puedes usar esta URL para guardarla en el campo `descripcion` o `nombre` de un recurso si deseas vincular multimedia.

---

## 🛠️ NOTA TÉCNICA (NUEVAS TABLAS INTERMEDIAS)

Si consultas la base de datos de forma manual, notarás que las relaciones "Muchos a Muchos" se manejan ahora mediante **tablas intermedias explícitas**. Estas tablas contienen llaves primarias compuestas y campos adicionales (`estado`, `observaciones`, `fecha_asignacion`). 

Desde la API de Postman, la estructura de envío (JSON) **sigue siendo la misma**. Tú envías los arreglos de IDs y el backend se encarga de poblar automáticamente estas tablas.
- `discapacidadesIds` -> Alimenta la tabla `plan_discapacidades`.
- `competenciaId` -> Alimenta la tabla `plan_competencias` (antes era relación 1:N directa).
- `recursosIds` -> Alimenta la tabla `actividad_recursos`.
- `competenciasIds` -> Alimenta la tabla `componente_competencias`.
