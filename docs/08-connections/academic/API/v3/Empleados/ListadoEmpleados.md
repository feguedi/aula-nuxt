# Listado

Devuelve una lista de empleados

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
    "/administration/employee": {
      "get": {
        "summary": "Listado",
        "description": "Devuelve una lista de empleados",
        "operationId": "administracion-empleado-listado",
        "parameters": [
          {
            "name": "campusId",
            "in": "query",
            "description": "Lista de ID de los planteles en los que deben laborar los empleados que se quiere consultar.",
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
            "name": "includeTeachers",
            "in": "query",
            "description": "Indica si se quiere incluir a los profesores, si este valor es 1 se obtienen todos los empleados, si es 2 solo se muestran a los que son profesores, y si es 3 se obtienen únicamente los que no son profesores.",
            "schema": {
              "type": "integer",
              "format": "int32",
              "default": 1
            }
          },
          {
            "name": "includeUsers",
            "in": "query",
            "description": "Indica si se quiere incluir los usuarios, si este valor es 1 se obtienen todos los empleados, si es 2 solo se muestran a los que son usuarios, y si es 3 se obtienen únicamente los que no son usuarios.",
            "schema": {
              "type": "integer",
              "format": "int32"
            }
          },
          {
            "name": "pageNumber",
            "in": "query",
            "description": "Indica el número de página de los resultados que se desea mostrar, en caso de no enviar este dato mostrará los resultados de la primera página.",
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
                    "value": "{\n  \"informacion\": [\n    {\n      \"id\": 119,\n      \"profesor_id\": 0,\n      \"usuario_id\": 120,\n      \"clave\": \"2\",\n      \"nombramiento\": {\n        \"id\": 1,\n        \"nombre\": \"Señor\",\n        \"abreviatura\": \"Sr.\"\n      },\n      \"nombre\": \"Alma Diana \",\n      \"apellido_paterno\": \" Gutiérrez\",\n      \"apellido_materno\": \"González\",\n      \"estado_civil\": {\n        \"id\": 1,\n        \"nombre\": \"Soltero\"\n      },\n      \"genero\": {\n        \"id\": 1,\n        \"nombre\": \"Femenino\"\n      },\n      \"informacion_nacimiento\": {\n        \"fecha\": \"1988-10-31\",\n        \"lugar\": \"León \",\n        \"entidad\": {\n          \"id\": 11,\n          \"nombre\": \"Guanajuato\",\n          \"abreviatura\": \"MX-GUA\"\n        },\n        \"nacionalidad\": {\n          \"id\": 484,\n          \"nombre\": \"Mexicana\"\n        }\n      },\n      \"curp\": null,\n      \"nss\": null,\n      \"informacion_fiscal\": {\n        \"razon_social\": null,\n        \"rfc\": null,\n        \"codigo_postal\": null,\n        \"regimen_fiscal\": null\n      },\n      \"informacion_profesional\": {\n        \"carrera\": null,\n        \"cedula_profesional\": {\n          \"id\": null,\n          \"fecha\": null\n        }\n      },\n      \"informacion_contacto\": {\n        \"telefono_casa\": null,\n        \"telefono_oficina\": null,\n        \"telefono_movil\": null,\n        \"correo_electronico\": \"agutierrez@britanico.edu.mx\"\n      },\n      \"domicilio\": {\n        \"plan_estudios\": null,\n        \"entre_calle_1\": null,\n        \"entre_calle_2\": null,\n        \"referencia\": null,\n        \"colonia\": {\n          \"id\": 0,\n          \"nombre\": null\n        },\n        \"codigo_postal\": null,\n        \"municipio\": null,\n        \"estado\": null,\n        \"pais\": null\n      },\n      \"foto\": null,\n      \"fecha_registro\": \"2019-09-03\",\n      \"plantel\": {\n        \"id\": 4,\n        \"nombre\": \"MONTERREY\",\n        \"abreviatura\": \"MTY\"\n      },\n      \"activo\": true,\n      \"contratos\": null,\n      \"informacion_adicional\": [\n        {\n          \"categoria\": {\n            \"id\": 2,\n            \"nombre\": \"Intereses\"\n          },\n          \"datos\": [\n            {\n              \"id\": 62,\n              \"nombre\": \"Especialización deseada\",\n              \"valor\": \"\"\n            },\n            {\n              \"id\": 63,\n              \"nombre\": \"Hobbies\",\n              \"valor\": \"\"\n            }\n          ]\n        }\n      ]\n    }\n  ],\n  \"resultado\": {\n    \"exito\": true,\n    \"mensaje\": \"La operación se terminó correctamente\",\n    \"detalle\": null\n  },\n  \"meta\": {\n    \"paginacion\": {\n      \"total_resultados\": 133,\n      \"total_paginas\": 133,\n      \"pagina_actual\": 1,\n      \"filas_por_pagina\": 1,\n      \"primera_pagina\": \"/v3/administration/employee?pageNumber=1&rowsPerPage=1\",\n      \"pagina_anterior\": null,\n      \"siguiente_pagina\": \"/v3/administration/employee?pageNumber=2&rowsPerPage=1\",\n      \"ultima_pagina\": \"/v3/administration/employee?pageNumber=133&rowsPerPage=1\"\n    }\n  }\n}"
                  },
                  "Sin resultados": {
                    "value": "{\n  \"informacion\": null,\n  \"resultado\": {\n    \"exito\": false,\n    \"mensaje\": \"No se encontraron empleados que coincidan con tus filtros.\",\n    \"detalle\": null\n  }\n}"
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
                                "example": 119,
                                "default": 0
                              },
                              "profesor_id": {
                                "type": "integer",
                                "example": 0,
                                "default": 0
                              },
                              "usuario_id": {
                                "type": "integer",
                                "example": 120,
                                "default": 0
                              },
                              "clave": {
                                "type": "string",
                                "example": "2"
                              },
                              "nombramiento": {
                                "type": "object",
                                "properties": {
                                  "id": {
                                    "type": "integer",
                                    "example": 1,
                                    "default": 0
                                  },
                                  "nombre": {
                                    "type": "string",
                                    "example": "Señor"
                                  },
                                  "abreviatura": {
                                    "type": "string",
                                    "example": "Sr."
                                  }
                                }
                              },
                              "nombre": {
                                "type": "string",
                                "example": "Alma Diana "
                              },
                              "apellido_paterno": {
                                "type": "string",
                                "example": " Gutiérrez"
                              },
                              "apellido_materno": {
                                "type": "string",
                                "example": "González"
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
                              "genero": {
                                "type": "object",
                                "properties": {
                                  "id": {
                                    "type": "integer",
                                    "example": 1,
                                    "default": 0
                                  },
                                  "nombre": {
                                    "type": "string",
                                    "example": "Femenino"
                                  }
                                }
                              },
                              "informacion_nacimiento": {
                                "type": "object",
                                "properties": {
                                  "fecha": {
                                    "type": "string",
                                    "example": "1988-10-31"
                                  },
                                  "lugar": {
                                    "type": "string",
                                    "example": "León "
                                  },
                                  "entidad": {
                                    "type": "object",
                                    "properties": {
                                      "id": {
                                        "type": "integer",
                                        "example": 11,
                                        "default": 0
                                      },
                                      "nombre": {
                                        "type": "string",
                                        "example": "Guanajuato"
                                      },
                                      "abreviatura": {
                                        "type": "string",
                                        "example": "MX-GUA"
                                      }
                                    }
                                  },
                                  "nacionalidad": {
                                    "type": "object",
                                    "properties": {
                                      "id": {
                                        "type": "integer",
                                        "example": 484,
                                        "default": 0
                                      },
                                      "nombre": {
                                        "type": "string",
                                        "example": "Mexicana"
                                      }
                                    }
                                  }
                                }
                              },
                              "curp": {},
                              "nss": {},
                              "informacion_fiscal": {
                                "type": "object",
                                "properties": {
                                  "razon_social": {},
                                  "rfc": {},
                                  "codigo_postal": {},
                                  "regimen_fiscal": {}
                                }
                              },
                              "informacion_profesional": {
                                "type": "object",
                                "properties": {
                                  "carrera": {},
                                  "cedula_profesional": {
                                    "type": "object",
                                    "properties": {
                                      "id": {},
                                      "fecha": {}
                                    }
                                  }
                                }
                              },
                              "informacion_contacto": {
                                "type": "object",
                                "properties": {
                                  "telefono_casa": {},
                                  "telefono_oficina": {},
                                  "telefono_movil": {},
                                  "correo_electronico": {
                                    "type": "string",
                                    "example": "agutierrez@britanico.edu.mx"
                                  }
                                }
                              },
                              "domicilio": {
                                "type": "object",
                                "properties": {
                                  "plan_estudios": {},
                                  "entre_calle_1": {},
                                  "entre_calle_2": {},
                                  "referencia": {},
                                  "colonia": {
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
                                  "codigo_postal": {},
                                  "municipio": {},
                                  "estado": {},
                                  "pais": {}
                                }
                              },
                              "foto": {},
                              "fecha_registro": {
                                "type": "string",
                                "example": "2019-09-03"
                              },
                              "plantel": {
                                "type": "object",
                                "properties": {
                                  "id": {
                                    "type": "integer",
                                    "example": 4,
                                    "default": 0
                                  },
                                  "nombre": {
                                    "type": "string",
                                    "example": "MONTERREY"
                                  },
                                  "abreviatura": {
                                    "type": "string",
                                    "example": "MTY"
                                  }
                                }
                              },
                              "activo": {
                                "type": "boolean",
                                "example": true,
                                "default": true
                              },
                              "contratos": {},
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
                                          "example": 2,
                                          "default": 0
                                        },
                                        "nombre": {
                                          "type": "string",
                                          "example": "Intereses"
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
                                            "example": 62,
                                            "default": 0
                                          },
                                          "nombre": {
                                            "type": "string",
                                            "example": "Especialización deseada"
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
                                  "example": 133,
                                  "default": 0
                                },
                                "total_paginas": {
                                  "type": "integer",
                                  "example": 133,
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
                                  "example": "/v3/administration/employee?pageNumber=1&rowsPerPage=1"
                                },
                                "pagina_anterior": {},
                                "siguiente_pagina": {
                                  "type": "string",
                                  "example": "/v3/administration/employee?pageNumber=2&rowsPerPage=1"
                                },
                                "ultima_pagina": {
                                  "type": "string",
                                  "example": "/v3/administration/employee?pageNumber=133&rowsPerPage=1"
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
                              "example": "No se encontraron empleados que coincidan con tus filtros."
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
  "_id": "62cc652af4a8ba02efae1899:62cda84e5b62f1002da396eb"
}
```
