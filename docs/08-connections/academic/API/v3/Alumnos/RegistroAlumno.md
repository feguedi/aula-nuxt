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
    "/schoolcontrol/students": {
      "post": {
        "summary": "Registro",
        "description": "",
        "operationId": "control-escolar-alumnos-registro",
        "requestBody": {
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "required": [
                  "nombre",
                  "apellido_paterno",
                  "apellido_materno",
                  "fecha_nacimiento",
                  "curp",
                  "estado_civil_id",
                  "correo_electronico",
                  "telefono_celular",
                  "plantel_id",
                  "oferta_educativa_id",
                  "plan_estudios_id",
                  "periodo_id",
                  "turno_id"
                ],
                "properties": {
                  "nombre": {
                    "type": "string",
                    "description": "Nombre del alumno",
                    "default": "Obligatorio"
                  },
                  "apellido_paterno": {
                    "type": "string",
                    "description": "Apellido paterno del alumno",
                    "default": "Obligatorio"
                  },
                  "apellido_materno": {
                    "type": "string",
                    "description": "Apellido materno del alumno",
                    "default": "Opcional"
                  },
                  "genero_id": {
                    "type": "integer",
                    "description": "ID del genero del alumno (Los valores podrán ser (1. Femenino, 2. Masculino, 3. No especificado). Si no se envía se registrará como 1. Femenino",
                    "default": null,
                    "format": "int32"
                  },
                  "domicilio": {
                    "type": "string",
                    "description": "Domicilio del alumno",
                    "default": "Opcional"
                  },
                  "localidad_geoplaces_id": {
                    "type": "string",
                    "description": "ID de la localidad de acuerdo al catalogo de geoplaces.",
                    "default": "Opcional"
                  },
                  "codigo_postal": {
                    "type": "integer",
                    "description": "Código postal del alumno.",
                    "default": null,
                    "format": "int32"
                  },
                  "entidad_federativa_id": {
                    "type": "integer",
                    "description": "ID de la entidad federativa del alumno, de acuerdo al catalogo de estados.",
                    "default": null,
                    "format": "int32"
                  },
                  "nacionalidad_id": {
                    "type": "integer",
                    "description": "ID de la nacionalidad del alumno, de acuerdo al catalogo de países.",
                    "default": null,
                    "format": "int32"
                  },
                  "fecha_nacimiento": {
                    "type": "string",
                    "description": "Fecha de nacimiento del alumno",
                    "default": "Obligatorio",
                    "format": "date"
                  },
                  "curp": {
                    "type": "string",
                    "description": "Clave única de registro de población en México",
                    "default": "Opcional"
                  },
                  "estado_civil_id": {
                    "type": "integer",
                    "description": "ID del estado civil del alumno",
                    "default": null,
                    "format": "int32"
                  },
                  "correo_electronico": {
                    "type": "string",
                    "description": "Correo electrónico del alumno",
                    "default": "Obligatorio"
                  },
                  "telefono_celular": {
                    "type": "string",
                    "description": "Teléfono celular del alumno",
                    "default": "Obligatorio"
                  },
                  "telefono_casa": {
                    "type": "string",
                    "description": "Teléfono de casa del alumno",
                    "default": "Opcional"
                  },
                  "plantel_id": {
                    "type": "integer",
                    "description": "ID del plantel al que se registra el alumno .",
                    "default": null,
                    "format": "int32"
                  },
                  "oferta_educativa_id": {
                    "type": "integer",
                    "description": "ID de la oferta educativa a la que se inscribe el alumno.",
                    "default": null,
                    "format": "int32"
                  },
                  "plan_estudios_id": {
                    "type": "integer",
                    "description": "ID del plan de estudios.",
                    "default": null,
                    "format": "int32"
                  },
                  "periodo_id": {
                    "type": "integer",
                    "description": "ID del periodo al que se inscribe el alumno.",
                    "default": null,
                    "format": "int32"
                  },
                  "turno_id": {
                    "type": "integer",
                    "description": "ID del turno al que se inscribe el alumno.",
                    "default": null,
                    "format": "int32"
                  },
                  "grado": {
                    "type": "integer",
                    "description": "Grado al que se inscribe el alumno, si no se especifica se registra 1 por defecto.",
                    "default": null,
                    "format": "int32"
                  },
                  "matricula": {
                    "type": "string",
                    "description": "Si no se especifica una matrícula se intentará generar una con base a la configuración.",
                    "default": "Opcional"
                  },
                  "matricula_opcional": {
                    "type": "string",
                    "description": "Es una matrícula de control alternativa a la principal.",
                    "default": "Opcional"
                  },
                  "familia_id": {
                    "type": "integer",
                    "description": "ID de la familia del alumno, si no se envía se crea la estructura familiar.",
                    "default": null,
                    "format": "int32"
                  },
                  "clave_familia": {
                    "type": "string",
                    "description": "Clave de la familia.",
                    "default": "Opcional"
                  },
                  "jerarquia_familiar_id": {
                    "type": "integer",
                    "description": "ID de la jerarquía del alumno dentro de la familia.",
                    "default": null,
                    "format": "int32"
                  },
                  "datos_adicionales": {
                    "type": "array",
                    "description": "Datos adicionales a registrar indicando únicamente el nombre y el valor.",
                    "items": {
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
                      },
                      "required": [
                        "nombre",
                        "apellido_paterno",
                        "correo_electronico",
                        "plantel_id",
                        "oferta_educativa_id",
                        "periodo_id",
                        "responsable_id"
                      ],
                      "type": "object"
                    }
                  },
                  "plan_pagos": {
                    "type": "array",
                    "description": "Datos del plan de pago a asignar, al alumno registrado",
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
                    "value": "{\n  \"informacion\": {\n    \"id\": 1658,\n    \"matricula\": \"SCRMM-97\",\n    \"matricula_secundaria\": null,\n    \"nombre\": \"Miranda\",\n    \"apellido_paterno\": \"Jimenez\",\n    \"apellido_materno\": \"Olvera\",\n    \"telefono_casa\": null,\n    \"telefono_celular\": \"7223045753\",\n    \"correo\": \"miri_api@gmail.com\",\n    \"informacion_nacimiento\": {\n      \"fecha\": \"2003-03-13\",\n      \"lugar\": null,\n      \"entidad\": {\n        \"id\": 0,\n        \"nombre\": \"Estado de México\",\n        \"abreviatura\": null\n      },\n      \"nacionalidad\": null\n    },\n    \"curp\": \"KUIRHSNAPSLKSMJO\",\n    \"genero\": {\n      \"id\": 2,\n      \"nombre\": \"Masculino\"\n    },\n    \"estado_civil\": {\n      \"id\": 1,\n      \"nombre\": \"Soltero\"\n    },\n    \"foto\": \"\",\n    \"informacion_contacto\": {\n      \"telefono_casa\": null,\n      \"telefono_oficina\": null,\n      \"telefono_movil\": \"7223045753\",\n      \"correo_electronico\": \"miri_api@gmail.com\"\n    },\n    \"familia\": {\n      \"id\": 2787,\n      \"nombre\": \"Jimenez Olvera\",\n      \"tutor\": null,\n      \"fecha_registro\": null,\n      \"publicidad_origen\": null,\n      \"plantel\": null,\n      \"domicilio\": null,\n      \"familiar_emergencia\": null,\n      \"clave\": null,\n      \"integrantes\": []\n    },\n    \"fecha_ingreso\": \"2025-08-18\",\n    \"inscripcion_administrativa\": {\n      \"id\": 11164,\n      \"folio\": \"\",\n      \"alumno\": null,\n      \"plantel\": {\n        \"id\": 10,\n        \"nombre\": \"UNIVERSIDAD ACADEMIC\",\n        \"abreviatura\": \"ACA\"\n      },\n      \"periodo\": {\n        \"id\": 10066,\n        \"nombre\": \"FEB25 - JUL25\",\n        \"abreviatura\": \"Feb 25-Dic 25\",\n        \"abreviatura_corta\": \"25a\",\n        \"fecha_inicio\": \"2025-02-01\",\n        \"fecha_fin\": \"2025-12-31\",\n        \"plan\": null,\n        \"numero_ciclo\": null,\n        \"fecha_administrativa_inicial\": null,\n        \"fecha_administrativa_final\": null,\n        \"fecha_limite_inscripcion\": null,\n        \"fecha_limite_baja\": null,\n        \"fecha_limite_baja_asignatura\": null\n      },\n      \"oferta_educativa\": {\n        \"id\": 130,\n        \"nombre\": \"SCRUM MASTER\",\n        \"abreviatura\": \"SCRMM\",\n        \"plan_estudios\": null\n      },\n      \"estatus\": {\n        \"id\": 5,\n        \"nombre\": \"Nuevo Ingreso\",\n        \"abreviatura\": \"NIN\",\n        \"es_activo\": true,\n        \"considerar_administrativamente\": true,\n        \"considerar_academicamente\": true,\n        \"es_baja\": false,\n        \"fecha\": null,\n        \"observaciones\": null,\n        \"responsable\": {\n          \"id\": 1,\n          \"clave\": null,\n          \"nombre\": \"BIT\",\n          \"apellido_paterno\": \"Technologies\",\n          \"apellido_materno\": \"Admin\",\n          \"nombramiento\": null,\n          \"plantel\": null\n        },\n        \"motivo_baja\": null\n      },\n      \"grado\": {\n        \"id\": 1,\n        \"nombre\": null,\n        \"abreviatura\": null\n      },\n      \"turno\": {\n        \"id\": 1,\n        \"nombre\": \"Matutino\",\n        \"abreviatura\": null\n      },\n      \"grupo_administrativo\": null,\n      \"fecha_inscripcion\": \"2025-08-18\",\n      \"plan_pagos\": {\n        \"tipo_mensaje\": null,\n        \"mensaje\": null,\n        \"venta_folios\": null\n      },\n      \"observaciones\": null\n    },\n    \"plan_pagos\": {\n      \"tipo_mensaje\": null,\n      \"mensaje\": null,\n      \"venta_folios\": null\n    },\n    \"informacion_adicional\": null\n  },\n  \"resultado\": {\n    \"exito\": true,\n    \"mensaje\": \"La operación se terminó correctamente\",\n    \"detalle\": null\n  }\n}"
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
                          "example": 1658,
                          "default": 0
                        },
                        "matricula": {
                          "type": "string",
                          "example": "SCRMM-97"
                        },
                        "matricula_secundaria": {},
                        "nombre": {
                          "type": "string",
                          "example": "Miranda"
                        },
                        "apellido_paterno": {
                          "type": "string",
                          "example": "Jimenez"
                        },
                        "apellido_materno": {
                          "type": "string",
                          "example": "Olvera"
                        },
                        "telefono_casa": {},
                        "telefono_celular": {
                          "type": "string",
                          "example": "7223045753"
                        },
                        "correo": {
                          "type": "string",
                          "example": "miri_api@gmail.com"
                        },
                        "informacion_nacimiento": {
                          "type": "object",
                          "properties": {
                            "fecha": {
                              "type": "string",
                              "example": "2003-03-13"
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
                                  "example": "Estado de México"
                                },
                                "abreviatura": {}
                              }
                            },
                            "nacionalidad": {}
                          }
                        },
                        "curp": {
                          "type": "string",
                          "example": "KUIRHSNAPSLKSMJO"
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
                          "example": ""
                        },
                        "informacion_contacto": {
                          "type": "object",
                          "properties": {
                            "telefono_casa": {},
                            "telefono_oficina": {},
                            "telefono_movil": {
                              "type": "string",
                              "example": "7223045753"
                            },
                            "correo_electronico": {
                              "type": "string",
                              "example": "miri_api@gmail.com"
                            }
                          }
                        },
                        "familia": {
                          "type": "object",
                          "properties": {
                            "id": {
                              "type": "integer",
                              "example": 2787,
                              "default": 0
                            },
                            "nombre": {
                              "type": "string",
                              "example": "Jimenez Olvera"
                            },
                            "tutor": {},
                            "fecha_registro": {},
                            "publicidad_origen": {},
                            "plantel": {},
                            "domicilio": {},
                            "familiar_emergencia": {},
                            "clave": {},
                            "integrantes": {
                              "type": "array",
                              "items": {
                                "type": "object",
                                "properties": {}
                              }
                            }
                          }
                        },
                        "fecha_ingreso": {
                          "type": "string",
                          "example": "2025-08-18"
                        },
                        "inscripcion_administrativa": {
                          "type": "object",
                          "properties": {
                            "id": {
                              "type": "integer",
                              "example": 11164,
                              "default": 0
                            },
                            "folio": {
                              "type": "string",
                              "example": ""
                            },
                            "alumno": {},
                            "plantel": {
                              "type": "object",
                              "properties": {
                                "id": {
                                  "type": "integer",
                                  "example": 10,
                                  "default": 0
                                },
                                "nombre": {
                                  "type": "string",
                                  "example": "UNIVERSIDAD ACADEMIC"
                                },
                                "abreviatura": {
                                  "type": "string",
                                  "example": "ACA"
                                }
                              }
                            },
                            "periodo": {
                              "type": "object",
                              "properties": {
                                "id": {
                                  "type": "integer",
                                  "example": 10066,
                                  "default": 0
                                },
                                "nombre": {
                                  "type": "string",
                                  "example": "FEB25 - JUL25"
                                },
                                "abreviatura": {
                                  "type": "string",
                                  "example": "Feb 25-Dic 25"
                                },
                                "abreviatura_corta": {
                                  "type": "string",
                                  "example": "25a"
                                },
                                "fecha_inicio": {
                                  "type": "string",
                                  "example": "2025-02-01"
                                },
                                "fecha_fin": {
                                  "type": "string",
                                  "example": "2025-12-31"
                                },
                                "plan": {},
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
                                  "example": 130,
                                  "default": 0
                                },
                                "nombre": {
                                  "type": "string",
                                  "example": "SCRUM MASTER"
                                },
                                "abreviatura": {
                                  "type": "string",
                                  "example": "SCRMM"
                                },
                                "plan_estudios": {}
                              }
                            },
                            "estatus": {
                              "type": "object",
                              "properties": {
                                "id": {
                                  "type": "integer",
                                  "example": 5,
                                  "default": 0
                                },
                                "nombre": {
                                  "type": "string",
                                  "example": "Nuevo Ingreso"
                                },
                                "abreviatura": {
                                  "type": "string",
                                  "example": "NIN"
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
                                      "example": 1,
                                      "default": 0
                                    },
                                    "clave": {},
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
                                    "nombramiento": {},
                                    "plantel": {}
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
                              "example": "2025-08-18"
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
                        "plan_pagos": {
                          "type": "object",
                          "properties": {
                            "tipo_mensaje": {},
                            "mensaje": {},
                            "venta_folios": {}
                          }
                        },
                        "informacion_adicional": {}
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
  "_id": "62cc652af4a8ba02efae1899:62cc652af4a8ba02efae188e"
}
```
