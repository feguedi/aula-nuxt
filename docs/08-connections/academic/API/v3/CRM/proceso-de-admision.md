# Proceso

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
    "/crm/process": {
      "post": {
        "summary": "Proceso",
        "description": "",
        "operationId": "crm-proceso-de-admision",
        "requestBody": {
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "properties": {
                  "parametros_busqueda": {
                    "type": "object",
                    "properties": {
                      "considera_nombre": {
                        "type": "boolean",
                        "default": false
                      },
                      "considera_curp": {
                        "type": "boolean",
                        "default": false
                      },
                      "considera_correo": {
                        "type": "boolean",
                        "default": false
                      },
                      "considera_telefono_celular": {
                        "type": "boolean",
                        "default": false
                      }
                    }
                  },
                  "informacion": {
                    "type": "object",
                    "required": [
                      "nombre",
                      "apellido_paterno",
                      "correo_electronico",
                      "plantel_id",
                      "oferta_educativa_id",
                      "periodo_id",
                      "responsable_id"
                    ],
                    "properties": {
                      "nombre": {
                        "type": "string"
                      },
                      "apellido_paterno": {
                        "type": "string",
                        "description": "Es el apellido paterno de la persona."
                      },
                      "apellido_materno": {
                        "type": "string",
                        "description": "Es el apellido materno de la persona."
                      },
                      "familia_id": {
                        "type": "integer",
                        "description": "ID de la familia de la persona (de acuerdo al catálogo de familias), en caso de no tener una familia registrada se envía 0",
                        "format": "int32"
                      },
                      "genero_id": {
                        "type": "integer",
                        "description": "Es el genero de la persona (Los valores podrán ser (1. Femenino, 2. Masculino, 3. No especificado).",
                        "format": "int32"
                      },
                      "nacionalidad_id": {
                        "type": "integer",
                        "description": "ID de la entidad de nacimiento del prospecto (Referente al catálogo de entidades).",
                        "format": "int32"
                      },
                      "estado_id": {
                        "type": "integer",
                        "description": "ID del estado de nacimiento de la persona (Referente al catálogo de Estados)",
                        "format": "int32"
                      },
                      "fecha_nacimiento": {
                        "type": "string",
                        "description": "Es la fecha de nacimiento de la persona, si no se envía se registra la fecha actual.",
                        "format": "date"
                      },
                      "curp": {
                        "type": "string",
                        "description": "Clave única de registro de población en México de la persona"
                      },
                      "escuela_procedencia_id": {
                        "type": "integer",
                        "description": "ID de la escuela de procedencia (Referente al catálogo de escuelas de procedencia)",
                        "format": "int32"
                      },
                      "correo_electronico": {
                        "type": "string",
                        "description": "Correo electrónico válido de la persona."
                      },
                      "telefono_celular": {
                        "type": "string",
                        "description": "Número de teléfono celular de la persona."
                      },
                      "telefono_casa": {
                        "type": "string",
                        "description": "Número de teléfono fijo de la persona."
                      },
                      "plantel_id": {
                        "type": "integer",
                        "description": "Plantel en el que está interesada la persona (Referente al catálogo de planteles).",
                        "format": "int32"
                      },
                      "oferta_educativa_id": {
                        "type": "integer",
                        "description": "Oferta educativa en la que está interesada la persona. (Referente al catálogo de ofertas)",
                        "format": "int32"
                      },
                      "grado": {
                        "type": "integer",
                        "description": "Grado de la persona, si no se envía se registra 1.",
                        "default": 1,
                        "format": "int32"
                      },
                      "periodo_id": {
                        "type": "integer",
                        "description": "Periodo en el que se desea inscribir la persona. (Referente al catálogo de periodos)",
                        "format": "int32"
                      },
                      "proveedor_digital_id": {
                        "type": "integer",
                        "description": "ID del proveedor digital por el que se está refiriendo a la persona. (Referente a catálogo de proveedores digitales)",
                        "format": "int32"
                      },
                      "turno_id": {
                        "type": "integer",
                        "description": "Turno en el que desea inscribirse la persona. (Referente al catálogo de turnos)",
                        "format": "int32"
                      },
                      "responsable_id": {
                        "type": "integer",
                        "description": "Colaborador de la institución a quién se le asignará el seguimiento del prospecto. (Referente a catálogo de empleados)",
                        "format": "int32"
                      },
                      "datos_adicionales": {
                        "type": "array",
                        "items": {
                          "properties": {
                            "nombre": {
                              "type": "string",
                              "description": "Nombre del dato adicional"
                            },
                            "valor": {
                              "type": "string",
                              "description": "Respuesta del dato adicional. Si se trata de un dato de respuesta cerrada, este valor deberá ser idéntico a alguna de las respuestas registradas."
                            }
                          },
                          "required": [
                            "nombre",
                            "valor"
                          ],
                          "type": "object"
                        }
                      }
                    }
                  }
                }
              },
              "examples": {
                "Petición de registro": {
                  "value": {
                    "parametros_busqueda": {
                      "considera_nombre": false,
                      "considera_curp": true,
                      "considera_correo": false,
                      "considera_telefono_celular": false
                    },
                    "informacion": {
                      "nombre": "Gabriela",
                      "apellido_paterno": "Vidal",
                      "apellido_materno": "Arellano",
                      "familia_id": null,
                      "genero_id": null,
                      "nacionalidad_id": 484,
                      "estado_id": 16,
                      "fecha_nacimiento": "1997-11-21",
                      "curp": "VIARG971121MMCJML09",
                      "escuela_procedencia_id": null,
                      "correo_electronico": "gaby_vidal@gmail.com",
                      "telefono_celular": "7132456872110",
                      "telefono_casa": "",
                      "plantel_id": 1,
                      "oferta_educativa_id": 1,
                      "grado": null,
                      "periodo_id": null,
                      "proveedor_digital_id": null,
                      "turno_id": null,
                      "responsable_id": 1,
                      "datos_adicionales": [
                        {
                          "nombre": "¿Labora actualmente?",
                          "valor": "Si"
                        }
                      ]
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
                    "value": "{\n  \"informacion\": {\n    \"id\": 1142,\n    \"clave\": null,\n    \"nombre\": \"Gabriela\",\n    \"apellido_paterno\": \"Vidal\",\n    \"apellido_materno\": \"Arellano\",\n    \"familia\": {\n      \"id\": 2493,\n      \"nombre\": \"Vidal Arellano\",\n      \"tutor\": {\n        \"id\": 2997,\n        \"nombre\": \"Gabriela\",\n        \"apellido_paterno\": \"Vidal\",\n        \"apellido_materno\": \"Arellano\",\n        \"jerarquia\": \"Papá\",\n        \"información_contacto\": {\n          \"telefono_casa\": null,\n          \"telefono_oficina\": null,\n          \"telefono_movil\": \"7132456872\",\n          \"correo_electronico\": \"gaby_vidal@gmail.com\"\n        },\n        \"ocupacion\": null\n      },\n      \"fecha_registro\": null,\n      \"publicidad_origen\": null,\n      \"plantel\": null,\n      \"domicilio\": null,\n      \"familiar_emergencia\": null,\n      \"clave\": null\n    },\n    \"genero\": {\n      \"id\": 1,\n      \"nombre\": \"Femenino\"\n    },\n    \"informacion_nacimiento\": {\n      \"fecha\": \"1997-11-21\",\n      \"lugar\": \"Michoacán de Ocampo\",\n      \"entidad\": null,\n      \"nacionalidad\": null\n    },\n    \"estado_civil\": {\n      \"id\": 1,\n      \"nombre\": \"Soltero\"\n    },\n    \"ocupacion\": null,\n    \"informacion_contacto\": {\n      \"telefono_casa\": null,\n      \"telefono_oficina\": null,\n      \"telefono_movil\": \"7132456872\",\n      \"correo_electronico\": \"gaby_vidal@gmail.com\"\n    },\n    \"curp\": \"VIARG971121MMCJML09\",\n    \"campania\": {\n      \"id\": 1,\n      \"nombre\": \"2019\"\n    },\n    \"etapa\": {\n      \"id\": 1,\n      \"nombre\": \"Prospecto\"\n    },\n    \"estatus_escolar\": {\n      \"id\": 1,\n      \"nombre\": \"Prospecto\"\n    },\n    \"plantel_registro\": {\n      \"id\": 1,\n      \"nombre\": \"METEPEC\",\n      \"abreviatura\": \"MET\"\n    },\n    \"antecedente_escolar\": null,\n    \"observaciones\": \"Prospecto registrado con API\",\n    \"agente_responsable\": null,\n    \"fecha_registro_prospecto\": \"2022-09-09\",\n    \"fecha_registro_aspirante\": null,\n    \"fecha_registro_admitido\": null,\n    \"fecha_modificacion\": \"2022-09-09T13:00:58\",\n    \"proceso_cancelado\": null,\n    \"revisado\": false,\n    \"fecha_revision\": null,\n    \"intereses\": [\n      {\n        \"id\": 1174,\n        \"estatus_escolar\": {\n          \"id\": 1,\n          \"nombre\": \"Prospecto\"\n        },\n        \"plantel\": {\n          \"id\": 1,\n          \"nombre\": \"METEPEC\",\n          \"abreviatura\": \"MET\"\n        },\n        \"oferta_educativa\": {\n          \"id\": 1,\n          \"nombre\": \"LICENCIATURA EN ADMINISTRACIÓN\",\n          \"abreviatura\": \"LAM\"\n        },\n        \"periodo\": {\n          \"id\": 20,\n          \"nombre\": \"2022 - 2\",\n          \"abreviatura\": \"Ago 22-Ene 23\",\n          \"abreviatura_corta\": \"22\",\n          \"fecha_inicio\": null,\n          \"fecha_fin\": null,\n          \"plan\": null,\n          \"numero_ciclo\": null,\n          \"fecha_administrativa_inicial\": null,\n          \"fecha_administrativa_final\": null,\n          \"fecha_limite_inscripcion\": null,\n          \"fecha_limite_baja\": null,\n          \"fecha_limite_baja_asignatura\": null\n        },\n        \"turno\": null,\n        \"grado\": {\n          \"id\": 1,\n          \"nombre\": null,\n          \"abreviatura\": null\n        },\n        \"fecha_interes\": \"2022-09-09T13:23:25\",\n        \"fecha_inscripcion_interes\": null\n      }\n    ],\n    \"alumno_relacionado\": null,\n    \"seguimiento\": null,\n    \"proveedor_digital\": null,\n    \"informacion_adicional\": [\n      {\n        \"categoria\": {\n        },\n        \"datos\": [\n          {\n            \"id\": 57,\n            \"nombre\": \"¿Labora actualmente?\",\n            \"valor\": \"Si\"\n          }\n        ]\n      }\n    ]\n  },\n  \"resultado\": {\n    \"exito\": true,\n    \"mensaje\": \"La operación se terminó correctamente\",\n    \"detalle\": null\n  }\n}"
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
                          "example": 1142,
                          "default": 0
                        },
                        "clave": {},
                        "nombre": {
                          "type": "string",
                          "example": "Gabriela"
                        },
                        "apellido_paterno": {
                          "type": "string",
                          "example": "Vidal"
                        },
                        "apellido_materno": {
                          "type": "string",
                          "example": "Arellano"
                        },
                        "familia": {
                          "type": "object",
                          "properties": {
                            "id": {
                              "type": "integer",
                              "example": 2493,
                              "default": 0
                            },
                            "nombre": {
                              "type": "string",
                              "example": "Vidal Arellano"
                            },
                            "tutor": {
                              "type": "object",
                              "properties": {
                                "id": {
                                  "type": "integer",
                                  "example": 2997,
                                  "default": 0
                                },
                                "nombre": {
                                  "type": "string",
                                  "example": "Gabriela"
                                },
                                "apellido_paterno": {
                                  "type": "string",
                                  "example": "Vidal"
                                },
                                "apellido_materno": {
                                  "type": "string",
                                  "example": "Arellano"
                                },
                                "jerarquia": {
                                  "type": "string",
                                  "example": "Papá"
                                },
                                "información_contacto": {
                                  "type": "object",
                                  "properties": {
                                    "telefono_casa": {},
                                    "telefono_oficina": {},
                                    "telefono_movil": {
                                      "type": "string",
                                      "example": "7132456872"
                                    },
                                    "correo_electronico": {
                                      "type": "string",
                                      "example": "gaby_vidal@gmail.com"
                                    }
                                  }
                                },
                                "ocupacion": {}
                              }
                            },
                            "fecha_registro": {},
                            "publicidad_origen": {},
                            "plantel": {},
                            "domicilio": {},
                            "familiar_emergencia": {},
                            "clave": {}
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
                              "example": "1997-11-21"
                            },
                            "lugar": {
                              "type": "string",
                              "example": "Michoacán de Ocampo"
                            },
                            "entidad": {},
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
                            "telefono_movil": {
                              "type": "string",
                              "example": "7132456872"
                            },
                            "correo_electronico": {
                              "type": "string",
                              "example": "gaby_vidal@gmail.com"
                            }
                          }
                        },
                        "curp": {
                          "type": "string",
                          "example": "VIARG971121MMCJML09"
                        },
                        "campania": {
                          "type": "object",
                          "properties": {
                            "id": {
                              "type": "integer",
                              "example": 1,
                              "default": 0
                            },
                            "nombre": {
                              "type": "string",
                              "example": "2019"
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
                        "observaciones": {
                          "type": "string",
                          "example": "Prospecto registrado con API"
                        },
                        "agente_responsable": {},
                        "fecha_registro_prospecto": {
                          "type": "string",
                          "example": "2022-09-09"
                        },
                        "fecha_registro_aspirante": {},
                        "fecha_registro_admitido": {},
                        "fecha_modificacion": {
                          "type": "string",
                          "example": "2022-09-09T13:00:58"
                        },
                        "proceso_cancelado": {},
                        "revisado": {
                          "type": "boolean",
                          "example": false,
                          "default": true
                        },
                        "fecha_revision": {},
                        "intereses": {
                          "type": "array",
                          "items": {
                            "type": "object",
                            "properties": {
                              "id": {
                                "type": "integer",
                                "example": 1174,
                                "default": 0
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
                                  }
                                }
                              },
                              "periodo": {
                                "type": "object",
                                "properties": {
                                  "id": {
                                    "type": "integer",
                                    "example": 20,
                                    "default": 0
                                  },
                                  "nombre": {
                                    "type": "string",
                                    "example": "2022 - 2"
                                  },
                                  "abreviatura": {
                                    "type": "string",
                                    "example": "Ago 22-Ene 23"
                                  },
                                  "abreviatura_corta": {
                                    "type": "string",
                                    "example": "22"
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
                              "fecha_interes": {
                                "type": "string",
                                "example": "2022-09-09T13:23:25"
                              },
                              "fecha_inscripcion_interes": {}
                            }
                          }
                        },
                        "alumno_relacionado": {},
                        "seguimiento": {},
                        "proveedor_digital": {},
                        "informacion_adicional": {
                          "type": "array",
                          "items": {
                            "type": "object",
                            "properties": {
                              "categoria": {
                                "type": "object",
                                "properties": {}
                              },
                              "datos": {
                                "type": "array",
                                "items": {
                                  "type": "object",
                                  "properties": {
                                    "id": {
                                      "type": "integer",
                                      "example": 57,
                                      "default": 0
                                    },
                                    "nombre": {
                                      "type": "string",
                                      "example": "¿Labora actualmente?"
                                    },
                                    "valor": {
                                      "type": "string",
                                      "example": "Si"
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
                  "Error": {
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
  "_id": "62cc652af4a8ba02efae1899:6310c7fee4599e0027648c77"
}
```
