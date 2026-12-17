# Informacion

Devuelve la información del alumno.

# OpenAPI definition

```json
{
  "openapi": "3.1.0",
  "info": {
    "title": "API v3",
    "version": "3.0"
  },
  "servers": [
    {
      "url": "https://apis.academic.lat/v3"
    }
  ],
  "components": {
    "securitySchemes": {
      "sec0": {
        "type": "http",
        "scheme": "basic"
      }
    }
  },
  "security": [
    {
      "sec0": []
    }
  ],
  "paths": {
    "/schoolControl/students/{id}": {
      "get": {
        "summary": "Informacion",
        "description": "Devuelve la información del alumno.",
        "operationId": "alumno-informacion",
        "parameters": [
          {
            "name": "id",
            "in": "path",
            "description": "ID del alumno.",
            "schema": {
              "type": "integer",
              "format": "int32"
            },
            "required": true
          }
        ],
        "responses": {
          "200": {
            "description": "200",
            "content": {
              "application/json": {
                "examples": {
                  "Result": {
                    "value": "México\",\n      \"entidad\": {\n        \"id\": 0,\n        \"nombre\": \"Estado de México\",\n        \"abreviatura\": null\n      },\n      \"nacionalidad\": null\n    },\n    \"curp\": \"RORA001107HMCDVL09\",\n    \"genero\": {\n      \"id\": 2,\n      \"nombre\": \"Masculino\"\n    },\n    \"estado_civil\": {\n      \"id\": 1,\n      \"nombre\": \"Soltero\"\n    },\n    \"foto\": \"\",\n    \"informacion_contacto\": {\n      \"telefono_casa\": null,\n      \"telefono_oficina\": null,\n      \"telefono_movil\": null,\n      \"correo_electronico\": \"alexis1234@gmail.com\"\n    },\n    \"familia\": {\n      \"id\": 1440,\n      \"nombre\": \"RODRIGUEZ\",\n      \"tutor\": null,\n      \"fecha_registro\": null,\n      \"publicidad_origen\": null,\n      \"plantel\": null,\n      \"domicilio\": null,\n      \"familiar_emergencia\": null,\n      \"clave\": null\n    },\n    \"fecha_ingreso\": \"2022-08-30\",\n    \"inscripcion_administrativa\": {\n      \"id\": 10649,\n      \"folio\": \"5\",\n      \"alumno\": null,\n      \"plantel\": {\n        \"id\": 8,\n        \"nombre\": \"ATIZAPAN\",\n        \"abreviatura\": \"ATIZA\"\n      },\n      \"periodo\": {\n        \"id\": 20,\n        \"nombre\": \"2022 - 2\",\n        \"abreviatura\": \"Ago 22-Ene 23\",\n        \"abreviatura_corta\": \"22\",\n        \"fecha_inicio\": \"2022-08-09\",\n        \"fecha_fin\": \"2023-01-21\",\n        \"plan\": null,\n        \"numero_ciclo\": null,\n        \"fecha_administrativa_inicial\": null,\n        \"fecha_administrativa_final\": null,\n        \"fecha_limite_inscripcion\": null,\n        \"fecha_limite_baja\": null,\n        \"fecha_limite_baja_asignatura\": null\n      },\n      \"oferta_educativa\": {\n        \"id\": 11,\n        \"nombre\": \"INGENIERÍA AUTOMOTRIZ\",\n        \"abreviatura\": \"IA\",\n        \"plan_estudios\": null\n      },\n      \"estatus\": {\n        \"id\": 5,\n        \"nombre\": \"Nuevo Ingreso\",\n        \"abreviatura\": \"NIN\",\n        \"es_activo\": true,\n        \"considerar_administrativamente\": true,\n        \"considerar_academicamente\": true,\n        \"es_baja\": false,\n        \"fecha\": null,\n        \"observaciones\": null,\n        \"responsable\": {\n          \"id\": 1,\n          \"nombre\": \"BIT\",\n          \"apellido_paterno\": \"Technologies\",\n          \"apellido_materno\": \"Admin\",\n          \"nombramiento\": null,\n          \"plantel\": null\n        },\n        \"motivo_baja\": null\n      },\n      \"grado\": {\n        \"id\": 1,\n        \"nombre\": null,\n        \"abreviatura\": null\n      },\n      \"turno\": {\n        \"id\": 1,\n        \"nombre\": \"Matutino\",\n        \"abreviatura\": null\n      },\n      \"grupo_administrativo\": null,\n      \"fecha_inscripcion\": \"2022-08-30\",\n      \"observaciones\": null\n    },\n    \"informacion_adicional\": null\n  },\n  \"resultado\": {\n    \"exito\": true,\n    \"mensaje\": \"La operación se terminó correctamente\",\n    \"detalle\": null\n  }\n}"
                  }
                }
              }
            }
          },
          "204": {
            "description": "204",
            "content": {
              "application/json": {
                "examples": {
                  "Result": {
                    "value": "{\n  \"informacion\": null,\n  \"resultado\": {\n    \"exito\": false,\n    \"mensaje\": \"No se encontro información para el id de alumno indicado.\",\n    \"detalle\": null\n  }\n}"
                  }
                },
                "schema": {
                  "type": "object",
                  "properties": {
                    "informacion": {},
                    "resultado": {
                      "type": "object",
                      "properties": {
                        "exito": {
                          "type": "boolean",
                          "example": false,
                          "default": true
                        },
                        "mensaje": {
                          "type": "string",
                          "example": "No se encontro información para el id de alumno indicado."
                        },
                        "detalle": {}
                      }
                    }
                  }
                }
              }
            }
          },
          "400": {
            "description": "400",
            "content": {
              "application/json": {
                "examples": {
                  "Result": {
                    "value": "{}"
                  }
                },
                "schema": {
                  "type": "object",
                  "properties": {}
                }
              }
            }
          }
        },
        "deprecated": false
      }
    }
  },
  "x-readme": {
    "headers": [],
    "explorer-enabled": true,
    "proxy-enabled": true
  },
  "x-readme-fauxas": true,
  "_id": "62cc652af4a8ba02efae1899:632e25590f82b100291f5f7b"
}
```
