# Registro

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
    "/crm/prospectus/{prospectuID}/admission": {
      "post": {
        "summary": "Registro",
        "description": "",
        "operationId": "crm-intereses-registro",
        "parameters": [
          {
            "name": "prospectuID",
            "in": "path",
            "description": "ID del prospecto al que se le registrará un interés",
            "schema": {
              "type": "integer",
              "format": "int32"
            },
            "required": true
          }
        ],
        "requestBody": {
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "required": [
                  "plantel_id",
                  "oferta_educativa_id"
                ],
                "properties": {
                  "plantel_id": {
                    "type": "integer",
                    "description": "ID del plantel elegido por el alumno (Referente al catálogo de planteles).",
                    "format": "int32"
                  },
                  "oferta_educativa_id": {
                    "type": "integer",
                    "description": "ID de la oferta educativa elegida por el alumno (Referente al catálogo de ofertas educativas).",
                    "format": "int32"
                  },
                  "grado": {
                    "type": "integer",
                    "description": "Grado al que se prospecta el alumno, si no se envía se registra 1.",
                    "default": 1,
                    "format": "int32"
                  },
                  "periodo_id": {
                    "type": "integer",
                    "description": "ID del periodo del prospecto (Referente al catalogo de periodos)",
                    "format": "int64"
                  },
                  "turno_id": {
                    "type": "integer",
                    "description": "ID del turno del prospecto (Referente al catalogo de turnos)",
                    "format": "int32"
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
                    "value": "{\n  \"informacion\": [\n    {\n      \"id\": 1114,\n      \"estatus_escolar\": {\n        \"id\": 1,\n        \"nombre\": \"Prospecto\"\n      },\n      \"plantel\": {\n        \"id\": 2,\n        \"nombre\": \"CIUDAD DE MÉXICO\",\n        \"abreviatura\": \"CDMX\"\n      },\n      \"oferta_educativa\": {\n        \"id\": 1,\n        \"nombre\": \"LICENCIATURA EN ADMINISTRACIÓN\",\n        \"abreviatura\": \"LAM\"\n      },\n      \"periodo\": {\n        \"id\": 20,\n        \"nombre\": \"2022 - 2\",\n        \"abreviatura\": \"Ago 22-Ene 23\",\n        \"abreviatura_corta\": \"22\",\n        \"fecha_inicio\": null,\n        \"fecha_fin\": null,\n        \"plan\": null,\n        \"numero_ciclo\": null,\n        \"fecha_administrativa_inicial\": null,\n        \"fecha_administrativa_final\": null,\n        \"fecha_limite_inscripcion\": null,\n        \"fecha_limite_baja\": null,\n        \"fecha_limite_baja_asignatura\": null\n      },\n      \"turno\": null,\n      \"grado\": {\n        \"id\": 1,\n        \"nombre\": null,\n        \"abreviatura\": null\n      },\n      \"fecha_interes\": \"2022-08-31T17:10:26\",\n      \"fecha_inscripcion_interes\": null\n    }\n  ],\n  \"resultado\": {\n    \"exito\": true,\n    \"mensaje\": \"La operación se terminó correctamente\",\n    \"detalle\": null\n  }\n}"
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
                          "id": {
                            "type": "integer",
                            "example": 1114,
                            "default": 0
                          },
                          "estatus_escolar": {
                            "type": "object",
                            "properties": {
                              "id": {
                                "type": "integer",
                                "example": 1,
                                "default": 0
                              },
                              "nombre": {
                                "type": "string",
                                "example": "Prospecto"
                              }
                            }
                          },
                          "plantel": {
                            "type": "object",
                            "properties": {
                              "id": {
                                "type": "integer",
                                "example": 2,
                                "default": 0
                              },
                              "nombre": {
                                "type": "string",
                                "example": "CIUDAD DE MÉXICO"
                              },
                              "abreviatura": {
                                "type": "string",
                                "example": "CDMX"
                              }
                            }
                          },
                          "oferta_educativa": {
                            "type": "object",
                            "properties": {
                              "id": {
                                "type": "integer",
                                "example": 1,
                                "default": 0
                              },
                              "nombre": {
                                "type": "string",
                                "example": "LICENCIATURA EN ADMINISTRACIÓN"
                              },
                              "abreviatura": {
                                "type": "string",
                                "example": "LAM"
                              }
                            }
                          },
                          "periodo": {
                            "type": "object",
                            "properties": {
                              "id": {
                                "type": "integer",
                                "example": 20,
                                "default": 0
                              },
                              "nombre": {
                                "type": "string",
                                "example": "2022 - 2"
                              },
                              "abreviatura": {
                                "type": "string",
                                "example": "Ago 22-Ene 23"
                              },
                              "abreviatura_corta": {
                                "type": "string",
                                "example": "22"
                              },
                              "fecha_inicio": {},
                              "fecha_fin": {},
                              "plan": {},
                              "numero_ciclo": {},
                              "fecha_administrativa_inicial": {},
                              "fecha_administrativa_final": {},
                              "fecha_limite_inscripcion": {},
                              "fecha_limite_baja": {},
                              "fecha_limite_baja_asignatura": {}
                            }
                          },
                          "turno": {},
                          "grado": {
                            "type": "object",
                            "properties": {
                              "id": {
                                "type": "integer",
                                "example": 1,
                                "default": 0
                              },
                              "nombre": {},
                              "abreviatura": {}
                            }
                          },
                          "fecha_interes": {
                            "type": "string",
                            "example": "2022-08-31T17:10:26"
                          },
                          "fecha_inscripcion_interes": {}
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
  "_id": "62cc652af4a8ba02efae1899:630fda18b34c3b00562d16a4"
}
```
