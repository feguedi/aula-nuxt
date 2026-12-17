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
    "/crm/prospectus": {
      "post": {
        "summary": "Registro",
        "description": "",
        "operationId": "crm-propectos-registro",
        "requestBody": {
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "required": [
                  "nombre",
                  "apellido_paterno",
                  "nacionalidad_id",
                  "correo_electronico",
                  "plantel_id",
                  "oferta_educativa_id",
                  "responsable_id"
                ],
                "properties": {
                  "nombre": {
                    "type": "string",
                    "description": "Nombre del prospecto",
                    "default": "Obligatorio"
                  },
                  "apellido_paterno": {
                    "type": "string",
                    "description": "Es el apellido paterno del prospecto",
                    "default": "Obligatorio"
                  },
                  "apellido_materno": {
                    "type": "string",
                    "description": "Es el apellido materno del prospecto.",
                    "default": "Opcional"
                  },
                  "familia_id": {
                    "type": "integer",
                    "description": "ID de la familia del prospecto, en caso de no tener una familia registrada se envía 0",
                    "default": null,
                    "format": "int32"
                  },
                  "genero_id": {
                    "type": "integer",
                    "description": "Es el genero del alumno (Los valores podrán ser (1. Femenino, 2. Masculino, 3. No especificado). Si no se envía se registrará como Masculino",
                    "default": null,
                    "format": "int32"
                  },
                  "nacionalidad_id": {
                    "type": "integer",
                    "description": "ID de la entidad de nacimiento del prospecto (Referente a catálogo de entidades). Si no se envía se registrará como México.",
                    "default": null,
                    "format": "int32"
                  },
                  "estado_id": {
                    "type": "integer",
                    "description": "ID del estado de nacimiento del prospecto (Referente al catálogo de Estados). Si no se envía se registra Ciudad de México.",
                    "default": null,
                    "format": "int32"
                  },
                  "fecha_nacimiento": {
                    "type": "string",
                    "description": "Es la fecha de nacimiento del prospecto, si no se envía se registra la fecha actual.",
                    "default": "Opcional",
                    "format": "date"
                  },
                  "curp": {
                    "type": "string",
                    "description": "Clave única de registro de población en México",
                    "default": "Opcional"
                  },
                  "escuela_procedencia_id": {
                    "type": "integer",
                    "description": "ID de la escuela de procedencia (Referente al catálogo de escuelas de procedencia)",
                    "default": null,
                    "format": "int32"
                  },
                  "correo_electronico": {
                    "type": "string",
                    "description": "Correo electrónico válido del prospecto.",
                    "default": "Obligatorio"
                  },
                  "telefono_celular": {
                    "type": "string",
                    "description": "Número de teléfono celular del prospecto.",
                    "default": "Opcional"
                  },
                  "telefono_casa": {
                    "type": "string",
                    "description": "Número de teléfono fijo del prospecto.",
                    "default": "Opcional"
                  },
                  "plantel_id": {
                    "type": "integer",
                    "description": "ID del plantel elegido por el prospecto ( Referente al catalogo de planteles).",
                    "default": null,
                    "format": "int32"
                  },
                  "oferta_educativa_id": {
                    "type": "integer",
                    "description": "ID de la oferta educativa del prospecto (Referente al catalogo de ofertas)",
                    "default": null,
                    "format": "int32"
                  },
                  "grado": {
                    "type": "integer",
                    "description": "Grado del prospecto, si no se envía se registra 1.",
                    "default": null,
                    "format": "int32"
                  },
                  "periodo_id": {
                    "type": "integer",
                    "description": "ID del periodo del prospecto (Referente al catalogo de periodos)",
                    "default": null,
                    "format": "int32"
                  },
                  "proveedor_digital_id": {
                    "type": "integer",
                    "description": "ID del proveedor digital del prospecto",
                    "default": null,
                    "format": "int32"
                  },
                  "turno_id": {
                    "type": "integer",
                    "description": "ID del turno del prospecto (Referente al catalogo de turnos)",
                    "default": null,
                    "format": "int32"
                  },
                  "responsable_id": {
                    "type": "integer",
                    "description": "ID del responsable al que se asigna el prospecto.",
                    "default": null,
                    "format": "int32"
                  },
                  "datos_adicionales": {
                    "type": "array",
                    "description": "Datos adicionales a registrar indicando únicamente el nombre y el valor.",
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
                  },
                  "datos_tutor": {
                    "type": "array",
                    "description": "Datos del tutor del prospecto, registrando nombre, apellido paterno, apellido materno, fecha de nacimiento, telefono, parentesco (si es papá o mamá), codigo postal y colonia.",
                    "items": {
                      "properties": {
                        "nombre": {
                          "type": "string",
                          "description": "nombre del tutor",
                          "default": "obligatorio"
                        },
                        "apellido_paterno": {
                          "type": "string",
                          "description": "apellido paterno del tutor",
                          "default": "obligatorio"
                        },
                        "apellido_materno": {
                          "type": "string",
                          "description": "apellido_materno del tutor",
                          "default": "obligatorio"
                        },
                        "fecha_nacimiento": {
                          "type": "string",
                          "description": "Fecha de nacimiento del tutor",
                          "default": "Opcional",
                          "format": "date"
                        },
                        "telefono": {
                          "type": "string",
                          "description": "Telefono del tutor"
                        },
                        "parentesco": {
                          "type": "integer",
                          "description": "Parentesco, papá = 1 mamá = 2",
                          "format": "int64"
                        },
                        "cp": {
                          "type": "integer",
                          "description": "código postal del tutor",
                          "default": null,
                          "format": "int32"
                        },
                        "colonia": {
                          "type": "string",
                          "description": "colonia del tutor",
                          "default": "Opcional"
                        }
                      },
                      "required": [
                        "nombre",
                        "apellido_paterno"
                      ],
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
                    "value": "{\n  \"informacion\": {\n    \"id\": 1144,\n    \"clave\": null,\n    \"nombre\": \"Cristopher\",\n    \"apellido_paterno\": \"Reyes\",\n    \"apellido_materno\": \"Rojas\",\n    \"familia\": {\n      \"id\": 2494,\n      \"nombre\": \"Reyes Rojas\",\n      \"tutor\": {\n        \"id\": 2999,\n        \"nombre\": \"Cristopher\",\n        \"apellido_paterno\": \"Reyes\",\n        \"apellido_materno\": \"Rojas\",\n        \"jerarquia\": \"Papá\",\n        \"información_contacto\": {\n          \"telefono_casa\": null,\n          \"telefono_oficina\": null,\n          \"telefono_movil\": null,\n          \"correo_electronico\": \"cris_rojas@gmail.com\"\n        },\n        \"ocupacion\": null\n      },\n      \"fecha_registro\": null,\n      \"publicidad_origen\": null,\n      \"plantel\": null,\n      \"domicilio\": null,\n      \"familiar_emergencia\": null,\n      \"clave\": null\n    },\n    \"genero\": {\n      \"id\": 2,\n      \"nombre\": \"Masculino\"\n    },\n    \"informacion_nacimiento\": {\n      \"fecha\": \"1997-02-20\",\n      \"lugar\": \"Estado de México\",\n      \"entidad\": null,\n      \"nacionalidad\": null\n    },\n    \"estado_civil\": {\n      \"id\": 1,\n      \"nombre\": \"Soltero\"\n    },\n    \"ocupacion\": null,\n    \"informacion_contacto\": {\n      \"telefono_casa\": null,\n      \"telefono_oficina\": null,\n      \"telefono_movil\": null,\n      \"correo_electronico\": \"cris_rojas@gmail.com\"\n    },\n    \"curp\": \"RERC970220MMCJML09\",\n    \"campania\": {\n      \"id\": 1,\n      \"nombre\": \"2019\"\n    },\n    \"etapa\": {\n      \"id\": 1,\n      \"nombre\": \"Prospecto\"\n    },\n    \"estatus_escolar\": {\n      \"id\": 1,\n      \"nombre\": \"Prospecto\"\n    },\n    \"plantel_registro\": {\n      \"id\": 1,\n      \"nombre\": \"METEPEC\",\n      \"abreviatura\": \"MET\"\n    },\n    \"antecedente_escolar\": null,\n    \"observaciones\": \"Prospecto registrado con API\",\n    \"agente_responsable\": null,\n    \"fecha_registro_prospecto\": \"2022-09-09\",\n    \"fecha_registro_aspirante\": null,\n    \"fecha_registro_admitido\": null,\n    \"fecha_modificacion\": \"2022-09-09T13:52:33\",\n    \"proceso_cancelado\": null,\n    \"revisado\": false,\n    \"fecha_revision\": null,\n    \"intereses\": [\n      {\n        \"id\": 1177,\n        \"estatus_escolar\": {\n          \"id\": 1,\n          \"nombre\": \"Prospecto\"\n        },\n        \"plantel\": {\n          \"id\": 1,\n          \"nombre\": \"METEPEC\",\n          \"abreviatura\": \"MET\"\n        },\n        \"oferta_educativa\": {\n          \"id\": 1,\n          \"nombre\": \"LICENCIATURA EN ADMINISTRACIÓN\",\n          \"abreviatura\": \"LAM\"\n        },\n        \"periodo\": {\n          \"id\": 20,\n          \"nombre\": \"2022 - 2\",\n          \"abreviatura\": \"Ago 22-Ene 23\",\n          \"abreviatura_corta\": \"22\",\n          \"fecha_inicio\": null,\n          \"fecha_fin\": null,\n          \"plan\": null,\n          \"numero_ciclo\": null,\n          \"fecha_administrativa_inicial\": null,\n          \"fecha_administrativa_final\": null,\n          \"fecha_limite_inscripcion\": null,\n          \"fecha_limite_baja\": null,\n          \"fecha_limite_baja_asignatura\": null\n        },\n        \"turno\": {\n          \"id\": 1,\n          \"nombre\": \"Matutino\",\n          \"abreviatura\": null\n        },\n        \"grado\": {\n          \"id\": 1,\n          \"nombre\": null,\n          \"abreviatura\": null\n        },\n        \"fecha_interes\": \"2022-09-09T13:52:33\",\n        \"fecha_inscripcion_interes\": null\n      }\n    ],\n    \"alumno_relacionado\": null,\n    \"seguimiento\": null,\n    \"proveedor_digital\": null,\n    \"informacion_adicional\": [\n      {\n        \"categoria\": {\n          \"id\": 6,\n          \"nombre\": \"Datos Personales  (tal cual aparece en el acta de nacimiento)\",\n          \"orden\": 0\n        },\n        \"datos\": [\n          {\n            \"id\": 31,\n            \"nombre\": \"Estado Civil\",\n            \"valor\": \"Casado\"\n          }\n        ]\n      },\n      {\n        \"categoria\": {\n          \"id\": 9,\n          \"nombre\": \"Religión\",\n          \"orden\": 0\n        },\n        \"datos\": [\n          {\n            \"id\": 32,\n            \"nombre\": \" Religión que practica\",\n            \"valor\": \"Católica\"\n          }\n        ]\n      }\n    ]\n  },\n  \"resultado\": {\n    \"exito\": true,\n    \"mensaje\": \"La operación se terminó correctamente\",\n    \"detalle\": null\n  }\n}"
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
                          "example": 1144,
                          "default": 0
                        },
                        "clave": {},
                        "nombre": {
                          "type": "string",
                          "example": "Cristopher"
                        },
                        "apellido_paterno": {
                          "type": "string",
                          "example": "Reyes"
                        },
                        "apellido_materno": {
                          "type": "string",
                          "example": "Rojas"
                        },
                        "familia": {
                          "type": "object",
                          "properties": {
                            "id": {
                              "type": "integer",
                              "example": 2494,
                              "default": 0
                            },
                            "nombre": {
                              "type": "string",
                              "example": "Reyes Rojas"
                            },
                            "tutor": {
                              "type": "object",
                              "properties": {
                                "id": {
                                  "type": "integer",
                                  "example": 2999,
                                  "default": 0
                                },
                                "nombre": {
                                  "type": "string",
                                  "example": "Cristopher"
                                },
                                "apellido_paterno": {
                                  "type": "string",
                                  "example": "Reyes"
                                },
                                "apellido_materno": {
                                  "type": "string",
                                  "example": "Rojas"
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
                                    "telefono_movil": {},
                                    "correo_electronico": {
                                      "type": "string",
                                      "example": "cris_rojas@gmail.com"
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
                              "example": "1997-02-20"
                            },
                            "lugar": {
                              "type": "string",
                              "example": "Estado de México"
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
                            "telefono_movil": {},
                            "correo_electronico": {
                              "type": "string",
                              "example": "cris_rojas@gmail.com"
                            }
                          }
                        },
                        "curp": {
                          "type": "string",
                          "example": "RERC970220MMCJML09"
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
                          "example": "2022-09-09T13:52:33"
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
                                "example": 1177,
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
                                "example": "2022-09-09T13:52:33"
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
                                "properties": {
                                  "id": {
                                    "type": "integer",
                                    "example": 6,
                                    "default": 0
                                  },
                                  "nombre": {
                                    "type": "string",
                                    "example": "Datos Personales  (tal cual aparece en el acta de nacimiento)"
                                  },
                                  "orden": {
                                    "type": "integer",
                                    "example": 0,
                                    "default": 0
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
                                      "example": 31,
                                      "default": 0
                                    },
                                    "nombre": {
                                      "type": "string",
                                      "example": "Estado Civil"
                                    },
                                    "valor": {
                                      "type": "string",
                                      "example": "Casado"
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
  "_id": "62cc652af4a8ba02efae1899:62cc652af4a8ba02efae1892"
}
```
