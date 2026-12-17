# Planes de estudio

Obtienes los planes de estudio relacionados a una oferta educativa específica.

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
    "/catalogs/offers/{idoferta}/studyPlans": {
      "get": {
        "summary": "Planes de estudio",
        "description": "Obtienes los planes de estudio relacionados a una oferta educativa específica.",
        "operationId": "catalogos-planes-de-estudio-listar",
        "parameters": [
          {
            "name": "idoferta",
            "in": "path",
            "description": "id de la oferta",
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
                    "value": "{\n  \"informacion\": [\n    {\n      \"id\": 6,\n      \"nombre\": \"PREE\",\n      \"oferta\": {\n        \"id\": 5,\n        \"nombre\": \"PREESCOLAR\",\n        \"abreviatura\": \"PREE\"\n      },\n      \"version\": \"PREE\",\n      \"clave_registro\": null,\n      \"modalidad\": null,\n      \"duracion\": 3,\n      \"plan\": {\n        \"id\": 4,\n        \"nombre\": \"Anual\",\n        \"abreviatura\": \"(Anual)\",\n        \"unidad\": \"Año\",\n        \"meses\": 12\n      },\n      \"grados_maximos_saltos\": 1,\n      \"rvoe\": {\n        \"clave\": null,\n        \"fecha\": null,\n        \"fecha_formateada\": null\n      },\n      \"programa_DGP\": null,\n      \"institucion_DGP\": null,\n      \"creditos_totales\": 0.0,\n      \"creditos_minimos_grado\": 0.0,\n      \"creditos_maximos_grado\": 0.0,\n      \"asignaturas_obligatorias\": 0,\n      \"asignaturas_optativas\": 0,\n      \"esquema_evaluacion\": null,\n      \"incorporacion\": {\n        \"id\": 0,\n        \"nombre\": null,\n        \"abreviatura\": null\n      },\n      \"evaluacion_por_periodo\": {\n        \"cantidad\": 3,\n        \"etiqueta\": \"Bloque\"\n      },\n      \"autorizacion_reconocimiento_oficial\": null,\n      \"criterio_evaluacion\": {\n        \"id\": 5,\n        \"nombre\": \"PF1 Criterio Preescolar (Cualitativa)\"\n      },\n      \"cct\": null\n    },\n    {\n      \"id\": 14,\n      \"nombre\": \"Preescolar Moodle\",\n      \"oferta\": {\n        \"id\": 5,\n        \"nombre\": \"PREESCOLAR\",\n        \"abreviatura\": \"PREE\"\n      },\n      \"version\": \".\",\n      \"clave_registro\": null,\n      \"modalidad\": null,\n      \"duracion\": 3,\n      \"plan\": {\n        \"id\": 4,\n        \"nombre\": \"Anual\",\n        \"abreviatura\": \"(Anual)\",\n        \"unidad\": \"Año\",\n        \"meses\": 12\n      },\n      \"grados_maximos_saltos\": 0,\n      \"rvoe\": {\n        \"clave\": null,\n        \"fecha\": null,\n        \"fecha_formateada\": null\n      },\n      \"programa_DGP\": null,\n      \"institucion_DGP\": null,\n      \"creditos_totales\": 0.0,\n      \"creditos_minimos_grado\": 0.0,\n      \"creditos_maximos_grado\": 0.0,\n      \"asignaturas_obligatorias\": 0,\n      \"asignaturas_optativas\": 0,\n      \"esquema_evaluacion\": null,\n      \"incorporacion\": {\n        \"id\": 0,\n        \"nombre\": null,\n        \"abreviatura\": null\n      },\n      \"evaluacion_por_periodo\": {\n        \"cantidad\": 3,\n        \"etiqueta\": \".\"\n      },\n      \"autorizacion_reconocimiento_oficial\": null,\n      \"criterio_evaluacion\": {\n        \"id\": 121,\n        \"nombre\": \"Preescolar Moodle\"\n      },\n      \"cct\": null\n    }\n  ],\n  \"resultado\": {\n    \"exito\": true,\n    \"mensaje\": \"La operación se terminó correctamente\",\n    \"detalle\": null\n  }\n}"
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
                            "example": 6,
                            "default": 0
                          },
                          "nombre": {
                            "type": "string",
                            "example": "PREE"
                          },
                          "oferta": {
                            "type": "object",
                            "properties": {
                              "id": {
                                "type": "integer",
                                "example": 5,
                                "default": 0
                              },
                              "nombre": {
                                "type": "string",
                                "example": "PREESCOLAR"
                              },
                              "abreviatura": {
                                "type": "string",
                                "example": "PREE"
                              }
                            }
                          },
                          "version": {
                            "type": "string",
                            "example": "PREE"
                          },
                          "clave_registro": {},
                          "modalidad": {},
                          "duracion": {
                            "type": "integer",
                            "example": 3,
                            "default": 0
                          },
                          "plan": {
                            "type": "object",
                            "properties": {
                              "id": {
                                "type": "integer",
                                "example": 4,
                                "default": 0
                              },
                              "nombre": {
                                "type": "string",
                                "example": "Anual"
                              },
                              "abreviatura": {
                                "type": "string",
                                "example": "(Anual)"
                              },
                              "unidad": {
                                "type": "string",
                                "example": "Año"
                              },
                              "meses": {
                                "type": "integer",
                                "example": 12,
                                "default": 0
                              }
                            }
                          },
                          "grados_maximos_saltos": {
                            "type": "integer",
                            "example": 1,
                            "default": 0
                          },
                          "rvoe": {
                            "type": "object",
                            "properties": {
                              "clave": {},
                              "fecha": {},
                              "fecha_formateada": {}
                            }
                          },
                          "programa_DGP": {},
                          "institucion_DGP": {},
                          "creditos_totales": {
                            "type": "integer",
                            "example": 0,
                            "default": 0
                          },
                          "creditos_minimos_grado": {
                            "type": "integer",
                            "example": 0,
                            "default": 0
                          },
                          "creditos_maximos_grado": {
                            "type": "integer",
                            "example": 0,
                            "default": 0
                          },
                          "asignaturas_obligatorias": {
                            "type": "integer",
                            "example": 0,
                            "default": 0
                          },
                          "asignaturas_optativas": {
                            "type": "integer",
                            "example": 0,
                            "default": 0
                          },
                          "esquema_evaluacion": {},
                          "incorporacion": {
                            "type": "object",
                            "properties": {
                              "id": {
                                "type": "integer",
                                "example": 0,
                                "default": 0
                              },
                              "nombre": {},
                              "abreviatura": {}
                            }
                          },
                          "evaluacion_por_periodo": {
                            "type": "object",
                            "properties": {
                              "cantidad": {
                                "type": "integer",
                                "example": 3,
                                "default": 0
                              },
                              "etiqueta": {
                                "type": "string",
                                "example": "Bloque"
                              }
                            }
                          },
                          "autorizacion_reconocimiento_oficial": {},
                          "criterio_evaluacion": {
                            "type": "object",
                            "properties": {
                              "id": {
                                "type": "integer",
                                "example": 5,
                                "default": 0
                              },
                              "nombre": {
                                "type": "string",
                                "example": "PF1 Criterio Preescolar (Cualitativa)"
                              }
                            }
                          },
                          "cct": {}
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
  "_id": "62cc652af4a8ba02efae1899:633b3471357377005468954a"
}
```
