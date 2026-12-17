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
    "/v3/schoolcontrol/academicenrollment/{InscripcionAcademicaID}/scores": {
      "post": {
        "summary": "Registro",
        "description": "",
        "operationId": "control-escolar-calificaciones-registro",
        "parameters": [
          {
            "name": "InscripcionAcademicaID",
            "in": "path",
            "description": "ID de la inscripción académica de la que se desea registrar la calificación.",
            "schema": {
              "type": "integer",
              "format": "int64"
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
                  "calificacion",
                  "fecha"
                ],
                "properties": {
                  "evaluacion_id": {
                    "type": "integer",
                    "description": "Indica el ID de la evaluación en la que está relacionada la calificación.",
                    "format": "int32"
                  },
                  "calificacion": {
                    "type": "number",
                    "description": "Indica la calificación a registrar.",
                    "default": null,
                    "format": "double"
                  },
                  "observaciones": {
                    "type": "string",
                    "description": "Indica las observaciones que se desean añadir a la calificación.",
                    "default": "Obligatorio"
                  },
                  "fecha": {
                    "type": "string",
                    "description": "Indica la fecha (formato yyyy-mm-dd) en la que se acreditó la calificación.",
                    "default": "Obligatorio",
                    "format": "date"
                  },
                  "responsable_id": {
                    "type": "integer",
                    "description": "Indica el ID del usuario responsable de la operación.",
                    "format": "int32"
                  }
                }
              },
              "examples": {
                "Request Example": {
                  "value": {
                    "evaluacion_id": 1,
                    "calificacion": "10",
                    "observaciones": "",
                    "fecha": "2022-08-12",
                    "responsable_id": 1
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
                    "value": "{\n  \"informacion\": [\n    {\n      \"calificacion\": \"10.000\",\n      \"calificacion_letra\": \"DIEZ PUNTO CERO \",\n      \"estatus\": null,\n      \"observaciones\": null,\n      \"evaluacion\": {\n        \"id\": 1,\n        \"nombre\": \"1° Evaluación\",\n        \"abreviatura\": \"EV1\",\n        \"es_obligatoria\": 1,\n        \"orden\": 1,\n        \"es_extraoordinaria\": false,\n        \"es_promedio\": false,\n        \"es_promedio_general\": false,\n        \"calificacion_minima\": 0.0,\n        \"inscripcion_folio\": 0.0\n      },\n      \"inscripcion_academica\": {\n        \"id\": 1920,\n        \"inscripcion_administrativa_id\": 484,\n        \"fecha\": \"2021-10-05\",\n        \"grupo_configurado\": {\n          \"id\": 959,\n          \"grupo\": {\n            \"id\": 199,\n            \"nombre\": \"A\",\n            \"grado\": {\n              \"id\": 4,\n              \"nombre\": null,\n              \"abreviatura\": null\n            }\n          },\n          \"asignatura\": {\n            \"id\": 252,\n            \"nombre\": \"Formación Cívica y Ética\",\n            \"clave\": \"4PE06\",\n            \"es_obligatoria\": false,\n            \"clasificacion\": null\n          },\n          \"plan_estudios\": {\n            \"id\": 4,\n            \"nombre\": \"PRIM\",\n            \"version\": \"PRIM234\",\n            \"rvoe\": {\n              \"clave\": null,\n              \"fecha\": null,\n              \"fecha_formateada\": null\n            },\n            \"plan\": {\n              \"id\": 0,\n              \"nombre\": null,\n              \"abreviatura\": null\n            }\n          },\n          \"profesor\": {\n            \"id\": 116,\n            \"nombre\": \"Rene\",\n            \"apellido_paterno\": \"Pacheco\",\n            \"apellido_materno\": \"Robio\",\n            \"plantel\": {\n              \"id\": 0,\n              \"nombre\": null,\n              \"abreviatura\": null\n            }\n          },\n          \"profesor_cotitular\": null,\n          \"aula\": {\n            \"id\": 34,\n            \"nombre\": \"Aula CDMX-4\"\n          },\n          \"periodo\": {\n            \"id\": 14,\n            \"nombre\": \"Anual 21-22\",\n            \"abreviatura\": \"Ago 21-Ago 22\",\n            \"abreviatura_corta\": \"A1\",\n            \"fecha_inicio\": null,\n            \"fecha_fin\": null,\n            \"plan\": null,\n            \"numero_ciclo\": null,\n            \"fecha_administrativa_inicial\": null,\n            \"fecha_administrativa_final\": null,\n            \"fecha_limite_inscripcion\": null,\n            \"fecha_limite_baja\": null,\n            \"fecha_limite_baja_asignatura\": null\n          }\n        },\n        \"plan_estudios\": {\n          \"id\": 0,\n          \"nombre\": null,\n          \"version\": null,\n          \"rvoe\": null,\n          \"cct\": null,\n          \"programa_DGP\": null,\n          \"institucion_DGP\": null\n        }\n      },\n      \"fecha\": \"2022-08-12\"\n    }\n  ],\n  \"resultado\": {\n    \"exito\": true,\n    \"mensaje\": \"Se han importado correctamente las calificaciones.\",\n    \"detalle\": null\n  }\n}"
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
                          "calificacion": {
                            "type": "string",
                            "example": "10.000"
                          },
                          "calificacion_letra": {
                            "type": "string",
                            "example": "DIEZ PUNTO CERO "
                          },
                          "estatus": {},
                          "observaciones": {},
                          "evaluacion": {
                            "type": "object",
                            "properties": {
                              "id": {
                                "type": "integer",
                                "example": 1,
                                "default": 0
                              },
                              "nombre": {
                                "type": "string",
                                "example": "1° Evaluación"
                              },
                              "abreviatura": {
                                "type": "string",
                                "example": "EV1"
                              },
                              "es_obligatoria": {
                                "type": "integer",
                                "example": 1,
                                "default": 0
                              },
                              "orden": {
                                "type": "integer",
                                "example": 1,
                                "default": 0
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
                              },
                              "calificacion_minima": {
                                "type": "integer",
                                "example": 0,
                                "default": 0
                              },
                              "inscripcion_folio": {
                                "type": "integer",
                                "example": 0,
                                "default": 0
                              }
                            }
                          },
                          "inscripcion_academica": {
                            "type": "object",
                            "properties": {
                              "id": {
                                "type": "integer",
                                "example": 1920,
                                "default": 0
                              },
                              "inscripcion_administrativa_id": {
                                "type": "integer",
                                "example": 484,
                                "default": 0
                              },
                              "fecha": {
                                "type": "string",
                                "example": "2021-10-05"
                              },
                              "grupo_configurado": {
                                "type": "object",
                                "properties": {
                                  "id": {
                                    "type": "integer",
                                    "example": 959,
                                    "default": 0
                                  },
                                  "grupo": {
                                    "type": "object",
                                    "properties": {
                                      "id": {
                                        "type": "integer",
                                        "example": 199,
                                        "default": 0
                                      },
                                      "nombre": {
                                        "type": "string",
                                        "example": "A"
                                      },
                                      "grado": {
                                        "type": "object",
                                        "properties": {
                                          "id": {
                                            "type": "integer",
                                            "example": 4,
                                            "default": 0
                                          },
                                          "nombre": {},
                                          "abreviatura": {}
                                        }
                                      }
                                    }
                                  },
                                  "asignatura": {
                                    "type": "object",
                                    "properties": {
                                      "id": {
                                        "type": "integer",
                                        "example": 252,
                                        "default": 0
                                      },
                                      "nombre": {
                                        "type": "string",
                                        "example": "Formación Cívica y Ética"
                                      },
                                      "clave": {
                                        "type": "string",
                                        "example": "4PE06"
                                      },
                                      "es_obligatoria": {
                                        "type": "boolean",
                                        "example": false,
                                        "default": true
                                      },
                                      "clasificacion": {}
                                    }
                                  },
                                  "plan_estudios": {
                                    "type": "object",
                                    "properties": {
                                      "id": {
                                        "type": "integer",
                                        "example": 4,
                                        "default": 0
                                      },
                                      "nombre": {
                                        "type": "string",
                                        "example": "PRIM"
                                      },
                                      "version": {
                                        "type": "string",
                                        "example": "PRIM234"
                                      },
                                      "rvoe": {
                                        "type": "object",
                                        "properties": {
                                          "clave": {},
                                          "fecha": {},
                                          "fecha_formateada": {}
                                        }
                                      },
                                      "plan": {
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
                                      }
                                    }
                                  },
                                  "profesor": {
                                    "type": "object",
                                    "properties": {
                                      "id": {
                                        "type": "integer",
                                        "example": 116,
                                        "default": 0
                                      },
                                      "nombre": {
                                        "type": "string",
                                        "example": "Rene"
                                      },
                                      "apellido_paterno": {
                                        "type": "string",
                                        "example": "Pacheco"
                                      },
                                      "apellido_materno": {
                                        "type": "string",
                                        "example": "Robio"
                                      },
                                      "plantel": {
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
                                      }
                                    }
                                  },
                                  "profesor_cotitular": {},
                                  "aula": {
                                    "type": "object",
                                    "properties": {
                                      "id": {
                                        "type": "integer",
                                        "example": 34,
                                        "default": 0
                                      },
                                      "nombre": {
                                        "type": "string",
                                        "example": "Aula CDMX-4"
                                      }
                                    }
                                  },
                                  "periodo": {
                                    "type": "object",
                                    "properties": {
                                      "id": {
                                        "type": "integer",
                                        "example": 14,
                                        "default": 0
                                      },
                                      "nombre": {
                                        "type": "string",
                                        "example": "Anual 21-22"
                                      },
                                      "abreviatura": {
                                        "type": "string",
                                        "example": "Ago 21-Ago 22"
                                      },
                                      "abreviatura_corta": {
                                        "type": "string",
                                        "example": "A1"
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
                                  }
                                }
                              },
                              "plan_estudios": {
                                "type": "object",
                                "properties": {
                                  "id": {
                                    "type": "integer",
                                    "example": 0,
                                    "default": 0
                                  },
                                  "nombre": {},
                                  "version": {},
                                  "rvoe": {},
                                  "cct": {},
                                  "programa_DGP": {},
                                  "institucion_DGP": {}
                                }
                              }
                            }
                          },
                          "fecha": {
                            "type": "string",
                            "example": "2022-08-12"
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
                          "example": "Se han importado correctamente las calificaciones."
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
                    "value": ""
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
  "_id": "62cc652af4a8ba02efae1899:62cc652af4a8ba02efae1890"
}
```
