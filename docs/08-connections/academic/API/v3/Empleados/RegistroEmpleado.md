# Registro

API Registrar Empleado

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
      "post": {
        "summary": "Registro",
        "description": "API Registrar Empleado",
        "operationId": "registro-empleado",
        "requestBody": {
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "properties": {
                  "nombre": {
                    "type": "string",
                    "description": "Nombre del empleado",
                    "default": "Obligatorio"
                  },
                  "apellido_Paterno": {
                    "type": "string",
                    "description": "Apellido Paterno del empleado",
                    "default": "Obligatorio"
                  },
                  "apellido_Materno": {
                    "type": "string",
                    "description": "Apellido Paterno del empleado",
                    "default": "Opcional"
                  },
                  "nombramiento_ID": {
                    "type": "integer",
                    "description": "ID del nombramiento del empleado ( en el caso de que se mande nulo, por defecto se registrara 1)",
                    "default": null,
                    "format": "int32"
                  },
                  "estado_ID": {
                    "type": "integer",
                    "description": "ID del estado de nacimiento del empleado(Referente al catálogo de Estados).",
                    "default": null,
                    "format": "int32"
                  },
                  "fecha_de_nacimiento": {
                    "type": "string",
                    "description": "Es la fecha de nacimiento del empleado, si no se envía se registra la fecha actual.",
                    "default": "Opcional",
                    "format": "date"
                  },
                  "Genero_id": {
                    "type": "integer",
                    "description": "ID del genero del empelado (Los valores podrán ser ( en el caso de que se mande nulo, por defecto se registrara 1)",
                    "default": null,
                    "format": "int32"
                  },
                  "Curp": {
                    "type": "string",
                    "description": "Clave única de registro de población en México",
                    "default": "Opcional"
                  },
                  "Estado_civil_id": {
                    "type": "integer",
                    "description": "ID del Estado civil del empleado ( en el caso de que se mande nulo, por defecto se registrara 1)",
                    "default": null,
                    "format": "int32"
                  },
                  "Domicilio": {
                    "type": "string",
                    "description": "Domicilio del empleado",
                    "default": "Opcional"
                  },
                  "Codigo_Postal": {
                    "type": "integer",
                    "description": "Codigo postal del empleado",
                    "default": null,
                    "format": "int32"
                  },
                  "localidad_geoplaces_id": {
                    "type": "integer",
                    "description": "ID de la localidad de donde vive al empleado",
                    "default": null,
                    "format": "int64"
                  },
                  "correo_electronico": {
                    "type": "string",
                    "description": "Correo electrónico válido del empleado",
                    "default": "Obligatorio"
                  },
                  "telefono_celular": {
                    "type": "string",
                    "description": "Número de teléfono celular del empleado",
                    "default": "Obligatorio"
                  },
                  "telefono_fijo": {
                    "type": "string",
                    "description": "Número de teléfono fijo del empelado",
                    "default": "Opcional"
                  },
                  "plantel_id": {
                    "type": "integer",
                    "description": "ID del plantel elegido por el empleado ( Referente al catalogo de planteles).",
                    "default": null,
                    "format": "int32"
                  },
                  "es_profesor": {
                    "type": "boolean",
                    "description": "Es profesor si es empleado",
                    "default": false
                  },
                  "acceso_sistema": {
                    "type": "boolean",
                    "description": "Acceso al sistema si es empleado",
                    "default": false
                  },
                  "clave": {
                    "type": "string",
                    "description": "Clave del registro del empleado",
                    "default": "Opcional"
                  },
                  "caracteristicas_administrativas": {
                    "type": "boolean",
                    "description": "Caracteristicas administrativas pertenecientes al empleado",
                    "default": false
                  },
                  "contraseña": {
                    "type": "string",
                    "description": "Contraseña del empleado",
                    "default": "Opcional"
                  },
                  "rol_id": {
                    "type": "integer",
                    "description": "ID del rol que pertenece a cada empleado",
                    "default": null,
                    "format": "int32"
                  },
                  "numero_empleado": {
                    "type": "integer",
                    "description": "Numero de empleado",
                    "default": null,
                    "format": "int32"
                  },
                  "departamento_id": {
                    "type": "integer",
                    "description": "ID del departamento al que pertenece el empleado",
                    "default": null,
                    "format": "int32"
                  },
                  "puesto_id": {
                    "type": "string",
                    "description": "ID del puesto al que pertenece el empleado",
                    "default": "Opcional"
                  },
                  "tipo_jornada_id": {
                    "type": "integer",
                    "description": "ID del tipo de jornada al que pertenece el empleado",
                    "default": null,
                    "format": "int32"
                  },
                  "regimen_contrato_id": {
                    "type": "integer",
                    "description": "ID del regimen de contrato al que pertenece el empleado",
                    "default": null,
                    "format": "int32"
                  },
                  "periodicidad_id": {
                    "type": "integer",
                    "description": "ID de la periodicidad al que pertenece el empleado",
                    "default": null,
                    "format": "int32"
                  },
                  "rfc": {
                    "type": "string",
                    "description": "RFC que pertenece al empleado",
                    "default": "Opcional"
                  },
                  "cp_dato_fiscal": {
                    "type": "string",
                    "description": "CP del dato fiscal al que pertenece el empleado",
                    "default": "Opcional"
                  },
                  "regimen_fiscal_id": {
                    "type": "integer",
                    "description": "ID del regimen fiscal al que pertenece al empleado",
                    "default": null,
                    "format": "int32"
                  },
                  "datos_adicionales": {
                    "type": "array",
                    "description": "Datos adicionales a registrar indicando únicamente el nombre y el valor."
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
                    "value": "{\n  \"informacion\": {\n    \"id\": 1151,\n    \"profesor_id\": 143,\n    \"usuario_id\": 156,\n    \"clave\": null,\n    \"nombramiento\": {\n      \"id\": 1,\n      \"nombre\": \"Señor\",\n      \"abreviatura\": \"Sr.\"\n    },\n    \"nombre\": \"Lore\",\n    \"apellido_paterno\": \"Olvera\",\n    \"apellido_materno\": \"Rodríguez\",\n    \"estado_civil\": {\n      \"id\": 1,\n      \"nombre\": \"Soltero\"\n    },\n    \"genero\": {\n      \"id\": 1,\n      \"nombre\": \"Femenino\"\n    },\n    \"informacion_nacimiento\": {\n      \"fecha\": \"2000-03-29\",\n      \"lugar\": null,\n      \"entidad\": {\n        \"id\": 15,\n        \"nombre\": \"Estado de México\",\n        \"abreviatura\": \"MX-MEX\"\n      },\n      \"nacionalidad\": {\n        \"id\": 484,\n        \"nombre\": \"Mexicana\"\n      }\n    },\n    \"curp\": \"ROAJ0412MMCJML09\",\n    \"nss\": null,\n    \"informacion_fiscal\": {\n      \"razon_social\": null,\n      \"rfc\": null,\n      \"codigo_postal\": null,\n      \"regimen_fiscal\": null\n    },\n    \"informacion_profesional\": {\n      \"carrera\": null,\n      \"cedula_profesional\": {\n        \"id\": null,\n        \"fecha\": null\n      }\n    },\n    \"informacion_contacto\": {\n      \"telefono_casa\": null,\n      \"telefono_oficina\": null,\n      \"telefono_movil\": \"7225048174\",\n      \"correo_electronico\": \"lolvera@bit.lat\"\n    },\n    \"domicilio\": {\n      \"calle\": \"Metepec\",\n      \"entre_calle_1\": null,\n      \"entre_calle_2\": null,\n      \"referencia\": null,\n      \"colonia\": {\n        \"id\": 1002492856,\n        \"nombre\": \"Lázaro Cárdenas\"\n      },\n      \"codigo_postal\": \"52148\",\n      \"municipio\": \"Metepec\",\n      \"estado\": \"México\",\n      \"pais\": \"México\",\n      \"region\": null,\n      \"numero_interno\": null,\n      \"numero_externo\": null,\n      \"localidad\": null\n    },\n    \"foto\": null,\n    \"fecha_registro\": \"2022-09-23\",\n    \"plantel\": {\n      \"id\": 1,\n      \"nombre\": \"METEPEC\",\n      \"abreviatura\": \"MET\"\n    },\n    \"activo\": true,\n    \"contratos\": null,\n    \"informacion_adicional\": null\n  },\n  \"resultado\": {\n    \"exito\": true,\n    \"mensaje\": \"La operación se terminó correctamente\",\n    \"detalle\": null\n  }\n}"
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
                          "example": 1151,
                          "default": 0
                        },
                        "profesor_id": {
                          "type": "integer",
                          "example": 143,
                          "default": 0
                        },
                        "usuario_id": {
                          "type": "integer",
                          "example": 156,
                          "default": 0
                        },
                        "clave": {},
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
                          "example": "Lore"
                        },
                        "apellido_paterno": {
                          "type": "string",
                          "example": "Olvera"
                        },
                        "apellido_materno": {
                          "type": "string",
                          "example": "Rodríguez"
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
                              "example": "2000-03-29"
                            },
                            "lugar": {},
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
                                "abreviatura": {
                                  "type": "string",
                                  "example": "MX-MEX"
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
                        "curp": {
                          "type": "string",
                          "example": "ROAJ0412MMCJML09"
                        },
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
                            "telefono_movil": {
                              "type": "string",
                              "example": "7225048174"
                            },
                            "correo_electronico": {
                              "type": "string",
                              "example": "lolvera@bit.lat"
                            }
                          }
                        },
                        "domicilio": {
                          "type": "object",
                          "properties": {
                            "calle": {
                              "type": "string",
                              "example": "Metepec"
                            },
                            "entre_calle_1": {},
                            "entre_calle_2": {},
                            "referencia": {},
                            "colonia": {
                              "type": "object",
                              "properties": {
                                "id": {
                                  "type": "integer",
                                  "example": 1002492856,
                                  "default": 0
                                },
                                "nombre": {
                                  "type": "string",
                                  "example": "Lázaro Cárdenas"
                                }
                              }
                            },
                            "codigo_postal": {
                              "type": "string",
                              "example": "52148"
                            },
                            "municipio": {
                              "type": "string",
                              "example": "Metepec"
                            },
                            "estado": {
                              "type": "string",
                              "example": "México"
                            },
                            "pais": {
                              "type": "string",
                              "example": "México"
                            },
                            "region": {},
                            "numero_interno": {},
                            "numero_externo": {},
                            "localidad": {}
                          }
                        },
                        "foto": {},
                        "fecha_registro": {
                          "type": "string",
                          "example": "2022-09-23"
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
                        "activo": {
                          "type": "boolean",
                          "example": true,
                          "default": true
                        },
                        "contratos": {},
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
                    "value": "{}"
                  }
                },
                "schema": {
                  "type": "object",
                  "properties": {}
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
              "code": "\n{\n    \"nombre\": \"Lore\",\n    \"apellido_paterno\": \"Olvera\",\n    \"apellido_materno\": \"Rodríguez\",\n    \"nombramiento_id\": 1,\n    \"estado_id\": 15,\n    \"fecha_nacimiento\": \"2000-03-29\",\n    \"genero_id\": 1,\n    \"curp\": \"ROAJ0412MMCJML09\",\n    \"estado_civil_id\": 1,\n    \"domicilio\": \"Metepec\",\n    \"codigo_postal\": 61080,\n    \"localidad_geoplaces_id\": 1002492856 ,\n    \"correo_electronico\": \"lolvera@bit.lat\",\n    \"telefono_celular\": \"7225048174\",\n    \"telefono_fijo\": \"\",\n    \"plantel_id\": 1,\n    \"es_profesor\": true,\n    \"acceso_al_sistema\": true, \n    \"clave\": \"\", \n    \"caracteristicas_administrativas\":true, \n    \"contraseña\": \"\", \n    \"rol_id\": 9,\n    \"numero_empleado\": 1, \n    \"departamento_id\": 1 , \n    \"puesto_id\": 1, \n    \"tipo_jornada_id\":1 , \n    \"regimen_contrato_id\":1 ,\n    \"periodicidad_id\": 1, \n    \"rfc\": \"290300\", \n    \"cp_dato_fiscal\": \"\",\n    \"regimen_fiscal_id\": 1, \n    \"datos_adicionales\": [\n      {\n        \"nombre\": \"Estado Civil\",\n        \"valor\": \"Casado\"\n      },\n      {\n        \"nombre\": \" Religión que practica\",\n                \"valor\": \"Católica\"\n      }\n    ]   \n}"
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
  "_id": "62cc652af4a8ba02efae1899:632e293a8b1227001e6c818d"
}
```
