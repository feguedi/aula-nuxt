# Criterios de evaluación

Obtiene los criterios de evaluación relacionados a una asignatura y un plan de estudios específicos.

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
    "/catalogs/assessments": {
      "get": {
        "summary": "Criterios de evaluación",
        "description": "Obtiene los criterios de evaluación relacionados a una asignatura y un plan de estudios específicos.",
        "operationId": "criterios-evaluacion",
        "parameters": [
          {
            "name": "studyPlanId",
            "in": "query",
            "description": "ID del plan de estudios del que se desea obtener el criterio configurado. Si no se especifica, se entregarán todos los criterios.",
            "schema": {
              "type": "integer",
              "format": "int32",
              "default": 0
            }
          },
          {
            "name": "subjectId",
            "in": "query",
            "description": "ID de la asignatura de la que se desea obtener el criterio configurado. Si no se especifica, se entregarán todos los criterios.",
            "schema": {
              "type": "integer",
              "format": "int32",
              "default": 0
            }
          }
        ],
        "responses": {
          "200": {
            "description": "200",
            "content": {
              "application/json": {
                "examples": {
                  "Result": {
                    "value": "{\n  \"informacion\": [\n    {\n      \"id\": 2,\n      \"nombre\": \"Prepa y licenciaturas\",\n      \"calificaciones\": {\n        \"minima\": 50.000,\n        \"maxima\": 100.000,\n        \"minima_aprobatoria\": 70.000\n      },\n      \"evaluaciones\": [\n        {\n          \"id\": 5,\n          \"nombre\": \"Bloque 1\",\n          \"abreviatura\": \"B1\",\n          \"es_extraoordinaria\": false,\n          \"es_promedio\": false,\n          \"es_promedio_general\": false\n        },\n        {\n          \"id\": 6,\n          \"nombre\": \"Bloque 2\",\n          \"abreviatura\": \"B2\",\n          \"es_extraoordinaria\": false,\n          \"es_promedio\": false,\n          \"es_promedio_general\": false\n        },\n        {\n          \"id\": 7,\n          \"nombre\": \"Bloque 3\",\n          \"abreviatura\": \"B3\",\n          \"es_extraoordinaria\": false,\n          \"es_promedio\": false,\n          \"es_promedio_general\": false\n        },\n        {\n          \"id\": 8,\n          \"nombre\": \"Final\",\n          \"abreviatura\": \"F\",\n          \"es_extraoordinaria\": false,\n          \"es_promedio\": true,\n          \"es_promedio_general\": true\n        },\n        {\n          \"id\": 9,\n          \"nombre\": \"Extraordinario\",\n          \"abreviatura\": \"EXT\",\n          \"es_extraoordinaria\": true,\n          \"es_promedio\": false,\n          \"es_promedio_general\": false\n        }\n      ]\n    }\n  ],\n  \"resultado\": {\n    \"exito\": true,\n    \"mensaje\": \"La operación se terminó correctamente\",\n    \"detalle\": null\n  }\n}"
                  },
                  "Sin resultados": {
                    "value": "{\n  \"informacion\": null,\n  \"resultado\": {\n    \"exito\": false,\n    \"mensaje\": \"No se encontraron evaluaciones que coincidan con el plan de estudios y la asignatura.\",\n    \"detalle\": null\n  }\n}"
                  }
                },
                "schema": {
                  "oneOf": [
                    {
                      "type": "object",
                      "properties": {
                        "informacion": {
                          "type": "array",
                          "items": {
                            "type": "object",
                            "properties": {
                              "id": {
                                "type": "integer",
                                "example": 2,
                                "default": 0
                              },
                              "nombre": {
                                "type": "string",
                                "example": "Prepa y licenciaturas"
                              },
                              "calificaciones": {
                                "type": "object",
                                "properties": {
                                  "minima": {
                                    "type": "integer",
                                    "example": 50,
                                    "default": 0
                                  },
                                  "maxima": {
                                    "type": "integer",
                                    "example": 100,
                                    "default": 0
                                  },
                                  "minima_aprobatoria": {
                                    "type": "integer",
                                    "example": 70,
                                    "default": 0
                                  }
                                }
                              },
                              "evaluaciones": {
                                "type": "array",
                                "items": {
                                  "type": "object",
                                  "properties": {
                                    "id": {
                                      "type": "integer",
                                      "example": 5,
                                      "default": 0
                                    },
                                    "nombre": {
                                      "type": "string",
                                      "example": "Bloque 1"
                                    },
                                    "abreviatura": {
                                      "type": "string",
                                      "example": "B1"
                                    },
                                    "es_extraoordinaria": {
                                      "type": "boolean",
                                      "example": false,
                                      "default": true
                                    },
                                    "es_promedio": {
                                      "type": "boolean",
                                      "example": false,
                                      "default": true
                                    },
                                    "es_promedio_general": {
                                      "type": "boolean",
                                      "example": false,
                                      "default": true
                                    }
                                  }
                                }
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
                    },
                    {
                      "title": "Sin resultados",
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
                              "example": "No se encontraron evaluaciones que coincidan con el plan de estudios y la asignatura."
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
              "language": "http",
              "code": "GET {{endPoint}}/v3/catalogs/assessments?studyPlanId=1&subjectId=5\ncontent-type: application/json\nAuthorization: Basic {{clientId}} {{secretKey}}"
            }
          ],
          "samples-languages": [
            "http"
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
  "_id": "62cc652af4a8ba02efae1899:639ca9b4a1635f001235f97a"
}
```
