# Listado

Devuelve una lista de las inscripciones administrativas de un alumno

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
    "/schoolControl/students/{studentId}/enrollments": {
      "get": {
        "summary": "Listado",
        "description": "Devuelve una lista de las inscripciones administrativas de un alumno",
        "operationId": "control-escolar-inscripciones-administrativas-listado",
        "parameters": [
          {
            "name": "studentId",
            "in": "path",
            "description": "Indica el ID del alumno que se desea consultar sus inscripciones administrativas",
            "schema": {
              "type": "integer",
              "format": "int64"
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
                    "value": "{\n  \"informacion\": [\n    {\n      \"id\": 435,\n      \"folio\": \"82\",\n      \"alumno\": {\n        \"id\": 4,\n        \"matricula\": \"ALU0004\",\n        \"matricula_secundaria\": null,\n        \"nombre\": \"Toribio\",\n        \"apellido_paterno\": \"Buzila\",\n        \"apellido_materno\": \"Gorostiza\"\n      },\n      \"plantel\": {\n        \"id\": 2,\n        \"nombre\": \"CIUDAD DE MÉXICO\",\n        \"abreviatura\": \"CDMX\"\n      },\n      \"periodo\": {\n        \"id\": 4,\n        \"nombre\": \"Ago 19 - Jul 20\",\n        \"abreviatura\": \"Ago 19-Jul 20\",\n        \"abreviatura_corta\": \"19\",\n        \"fecha_inicio\": \"2019-08-19\",\n        \"fecha_fin\": \"2020-07-17\",\n        \"plan\": {\n          \"id\": 4,\n          \"nombre\": \"Anual\",\n          \"abreviatura\": \"(Anual)\"\n        }\n      },\n      \"oferta_educativa\": {\n        \"id\": 6,\n        \"nombre\": \"PRIMARIA\",\n        \"abreviatura\": \"PRIM\",\n        \"plan_estudios\": {\n          \"id\": 4,\n          \"nombre\": \"PRIM\",\n          \"version\": \"PRIM234\",\n          \"rvoe\": {\n            \"clave\": null,\n            \"fecha\": null,\n            \"fecha_formateada\": null\n          },\n          \"cct\": null,\n          \"programa_DGP\": \"\",\n          \"institucion_DGP\": \"\"\n        }\n      },\n      \"estatus\": {\n        \"id\": 6,\n        \"nombre\": \"Reinscrito\",\n        \"abreviatura\": \"ACT\",\n        \"es_activo\": true,\n        \"considerar_administrativamente\": true,\n        \"considerar_academicamente\": true,\n        \"es_baja\": false,\n        \"fecha\": \"2019-10-10\",\n        \"observaciones\": null,\n        \"responsable\": {\n          \"id\": 1,\n          \"nombre\": \"BIT\",\n          \"apellido_paterno\": \"Technologies\",\n          \"apellido_materno\": \"Admin\",\n          \"plantel\": {\n            \"id\": 0,\n            \"nombre\": null,\n            \"abreviatura\": null\n          }\n        },\n        \"motivo_baja\": null\n      },\n      \"grado\": {\n        \"id\": 2,\n        \"nombre\": \"Segundo\",\n        \"abreviatura\": \"2°\"\n      },\n      \"turno\": {\n        \"id\": 1,\n        \"nombre\": \"Matutino\",\n        \"abreviatura\": null\n      },\n      \"grupo_administrativo\": null,\n      \"fecha_inscripcion\": \"2019-10-10\",\n      \"observaciones\": \"\"\n    },\n    {\n      \"id\": 465,\n      \"folio\": \"100\",\n      \"alumno\": {\n        \"id\": 4,\n        \"matricula\": \"ALU0004\",\n        \"matricula_secundaria\": null,\n        \"nombre\": \"Toribio\",\n        \"apellido_paterno\": \"Buzila\",\n        \"apellido_materno\": \"Gorostiza\"\n      },\n      \"plantel\": {\n        \"id\": 2,\n        \"nombre\": \"CIUDAD DE MÉXICO\",\n        \"abreviatura\": \"CDMX\"\n      },\n      \"periodo\": {\n        \"id\": 8,\n        \"nombre\": \"agosto20-julio21\",\n        \"abreviatura\": \"Ago 20-Jul 21\",\n        \"abreviatura_corta\": \"Ago\",\n        \"fecha_inicio\": \"2020-08-01\",\n        \"fecha_fin\": \"2021-07-31\",\n        \"plan\": {\n          \"id\": 4,\n          \"nombre\": \"Anual\",\n          \"abreviatura\": \"(Anual)\"\n        }\n      },\n      \"oferta_educativa\": {\n        \"id\": 6,\n        \"nombre\": \"PRIMARIA\",\n        \"abreviatura\": \"PRIM\",\n        \"plan_estudios\": {\n          \"id\": 4,\n          \"nombre\": \"PRIM\",\n          \"version\": \"PRIM234\",\n          \"rvoe\": {\n            \"clave\": null,\n            \"fecha\": null,\n            \"fecha_formateada\": null\n          },\n          \"cct\": null,\n          \"programa_DGP\": \"\",\n          \"institucion_DGP\": \"\"\n        }\n      },\n      \"estatus\": {\n        \"id\": 6,\n        \"nombre\": \"Reinscrito\",\n        \"abreviatura\": \"ACT\",\n        \"es_activo\": true,\n        \"considerar_administrativamente\": true,\n        \"considerar_academicamente\": true,\n        \"es_baja\": false,\n        \"fecha\": \"2020-08-05\",\n        \"observaciones\": \"Inscripciones masivas05/08/2020 04:23:00 p. m.\",\n        \"responsable\": {\n          \"id\": 107,\n          \"nombre\": \"Edgar\",\n          \"apellido_paterno\": \"Arzate\",\n          \"apellido_materno\": \"Díaz\",\n          \"plantel\": {\n            \"id\": 0,\n            \"nombre\": null,\n            \"abreviatura\": null\n          }\n        },\n        \"motivo_baja\": null\n      },\n      \"grado\": {\n        \"id\": 3,\n        \"nombre\": \"Tercero\",\n        \"abreviatura\": \"3°\"\n      },\n      \"turno\": {\n        \"id\": 1,\n        \"nombre\": \"Matutino\",\n        \"abreviatura\": null\n      },\n      \"grupo_administrativo\": {\n        \"id\": 2,\n        \"nombre\": \"A\"\n      },\n      \"fecha_inscripcion\": \"2020-08-05\",\n      \"observaciones\": \"\"\n    },\n    {\n      \"id\": 497,\n      \"folio\": \"125\",\n      \"alumno\": {\n        \"id\": 4,\n        \"matricula\": \"ALU0004\",\n        \"matricula_secundaria\": null,\n        \"nombre\": \"Toribio\",\n        \"apellido_paterno\": \"Buzila\",\n        \"apellido_materno\": \"Gorostiza\"\n      },\n      \"plantel\": {\n        \"id\": 2,\n        \"nombre\": \"CIUDAD DE MÉXICO\",\n        \"abreviatura\": \"CDMX\"\n      },\n      \"periodo\": {\n        \"id\": 14,\n        \"nombre\": \"Anual 21-22\",\n        \"abreviatura\": \"Ago 21-Jul 22\",\n        \"abreviatura_corta\": \"A1\",\n        \"fecha_inicio\": \"2021-08-01\",\n        \"fecha_fin\": \"2022-07-31\",\n        \"plan\": {\n          \"id\": 4,\n          \"nombre\": \"Anual\",\n          \"abreviatura\": \"(Anual)\"\n        }\n      },\n      \"oferta_educativa\": {\n        \"id\": 6,\n        \"nombre\": \"PRIMARIA\",\n        \"abreviatura\": \"PRIM\",\n        \"plan_estudios\": {\n          \"id\": 4,\n          \"nombre\": \"PRIM\",\n          \"version\": \"PRIM234\",\n          \"rvoe\": {\n            \"clave\": null,\n            \"fecha\": null,\n            \"fecha_formateada\": null\n          },\n          \"cct\": null,\n          \"programa_DGP\": \"\",\n          \"institucion_DGP\": \"\"\n        }\n      },\n      \"estatus\": {\n        \"id\": 6,\n        \"nombre\": \"Reinscrito\",\n        \"abreviatura\": \"ACT\",\n        \"es_activo\": true,\n        \"considerar_administrativamente\": true,\n        \"considerar_academicamente\": true,\n        \"es_baja\": false,\n        \"fecha\": \"2021-08-06\",\n        \"observaciones\": \"Inscripciones masivas06/08/2021 10:38:34 a. m. FAvio\",\n        \"responsable\": {\n          \"id\": 1,\n          \"nombre\": \"BIT\",\n          \"apellido_paterno\": \"Technologies\",\n          \"apellido_materno\": \"Admin\",\n          \"plantel\": {\n            \"id\": 0,\n            \"nombre\": null,\n            \"abreviatura\": null\n          }\n        },\n        \"motivo_baja\": null\n      },\n      \"grado\": {\n        \"id\": 4,\n        \"nombre\": \"Cuarto\",\n        \"abreviatura\": \"4°\"\n      },\n      \"turno\": {\n        \"id\": 1,\n        \"nombre\": \"Matutino\",\n        \"abreviatura\": null\n      },\n      \"grupo_administrativo\": null,\n      \"fecha_inscripcion\": \"2021-08-06\",\n      \"observaciones\": \"\"\n    },\n    {\n      \"id\": 4,\n      \"folio\": \"4\",\n      \"alumno\": {\n        \"id\": 4,\n        \"matricula\": \"ALU0004\",\n        \"matricula_secundaria\": null,\n        \"nombre\": \"Toribio\",\n        \"apellido_paterno\": \"Buzila\",\n        \"apellido_materno\": \"Gorostiza\"\n      },\n      \"plantel\": {\n        \"id\": 2,\n        \"nombre\": \"CIUDAD DE MÉXICO\",\n        \"abreviatura\": \"CDMX\"\n      },\n      \"periodo\": {\n        \"id\": 1,\n        \"nombre\": \"Agosto 18 - Julio 19\",\n        \"abreviatura\": \"Ago 18-Jul 19\",\n        \"abreviatura_corta\": \"19\",\n        \"fecha_inicio\": \"2018-08-20\",\n        \"fecha_fin\": \"2019-07-12\",\n        \"plan\": {\n          \"id\": 4,\n          \"nombre\": \"Anual\",\n          \"abreviatura\": \"(Anual)\"\n        }\n      },\n      \"oferta_educativa\": {\n        \"id\": 6,\n        \"nombre\": \"PRIMARIA\",\n        \"abreviatura\": \"PRIM\",\n        \"plan_estudios\": {\n          \"id\": 4,\n          \"nombre\": \"PRIM\",\n          \"version\": \"PRIM234\",\n          \"rvoe\": {\n            \"clave\": null,\n            \"fecha\": null,\n            \"fecha_formateada\": null\n          },\n          \"cct\": null,\n          \"programa_DGP\": \"\",\n          \"institucion_DGP\": \"\"\n        }\n      },\n      \"estatus\": {\n        \"id\": 5,\n        \"nombre\": \"Nuevo Ingreso\",\n        \"abreviatura\": \"NIN\",\n        \"es_activo\": true,\n        \"considerar_administrativamente\": true,\n        \"considerar_academicamente\": true,\n        \"es_baja\": false,\n        \"fecha\": \"2019-05-30\",\n        \"observaciones\": null,\n        \"responsable\": {\n          \"id\": 1,\n          \"nombre\": \"BIT\",\n          \"apellido_paterno\": \"Technologies\",\n          \"apellido_materno\": \"Admin\",\n          \"plantel\": {\n            \"id\": 0,\n            \"nombre\": null,\n            \"abreviatura\": null\n          }\n        },\n        \"motivo_baja\": null\n      },\n      \"grado\": {\n        \"id\": 1,\n        \"nombre\": \"Primer\",\n        \"abreviatura\": \"1°\"\n      },\n      \"turno\": {\n        \"id\": 1,\n        \"nombre\": \"Matutino\",\n        \"abreviatura\": null\n      },\n      \"grupo_administrativo\": null,\n      \"fecha_inscripcion\": \"2019-05-30\",\n      \"observaciones\": null\n    }\n  ],\n  \"resultado\": {\n    \"exito\": true,\n    \"mensaje\": \"La operación se terminó correctamente\",\n    \"detalle\": null\n  }\n}"
                  },
                  "Sin Resultados": {
                    "value": "{\n  \"informacion\": null,\n  \"resultado\": {\n    \"exito\": false,\n    \"mensaje\": \"No se encontraron inscripciones administrativas que coincidan con tus filtros.\",\n    \"detalle\": null\n  }\n}"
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
                                "example": 435,
                                "default": 0
                              },
                              "folio": {
                                "type": "string",
                                "example": "82"
                              },
                              "alumno": {
                                "type": "object",
                                "properties": {
                                  "id": {
                                    "type": "integer",
                                    "example": 4,
                                    "default": 0
                                  },
                                  "matricula": {
                                    "type": "string",
                                    "example": "ALU0004"
                                  },
                                  "matricula_secundaria": {},
                                  "nombre": {
                                    "type": "string",
                                    "example": "Toribio"
                                  },
                                  "apellido_paterno": {
                                    "type": "string",
                                    "example": "Buzila"
                                  },
                                  "apellido_materno": {
                                    "type": "string",
                                    "example": "Gorostiza"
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
                              "periodo": {
                                "type": "object",
                                "properties": {
                                  "id": {
                                    "type": "integer",
                                    "example": 4,
                                    "default": 0
                                  },
                                  "nombre": {
                                    "type": "string",
                                    "example": "Ago 19 - Jul 20"
                                  },
                                  "abreviatura": {
                                    "type": "string",
                                    "example": "Ago 19-Jul 20"
                                  },
                                  "abreviatura_corta": {
                                    "type": "string",
                                    "example": "19"
                                  },
                                  "fecha_inicio": {
                                    "type": "string",
                                    "example": "2019-08-19"
                                  },
                                  "fecha_fin": {
                                    "type": "string",
                                    "example": "2020-07-17"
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
                                      }
                                    }
                                  }
                                }
                              },
                              "oferta_educativa": {
                                "type": "object",
                                "properties": {
                                  "id": {
                                    "type": "integer",
                                    "example": 6,
                                    "default": 0
                                  },
                                  "nombre": {
                                    "type": "string",
                                    "example": "PRIMARIA"
                                  },
                                  "abreviatura": {
                                    "type": "string",
                                    "example": "PRIM"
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
                                      "cct": {},
                                      "programa_DGP": {
                                        "type": "string",
                                        "example": ""
                                      },
                                      "institucion_DGP": {
                                        "type": "string",
                                        "example": ""
                                      }
                                    }
                                  }
                                }
                              },
                              "estatus": {
                                "type": "object",
                                "properties": {
                                  "id": {
                                    "type": "integer",
                                    "example": 6,
                                    "default": 0
                                  },
                                  "nombre": {
                                    "type": "string",
                                    "example": "Reinscrito"
                                  },
                                  "abreviatura": {
                                    "type": "string",
                                    "example": "ACT"
                                  },
                                  "es_activo": {
                                    "type": "boolean",
                                    "example": true,
                                    "default": true
                                  },
                                  "considerar_administrativamente": {
                                    "type": "boolean",
                                    "example": true,
                                    "default": true
                                  },
                                  "considerar_academicamente": {
                                    "type": "boolean",
                                    "example": true,
                                    "default": true
                                  },
                                  "es_baja": {
                                    "type": "boolean",
                                    "example": false,
                                    "default": true
                                  },
                                  "fecha": {
                                    "type": "string",
                                    "example": "2019-10-10"
                                  },
                                  "observaciones": {},
                                  "responsable": {
                                    "type": "object",
                                    "properties": {
                                      "id": {
                                        "type": "integer",
                                        "example": 1,
                                        "default": 0
                                      },
                                      "nombre": {
                                        "type": "string",
                                        "example": "BIT"
                                      },
                                      "apellido_paterno": {
                                        "type": "string",
                                        "example": "Technologies"
                                      },
                                      "apellido_materno": {
                                        "type": "string",
                                        "example": "Admin"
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
                                  "motivo_baja": {}
                                }
                              },
                              "grado": {
                                "type": "object",
                                "properties": {
                                  "id": {
                                    "type": "integer",
                                    "example": 2,
                                    "default": 0
                                  },
                                  "nombre": {
                                    "type": "string",
                                    "example": "Segundo"
                                  },
                                  "abreviatura": {
                                    "type": "string",
                                    "example": "2°"
                                  }
                                }
                              },
                              "turno": {
                                "type": "object",
                                "properties": {
                                  "id": {
                                    "type": "integer",
                                    "example": 1,
                                    "default": 0
                                  },
                                  "nombre": {
                                    "type": "string",
                                    "example": "Matutino"
                                  },
                                  "abreviatura": {}
                                }
                              },
                              "grupo_administrativo": {},
                              "fecha_inscripcion": {
                                "type": "string",
                                "example": "2019-10-10"
                              },
                              "observaciones": {
                                "type": "string",
                                "example": ""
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
                      "title": "Sin Resultados",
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
                              "example": "No se encontraron inscripciones administrativas que coincidan con tus filtros."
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
  "_id": "62cc652af4a8ba02efae1899:62d983f0ab01d00082f5b4c7"
}
```
