# API Estudiantes

## Descripción

Esta API fue desarrollada con Flask y permite realizar dos operaciones mediante el método GET:

- Mostrar un mensaje de bienvenida.
- Saludar a un estudiante por su nombre.

## Requisitos

- Python 3
- Flask
- Flask-CORS

## Instalación

1. Crear y activar un entorno virtual.
2. Instalar las dependencias:

```bash
pip install flask
pip install flask_cors
```

## Ejecución

Desde la carpeta `v1` ejecutar:

```bash
python run.py
```

La API se ejecutará en:

```
http://127.0.0.1:5000
```

---

# Endpoints

## 1. Hola

**Método:** GET

**URL:**

```
/estudiantes/api/v1/hola
```

**Descripción:**

Muestra un mensaje genérico de bienvenida.

**Respuesta:**

```json
{
    "mensaje": "Bienvenido a la API de estudiantes."
}
```

---

## 2. Saludo

**Método:** GET

**URL:**

```
/estudiantes/api/v1/saludo?nombre=Ivan
```

**Descripción:**

Muestra un saludo utilizando el nombre enviado como parámetro.

**Respuesta:**

```json
{
    "mensaje": "Hola Ivan"
}
```

### Si no se envía el parámetro `nombre`

**URL:**

```
/estudiantes/api/v1/saludo
```

**Respuesta:**

```json
{
    "mensaje": "Debe de ingresar el nombre del estudiante."
}
```