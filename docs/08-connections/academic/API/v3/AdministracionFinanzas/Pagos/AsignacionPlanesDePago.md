# Planes de Pago

Asigna planes de pagos a alumnos mediante su inscripción administrativa.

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
    "/administration/students/paymentPlans": {
      "post": {
        "summary": "Planes de Pago",
        "description": "Asigna planes de pagos a alumnos mediante su inscripción administrativa.",
        "operationId": "planes-de-pago",
        "requestBody": {
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "required": [
                  "folio_inscripcion",
                  "plan_pagos_id"
                ],
                "properties": {
                  "folio_inscripcion": {
                    "type": "integer",
                    "description": "folio de la inscripcion al que se va asignar el plan de pagos",
                    "format": "int32"
                  },
                  "plan_pagos_id": {
                    "type": "integer",
                    "description": "ID del plan de pagos que se asignara",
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
                    "value": "{\n  \"informacion\": {\n    \"tipo_mensaje\": 1,\n    \"mensaje\": \"Datos guardados correctamente.\",\n    \"venta_folios\": \"36874,36875,36876,36877,36878,36879,36880\"\n  },\n  \"resultado\": {\n    \"exito\": true,\n    \"mensaje\": \"La operación se terminó correctamente\",\n    \"detalle\": null\n  },\n  \"meta\": null\n}"
                  }
                },
                "schema": {
                  "type": "object",
                  "properties": {
                    "informacion": {
                      "type": "object",
                      "properties": {
                        "tipo_mensaje": {
                          "type": "integer",
                          "example": 1,
                          "default": 0
                        },
                        "mensaje": {
                          "type": "string",
                          "example": "Datos guardados correctamente."
                        },
                        "venta_folios": {
                          "type": "string",
                          "example": "36874,36875,36876,36877,36878,36879,36880"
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
                    },
                    "meta": {}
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
  "_id": "62cc652af4a8ba02efae1899:68a374de6b950ae49dc02044"
}
```
