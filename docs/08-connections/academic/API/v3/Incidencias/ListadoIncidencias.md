# Listado

Devuelve una lista de las incidencias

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
    "/schoolcontrol/incidents": {
      "get": {
        "summary": "Listado",
        "description": "Devuelve una lista de las incidencias",
        "operationId": "control-escolar-incidencias-listado",
        "parameters": [
          {
            "name": "campusId",
            "in": "query",
            "description": "Lista de ID de los planteles en los que se quiere consulta las incidencias.",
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
            "description": "Lista de ID de las ofertas en las que se quiere consulta las incidencias.",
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
            "description": "Lista de ID de los periodos en los que se quiere consultar las incidencias.",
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
            "description": "Lista de ID de los grados en los que se quiere consultar las incidencias.",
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
            "name": "dateStart",
            "in": "query",
            "description": "Indica la fecha de inicio del intervalo de tiempo en el que se quiere consultar las incidencias.",
            "schema": {
              "type": "string",
              "format": "date",
              "default": "1950/01/01"
            }
          },
          {
            "name": "dateEnd",
            "in": "query",
            "description": "Indica la fecha de fin del intervalo de tiempo en el que se desea consultar las incidencias.",
            "schema": {
              "type": "string",
              "format": "date",
              "default": "2050/01/01"
            }
          },
          {
            "name": "incidentTypeId",
            "in": "query",
            "description": "Lista de ID de los tipos de incidencias que se desea consultar",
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
            "name": "active",
            "in": "query",
            "description": "Indica si se quieren mostrar las incidencias vigentes, si es 1 se obtienen tanto las que están vigentes como las que no, si es 2 únicamente se muestran las vigentes y si es 3 únicamente las que no están vigentes.",
            "schema": {
              "type": "integer",
              "format": "int32",
              "default": 1
            }
          },
          {
            "name": "groupsId",
            "in": "query",
            "description": "Lista de ID de los grupos en los que se desea consultar las incidencias",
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
            "name": "studentId",
            "in": "query",
            "description": "Indica el ID del alumno del que se quieren consultar las incidencias.",
            "schema": {
              "type": "integer",
              "format": "int64",
              "default": null
            }
          },
          {
            "name": "administrativeRegistration",
            "in": "query",
            "description": "Indica el ID de la inscripción administrativa de la que se desea consultar sus incidencias.",
            "schema": {
              "type": "integer",
              "format": "int64",
              "default": null
            }
          },
          {
            "name": "pageNumber",
            "in": "query",
            "description": "Indica el número de página de los resultados que se desea mostrar, si no se indica algún numero de página siempre mostrara los resultados de la primera.",
            "schema": {
              "type": "integer",
              "format": "int32",
              "default": 1
            }
          },
          {
            "name": "totalRowsPerPage",
            "in": "query",
            "description": "Indica la cantidad de resultados a mostrar por página de resultados.",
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
                    "value": "{\n  \"informacion\": [\n    {\n      \"id\": 5,\n      \"inscripcion_administrativa\": {\n        \"id\": 501,\n        \"folio\": null,\n        \"alumno\": null,\n        \"plantel\": {\n          \"id\": 1,\n          \"nombre\": \"METEPEC\",\n          \"abreviatura\": \"MET\"\n        },\n        \"periodo\": {\n          \"id\": 16,\n          \"nombre\": \"Jul 21-Dic-21\",\n          \"abreviatura\": \"Jul 21-Dic 21\",\n          \"abreviatura_corta\": \"SEM\",\n          \"fecha_inicio\": null,\n          \"fecha_fin\": null,\n          \"plan\": null\n        },\n        \"oferta_educativa\": {\n          \"id\": 1,\n          \"nombre\": \"LICENCIATURA EN ADMINISTRACIÓN\",\n          \"abreviatura\": \"LAM\",\n          \"plan_estudios\": null\n        },\n        \"estatus\": {\n          \"id\": 0,\n          \"nombre\": null,\n          \"abreviatura\": null,\n          \"es_activo\": false,\n          \"considerar_administrativamente\": false,\n          \"considerar_academicamente\": false,\n          \"es_baja\": false,\n          \"fecha\": null,\n          \"observaciones\": null,\n          \"responsable\": {\n            \"id\": 0,\n            \"nombre\": null,\n            \"apellido_paterno\": null,\n            \"apellido_materno\": null,\n            \"plantel\": {\n              \"id\": 0,\n              \"nombre\": null,\n              \"abreviatura\": null\n            }\n          },\n          \"motivo_baja\": null\n        },\n        \"grado\": null,\n        \"turno\": {\n          \"id\": 0,\n          \"nombre\": null,\n          \"abreviatura\": null\n        },\n        \"grupo_administrativo\": null,\n        \"fecha_inscripcion\": null,\n        \"observaciones\": null\n      },\n      \"inscripcion_academica\": {\n        \"id\": 0,\n        \"inscripcion_administrativa_id\": 0,\n        \"fecha\": null,\n        \"grupo_configurado\": {\n          \"id\": 977,\n          \"grupo\": {\n            \"id\": 487,\n            \"nombre\": \"501\",\n            \"grado\": {\n              \"id\": 5,\n              \"nombre\": null,\n              \"abreviatura\": null\n            }\n          },\n          \"asignatura\": {\n            \"id\": 27,\n            \"nombre\": \"Administración de compras e inventarios\",\n            \"clave\": \"50527\",\n            \"es_obligatoria\": false,\n            \"clasificacion\": null\n          },\n          \"plan_estudios\": {\n            \"id\": 0,\n            \"nombre\": null,\n            \"version\": null,\n            \"rvoe\": {\n              \"clave\": null,\n              \"fecha\": null,\n              \"fecha_formateada\": null\n            },\n            \"plan\": {\n              \"id\": 0,\n              \"nombre\": null,\n              \"abreviatura\": null\n            }\n          },\n          \"profesor\": {\n            \"id\": 116,\n            \"nombre\": \"Rene\",\n            \"apellido_paterno\": \"Pacheco\",\n            \"apellido_materno\": \"Robio\",\n            \"plantel\": {\n              \"id\": 0,\n              \"nombre\": null,\n              \"abreviatura\": null\n            }\n          },\n          \"profesor_cotitular\": null,\n          \"aula\": {\n            \"id\": 0,\n            \"nombre\": null\n          },\n          \"periodo\": null\n        },\n        \"plan_estudios\": {\n          \"id\": 0,\n          \"nombre\": null,\n          \"version\": null,\n          \"rvoe\": null,\n          \"cct\": null,\n          \"programa_DGP\": null,\n          \"institucion_DGP\": null\n        }\n      },\n      \"tipo\": {\n        \"id\": 5,\n        \"nombre\": \"Copió en examen\"\n      },\n      \"detalles\": null,\n      \"fecha\": \"2021-08-10\",\n      \"penalizacion\": {\n        \"id\": 1,\n        \"nombre\": \"Ninguna\",\n        \"abreviatura\": \"--\"\n      },\n      \"suspension\": {\n        \"esDiaCompleto\": false,\n        \"fechaInicio\": null,\n        \"fechaFin\": null\n      },\n      \"registro\": {\n        \"responsableOperacion\": {\n          \"id\": 1,\n          \"nombre\": null,\n          \"apellido_paterno\": null,\n          \"apellido_materno\": null,\n          \"plantel\": {\n            \"id\": 0,\n            \"nombre\": null,\n            \"abreviatura\": null\n          }\n        },\n        \"fecha\": \"2021-08-11\"\n      },\n      \"cancelacion\": {\n        \"responsableOperacion\": {\n          \"id\": 0,\n          \"nombre\": null,\n          \"apellido_paterno\": null,\n          \"apellido_materno\": null,\n          \"plantel\": {\n            \"id\": 0,\n            \"nombre\": null,\n            \"abreviatura\": null\n          }\n        },\n        \"fecha\": null,\n        \"motivo\": null\n      }\n    }\n  ],\n  \"resultado\": {\n    \"exito\": true,\n    \"mensaje\": \"La operación se terminó correctamente\",\n    \"detalle\": null\n  },\n  \"meta\": {\n    \"paginacion\": {\n      \"total_resultados\": 5,\n      \"total_paginas\": 5,\n      \"pagina_actual\": 1,\n      \"filas_por_pagina\": 1,\n      \"primera_pagina\": \"/v3/schoolcontrol/incidents?pageNumber=1&rowsPerPage=1\",\n      \"pagina_anterior\": null,\n      \"siguiente_pagina\": \"/v3/schoolcontrol/incidents?pageNumber=2&rowsPerPage=1\",\n      \"ultima_pagina\": \"/v3/schoolcontrol/incidents?pageNumber=5&rowsPerPage=1\"\n    }\n  }\n}"
                  },
                  "Sin resultados": {
                    "value": "{\n  \"informacion\": null,\n  \"resultado\": {\n    \"exito\": false,\n    \"mensaje\": \"No se encontraron incidencias que coincidan con tus filtros.\",\n    \"detalle\": null\n  }\n}"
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
                                "example": 5,
                                "default": 0
                              },
                              "inscripcion_administrativa": {
                                "type": "object",
                                "properties": {
                                  "id": {
                                    "type": "integer",
                                    "example": 501,
                                    "default": 0
                                  },
                                  "folio": {},
                                  "alumno": {},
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
                                        "example": "METEPEC"
                                      },
                                      "abreviatura": {
                                        "type": "string",
                                        "example": "MET"
                                      }
                                    }
                                  },
                                  "periodo": {
                                    "type": "object",
                                    "properties": {
                                      "id": {
                                        "type": "integer",
                                        "example": 16,
                                        "default": 0
                                      },
                                      "nombre": {
                                        "type": "string",
                                        "example": "Jul 21-Dic-21"
                                      },
                                      "abreviatura": {
                                        "type": "string",
                                        "example": "Jul 21-Dic 21"
                                      },
                                      "abreviatura_corta": {
                                        "type": "string",
                                        "example": "SEM"
                                      },
                                      "fecha_inicio": {},
                                      "fecha_fin": {},
                                      "plan": {}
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
                                      },
                                      "plan_estudios": {}
                                    }
                                  },
                                  "estatus": {
                                    "type": "object",
                                    "properties": {
                                      "id": {
                                        "type": "integer",
                                        "example": 0,
                                        "default": 0
                                      },
                                      "nombre": {},
                                      "abreviatura": {},
                                      "es_activo": {
                                        "type": "boolean",
                                        "example": false,
                                        "default": true
                                      },
                                      "considerar_administrativamente": {
                                        "type": "boolean",
                                        "example": false,
                                        "default": true
                                      },
                                      "considerar_academicamente": {
                                        "type": "boolean",
                                        "example": false,
                                        "default": true
                                      },
                                      "es_baja": {
                                        "type": "boolean",
                                        "example": false,
                                        "default": true
                                      },
                                      "fecha": {},
                                      "observaciones": {},
                                      "responsable": {
                                        "type": "object",
                                        "properties": {
                                          "id": {
                                            "type": "integer",
                                            "example": 0,
                                            "default": 0
                                          },
                                          "nombre": {},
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
                                      "motivo_baja": {}
                                    }
                                  },
                                  "grado": {},
                                  "turno": {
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
                                  "grupo_administrativo": {},
                                  "fecha_inscripcion": {},
                                  "observaciones": {}
                                }
                              },
                              "inscripcion_academica": {
                                "type": "object",
                                "properties": {
                                  "id": {
                                    "type": "integer",
                                    "example": 0,
                                    "default": 0
                                  },
                                  "inscripcion_administrativa_id": {
                                    "type": "integer",
                                    "example": 0,
                                    "default": 0
                                  },
                                  "fecha": {},
                                  "grupo_configurado": {
                                    "type": "object",
                                    "properties": {
                                      "id": {
                                        "type": "integer",
                                        "example": 977,
                                        "default": 0
                                      },
                                      "grupo": {
                                        "type": "object",
                                        "properties": {
                                          "id": {
                                            "type": "integer",
                                            "example": 487,
                                            "default": 0
                                          },
                                          "nombre": {
                                            "type": "string",
                                            "example": "501"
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
                                          }
                                        }
                                      },
                                      "asignatura": {
                                        "type": "object",
                                        "properties": {
                                          "id": {
                                            "type": "integer",
                                            "example": 27,
                                            "default": 0
                                          },
                                          "nombre": {
                                            "type": "string",
                                            "example": "Administración de compras e inventarios"
                                          },
                                          "clave": {
                                            "type": "string",
                                            "example": "50527"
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
                                            "example": 0,
                                            "default": 0
                                          },
                                          "nombre": {},
                                          "version": {},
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
                                            "example": 0,
                                            "default": 0
                                          },
                                          "nombre": {}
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
                              "tipo": {
                                "type": "object",
                                "properties": {
                                  "id": {
                                    "type": "integer",
                                    "example": 5,
                                    "default": 0
                                  },
                                  "nombre": {
                                    "type": "string",
                                    "example": "Copió en examen"
                                  }
                                }
                              },
                              "detalles": {},
                              "fecha": {
                                "type": "string",
                                "example": "2021-08-10"
                              },
                              "penalizacion": {
                                "type": "object",
                                "properties": {
                                  "id": {
                                    "type": "integer",
                                    "example": 1,
                                    "default": 0
                                  },
                                  "nombre": {
                                    "type": "string",
                                    "example": "Ninguna"
                                  },
                                  "abreviatura": {
                                    "type": "string",
                                    "example": "--"
                                  }
                                }
                              },
                              "suspension": {
                                "type": "object",
                                "properties": {
                                  "esDiaCompleto": {
                                    "type": "boolean",
                                    "example": false,
                                    "default": true
                                  },
                                  "fechaInicio": {},
                                  "fechaFin": {}
                                }
                              },
                              "registro": {
                                "type": "object",
                                "properties": {
                                  "responsableOperacion": {
                                    "type": "object",
                                    "properties": {
                                      "id": {
                                        "type": "integer",
                                        "example": 1,
                                        "default": 0
                                      },
                                      "nombre": {},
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
                                  "fecha": {
                                    "type": "string",
                                    "example": "2021-08-11"
                                  }
                                }
                              },
                              "cancelacion": {
                                "type": "object",
                                "properties": {
                                  "responsableOperacion": {
                                    "type": "object",
                                    "properties": {
                                      "id": {
                                        "type": "integer",
                                        "example": 0,
                                        "default": 0
                                      },
                                      "nombre": {},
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
                                  "fecha": {},
                                  "motivo": {}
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
                        },
                        "meta": {
                          "type": "object",
                          "properties": {
                            "paginacion": {
                              "type": "object",
                              "properties": {
                                "total_resultados": {
                                  "type": "integer",
                                  "example": 5,
                                  "default": 0
                                },
                                "total_paginas": {
                                  "type": "integer",
                                  "example": 5,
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
                                  "example": "/v3/schoolcontrol/incidents?pageNumber=1&rowsPerPage=1"
                                },
                                "pagina_anterior": {},
                                "siguiente_pagina": {
                                  "type": "string",
                                  "example": "/v3/schoolcontrol/incidents?pageNumber=2&rowsPerPage=1"
                                },
                                "ultima_pagina": {
                                  "type": "string",
                                  "example": "/v3/schoolcontrol/incidents?pageNumber=5&rowsPerPage=1"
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
                              "example": "No se encontraron incidencias que coincidan con tus filtros."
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
  "_id": "62cc652af4a8ba02efae1899:62cdb5baf6ce930091ea6261"
}
```
