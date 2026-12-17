# Inasistencias

Devuelve una lista de inscripciones académicas de una inscripción administrativa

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
    "/schoolcontrol/absences": {
      "post": {
        "summary": "Inasistencias",
        "description": "Devuelve una lista de inscripciones académicas de una inscripción administrativa",
        "operationId": "horarios-de-clase-copy",
        "requestBody": {
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "properties": {
                  "folio_grupo_clase_tentativo": {
                    "type": "integer",
                    "description": "Folio del grupo clase tentativo",
                    "default": 1211,
                    "format": "int64"
                  },
                  "fecha_inasistencia": {
                    "type": "string",
                    "description": "Fecha",
                    "default": "2026-08-07",
                    "format": "date"
                  },
                  "inasistencias": {
                    "type": "string",
                    "description": "array de datos de inasistencia (FolioInscripción|FolioTrayectoria|Inasistencia",
                    "default": "1001,5001,1|1002,5002,0|1003,5003,1"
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
                    "value": "{\n  \"informacion\": {\n    \"correctos\": 3,\n    \"incorrectos\": 0\n  },\n  \"resultado\": {\n    \"exito\": true,\n    \"mensaje\": \"Las inasistencias se registraron correctamente.\",\n    \"detalle\": null\n  }\n}"
                  },
                  "Sin Resultados": {
                    "value": "{\n    \"informacion\": null,\n    \"resultado\": {\n        \"exito\": true,\n        \"mensaje\": \"No se encontraron horarios que coincidan con los parámetros de consulta.\",\n        \"detalle\": null\n    }\n}"
                  }
                },
                "schema": {
                  "oneOf": [
                    {
                      "type": "object",
                      "properties": {
                        "informacion": {
                          "type": "object",
                          "properties": {
                            "correctos": {
                              "type": "integer",
                              "example": 3,
                              "default": 0
                            },
                            "incorrectos": {
                              "type": "integer",
                              "example": 0,
                              "default": 0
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
                              "example": "Las inasistencias se registraron correctamente."
                            },
                            "detalle": {}
                          }
                        }
                      }
                    },
                    {
                      "title": "Sin Resultados",
                      "type": "object",
                      "properties": {
                        "informacion": {},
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
                              "example": "No se encontraron horarios que coincidan con los parámetros de consulta."
                            },
                            "detalle": {}
                          }
                        }
                      }
                    }
                  ]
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
        "deprecated": false,
        "x-readme": {
          "code-samples": [
            {
              "language": "text",
              "code": "{\n  \"folio_grupo_clase_tentativo\": 10542,\n  \"fecha_inasistencia\": \"2026-08-07T00:00:00\",\n  \"inasistencias\": \"1001,5001,1|1002,5002,0|1003,5003,1\"\n}"
            }
          ],
          "samples-languages": [
            "text"
          ]
        }
      }
    }
  },
  "x-readme": {
    "headers": [],
    "explorer-enabled": true,
    "proxy-enabled": true
  },
  "x-readme-fauxas": true,
  "_id": "62cc652af4a8ba02efae1899:6a760a8a17eab98f5c493c32"
}
```
