# 🔐 Guía Didáctica: JWT en NestJS (Roles: Admin y Docente)

Esta guía documenta la implementación completa del sistema de autenticación JWT y control de acceso basado en roles (RBAC) para el proyecto **Proyecto Plan Clase**.

---

## 📋 Tabla de Contenidos
1. [Configuración Inicial](#1-configuración-inicial)
2. [Configuración de Base de Datos](#2-configuración-de-base-de-datos)
3. [Módulo de Usuarios](#3-módulo-de-usuarios)
4. [Módulo de Autenticación](#4-módulo-de-autenticación)
5. [Guards y Decoradores](#5-guards-y-decoradores)
6. [Pruebas de Implementación](#6-pruebas)

---

## 1. Configuración Inicial

### Dependencias instaladas:
```bash
npm install @nestjs/jwt @nestjs/passport passport passport-jwt @nestjs/typeorm typeorm mysql2 class-validator class-transformer @nestjs/config bcrypt @nestjs/mapped-types
```

---

## 2. Configuración de Base de Datos

### `.env`
```env
JWT_SECRET=planes_TI_2025_secreto_muy_largo_cambiar_en_prod!
JWT_EXPIRATION=8h
```

---

## 3. Módulo de Usuarios

### Atributos del Docente/Usuario:
- **nombre**: Nombre completo.
- **contrasena**: Contraseña encriptada.
- **email**: Correo electrónico único.
- **institucion**: Centro educativo al que pertenece.

### Entidad User (`src/user/entities/user.entity.ts`)
```typescript
@Entity('usuarios')
export class User {
  @PrimaryGeneratedColumn()
  id_usuario: number;

  @Column({ unique: true })
  email: string;

  @Column({ select: false })
  contrasena: string;

  @Column()
  nombre: string;

  @Column()
  institucion: string;

  @Column({ default: true })
  activo: boolean;

  @Column({ type: 'enum', enum: Rol, default: Rol.DOCENTE })
  rol: Rol;

  @OneToOne(() => Profile, (profile) => profile.user, { cascade: true })
  @JoinColumn({ name: 'id_perfil' })
  perfil: Profile;
}
```

---

## 4. Módulo de Autenticación

### Login y Registro
- **Registro**: Cifra la `contrasena` antes de guardarla.
- **Login**: Compara la `contrasena` proporcionada con el hash en la base de datos.

---

## 5. Guards y Decoradores

### Roles Guard
Verifica el campo `rol` del usuario en el token JWT.

---

## 7. Gestión de Planes de Clase

### Atributos del Plan:
- **objetivo**: Lo que se espera lograr.
- **duracion**: Tiempo estimado (ej. "60 min").
- **recursos**: Materiales necesarios.
- **grado**: Nivel escolar.
- **tema**: Contenido principal.

### Relación Docente-Plan (1:n)
Cada plan está vinculado a un docente único (`id_usuario`). Un docente puede tener múltiples planes.

### Relación Plan-Metodología (n:1)
Múltiples planes de clase pueden utilizar la misma metodología. La tabla `planes_de_clase` contiene una clave foránea `id_metodologia`.
- **Atributos de Metodología**: `nombre`, `descripcion`, `tipo_enfoque`.

### Relación Actividad-Recursos (n:m)
Las actividades contienen los recursos específicos. Un recurso puede estar en varias actividades y una actividad tener varios recursos. Se gestionan mediante la tabla intermedia `actividad_recursos`.

### Relación Recurso-Tipo (n:1)
Cada recurso debe tener un tipo obligatorio del catálogo (ej. "Video", "PDF"). La tabla `recursos` tiene la clave foránea `id_tipo_recurso`.

### Relación Plan-Discapacidad (n:m)
Un plan puede estar adaptado a varios tipos de discapacidad. Se gestionan a través de la tabla intermedia `plan_discapacidades`.

### Relación Usuario-Perfil (1:1)
Cada usuario tiene un perfil extendido (`bio`, `telefono`, `avatar`) gestionado mediante una relación `OneToOne`.

### Arquitectura Curricular (Tecnología e Informática)
El sistema implementa la jerarquía de los lineamientos del MEN:
1. **Orientaciones**: Catálogo base (Ej. Orientaciones Curriculares 2022). Relación 1:n con Componentes.
2. **Componentes**: Divisiones temáticas (Ej. Naturaleza y evolución). Relación n:m con Competencias.
3. **Competencias**: Logros específicos y habilidades. Relación n:1 con Plan de Clase. (Un plan elige 1 competencia, y una competencia sirve para n planes).

### Control de Acceso
- **Docente**: Puede crear sus propios planes, actividades y evidencias. Solo puede ver y actualizar sus propios registros. Puede crear recursos generales vinculándolos a un tipo existente.
- **Administrador**: Control total. Es el único que puede gestionar los catálogos maestros: `Orientaciones`, `Componentes`, `Competencias`, `Metodologías`, `Tipos de Discapacidad` y **Tipos de Recursos**.
- **Multimedia**: Ambos roles pueden subir archivos a **Cloudinary** mediante el endpoint de `/upload`.

---

## 8. Pruebas de Funcionalidad Avanzada

### 1. Gestionar Catálogos Base (Solo Admin)
`POST /orientaciones`
```json
{
  "nombre": "Orientaciones Curriculares T&I 2022",
  "anio_publicacion": 2022,
  "vigencia": "Actual",
  "descripcion": "Lineamientos oficiales del Ministerio de Educación Nacional."
}
```

`POST /componentes`
```json
{
  "nombre": "Naturaleza y evolución de la tecnología",
  "descripcion": "Reconoce características y objetivos de la tecnología.",
  "orientacionId": 1,
  "competenciasIds": [1]
}
```

`POST /competencias`
```json
{
  "nombre": "Competencia 1 - Grado 3",
  "descripcion": "Identifico y describo artefactos que se utilizan hoy.",
  "habilidades_especificas": "Observación, descripción, análisis.",
  "componentesIds": [1]
}
```

`POST /metodologias`
```json
{
  "nombre": "Aprendizaje Basado en Proyectos (ABP)",
  "descripcion": "Los estudiantes adquieren conocimientos a través de la elaboración de proyectos.",
  "tipo_enfoque": "Constructivista"
}
```

`POST /tipos-discapacidad`
```json
{
  "nombre": "Discapacidad Visual",
  "descripcion": "Dificultad o pérdida total de la visión."
}
```

`POST /tipos-recursos`
```json
{ "nombre": "Video Tutorial" }
```

### 1.1 Subir Multimedia (Cloudinary)
`POST /upload` (FormData)
- **file**: [Archivo de imagen/video]
- **Respuesta**: URL de Cloudinary (ej. `https://res.cloudinary.com/...`)

### 2. Crear Recurso Específico (Admin/Docente)
`POST /recursos`
```json
{
  "nombre": "Documental sobre Naturaleza",
  "tipoRecursoId": 1
}
```

### 3. Crear Plan de Clase (Docente)
`POST /planes-de-clase`
```json
{
  "objetivo": "Aprender sobre el ciclo del agua",
  "duracion": "45 min",
  "grado": "3ro Primaria",
  "tema": "Ciencias Naturales",
  "metodologiaId": 1,
  "discapacidadesIds": [1],
  "competenciaId": 1
}
```

### 4. Crear Actividad para el Plan (Docente)
`POST /actividades`
```json
{
  "nombre": "Análisis de video",
  "descripcion": "Los estudiantes ven un video y responden preguntas.",
  "momento": "Desarrollo",
  "duracion": "20 min",
  "planId": 1,
  "recursosIds": [1]
}
```

### 5. Gestión de Perfil (OneToOne)
Ahora cada usuario tiene un **Perfil** vinculado. Puedes actualizarlo así:
`PATCH /user/1`
```json
{
  "perfil": {
    "bio": "Bio actualizada",
    "telefono": "123456789"
  }
}
```

### 6. Actualizar Plan (Docente)
`PATCH /planes-de-clase/1`
```json
{
  "tema": "El Ciclo del Agua y su importancia",
  "competenciaId": 1
}
```

---
✅ **Arquitectura de Actividades, Recursos y Perfiles completada.**
