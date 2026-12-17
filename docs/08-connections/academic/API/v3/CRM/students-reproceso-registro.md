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
    "/crm/students/{AlumnoID}/reprocess": {
      "post": {
        "summary": "Registro",
        "description": "",
        "operationId": "crm-students-reproceso-registro",
        "parameters": [
          {
            "name": "AlumnoID",
            "in": "path",
            "description": "ID del alumno al que se desea registrar un nuevo proceso de prospección.",
            "schema": {
              "type": "integer",
              "format": "int32"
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
                  "plantel_id",
                  "oferta_educativa_id",
                  "responsable_id"
                ],
                "properties": {
                  "plantel_id": {
                    "type": "integer",
                    "description": "ID del plantel elegido por el alumno (Referente al catálogo de planteles).",
                    "format": "int32"
                  },
                  "oferta_educativa_id": {
                    "type": "integer",
                    "description": "ID de la oferta educativa elegida por el alumno (Referente al catálogo de ofertas educativas).",
                    "format": "int32"
                  },
                  "grado": {
                    "type": "integer",
                    "description": "Grado al que se prospecta el alumno, si no se envía se registra 1.",
                    "default": 1,
                    "format": "int32"
                  },
                  "periodo_id": {
                    "type": "integer",
                    "description": "ID del periodo del prospecto (Referente al catalogo de periodos)",
                    "format": "int64"
                  },
                  "proveedor_digital_id": {
                    "type": "integer",
                    "description": "ID del proveedor digital del prospecto (de acuerdo al catálogo de proveedores digitales)",
                    "format": "int32"
                  },
                  "turno_id": {
                    "type": "integer",
                    "description": "ID del turno del prospecto (Referente al catalogo de turnos)",
                    "format": "int32"
                  },
                  "responsable_id": {
                    "type": "integer",
                    "description": "ID del responsable al que se asigna el reproceso.",
                    "default": null,
                    "format": "int32"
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
                    "value": "{\n  \"informacion\": {\n    \"id\": 1111,\n    \"clave\": null,\n    \"nombre\": \"Rodolfo Alejandro\",\n    \"apellido_paterno\": \"Cuevas\",\n    \"apellido_materno\": \"Infante\",\n    \"familia\": {\n      \"id\": 364,\n      \"nombre\": \"Cuevas Infante\",\n      \"tutor\": {\n        \"id\": 748,\n        \"nombre\": \"Lilia\",\n        \"apellido_paterno\": \"Infante\",\n        \"apellido_materno\": \"Morales\",\n        \"jerarquia\": \"Mamá\",\n        \"información_contacto\": {\n          \"telefono_casa\": \"1234567890\",\n          \"telefono_oficina\": null,\n          \"telefono_movil\": null,\n          \"correo_electronico\": \"rcuevas+test@bit.lat\"\n        },\n        \"ocupacion\": {\n          \"nombre\": \"Ama de casa\",\n          \"empresa\": null,\n          \"puesto\": null\n        }\n      },\n      \"fecha_registro\": null,\n      \"publicidad_origen\": null,\n      \"plantel\": null,\n      \"domicilio\": null,\n      \"familiar_emergencia\": null,\n      \"clave\": null\n    },\n    \"genero\": {\n      \"id\": 2,\n      \"nombre\": \"Masculino\"\n    },\n    \"informacion_nacimiento\": {\n      \"fecha\": \"1988-09-01\",\n      \"lugar\": \"Ciudad de México\",\n      \"entidad\": {\n        \"id\": 9,\n        \"nombre\": \"Ciudad de México\",\n        \"abreviatura\": null\n      },\n      \"nacionalidad\": null\n    },\n    \"estado_civil\": {\n      \"id\": 1,\n      \"nombre\": \"Soltero\"\n    },\n    \"ocupacion\": null,\n    \"informacion_contacto\": {\n      \"telefono_casa\": null,\n      \"telefono_oficina\": null,\n      \"telefono_movil\": null,\n      \"correo_electronico\": \"rcuevas+1@bit.lat\"\n    },\n    \"curp\": \"CUIR880901HDFVND07\",\n    \"campania\": {\n      \"id\": 1,\n      \"nombre\": \"2019\"\n    },\n    \"etapa\": {\n      \"id\": 1,\n      \"nombre\": \"Prospecto\"\n    },\n    \"estatus_escolar\": {\n      \"id\": 1,\n      \"nombre\": \"Prospecto\"\n    },\n    \"plantel_registro\": {\n      \"id\": 1,\n      \"nombre\": \"METEPEC\",\n      \"abreviatura\": \"MET\"\n    },\n    \"antecedente_escolar\": null,\n    \"observaciones\": \"Prospecto registrado con API\",\n    \"agente_responsable\": null,\n    \"fecha_registro_prospecto\": \"2022-09-01\",\n    \"fecha_registro_aspirante\": null,\n    \"fecha_registro_admitido\": null,\n    \"fecha_modificacion\": \"2022-09-01T18:00:10\",\n    \"proceso_cancelado\": null,\n    \"revisado\": false,\n    \"fecha_revision\": null,\n    \"intereses\": [\n      {\n        \"id\": 1176,\n        \"estatus_escolar\": {\n          \"id\": 1,\n          \"nombre\": \"Prospecto\"\n        },\n        \"plantel\": {\n          \"id\": 1,\n          \"nombre\": \"METEPEC\",\n          \"abreviatura\": \"MET\"\n        },\n        \"oferta_educativa\": {\n          \"id\": 1,\n          \"nombre\": \"LICENCIATURA EN ADMINISTRACIÓN\",\n          \"abreviatura\": \"LAM\"\n        },\n        \"periodo\": {\n          \"id\": 20,\n          \"nombre\": \"2022 - 2\",\n          \"abreviatura\": \"Ago 22-Ene 23\",\n          \"abreviatura_corta\": \"22\",\n          \"fecha_inicio\": null,\n          \"fecha_fin\": null,\n          \"plan\": null,\n          \"numero_ciclo\": null,\n          \"fecha_administrativa_inicial\": null,\n          \"fecha_administrativa_final\": null,\n          \"fecha_limite_inscripcion\": null,\n          \"fecha_limite_baja\": null,\n          \"fecha_limite_baja_asignatura\": null\n        },\n        \"turno\": null,\n        \"grado\": {\n          \"id\": 1,\n          \"nombre\": null,\n          \"abreviatura\": null\n        },\n        \"fecha_interes\": \"2022-09-09T13:45:37\",\n        \"fecha_inscripcion_interes\": null\n      }\n    ],\n    \"alumno_relacionado\": null,\n    \"seguimiento\": null,\n    \"proveedor_digital\": null,\n    \"informacion_adicional\": [\n      {\n        \"categoria\": {\n          \"id\": 6,\n          \"nombre\": \"Datos Personales  (tal cual aparece en el acta de nacimiento)\",\n          \"orden\": 0\n        },\n        \"datos\": [\n          {\n            \"id\": 31,\n            \"nombre\": \"Estado Civil\",\n            \"valor\": \"Soltero\"\n          }\n        ]\n      },\n      {\n        \"categoria\": {\n          \"id\": 13,\n          \"nombre\": \"Datos Laborales\",\n          \"orden\": 0\n        },\n        \"datos\": [\n          {\n            \"id\": 57,\n            \"nombre\": \"¿Labora actualmente?\",\n            \"valor\": \"Si\"\n          }\n        ]\n      }\n    ]\n  },\n  \"resultado\": {\n    \"exito\": true,\n    \"mensaje\": \"La operación se terminó correctamente\",\n    \"detalle\": null\n  }\n}"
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
                          "example": 1111,
                          "default": 0
                        },
                        "clave": {},
                        "nombre": {
                          "type": "string",
                          "example": "Rodolfo Alejandro"
                        },
                        "apellido_paterno": {
                          "type": "string",
                          "example": "Cuevas"
                        },
                        "apellido_materno": {
                          "type": "string",
                          "example": "Infante"
                        },
                        "familia": {
                          "type": "object",
                          "properties": {
                            "id": {
                              "type": "integer",
                              "example": 364,
                              "default": 0
                            },
                            "nombre": {
                              "type": "string",
                              "example": "Cuevas Infante"
                            },
                            "tutor": {
                              "type": "object",
                              "properties": {
                                "id": {
                                  "type": "integer",
                                  "example": 748,
                                  "default": 0
                                },
                                "nombre": {
                                  "type": "string",
                                  "example": "Lilia"
                                },
                                "apellido_paterno": {
                                  "type": "string",
                                  "example": "Infante"
                                },
                                "apellido_materno": {
                                  "type": "string",
                                  "example": "Morales"
                                },
                                "jerarquia": {
                                  "type": "string",
                                  "example": "Mamá"
                                },
                                "información_contacto": {
                                  "type": "object",
                                  "properties": {
                                    "telefono_casa": {
                                      "type": "string",
                                      "example": "1234567890"
                                    },
                                    "telefono_oficina": {},
                                    "telefono_movil": {},
                                    "correo_electronico": {
                                      "type": "string",
                                      "example": "rcuevas+test@bit.lat"
                                    }
                                  }
                                },
                                "ocupacion": {
                                  "type": "object",
                                  "properties": {
                                    "nombre": {
                                      "type": "string",
                                      "example": "Ama de casa"
                                    },
                                    "empresa": {},
                                    "puesto": {}
                                  }
                                }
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
                              "example": "1988-09-01"
                            },
                            "lugar": {
                              "type": "string",
                              "example": "Ciudad de México"
                            },
                            "entidad": {
                              "type": "object",
                              "properties": {
                                "id": {
                                  "type": "integer",
                                  "example": 9,
                                  "default": 0
                                },
                                "nombre": {
                                  "type": "string",
                                  "example": "Ciudad de México"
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
                              "example": "rcuevas+1@bit.lat"
                            }
                          }
                        },
                        "curp": {
                          "type": "string",
                          "example": "CUIR880901HDFVND07"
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
                          "example": "2022-09-01"
                        },
                        "fecha_registro_aspirante": {},
                        "fecha_registro_admitido": {},
                        "fecha_modificacion": {
                          "type": "string",
                          "example": "2022-09-01T18:00:10"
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
                                "example": 1176,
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
                                "example": "2022-09-09T13:45:37"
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
                                      "example": "Soltero"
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
                  "Result": {
                    "value": ""
                  }
                }
              }
            }
          }
        },
        "deprecated": false,
        "x-readme": {
          "code-samples": [
            {
              "language": "text",
              "code": "{\n    \"plantel_id\": 1,\n    \"oferta_educativa_id\": 1,\n    \"grado\": null,\n    \"periodo_id\": null,\n    \"proveedor_digital_id\": null,\n    \"turno_id\": null,\n    \"responsable_id\": 1\n}"
            }
          ],
          "samples-languages": [
            "text"
          ]
        }
      }
    }
  },
  "x-readme": {
    "headers": [],
    "explorer-enabled": true,
    "proxy-enabled": true
  },
  "x-readme-fauxas": true,
  "_id": "62cc652af4a8ba02efae1899:630fa1442e34e6009a2d8974"
}
```
