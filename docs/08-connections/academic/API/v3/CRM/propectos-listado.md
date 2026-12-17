# Listado

Devuelve una lista de Prospectos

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
    "/crm/prospectus": {
      "get": {
        "summary": "Listado",
        "description": "Devuelve una lista de Prospectos",
        "operationId": "crm-propectos-listado",
        "parameters": [
          {
            "name": "campusId",
            "in": "query",
            "description": "Lista de ID de los planteles en los que se quiere consultar los prospectos",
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
            "description": "Lista de ID de las ofertas en los que se quiere consultar los prospectos.",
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
            "description": "Lista de ID de los periodos en los que se quiere consultar los prospectos.",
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
            "description": "Lista de ID de los grados en los que se quiere consultar los prospectos.",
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
            "name": "rowsPerPage",
            "in": "query",
            "description": "Indica la cantidad de resultados a mostrar por página.",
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
                    "value": "{\n  \"informacion\": [\n    {\n      \"id\": 61,\n      \"clave\": \"\",\n      \"nombre\": \"Mateo\",\n      \"apellido_paterno\": \"Almazan\",\n      \"apellido_materno\": \"Roy\",\n      \"familia\": {\n        \"id\": 382,\n        \"nombre\": \"Nancy\",\n        \"tutor\": {\n          \"id\": 783,\n          \"nombre\": \"Mateo\",\n          \"apellido_paterno\": \"Almazan\",\n          \"apellido_materno\": \"Roy\",\n          \"jerarquia\": \"Mamá\",\n          \"contacto_telefono_casa\": \"\",\n          \"contacto_telefono_oficina\": \"\",\n          \"contacto_telefono_celular\": \"\",\n          \"correo\": \"ali@hotmail.com\",\n          \"ocupacion\": \"\",\n          \"empresa\": \"\",\n          \"cargo\": \"\"\n        }\n      },\n      \"genero\": {\n        \"id\": 2,\n        \"nombre\": \"Masculino\"\n      },\n      \"informacion_nacimiento\": {\n        \"fecha\": \"1995-05-05\",\n        \"lugar\": \"Estado de México\",\n        \"entidad\": {\n          \"id\": 15,\n          \"nombre\": \"Estado de México\",\n          \"abreviatura\": null\n        },\n        \"nacionalidad\": null\n      },\n      \"estado_civil\": {\n        \"id\": 1,\n        \"nombre\": \"Soltero\"\n      },\n      \"ocupacion\": null,\n      \"informacion_contacto\": {\n        \"telefono_casa\": null,\n        \"telefono_oficina\": null,\n        \"telefono_movil\": null,\n        \"correo_electronico\": \"mateo@hotmail.com\"\n      },\n      \"curp\": \"AARM950505HMCLYT04\",\n      \"campania\": {\n        \"id\": 8,\n        \"nombre\": \"Campaña 2021\"\n      },\n      \"etapa\": {\n        \"id\": 1,\n        \"nombre\": \"Prospecto\"\n      },\n      \"estatus_escolar\": {\n        \"id\": 1,\n        \"nombre\": \"Prospecto\"\n      },\n      \"plantel_registro\": {\n        \"id\": 1,\n        \"nombre\": \"METEPEC\",\n        \"abreviatura\": \"MET\"\n      },\n      \"antecedente_escolar\": null,\n      \"observaciones\": null,\n      \"agente_responsable\": {\n        \"id\": 1,\n        \"nombre\": \"BIT Technologies Admin\",\n        \"apellido_paterno\": null,\n        \"apellido_materno\": null,\n        \"plantel\": {\n          \"id\": 1,\n          \"nombre\": \"METEPEC\",\n          \"abreviatura\": \"MET\"\n        }\n      },\n      \"fecha_registro_prospecto\": \"2021-11-18\",\n      \"fecha_registro_aspirante\": null,\n      \"fecha_registro_admitido\": null,\n      \"fecha_modificacion\": \"2021-12-07T13:58:50\",\n      \"proceso_cancelado\": null,\n      \"revisado\": false,\n      \"fecha_revision\": null,\n      \"interes\": {\n        \"id\": 44,\n        \"estatusEscolar\": {\n          \"id\": 1,\n          \"nombre\": \"Prospecto\"\n        },\n        \"plantel\": {\n          \"id\": 1,\n          \"nombre\": \"METEPEC\",\n          \"abreviatura\": \"MET\"\n        },\n        \"ofertaEducativa\": {\n          \"id\": 1,\n          \"nombre\": \"LICENCIATURA EN ADMINISTRACIÓN\",\n          \"abreviatura\": \"LAM\"\n        },\n        \"periodo\": {\n          \"id\": 16,\n          \"nombre\": \"Jul 21-Dic-21\",\n          \"abreviatura\": \"Jul 21-Dic 21\",\n          \"abreviatura_corta\": \"SEM\",\n          \"fecha_inicio\": null,\n          \"fecha_fin\": null,\n          \"plan\": null\n        },\n        \"turno\": null,\n        \"grado\": {\n          \"id\": 1,\n          \"nombre\": null,\n          \"abreviatura\": null\n        },\n        \"fechaInteres\": \"2021-11-18T19:51:00\",\n        \"fechaInscripcionInteres\": null\n      },\n      \"alumno_relacionado\": null,\n      \"seguimiento\": {\n        \"id\": 20112,\n        \"responsable\": {\n          \"id\": 1,\n          \"nombre\": \"BIT\",\n          \"apellido_paterno\": \"Technologies\",\n          \"apellido_materno\": \"Administrador\",\n          \"plantel\": {\n            \"id\": 0,\n            \"nombre\": null,\n            \"abreviatura\": null\n          }\n        },\n        \"fecha\": \"2021-12-07\",\n        \"observaciones\": \"\",\n        \"evento\": null,\n        \"subetapa\": {\n          \"id\": 15,\n          \"nombre\": \"Contacto Whatsapp\",\n          \"orden\": 1,\n          \"estatus\": {\n            \"id\": 15,\n            \"nombre\": \"Pago \",\n            \"orden\": 1\n          }\n        }\n      }\n    }\n  ],\n  \"resultado\": {\n    \"exito\": true,\n    \"mensaje\": \"La operación se terminó correctamente\",\n    \"detalle\": null\n  },\n  \"meta\": {\n    \"paginacion\": {\n      \"total_resultados\": 42,\n      \"total_paginas\": 42,\n      \"pagina_actual\": 1,\n      \"filas_por_pagina\": 1,\n      \"primera_pagina\": \"/v3/crm/prospectus?pageNumber=1&rowsPerPage=1\",\n      \"pagina_anterior\": null,\n      \"siguiente_pagina\": \"/v3/crm/prospectus?pageNumber=2&rowsPerPage=1\",\n      \"ultima_pagina\": \"/v3/crm/prospectus?pageNumber=42&rowsPerPage=1\"\n    }\n  }\n}"
                  },
                  "Sin resultados": {
                    "value": "{\n  \"informacion\": null,\n  \"resultado\": {\n    \"exito\": false,\n    \"mensaje\": \"No se encontraron prospectos que coincidan con tus filtros.\",\n    \"detalle\": null\n  }\n}"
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
                                "example": 61,
                                "default": 0
                              },
                              "clave": {
                                "type": "string",
                                "example": ""
                              },
                              "nombre": {
                                "type": "string",
                                "example": "Mateo"
                              },
                              "apellido_paterno": {
                                "type": "string",
                                "example": "Almazan"
                              },
                              "apellido_materno": {
                                "type": "string",
                                "example": "Roy"
                              },
                              "familia": {
                                "type": "object",
                                "properties": {
                                  "id": {
                                    "type": "integer",
                                    "example": 382,
                                    "default": 0
                                  },
                                  "nombre": {
                                    "type": "string",
                                    "example": "Nancy"
                                  },
                                  "tutor": {
                                    "type": "object",
                                    "properties": {
                                      "id": {
                                        "type": "integer",
                                        "example": 783,
                                        "default": 0
                                      },
                                      "nombre": {
                                        "type": "string",
                                        "example": "Mateo"
                                      },
                                      "apellido_paterno": {
                                        "type": "string",
                                        "example": "Almazan"
                                      },
                                      "apellido_materno": {
                                        "type": "string",
                                        "example": "Roy"
                                      },
                                      "jerarquia": {
                                        "type": "string",
                                        "example": "Mamá"
                                      },
                                      "contacto_telefono_casa": {
                                        "type": "string",
                                        "example": ""
                                      },
                                      "contacto_telefono_oficina": {
                                        "type": "string",
                                        "example": ""
                                      },
                                      "contacto_telefono_celular": {
                                        "type": "string",
                                        "example": ""
                                      },
                                      "correo": {
                                        "type": "string",
                                        "example": "ali@hotmail.com"
                                      },
                                      "ocupacion": {
                                        "type": "string",
                                        "example": ""
                                      },
                                      "empresa": {
                                        "type": "string",
                                        "example": ""
                                      },
                                      "cargo": {
                                        "type": "string",
                                        "example": ""
                                      }
                                    }
                                  }
                                }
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
                              "informacion_nacimiento": {
                                "type": "object",
                                "properties": {
                                  "fecha": {
                                    "type": "string",
                                    "example": "1995-05-05"
                                  },
                                  "lugar": {
                                    "type": "string",
                                    "example": "Estado de México"
                                  },
                                  "entidad": {
                                    "type": "object",
                                    "properties": {
                                      "id": {
                                        "type": "integer",
                                        "example": 15,
                                        "default": 0
                                      },
                                      "nombre": {
                                        "type": "string",
                                        "example": "Estado de México"
                                      },
                                      "abreviatura": {}
                                    }
                                  },
                                  "nacionalidad": {}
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
                              "ocupacion": {},
                              "informacion_contacto": {
                                "type": "object",
                                "properties": {
                                  "telefono_casa": {},
                                  "telefono_oficina": {},
                                  "telefono_movil": {},
                                  "correo_electronico": {
                                    "type": "string",
                                    "example": "mateo@hotmail.com"
                                  }
                                }
                              },
                              "curp": {
                                "type": "string",
                                "example": "AARM950505HMCLYT04"
                              },
                              "campania": {
                                "type": "object",
                                "properties": {
                                  "id": {
                                    "type": "integer",
                                    "example": 8,
                                    "default": 0
                                  },
                                  "nombre": {
                                    "type": "string",
                                    "example": "Campaña 2021"
                                  }
                                }
                              },
                              "etapa": {
                                "type": "object",
                                "properties": {
                                  "id": {
                                    "type": "integer",
                                    "example": 1,
                                    "default": 0
                                  },
                                  "nombre": {
                                    "type": "string",
                                    "example": "Prospecto"
                                  }
                                }
                              },
                              "estatus_escolar": {
                                "type": "object",
                                "properties": {
                                  "id": {
                                    "type": "integer",
                                    "example": 1,
                                    "default": 0
                                  },
                                  "nombre": {
                                    "type": "string",
                                    "example": "Prospecto"
                                  }
                                }
                              },
                              "plantel_registro": {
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
                              "antecedente_escolar": {},
                              "observaciones": {},
                              "agente_responsable": {
                                "type": "object",
                                "properties": {
                                  "id": {
                                    "type": "integer",
                                    "example": 1,
                                    "default": 0
                                  },
                                  "nombre": {
                                    "type": "string",
                                    "example": "BIT Technologies Admin"
                                  },
                                  "apellido_paterno": {},
                                  "apellido_materno": {},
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
                                  }
                                }
                              },
                              "fecha_registro_prospecto": {
                                "type": "string",
                                "example": "2021-11-18"
                              },
                              "fecha_registro_aspirante": {},
                              "fecha_registro_admitido": {},
                              "fecha_modificacion": {
                                "type": "string",
                                "example": "2021-12-07T13:58:50"
                              },
                              "proceso_cancelado": {},
                              "revisado": {
                                "type": "boolean",
                                "example": false,
                                "default": true
                              },
                              "fecha_revision": {},
                              "interes": {
                                "type": "object",
                                "properties": {
                                  "id": {
                                    "type": "integer",
                                    "example": 44,
                                    "default": 0
                                  },
                                  "estatusEscolar": {
                                    "type": "object",
                                    "properties": {
                                      "id": {
                                        "type": "integer",
                                        "example": 1,
                                        "default": 0
                                      },
                                      "nombre": {
                                        "type": "string",
                                        "example": "Prospecto"
                                      }
                                    }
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
                                        "example": "METEPEC"
                                      },
                                      "abreviatura": {
                                        "type": "string",
                                        "example": "MET"
                                      }
                                    }
                                  },
                                  "ofertaEducativa": {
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
                                  "turno": {},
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
                                  "fechaInteres": {
                                    "type": "string",
                                    "example": "2021-11-18T19:51:00"
                                  },
                                  "fechaInscripcionInteres": {}
                                }
                              },
                              "alumno_relacionado": {},
                              "seguimiento": {
                                "type": "object",
                                "properties": {
                                  "id": {
                                    "type": "integer",
                                    "example": 20112,
                                    "default": 0
                                  },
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
                                        "example": "Administrador"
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
                                  "fecha": {
                                    "type": "string",
                                    "example": "2021-12-07"
                                  },
                                  "observaciones": {
                                    "type": "string",
                                    "example": ""
                                  },
                                  "evento": {},
                                  "subetapa": {
                                    "type": "object",
                                    "properties": {
                                      "id": {
                                        "type": "integer",
                                        "example": 15,
                                        "default": 0
                                      },
                                      "nombre": {
                                        "type": "string",
                                        "example": "Contacto Whatsapp"
                                      },
                                      "orden": {
                                        "type": "integer",
                                        "example": 1,
                                        "default": 0
                                      },
                                      "estatus": {
                                        "type": "object",
                                        "properties": {
                                          "id": {
                                            "type": "integer",
                                            "example": 15,
                                            "default": 0
                                          },
                                          "nombre": {
                                            "type": "string",
                                            "example": "Pago "
                                          },
                                          "orden": {
                                            "type": "integer",
                                            "example": 1,
                                            "default": 0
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
                                  "example": 42,
                                  "default": 0
                                },
                                "total_paginas": {
                                  "type": "integer",
                                  "example": 42,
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
                                  "example": "/v3/crm/prospectus?pageNumber=1&rowsPerPage=1"
                                },
                                "pagina_anterior": {},
                                "siguiente_pagina": {
                                  "type": "string",
                                  "example": "/v3/crm/prospectus?pageNumber=2&rowsPerPage=1"
                                },
                                "ultima_pagina": {
                                  "type": "string",
                                  "example": "/v3/crm/prospectus?pageNumber=42&rowsPerPage=1"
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
                              "example": "No se encontraron prospectos que coincidan con tus filtros."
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
  "_id": "62cc652af4a8ba02efae1899:62cdb5928ec13b040abb9202"
}
```
