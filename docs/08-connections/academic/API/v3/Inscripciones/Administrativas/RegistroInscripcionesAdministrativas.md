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
    "/schoolcontrol/enrollment": {
      "post": {
        "summary": "Registro",
        "description": "",
        "operationId": "inscripcion-administrativa-registro",
        "requestBody": {
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "required": [
                  "alumno_id",
                  "plantel_id",
                  "oferta_educativa_id",
                  "plan_estudios_id",
                  "periodo_id",
                  "turno_id"
                ],
                "properties": {
                  "alumno_id": {
                    "type": "integer",
                    "description": "ID del alumno",
                    "format": "int32"
                  },
                  "folio": {
                    "type": "string",
                    "description": "Folio personalizado de la inscripción"
                  },
                  "plantel_id": {
                    "type": "integer",
                    "description": "ID del plantel al que se registra el alumno .",
                    "format": "int32"
                  },
                  "oferta_educativa_id": {
                    "type": "integer",
                    "description": "ID de la oferta educativa a la que se inscribe el alumno.",
                    "format": "int32"
                  },
                  "plan_estudios_id": {
                    "type": "integer",
                    "description": "ID del plan de estudios.",
                    "format": "int32"
                  },
                  "periodo_id": {
                    "type": "integer",
                    "description": "ID del periodo al que se inscribe el alumno.",
                    "format": "int32"
                  },
                  "turno_id": {
                    "type": "integer",
                    "description": "ID del turno al que se inscribe el alumno.",
                    "format": "int32"
                  },
                  "grado": {
                    "type": "integer",
                    "description": "Grado al que se inscribe el alumno, si no se especifica se registra 1 por defecto.",
                    "default": 1,
                    "format": "int32"
                  },
                  "estatus_id": {
                    "type": "integer",
                    "description": "Estatus de la inscripción",
                    "default": 5,
                    "format": "int32"
                  },
                  "fecha_inscripcion": {
                    "type": "string",
                    "description": "Fecha de la inscripción",
                    "format": "date"
                  },
                  "plan_pago": {
                    "type": "array",
                    "description": "Datos del plan de pago a asignar, al asignar una inscripción administrativa",
                    "items": {
                      "properties": {
                        "plan_pagos_id": {
                          "type": "integer",
                          "description": "ID del plan de pago a asignar, si no se cuenta con el, manda null",
                          "default": null,
                          "format": "int32"
                        }
                      },
                      "type": "object"
                    }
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
                    "value": "{\n  \"informacion\": {\n    \"id\": 10740,\n    \"folio\": \"\",\n    \"alumno\": {\n      \"id\": 3,\n      \"matricula\": \"ALU0003\",\n      \"matricula_secundaria\": null,\n      \"nombre\": \"Leova\",\n      \"apellido_paterno\": \"Buzila\",\n      \"apellido_materno\": \"Gorostiza\"\n    },\n    \"plantel\": {\n      \"id\": 2,\n      \"nombre\": \"CIUDAD DE MÉXICO\",\n      \"abreviatura\": \"CDMX\"\n    },\n    \"periodo\": {\n      \"id\": 24,\n      \"nombre\": \"PF Ciclo 23-24\",\n      \"abreviatura\": \"Ago 23-Jul 24\",\n      \"abreviatura_corta\": \"1\",\n      \"fecha_inicio\": \"2023-08-14\",\n      \"fecha_fin\": \"2024-07-19\",\n      \"plan\": {\n        \"id\": 4,\n        \"nombre\": \"Anual\",\n        \"abreviatura\": \"(Anual)\",\n        \"unidad\": null,\n        \"meses\": 0\n      },\n      \"numero_ciclo\": null,\n      \"fecha_administrativa_inicial\": null,\n      \"fecha_administrativa_final\": null,\n      \"fecha_limite_inscripcion\": null,\n      \"fecha_limite_baja\": null,\n      \"fecha_limite_baja_asignatura\": null\n    },\n    \"oferta_educativa\": {\n      \"id\": 6,\n      \"nombre\": \"PRIMARIA\",\n      \"abreviatura\": \"PRIM\",\n      \"plan_estudios\": {\n        \"id\": 4,\n        \"nombre\": \"PRIM\",\n        \"oferta\": null,\n        \"version\": \"PRIM234\",\n        \"clave_registro\": null,\n        \"modalidad\": null,\n        \"duracion\": 0,\n        \"plan\": null,\n        \"grados_maximos_saltos\": 0,\n        \"rvoe\": {\n          \"clave\": null,\n          \"fecha\": null,\n          \"fecha_formateada\": null\n        },\n        \"programa_DGP\": \"\",\n        \"institucion_DGP\": \"\",\n        \"creditos_totales\": 0.0,\n        \"creditos_minimos_grado\": 0.0,\n        \"creditos_maximos_grado\": 0.0,\n        \"asignaturas_obligatorias\": 0,\n        \"asignaturas_optativas\": 0,\n        \"esquema_evaluacion\": null,\n        \"incorporacion\": null,\n        \"evaluacion_por_periodo\": null,\n        \"autorizacion_reconocimiento_oficial\": null,\n        \"criterio_evaluacion\": null,\n        \"cct\": null\n      }\n    },\n    \"estatus\": {\n      \"id\": 6,\n      \"nombre\": \"Reinscrito\",\n      \"abreviatura\": \"ACT\",\n      \"es_activo\": true,\n      \"considerar_administrativamente\": true,\n      \"considerar_academicamente\": true,\n      \"es_baja\": false,\n      \"fecha\": \"2023-01-01\",\n      \"observaciones\": null,\n      \"responsable\": {\n        \"id\": 0,\n        \"nombre\": \"Usuario\",\n        \"apellido_paterno\": \"Proceso de importación\",\n        \"apellido_materno\": \"o automatización de pagos\",\n        \"nombramiento\": null,\n        \"plantel\": {\n          \"id\": 0,\n          \"nombre\": null,\n          \"abreviatura\": null\n        }\n      },\n      \"motivo_baja\": null\n    },\n    \"grado\": {\n      \"id\": 5,\n      \"nombre\": null,\n      \"abreviatura\": null\n    },\n    \"turno\": {\n      \"id\": 1,\n      \"nombre\": \"Matutino\",\n      \"abreviatura\": null\n    },\n    \"grupo_administrativo\": null,\n      \"fecha_inscripcion\": \"2023-01-01\",  \n\t  \"plan_pagos\": {\n      \"tipo_mensaje\": null,\n      \"mensaje\": null,\n      \"venta_folios\": null\n    },\n    \"observaciones\": null\n  },\n  \"resultado\": {\n    \"exito\": true,\n    \"mensaje\": \"La operación se terminó correctamente\",\n    \"detalle\": null\n  }\n}"
                  }
                },
                "schema": {
                  "type": "object",
                  "properties": {
                    "informacion": {
                      "type": "object",
                      "properties": {
                        "id": {
                          "type": "integer",
                          "example": 10740,
                          "default": 0
                        },
                        "folio": {
                          "type": "string",
                          "example": ""
                        },
                        "alumno": {
                          "type": "object",
                          "properties": {
                            "id": {
                              "type": "integer",
                              "example": 3,
                              "default": 0
                            },
                            "matricula": {
                              "type": "string",
                              "example": "ALU0003"
                            },
                            "matricula_secundaria": {},
                            "nombre": {
                              "type": "string",
                              "example": "Leova"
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
                              "example": 24,
                              "default": 0
                            },
                            "nombre": {
                              "type": "string",
                              "example": "PF Ciclo 23-24"
                            },
                            "abreviatura": {
                              "type": "string",
                              "example": "Ago 23-Jul 24"
                            },
                            "abreviatura_corta": {
                              "type": "string",
                              "example": "1"
                            },
                            "fecha_inicio": {
                              "type": "string",
                              "example": "2023-08-14"
                            },
                            "fecha_fin": {
                              "type": "string",
                              "example": "2024-07-19"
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
                                "unidad": {},
                                "meses": {
                                  "type": "integer",
                                  "example": 0,
                                  "default": 0
                                }
                              }
                            },
                            "numero_ciclo": {},
                            "fecha_administrativa_inicial": {},
                            "fecha_administrativa_final": {},
                            "fecha_limite_inscripcion": {},
                            "fecha_limite_baja": {},
                            "fecha_limite_baja_asignatura": {}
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
                                "oferta": {},
                                "version": {
                                  "type": "string",
                                  "example": "PRIM234"
                                },
                                "clave_registro": {},
                                "modalidad": {},
                                "duracion": {
                                  "type": "integer",
                                  "example": 0,
                                  "default": 0
                                },
                                "plan": {},
                                "grados_maximos_saltos": {
                                  "type": "integer",
                                  "example": 0,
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
                                "programa_DGP": {
                                  "type": "string",
                                  "example": ""
                                },
                                "institucion_DGP": {
                                  "type": "string",
                                  "example": ""
                                },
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
                                "incorporacion": {},
                                "evaluacion_por_periodo": {},
                                "autorizacion_reconocimiento_oficial": {},
                                "criterio_evaluacion": {},
                                "cct": {}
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
                              "example": "2023-01-01"
                            },
                            "observaciones": {},
                            "responsable": {
                              "type": "object",
                              "properties": {
                                "id": {
                                  "type": "integer",
                                  "example": 0,
                                  "default": 0
                                },
                                "nombre": {
                                  "type": "string",
                                  "example": "Usuario"
                                },
                                "apellido_paterno": {
                                  "type": "string",
                                  "example": "Proceso de importación"
                                },
                                "apellido_materno": {
                                  "type": "string",
                                  "example": "o automatización de pagos"
                                },
                                "nombramiento": {},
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
                              "example": 5,
                              "default": 0
                            },
                            "nombre": {},
                            "abreviatura": {}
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
                          "example": "2023-01-01"
                        },
                        "plan_pagos": {
                          "type": "object",
                          "properties": {
                            "tipo_mensaje": {},
                            "mensaje": {},
                            "venta_folios": {}
                          }
                        },
                        "observaciones": {}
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
  "_id": "62cc652af4a8ba02efae1899:6449e3a1766c62006ceee5a9"
}
```
