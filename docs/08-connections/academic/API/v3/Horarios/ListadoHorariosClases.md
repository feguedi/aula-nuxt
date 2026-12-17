# Horarios de clase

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
    "/schoolcontrol/ClassSchedules": {
      "get": {
        "summary": "Horarios de clase",
        "description": "Devuelve una lista de inscripciones académicas de una inscripción administrativa",
        "operationId": "horarios-clase-lista",
        "parameters": [
          {
            "name": "date",
            "in": "query",
            "schema": {
              "type": "string",
              "format": "date",
              "default": "Fecha actual"
            }
          },
          {
            "name": "periodId",
            "in": "query",
            "schema": {
              "type": "array",
              "items": {
                "type": "integer",
                "format": "int32"
              }
            }
          },
          {
            "name": "campusId",
            "in": "query",
            "schema": {
              "type": "array",
              "items": {
                "type": "integer",
                "format": "int32"
              }
            }
          },
          {
            "name": "offerId",
            "in": "query",
            "schema": {
              "type": "array",
              "items": {
                "type": "integer",
                "format": "int32"
              }
            }
          },
          {
            "name": "subjectId",
            "in": "query",
            "schema": {
              "type": "array",
              "items": {
                "type": "integer",
                "format": "int32"
              }
            }
          },
          {
            "name": "groupId",
            "in": "query",
            "schema": {
              "type": "array",
              "items": {
                "type": "integer",
                "format": "int32"
              }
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
                    "value": "{\n    \"informacion\": [\n        {\n            \"id\": 1,\n            \"nombre\": \"09:00 - 10:00\",\n            \"hora_inicio\": \"09:00\",\n            \"hora_fin\": \"10:00\",\n            \"dia\": {\n                \"id\": 6,\n                \"nombre\": \"Sábado\",\n                \"abreviatura\": \"Sáb\"\n            },\n            \"inicio\": \"2022-04-26\",\n            \"fin\": \"2022-10-29\",\n            \"grupo_configurado\": {\n                \"id\": 2,\n                \"grupo\": {\n                    \"id\": 3,\n                    \"nombre\": \"1° A\",\n                    \"grado\": 1,\n                    \"plantel\": {\n                        \"id\": 1,\n                        \"nombre\": \"General\",\n                        \"abreviatura\": \"GRAL\"\n                    }\n                },\n                \"asignatura\": {\n                    \"id\": 1,\n                    \"nombre\": \"Matemáticas\",\n                    \"clave\": \"MAT001\"\n                },\n                \"plan_estudios\": {\n                    \"id\": 1,\n                    \"nombre\": \"Preparatoria\",\n                    \"version\": \"201\",\n                    \"oferta\": {\n                        \"id\": 1,\n                        \"nombre\": \"Preparatoria\",\n                        \"abreviatura\": \"PREP\"\n                    }\n                },\n                \"profesor\": {\n                    \"id\": 1,\n                    \"clave\": \"\",\n                    \"nombre\": \"Juan\",\n                    \"apellido_paterno\": \"Pérez\",\n                    \"apellido_materno\": \"Sánchez\"\n                },\n                \"aula\": {\n                    \"id\": 1,\n                    \"nombre\": \"1A\"\n                },\n                \"periodo\": {\n                    \"id\": 1,\n                    \"nombre\": \"2022A\",\n                    \"abreviatura\": \"Abr 22-Oct 22\"\n                }\n            }\n        }\n    ],\n    \"resultado\": {\n        \"exito\": true,\n        \"mensaje\": \"Se encontraron horarios configurados.\",\n        \"detalle\": \"1 resultados.\"\n    }\n}"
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
                          "type": "array",
                          "items": {
                            "type": "object",
                            "properties": {
                              "id": {
                                "type": "integer",
                                "example": 1,
                                "default": 0
                              },
                              "nombre": {
                                "type": "string",
                                "example": "09:00 - 10:00"
                              },
                              "hora_inicio": {
                                "type": "string",
                                "example": "09:00"
                              },
                              "hora_fin": {
                                "type": "string",
                                "example": "10:00"
                              },
                              "dia": {
                                "type": "object",
                                "properties": {
                                  "id": {
                                    "type": "integer",
                                    "example": 6,
                                    "default": 0
                                  },
                                  "nombre": {
                                    "type": "string",
                                    "example": "Sábado"
                                  },
                                  "abreviatura": {
                                    "type": "string",
                                    "example": "Sáb"
                                  }
                                }
                              },
                              "inicio": {
                                "type": "string",
                                "example": "2022-04-26"
                              },
                              "fin": {
                                "type": "string",
                                "example": "2022-10-29"
                              },
                              "grupo_configurado": {
                                "type": "object",
                                "properties": {
                                  "id": {
                                    "type": "integer",
                                    "example": 2,
                                    "default": 0
                                  },
                                  "grupo": {
                                    "type": "object",
                                    "properties": {
                                      "id": {
                                        "type": "integer",
                                        "example": 3,
                                        "default": 0
                                      },
                                      "nombre": {
                                        "type": "string",
                                        "example": "1° A"
                                      },
                                      "grado": {
                                        "type": "integer",
                                        "example": 1,
                                        "default": 0
                                      },
                                      "plantel": {
                                        "type": "object",
                                        "properties": {
                                          "id": {
                                            "type": "integer",
                                            "example": 1,
                                            "default": 0
                                          },
                                          "nombre": {
                                            "type": "string",
                                            "example": "General"
                                          },
                                          "abreviatura": {
                                            "type": "string",
                                            "example": "GRAL"
                                          }
                                        }
                                      }
                                    }
                                  },
                                  "asignatura": {
                                    "type": "object",
                                    "properties": {
                                      "id": {
                                        "type": "integer",
                                        "example": 1,
                                        "default": 0
                                      },
                                      "nombre": {
                                        "type": "string",
                                        "example": "Matemáticas"
                                      },
                                      "clave": {
                                        "type": "string",
                                        "example": "MAT001"
                                      }
                                    }
                                  },
                                  "plan_estudios": {
                                    "type": "object",
                                    "properties": {
                                      "id": {
                                        "type": "integer",
                                        "example": 1,
                                        "default": 0
                                      },
                                      "nombre": {
                                        "type": "string",
                                        "example": "Preparatoria"
                                      },
                                      "version": {
                                        "type": "string",
                                        "example": "201"
                                      },
                                      "oferta": {
                                        "type": "object",
                                        "properties": {
                                          "id": {
                                            "type": "integer",
                                            "example": 1,
                                            "default": 0
                                          },
                                          "nombre": {
                                            "type": "string",
                                            "example": "Preparatoria"
                                          },
                                          "abreviatura": {
                                            "type": "string",
                                            "example": "PREP"
                                          }
                                        }
                                      }
                                    }
                                  },
                                  "profesor": {
                                    "type": "object",
                                    "properties": {
                                      "id": {
                                        "type": "integer",
                                        "example": 1,
                                        "default": 0
                                      },
                                      "clave": {
                                        "type": "string",
                                        "example": ""
                                      },
                                      "nombre": {
                                        "type": "string",
                                        "example": "Juan"
                                      },
                                      "apellido_paterno": {
                                        "type": "string",
                                        "example": "Pérez"
                                      },
                                      "apellido_materno": {
                                        "type": "string",
                                        "example": "Sánchez"
                                      }
                                    }
                                  },
                                  "aula": {
                                    "type": "object",
                                    "properties": {
                                      "id": {
                                        "type": "integer",
                                        "example": 1,
                                        "default": 0
                                      },
                                      "nombre": {
                                        "type": "string",
                                        "example": "1A"
                                      }
                                    }
                                  },
                                  "periodo": {
                                    "type": "object",
                                    "properties": {
                                      "id": {
                                        "type": "integer",
                                        "example": 1,
                                        "default": 0
                                      },
                                      "nombre": {
                                        "type": "string",
                                        "example": "2022A"
                                      },
                                      "abreviatura": {
                                        "type": "string",
                                        "example": "Abr 22-Oct 22"
                                      }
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
                              "example": "Se encontraron horarios configurados."
                            },
                            "detalle": {
                              "type": "string",
                              "example": "1 resultados."
                            }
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
  "_id": "62cc652af4a8ba02efae1899:6513d444d9fef9002066a7c2"
}
```
