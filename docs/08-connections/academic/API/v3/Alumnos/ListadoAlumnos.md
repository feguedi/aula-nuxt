# Listado

Devuelve una lista de alumnos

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
    "/schoolControl/students": {
      "get": {
        "summary": "Listado",
        "description": "Devuelve una lista de alumnos",
        "operationId": "control-escolar-alumnos-listado",
        "parameters": [
          {
            "name": "onlyCurrentStudents",
            "in": "query",
            "description": "Indica si solo se quiere obtener a los alumnos de periodos vigentes. Si este valor es True, el parámetro periodId se omitirá.",
            "schema": {
              "type": "boolean",
              "default": false
            }
          },
          {
            "name": "campusId",
            "in": "query",
            "description": "Lista de ID de los planteles en los que deben estar inscritos los alumnos que se quiere consultar.",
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
            "description": "Lista de ID de las ofertas en las que deben estar inscritos los alumnos que se quiere consultar.",
            "schema": {
              "type": "array",
              "items": {
                "type": "integer",
                "format": "int32"
              }
            }
          },
          {
            "name": "periodId",
            "in": "query",
            "description": "Lista de ID de los periodos en los que deben estar inscritos los alumnos que se quiere consultar.",
            "schema": {
              "type": "array",
              "items": {
                "type": "integer",
                "format": "int32"
              }
            }
          },
          {
            "name": "gradesId",
            "in": "query",
            "description": "Lista de ID de los grados en los que deben estar inscritos los alumnos que se quiere consultar.",
            "schema": {
              "type": "array",
              "items": {
                "type": "integer",
                "format": "int32"
              }
            }
          },
          {
            "name": "pageNumber",
            "in": "query",
            "description": "Indica el número de pagina de los resultados que se desea consultar, si no se indica un valor para este dato siempre se mostrará la primera página.",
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
            "schema": {
              "type": "integer",
              "format": "int32",
              "default": 1
            }
          },
          {
            "name": "registrationTag",
            "in": "query",
            "description": "Matrícula del alumno",
            "schema": {
              "type": "string"
            }
          },
          {
            "name": "name",
            "in": "query",
            "description": "Nombre del alumno",
            "schema": {
              "type": "string"
            }
          },
          {
            "name": "lastname",
            "in": "query",
            "description": "Apellidos del alumno",
            "schema": {
              "type": "string"
            }
          },
          {
            "name": "email",
            "in": "query",
            "description": "Email del alumno",
            "schema": {
              "type": "string"
            }
          },
          {
            "name": "cellphone",
            "in": "query",
            "description": "Teléfono del alumno",
            "schema": {
              "type": "string"
            }
          },
          {
            "name": "curpID",
            "in": "query",
            "description": "CURP del alumno",
            "schema": {
              "type": "string"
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
                    "value": "{\n  \"informacion\": [\n    {\n      \"id\": 243,\n      \"matricula\": \"ALU0243\",\n      \"matricula_secundaria\": null,\n      \"nombre\": \"Cesar\",\n      \"apellido_paterno\": \"Aberkan\",\n      \"apellido_materno\": \"Casanueva\",\n      \"informacion_nacimiento\": {\n        \"fecha\": \"1900-01-01\",\n        \"lugar\": null,\n        \"entidad\": {\n          \"id\": 0,\n          \"nombre\": \"Aguascalientes\",\n          \"abreviatura\": null\n        },\n        \"nacionalidad\": null\n      },\n      \"curp\": \"\",\n      \"genero\": {\n        \"id\": 2,\n        \"nombre\": \"Masculino\"\n      },\n      \"estado_civil\": {\n        \"id\": 1,\n        \"nombre\": \"Soltero\"\n      },\n      \"foto\": \"7da71374_d2c8_4261_9f6c_02f5714beceb.png\",\n      \"informacion_contacto\": {\n        \"telefono_casa\": null,\n        \"telefono_oficina\": null,\n        \"telefono_movil\": null,\n        \"correo_electronico\": \"academic-demosalu0243@bit.lat\"\n      },\n      \"familia\": {\n        \"id\": 243,\n        \"nombre\": \"Aberkan Casanueva\",\n        \"tutor\": {\n          \"id\": 485,\n          \"nombre\": \"Cesar Antonio\",\n          \"apellido_paterno\": \"Reyes\",\n          \"apellido_materno\": \"Angeles\",\n          \"jerarquia\": null,\n          \"contacto_telefono_casa\": null,\n          \"contacto_telefono_oficina\": null,\n          \"contacto_telefono_celular\": null,\n          \"correo\": null,\n          \"ocupacion\": null,\n          \"empresa\": null,\n          \"cargo\": null\n        }\n      },\n      \"fecha_ingreso\": \"2019-05-30\",\n      \"inscripcion_administrativa\": {\n        \"id\": 534,\n        \"folio\": \"148\",\n        \"alumno\": null,\n        \"plantel\": {\n          \"id\": 2,\n          \"nombre\": \"CIUDAD DE MÉXICO\",\n          \"abreviatura\": \"CDMX\"\n        },\n        \"periodo\": {\n          \"id\": 14,\n          \"nombre\": \"Anual 21-22\",\n          \"abreviatura\": \"Ago 21-Jul 22\",\n          \"abreviatura_corta\": \"A1\",\n          \"fecha_inicio\": \"2021-08-01\",\n          \"fecha_fin\": \"2022-07-31\",\n          \"plan\": null\n        },\n        \"oferta_educativa\": {\n          \"id\": 6,\n          \"nombre\": \"PRIMARIA\",\n          \"abreviatura\": \"PRIM\",\n          \"plan_estudios\": null\n        },\n        \"estatus\": {\n          \"id\": 6,\n          \"nombre\": \"Reinscrito\",\n          \"abreviatura\": \"ACT\",\n          \"es_activo\": true,\n          \"considerar_administrativamente\": true,\n          \"considerar_academicamente\": true,\n          \"es_baja\": false,\n          \"fecha\": null,\n          \"observaciones\": null,\n          \"responsable\": {\n            \"id\": 0,\n            \"nombre\": null,\n            \"apellido_paterno\": null,\n            \"apellido_materno\": null,\n            \"plantel\": {\n              \"id\": 0,\n              \"nombre\": null,\n              \"abreviatura\": null\n            }\n          },\n          \"motivo_baja\": null\n        },\n        \"grado\": {\n          \"id\": 1,\n          \"nombre\": null,\n          \"abreviatura\": null\n        },\n        \"turno\": {\n          \"id\": 1,\n          \"nombre\": \"Matutino\",\n          \"abreviatura\": null\n        },\n        \"grupo_administrativo\": null,\n        \"fecha_inscripcion\": \"2022-02-21\",\n        \"observaciones\": null\n      },\n      \"informacion_adicional\": [\n        {\n          \"categoria\": {\n            \"id\": 1,\n            \"nombre\": \"Alumnos\"\n          },\n          \"datos\": [\n            {\n              \"id\": 1,\n              \"nombre\": \"Interese deportivos \",\n              \"valor\": \"\"\n            },\n            {\n              \"id\": 2,\n              \"nombre\": \"Ocupación actual \",\n              \"valor\": \"\"\n            }\n          ]\n        },\n        {\n          \"categoria\": {\n            \"id\": 4,\n            \"nombre\": \"Tipo de empresa \"\n          },\n          \"datos\": [\n            {\n              \"id\": 3,\n              \"nombre\": \"Tipo empresa \",\n              \"valor\": \"\"\n            }\n          ]\n        }\n      ]\n    }\n  ],\n  \"resultado\": {\n    \"exito\": true,\n    \"mensaje\": \"La operación se terminó correctamente\",\n    \"detalle\": null\n  },\n  \"meta\": {\n    \"paginacion\": {\n      \"total_resultados\": 94,\n      \"total_paginas\": 94,\n      \"pagina_actual\": 1,\n      \"filas_por_pagina\": 1,\n      \"primera_pagina\": \"/v3/schoolcontrol/students?pageNumber=1&rowsPerPage=1\",\n      \"pagina_anterior\": null,\n      \"siguiente_pagina\": \"/v3/schoolcontrol/students?pageNumber=2&rowsPerPage=1\",\n      \"ultima_pagina\": \"/v3/schoolcontrol/students?pageNumber=94&rowsPerPage=1\"\n    }\n  }\n}"
                  },
                  "Sin resultados": {
                    "value": "{\n  \"informacion\": null,\n  \"resultado\": {\n    \"exito\": false,\n    \"mensaje\": \"No se encontraron alumnos que coincidan con tus filtros.\",\n    \"detalle\": null\n  }\n}"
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
                                "example": 243,
                                "default": 0
                              },
                              "matricula": {
                                "type": "string",
                                "example": "ALU0243"
                              },
                              "matricula_secundaria": {},
                              "nombre": {
                                "type": "string",
                                "example": "Cesar"
                              },
                              "apellido_paterno": {
                                "type": "string",
                                "example": "Aberkan"
                              },
                              "apellido_materno": {
                                "type": "string",
                                "example": "Casanueva"
                              },
                              "informacion_nacimiento": {
                                "type": "object",
                                "properties": {
                                  "fecha": {
                                    "type": "string",
                                    "example": "1900-01-01"
                                  },
                                  "lugar": {},
                                  "entidad": {
                                    "type": "object",
                                    "properties": {
                                      "id": {
                                        "type": "integer",
                                        "example": 0,
                                        "default": 0
                                      },
                                      "nombre": {
                                        "type": "string",
                                        "example": "Aguascalientes"
                                      },
                                      "abreviatura": {}
                                    }
                                  },
                                  "nacionalidad": {}
                                }
                              },
                              "curp": {
                                "type": "string",
                                "example": ""
                              },
                              "genero": {
                                "type": "object",
                                "properties": {
                                  "id": {
                                    "type": "integer",
                                    "example": 2,
                                    "default": 0
                                  },
                                  "nombre": {
                                    "type": "string",
                                    "example": "Masculino"
                                  }
                                }
                              },
                              "estado_civil": {
                                "type": "object",
                                "properties": {
                                  "id": {
                                    "type": "integer",
                                    "example": 1,
                                    "default": 0
                                  },
                                  "nombre": {
                                    "type": "string",
                                    "example": "Soltero"
                                  }
                                }
                              },
                              "foto": {
                                "type": "string",
                                "example": "7da71374_d2c8_4261_9f6c_02f5714beceb.png"
                              },
                              "informacion_contacto": {
                                "type": "object",
                                "properties": {
                                  "telefono_casa": {},
                                  "telefono_oficina": {},
                                  "telefono_movil": {},
                                  "correo_electronico": {
                                    "type": "string",
                                    "example": "academic-demosalu0243@bit.lat"
                                  }
                                }
                              },
                              "familia": {
                                "type": "object",
                                "properties": {
                                  "id": {
                                    "type": "integer",
                                    "example": 243,
                                    "default": 0
                                  },
                                  "nombre": {
                                    "type": "string",
                                    "example": "Aberkan Casanueva"
                                  },
                                  "tutor": {
                                    "type": "object",
                                    "properties": {
                                      "id": {
                                        "type": "integer",
                                        "example": 485,
                                        "default": 0
                                      },
                                      "nombre": {
                                        "type": "string",
                                        "example": "Cesar Antonio"
                                      },
                                      "apellido_paterno": {
                                        "type": "string",
                                        "example": "Reyes"
                                      },
                                      "apellido_materno": {
                                        "type": "string",
                                        "example": "Angeles"
                                      },
                                      "jerarquia": {},
                                      "contacto_telefono_casa": {},
                                      "contacto_telefono_oficina": {},
                                      "contacto_telefono_celular": {},
                                      "correo": {},
                                      "ocupacion": {},
                                      "empresa": {},
                                      "cargo": {}
                                    }
                                  }
                                }
                              },
                              "fecha_ingreso": {
                                "type": "string",
                                "example": "2019-05-30"
                              },
                              "inscripcion_administrativa": {
                                "type": "object",
                                "properties": {
                                  "id": {
                                    "type": "integer",
                                    "example": 534,
                                    "default": 0
                                  },
                                  "folio": {
                                    "type": "string",
                                    "example": "148"
                                  },
                                  "alumno": {},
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
                                        "example": 14,
                                        "default": 0
                                      },
                                      "nombre": {
                                        "type": "string",
                                        "example": "Anual 21-22"
                                      },
                                      "abreviatura": {
                                        "type": "string",
                                        "example": "Ago 21-Jul 22"
                                      },
                                      "abreviatura_corta": {
                                        "type": "string",
                                        "example": "A1"
                                      },
                                      "fecha_inicio": {
                                        "type": "string",
                                        "example": "2021-08-01"
                                      },
                                      "fecha_fin": {
                                        "type": "string",
                                        "example": "2022-07-31"
                                      },
                                      "plan": {}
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
                                      "plan_estudios": {}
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
                                    "example": "2022-02-21"
                                  },
                                  "observaciones": {}
                                }
                              },
                              "informacion_adicional": {
                                "type": "array",
                                "items": {
                                  "type": "object",
                                  "properties": {
                                    "categoria": {
                                      "type": "object",
                                      "properties": {
                                        "id": {
                                          "type": "integer",
                                          "example": 1,
                                          "default": 0
                                        },
                                        "nombre": {
                                          "type": "string",
                                          "example": "Alumnos"
                                        }
                                      }
                                    },
                                    "datos": {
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
                                            "example": "Interese deportivos "
                                          },
                                          "valor": {
                                            "type": "string",
                                            "example": ""
                                          }
                                        }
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
                                  "example": 94,
                                  "default": 0
                                },
                                "total_paginas": {
                                  "type": "integer",
                                  "example": 94,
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
                                  "example": "/v3/schoolcontrol/students?pageNumber=1&rowsPerPage=1"
                                },
                                "pagina_anterior": {},
                                "siguiente_pagina": {
                                  "type": "string",
                                  "example": "/v3/schoolcontrol/students?pageNumber=2&rowsPerPage=1"
                                },
                                "ultima_pagina": {
                                  "type": "string",
                                  "example": "/v3/schoolcontrol/students?pageNumber=94&rowsPerPage=1"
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
                              "example": "No se encontraron alumnos que coincidan con tus filtros."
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
  "_id": "62cc652af4a8ba02efae1899:62cc657d5eae3c003e4e1578"
}
```
