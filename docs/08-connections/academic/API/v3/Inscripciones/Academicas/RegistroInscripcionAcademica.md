# Registro

Registra una inscripción académica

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
    "/schoolControl/students/enrollments/academicEnrollments/AcademicRegister": {
      "post": {
        "summary": "Registro",
        "description": "Registra una inscripción académica",
        "operationId": "hhhh",
        "requestBody": {
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "required": [
                  "alumno_id",
                  "grupo_configurado_id"
                ],
                "properties": {
                  "alumno_id": {
                    "type": "integer",
                    "description": "Indica el id del alumno que quieres registrar",
                    "default": null,
                    "format": "int64"
                  },
                  "grupo_configurado_id": {
                    "type": "integer",
                    "description": "indica el id del grupo configurado al que deseas hacer el registro de la inscripción",
                    "default": null,
                    "format": "int64"
                  }
                }
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "200",
            "content": {
              "application/json": {
                "examples": {
                  "Result": {
                    "value": "{\n  \"informacion\": [\n    {\n      \"resultado_id\": 8,\n      \"resultado_descripcion\": \"Inscripción correcta\"\n    }\n  ],\n  \"resultado\": {\n    \"exito\": true,\n    \"mensaje\": \"La operación se terminó correctamente\",\n    \"detalle\": null\n  }\n}"
                  }
                },
                "schema": {
                  "type": "object",
                  "properties": {
                    "informacion": {
                      "type": "array",
                      "items": {
                        "type": "object",
                        "properties": {
                          "resultado_id": {
                            "type": "integer",
                            "example": 8,
                            "default": 0
                          },
                          "resultado_descripcion": {
                            "type": "string",
                            "example": "Inscripción correcta"
                          }
                        }
                      }
                    },
                    "resultado": {
                      "type": "object",
                      "properties": {
                        "exito": {
                          "type": "boolean",
                          "example": true,
                          "default": true
                        },
                        "mensaje": {
                          "type": "string",
                          "example": "La operación se terminó correctamente"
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
                    "value": "{\n  \"datos\": null,\n  \"mensajes\": {\n    \"tipo\": null,\n    \"titulo\": null,\n    \"detalle\": \"Error\",\n    \"es_correcto\": false\n  }\n}"
                  }
                },
                "schema": {
                  "type": "object",
                  "properties": {
                    "datos": {},
                    "mensajes": {
                      "type": "object",
                      "properties": {
                        "tipo": {},
                        "titulo": {},
                        "detalle": {
                          "type": "string",
                          "example": "Error"
                        },
                        "es_correcto": {
                          "type": "boolean",
                          "example": false,
                          "default": true
                        }
                      }
                    }
                  }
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
  "_id": "62cc652af4a8ba02efae1899:65c2611eb8ba87000f37a110"
}
```
