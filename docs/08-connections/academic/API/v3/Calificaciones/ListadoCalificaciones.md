# Listado

Devuelve una lista de calificaciones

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
    "/schoolcontrol/scores": {
      "get": {
        "summary": "Listado",
        "description": "Devuelve una lista de calificaciones",
        "operationId": "control-escolar-calificaciones-listado",
        "parameters": [
          {
            "name": "campusId",
            "in": "query",
            "description": "Lista de ID de los planteles en los que se quiere consultar las calificaciones.",
            "required": true,
            "schema": {
              "type": "array",
              "items": {
                "type": "integer",
                "format": "int32"
              },
              "default": [
                null
              ]
            }
          },
          {
            "name": "offerId",
            "in": "query",
            "description": "Lista de ID de las ofertas en las que se quiere consultar las calificaciones.",
            "required": true,
            "schema": {
              "type": "array",
              "items": {
                "type": "integer",
                "format": "int32"
              },
              "default": [
                null
              ]
            }
          },
          {
            "name": "periodId",
            "in": "query",
            "description": "Lista de ID de los periodos en los que se quiere consultar las calificaciones.",
            "required": true,
            "schema": {
              "type": "array",
              "items": {
                "type": "integer",
                "format": "int32"
              },
              "default": [
                null
              ]
            }
          },
          {
            "name": "gradesId",
            "in": "query",
            "description": "Lista de ID de los grados en los que se quiere consultar las calificaciones.",
            "required": true,
            "schema": {
              "type": "array",
              "items": {
                "type": "integer",
                "format": "int32"
              },
              "default": [
                null
              ]
            }
          },
          {
            "name": "groupsId",
            "in": "query",
            "description": "Lista de ID de los grupos en los que se quiere consultar las calificaciones.",
            "required": true,
            "schema": {
              "type": "array",
              "items": {
                "type": "integer",
                "format": "int32"
              },
              "default": [
                null
              ]
            }
          },
          {
            "name": "subjectsId",
            "in": "query",
            "description": "Lista de ID de las asignaturas en las que se quiere consultar las calificaciones.",
            "required": true,
            "schema": {
              "type": "array",
              "items": {
                "type": "integer",
                "format": "int32"
              },
              "default": [
                null
              ]
            }
          },
          {
            "name": "assessmentsId",
            "in": "query",
            "description": "Lista de ID de las evaluaciones en las que se quiere consultar las calificaciones.",
            "required": true,
            "schema": {
              "type": "array",
              "items": {
                "type": "integer",
                "format": "int32"
              },
              "default": [
                null
              ]
            }
          },
          {
            "name": "onlyValid",
            "in": "query",
            "description": "Indica si se quiere obtener solo las calificaciones vigentes.",
            "required": true,
            "schema": {
              "type": "boolean",
              "default": false
            }
          },
          {
            "name": "pageNumber",
            "in": "query",
            "description": "Indica el número de pagina de los resultados que se desea consultar, si no se indica un valor para este dato siempre se mostrará la primera página.",
            "required": true,
            "schema": {
              "type": "integer",
              "format": "int32",
              "default": 1
            }
          },
          {
            "name": "rowsPerPage",
            "in": "query",
            "description": "Indica la cantidad de resultados a mostrar por página de resultados.",
            "required": true,
            "schema": {
              "type": "integer",
              "format": "int32",
              "default": 15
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
                    "value": "{\n  \"informacion\": [\n    {\n      \"calificacion\": \"5.000\",\n      \"calificacion_letra\": null,\n      \"estatus\": {\n        \"id\": 0,\n        \"nombre\": null,\n        \"abreviatura\": null\n      },\n      \"observaciones\": null,\n      \"evaluacion\": {\n        \"id\": 4,\n        \"nombre\": \"Calificación final\",\n        \"abreviatura\": \"CF\",\n        \"es_obligatoria\": 1,\n        \"orden\": 4,\n        \"es_extraoordinaria\": false,\n        \"es_promedio\": true,\n        \"es_promedio_general\": false,\n        \"calificacion_minima\": 0.0,\n        \"inscripcion_folio\": 0.0\n      },\n      \"inscripcion_academica\": {\n        \"id\": 2170,\n        \"inscripcion_administrativa_id\": 609,\n        \"fecha\": \"2022-06-24\",\n        \"grupo_configurado\": {\n          \"id\": 1081,\n          \"grupo\": {\n            \"id\": 490,\n            \"nombre\": \"1A\",\n            \"grado\": {\n              \"id\": 1,\n              \"nombre\": \"Primer\",\n              \"abreviatura\": \"1°\"\n            }\n          },\n          \"asignatura\": {\n            \"id\": 330,\n            \"nombre\": \"Artes\",\n            \"clave\": \"1SE12\",\n            \"es_obligatoria\": true,\n            \"clasificacion\": null\n          },\n          \"plan_estudios\": {\n            \"id\": 5,\n            \"nombre\": \"SEC\",\n            \"version\": \"SEC271\",\n            \"rvoe\": {\n              \"clave\": null,\n              \"fecha\": null,\n              \"fecha_formateada\": null\n            },\n            \"plan\": {\n              \"id\": 0,\n              \"nombre\": null,\n              \"abreviatura\": null\n            }\n          },\n          \"profesor\": {\n            \"id\": 117,\n            \"nombre\": \"Nallely Mejía Torres\",\n            \"apellido_paterno\": null,\n            \"apellido_materno\": null,\n            \"plantel\": {\n              \"id\": 0,\n              \"nombre\": null,\n              \"abreviatura\": null\n            }\n          },\n          \"profesor_cotitular\": null,\n          \"aula\": {\n            \"id\": 134,\n            \"nombre\": \"A1\"\n          },\n          \"periodo\": null\n        },\n        \"plan_estudios\": {\n          \"id\": 5,\n          \"nombre\": \"SEC\",\n          \"version\": \"SEC271\",\n          \"rvoe\": null,\n          \"cct\": null,\n          \"programa_DGP\": null,\n          \"institucion_DGP\": null\n        }\n      },\n      \"fecha\": null,\n      \"criterio_evaluacion\": null\n    }\n  ],\n  \"resultado\": {\n    \"exito\": true,\n    \"mensaje\": \"La operación se terminó correctamente\",\n    \"detalle\": null\n  },\n  \"meta\": {\n    \"paginacion\": {\n      \"total_resultados\": 35,\n      \"total_paginas\": 35,\n      \"pagina_actual\": 1,\n      \"filas_por_pagina\": 1,\n      \"primera_pagina\": \"/v3/schoolcontrol/scores?pageNumber=1&rowsPerPage=1\",\n      \"pagina_anterior\": null,\n      \"siguiente_pagina\": \"/v3/schoolcontrol/scores?pageNumber=2&rowsPerPage=1\",\n      \"ultima_pagina\": \"/v3/schoolcontrol/scores?pageNumber=35&rowsPerPage=1\"\n    }\n  }\n}"
                  },
                  "Sin resultados": {
                    "value": "{\n  \"informacion\": null,\n  \"resultado\": {\n    \"exito\": false,\n    \"mensaje\": \"No se encontraron calificaciones que coincidan con tus filtros.\",\n    \"detalle\": null\n  }\n}"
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
                              "calificacion": {
                                "type": "string",
                                "example": "5.000"
                              },
                              "calificacion_letra": {},
                              "estatus": {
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
                              "observaciones": {},
                              "evaluacion": {
                                "type": "object",
                                "properties": {
                                  "id": {
                                    "type": "integer",
                                    "example": 4,
                                    "default": 0
                                  },
                                  "nombre": {
                                    "type": "string",
                                    "example": "Calificación final"
                                  },
                                  "abreviatura": {
                                    "type": "string",
                                    "example": "CF"
                                  },
                                  "es_obligatoria": {
                                    "type": "integer",
                                    "example": 1,
                                    "default": 0
                                  },
                                  "orden": {
                                    "type": "integer",
                                    "example": 4,
                                    "default": 0
                                  },
                                  "es_extraoordinaria": {
                                    "type": "boolean",
                                    "example": false,
                                    "default": true
                                  },
                                  "es_promedio": {
                                    "type": "boolean",
                                    "example": true,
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
                                    "example": 2170,
                                    "default": 0
                                  },
                                  "inscripcion_administrativa_id": {
                                    "type": "integer",
                                    "example": 609,
                                    "default": 0
                                  },
                                  "fecha": {
                                    "type": "string",
                                    "example": "2022-06-24"
                                  },
                                  "grupo_configurado": {
                                    "type": "object",
                                    "properties": {
                                      "id": {
                                        "type": "integer",
                                        "example": 1081,
                                        "default": 0
                                      },
                                      "grupo": {
                                        "type": "object",
                                        "properties": {
                                          "id": {
                                            "type": "integer",
                                            "example": 490,
                                            "default": 0
                                          },
                                          "nombre": {
                                            "type": "string",
                                            "example": "1A"
                                          },
                                          "grado": {
                                            "type": "object",
                                            "properties": {
                                              "id": {
                                                "type": "integer",
                                                "example": 1,
                                                "default": 0
                                              },
                                              "nombre": {
                                                "type": "string",
                                                "example": "Primer"
                                              },
                                              "abreviatura": {
                                                "type": "string",
                                                "example": "1°"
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
                                            "example": 330,
                                            "default": 0
                                          },
                                          "nombre": {
                                            "type": "string",
                                            "example": "Artes"
                                          },
                                          "clave": {
                                            "type": "string",
                                            "example": "1SE12"
                                          },
                                          "es_obligatoria": {
                                            "type": "boolean",
                                            "example": true,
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
                                            "example": 5,
                                            "default": 0
                                          },
                                          "nombre": {
                                            "type": "string",
                                            "example": "SEC"
                                          },
                                          "version": {
                                            "type": "string",
                                            "example": "SEC271"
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
                                            "example": 117,
                                            "default": 0
                                          },
                                          "nombre": {
                                            "type": "string",
                                            "example": "Nallely Mejía Torres"
                                          },
                                          "apellido_paterno": {},
                                          "apellido_materno": {},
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
                                            "example": 134,
                                            "default": 0
                                          },
                                          "nombre": {
                                            "type": "string",
                                            "example": "A1"
                                          }
                                        }
                                      },
                                      "periodo": {}
                                    }
                                  },
                                  "plan_estudios": {
                                    "type": "object",
                                    "properties": {
                                      "id": {
                                        "type": "integer",
                                        "example": 5,
                                        "default": 0
                                      },
                                      "nombre": {
                                        "type": "string",
                                        "example": "SEC"
                                      },
                                      "version": {
                                        "type": "string",
                                        "example": "SEC271"
                                      },
                                      "rvoe": {},
                                      "cct": {},
                                      "programa_DGP": {},
                                      "institucion_DGP": {}
                                    }
                                  }
                                }
                              },
                              "fecha": {},
                              "criterio_evaluacion": {}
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
                        "meta": {
                          "type": "object",
                          "properties": {
                            "paginacion": {
                              "type": "object",
                              "properties": {
                                "total_resultados": {
                                  "type": "integer",
                                  "example": 35,
                                  "default": 0
                                },
                                "total_paginas": {
                                  "type": "integer",
                                  "example": 35,
                                  "default": 0
                                },
                                "pagina_actual": {
                                  "type": "integer",
                                  "example": 1,
                                  "default": 0
                                },
                                "filas_por_pagina": {
                                  "type": "integer",
                                  "example": 1,
                                  "default": 0
                                },
                                "primera_pagina": {
                                  "type": "string",
                                  "example": "/v3/schoolcontrol/scores?pageNumber=1&rowsPerPage=1"
                                },
                                "pagina_anterior": {},
                                "siguiente_pagina": {
                                  "type": "string",
                                  "example": "/v3/schoolcontrol/scores?pageNumber=2&rowsPerPage=1"
                                },
                                "ultima_pagina": {
                                  "type": "string",
                                  "example": "/v3/schoolcontrol/scores?pageNumber=35&rowsPerPage=1"
                                }
                              }
                            }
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
                              "example": "No se encontraron calificaciones que coincidan con tus filtros."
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
  "_id": "62cc652af4a8ba02efae1899:62cda9c69cf1e7002f0b4ae6"
}
```
