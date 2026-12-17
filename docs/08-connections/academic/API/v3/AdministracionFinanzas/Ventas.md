# Ventas

Obtiene las ventas registradas en el sistema.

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
    "/administration/sales/V2": {
      "get": {
        "summary": "Ventas",
        "description": "Obtiene las ventas registradas en el sistema.",
        "operationId": "ventas",
        "parameters": [
          {
            "name": "FolioVenta",
            "in": "query",
            "description": "Folio de la venta",
            "schema": {
              "type": "integer",
              "format": "int64",
              "default": 0
            }
          },
          {
            "name": "FechaInicio",
            "in": "query",
            "description": "Fecha Inicial con rango de un mes",
            "schema": {
              "type": "string",
              "format": "date"
            }
          },
          {
            "name": "FechaFin",
            "in": "query",
            "description": "Fecha Fin con un rango de un mes",
            "schema": {
              "type": "string",
              "format": "date"
            }
          },
          {
            "name": "pageNumber",
            "in": "query",
            "description": "Primera fila de resultados",
            "schema": {
              "type": "integer",
              "format": "int32",
              "default": 1
            }
          },
          {
            "name": "rowsPerPage",
            "in": "query",
            "description": "Total de filas",
            "schema": {
              "type": "integer",
              "format": "int32",
              "default": 15
            }
          },
          {
            "name": "soloSaldadas",
            "in": "query",
            "description": "ID de ventas saldadas",
            "schema": {
              "type": "boolean",
              "default": false
            }
          },
          {
            "name": "conPagos",
            "in": "query",
            "description": "ID pago de la venta",
            "schema": {
              "type": "boolean",
              "default": false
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
                    "value": "{\n  \"informacion\": [\n    {\n      \"tenant\": {\n        \"id\": 188,\n        \"alias\": \"institucion\",\n        \"nombre\": \"UNIVERSIDAD BIT TECHNOLOGIES\"\n      },\n      \"id\": 37465,\n      \"folio\": 1754,\n      \"fecha_operacion\": \"2026-05-04T18:24:04\",\n      \"observaciones\": \"\",\n      \"permite_pagos_multiples\": true,\n      \"permisos_pago_referenciado\": true,\n      \"permisos_pago_en_linea\": true,\n      \"venta_pagos\": false,\n      \"montos\": {\n        \"cantidad_total\": 2.0,\n        \"precio_unitario_total\": 1.7242,\n        \"subtotal_total\": 1.7242,\n        \"beca_total\": 0.0000,\n        \"descuento_total\": 0.0000,\n        \"saldo_pendiente_total\": 1.7242,\n        \"recargos_total\": 0.0000,\n        \"importe_total\": 2.0000,\n        \"impuesto_total\": 0.2758,\n        \"monto_total\": 2.0000\n      },\n      \"alumno\": {\n        \"id\": 1490,\n        \"tipo_persona\": 1,\n        \"matricula\": \"SCRM-01\",\n        \"nombre\": \"David González Velázquez\",\n        \"apellido_paterno\": null,\n        \"apellido_materno\": null,\n        \"curp\": \"GOVD921125HMCNLV03\",\n        \"sexo_nombre\": \"Masculino\",\n        \"contactos\": {\n          \"telefono_personal\": \"2170067\",\n          \"telefono_movil\": \"7224239927\",\n          \"telefono_trabajo\": null,\n          \"correo_electronico\": \"dgonzalez@bit.lat\"\n        },\n        \"foto\": \"https://d1e18x1focdnv1.cloudfront.net/institucion/Perfiles/Alumnos/790e13b8_2cfa_4b2a_8640_1c5b59ef89bc5.jpg\",\n        \"estado_civil\": null\n      },\n      \"datos_fiscales\": {\n        \"rfc\": \"GOVD921125GG8\",\n        \"razon_social\": \"ACADEMIC SA DE CV\",\n        \"regimen_fiscal\": \"Sueldos y Salarios e Ingresos Asimilados a Salarios\",\n        \"regimen_fiscal_clave\": \"605\",\n        \"codigo_postal\": \"52167\"\n      },\n      \"folio_periodo\": 10073,\n      \"responsable\": {\n        \"id\": 1,\n        \"nombre\": \"Bit Technologies Admin\",\n        \"familiar\": \"\",\n        \"contacto\": {\n          \"telefono_casa\": null,\n          \"telefono_movil\": null,\n          \"correo\": \"academic@bittech.mx\"\n        }\n      },\n      \"concepto\": [\n        {\n          \"id\": 37458,\n          \"nombre\": \" Colegiatura_ Mes de pago: Junio\",\n          \"descripcion\": \"\",\n          \"mes_aplicado\": \"Junio\",\n          \"fecha_limite\": \"2026-06-15 00:00:00\",\n          \"dias_para_vencer\": 21,\n          \"clasificacion\": \"Colegiaturas\",\n          \"plan_pagos\": {\n            \"id\": 103,\n            \"nombre\": \"Scrum - SEM(6) Febrero\",\n            \"tipo\": \"Semestral\"\n          },\n          \"montos\": {\n            \"cantidad\": 1.00,\n            \"precio_unitario\": 0.8621,\n            \"subtotal\": 0.8621,\n            \"beca\": 0.0000,\n            \"descuento\": 0.0000,\n            \"saldo_pendiente\": 0.8621,\n            \"recargos\": 0.0000,\n            \"importe\": 0.8621,\n            \"impuesto\": 0.1379,\n            \"total\": 1.0000\n          },\n          \"beca\": {\n            \"id\": 0,\n            \"nombre\": \"\",\n            \"monto\": 0.0000,\n            \"porcentaje\": 0,\n            \"tipo_beca\": {\n              \"id\": 0,\n              \"nombre\": \"\"\n            }\n          },\n          \"descuento\": {\n            \"id\": 0,\n            \"monto\": 0.000,\n            \"porcentaje\": 0,\n            \"tipo\": {\n              \"id\": 0,\n              \"nombre\": \"\"\n            },\n            \"dias_habiles\": false,\n            \"fecha_limite\": null\n          },\n          \"recargo\": {\n            \"monto\": 0.0000,\n            \"porcentaje\": 0,\n            \"fecha_limite\": \"2026-06-15 00:00:00\"\n          }\n        },\n        {\n          \"id\": 37459,\n          \"nombre\": \" Colegiatura_ Mes de pago: Julio\",\n          \"descripcion\": \"\",\n          \"mes_aplicado\": \"Julio\",\n          \"fecha_limite\": \"2026-06-15 00:00:00\",\n          \"dias_para_vencer\": 21,\n          \"clasificacion\": \"Colegiaturas\",\n          \"plan_pagos\": {\n            \"id\": 103,\n            \"nombre\": \"Scrum - SEM(6) Febrero\",\n            \"tipo\": \"Semestral\"\n          },\n          \"montos\": {\n            \"cantidad\": 1.00,\n            \"precio_unitario\": 0.8621,\n            \"subtotal\": 0.8621,\n            \"beca\": 0.0000,\n            \"descuento\": 0.0000,\n            \"saldo_pendiente\": 0.8621,\n            \"recargos\": 0.0000,\n            \"importe\": 0.8621,\n            \"impuesto\": 0.1379,\n            \"total\": 1.0000\n          },\n          \"beca\": {\n            \"id\": 0,\n            \"nombre\": \"\",\n            \"monto\": 0.0000,\n            \"porcentaje\": 0,\n            \"tipo_beca\": {\n              \"id\": 0,\n              \"nombre\": \"\"\n            }\n          },\n          \"descuento\": {\n            \"id\": 0,\n            \"monto\": 0.000,\n            \"porcentaje\": 0,\n            \"tipo\": {\n              \"id\": 0,\n              \"nombre\": \"\"\n            },\n            \"dias_habiles\": false,\n            \"fecha_limite\": null\n          },\n          \"recargo\": {\n            \"monto\": 0.0000,\n            \"porcentaje\": 0,\n            \"fecha_limite\": \"2026-06-15 00:00:00\"\n          }\n        }\n      ],\n      \"datos_academicos\": {\n        \"periodo\": \"2026-1\",\n        \"plantel\": \"UNIVERSIDAD ACADEMIC\",\n        \"oferta_educativa\": \"SCRUM MASTER\",\n        \"grado\": 7,\n        \"horario\": \"Matutino\",\n        \"inscripcion_folio\": 11236,\n        \"inscripcion_fecha\": \"2026-05-04T00:00:00\"\n      }\n    }\n  ],\n  \"resultado\": {\n    \"exito\": true,\n    \"mensaje\": \"La operación se terminó correctamente\",\n    \"detalle\": null\n  },\n  \"meta\": {\n    \"paginacion\": {\n      \"total_resultados\": 1,\n      \"total_paginas\": 1,\n      \"pagina_actual\": 1,\n      \"filas_por_pagina\": 5,\n      \"primera_pagina\": \"https://developertest.academic.lat/v3/administration/sales/V2?FolioVenta=37465&Fecha=2026-05-13&pageNumber=1&rowsPerPage=5\",\n      \"pagina_anterior\": null,\n      \"siguiente_pagina\": null,\n      \"ultima_pagina\": \"https://developertest.academic.lat/v3/administration/sales/V2?FolioVenta=37465&Fecha=2026-05-13&pageNumber=1&rowsPerPage=5\"\n    }\n  }\n}"
                  }
                },
                "schema": {
                  "type": "object",
                  "properties": {
                    "informacion": {
                      "type": "array",
                      "items": {
                        "type": "object",
                        "properties": {
                          "tenant": {
                            "type": "object",
                            "properties": {
                              "id": {
                                "type": "integer",
                                "example": 188,
                                "default": 0
                              },
                              "alias": {
                                "type": "string",
                                "example": "institucion"
                              },
                              "nombre": {
                                "type": "string",
                                "example": "UNIVERSIDAD BIT TECHNOLOGIES"
                              }
                            }
                          },
                          "id": {
                            "type": "integer",
                            "example": 37465,
                            "default": 0
                          },
                          "folio": {
                            "type": "integer",
                            "example": 1754,
                            "default": 0
                          },
                          "fecha_operacion": {
                            "type": "string",
                            "example": "2026-05-04T18:24:04"
                          },
                          "observaciones": {
                            "type": "string",
                            "example": ""
                          },
                          "permite_pagos_multiples": {
                            "type": "boolean",
                            "example": true,
                            "default": true
                          },
                          "permisos_pago_referenciado": {
                            "type": "boolean",
                            "example": true,
                            "default": true
                          },
                          "permisos_pago_en_linea": {
                            "type": "boolean",
                            "example": true,
                            "default": true
                          },
                          "venta_pagos": {
                            "type": "boolean",
                            "example": false,
                            "default": true
                          },
                          "montos": {
                            "type": "object",
                            "properties": {
                              "cantidad_total": {
                                "type": "integer",
                                "example": 2,
                                "default": 0
                              },
                              "precio_unitario_total": {
                                "type": "number",
                                "example": 1.7242,
                                "default": 0
                              },
                              "subtotal_total": {
                                "type": "number",
                                "example": 1.7242,
                                "default": 0
                              },
                              "beca_total": {
                                "type": "integer",
                                "example": 0,
                                "default": 0
                              },
                              "descuento_total": {
                                "type": "integer",
                                "example": 0,
                                "default": 0
                              },
                              "saldo_pendiente_total": {
                                "type": "number",
                                "example": 1.7242,
                                "default": 0
                              },
                              "recargos_total": {
                                "type": "integer",
                                "example": 0,
                                "default": 0
                              },
                              "importe_total": {
                                "type": "integer",
                                "example": 2,
                                "default": 0
                              },
                              "impuesto_total": {
                                "type": "number",
                                "example": 0.2758,
                                "default": 0
                              },
                              "monto_total": {
                                "type": "integer",
                                "example": 2,
                                "default": 0
                              }
                            }
                          },
                          "alumno": {
                            "type": "object",
                            "properties": {
                              "id": {
                                "type": "integer",
                                "example": 1490,
                                "default": 0
                              },
                              "tipo_persona": {
                                "type": "integer",
                                "example": 1,
                                "default": 0
                              },
                              "matricula": {
                                "type": "string",
                                "example": "SCRM-01"
                              },
                              "nombre": {
                                "type": "string",
                                "example": "David González Velázquez"
                              },
                              "apellido_paterno": {},
                              "apellido_materno": {},
                              "curp": {
                                "type": "string",
                                "example": "GOVD921125HMCNLV03"
                              },
                              "sexo_nombre": {
                                "type": "string",
                                "example": "Masculino"
                              },
                              "contactos": {
                                "type": "object",
                                "properties": {
                                  "telefono_personal": {
                                    "type": "string",
                                    "example": "2170067"
                                  },
                                  "telefono_movil": {
                                    "type": "string",
                                    "example": "7224239927"
                                  },
                                  "telefono_trabajo": {},
                                  "correo_electronico": {
                                    "type": "string",
                                    "example": "dgonzalez@bit.lat"
                                  }
                                }
                              },
                              "foto": {
                                "type": "string",
                                "example": "https://d1e18x1focdnv1.cloudfront.net/institucion/Perfiles/Alumnos/790e13b8_2cfa_4b2a_8640_1c5b59ef89bc5.jpg"
                              },
                              "estado_civil": {}
                            }
                          },
                          "datos_fiscales": {
                            "type": "object",
                            "properties": {
                              "rfc": {
                                "type": "string",
                                "example": "GOVD921125GG8"
                              },
                              "razon_social": {
                                "type": "string",
                                "example": "ACADEMIC SA DE CV"
                              },
                              "regimen_fiscal": {
                                "type": "string",
                                "example": "Sueldos y Salarios e Ingresos Asimilados a Salarios"
                              },
                              "regimen_fiscal_clave": {
                                "type": "string",
                                "example": "605"
                              },
                              "codigo_postal": {
                                "type": "string",
                                "example": "52167"
                              }
                            }
                          },
                          "folio_periodo": {
                            "type": "integer",
                            "example": 10073,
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
                                "example": "Bit Technologies Admin"
                              },
                              "familiar": {
                                "type": "string",
                                "example": ""
                              },
                              "contacto": {
                                "type": "object",
                                "properties": {
                                  "telefono_casa": {},
                                  "telefono_movil": {},
                                  "correo": {
                                    "type": "string",
                                    "example": "academic@bittech.mx"
                                  }
                                }
                              }
                            }
                          },
                          "concepto": {
                            "type": "array",
                            "items": {
                              "type": "object",
                              "properties": {
                                "id": {
                                  "type": "integer",
                                  "example": 37458,
                                  "default": 0
                                },
                                "nombre": {
                                  "type": "string",
                                  "example": " Colegiatura_ Mes de pago: Junio"
                                },
                                "descripcion": {
                                  "type": "string",
                                  "example": ""
                                },
                                "mes_aplicado": {
                                  "type": "string",
                                  "example": "Junio"
                                },
                                "fecha_limite": {
                                  "type": "string",
                                  "example": "2026-06-15 00:00:00"
                                },
                                "dias_para_vencer": {
                                  "type": "integer",
                                  "example": 21,
                                  "default": 0
                                },
                                "clasificacion": {
                                  "type": "string",
                                  "example": "Colegiaturas"
                                },
                                "plan_pagos": {
                                  "type": "object",
                                  "properties": {
                                    "id": {
                                      "type": "integer",
                                      "example": 103,
                                      "default": 0
                                    },
                                    "nombre": {
                                      "type": "string",
                                      "example": "Scrum - SEM(6) Febrero"
                                    },
                                    "tipo": {
                                      "type": "string",
                                      "example": "Semestral"
                                    }
                                  }
                                },
                                "montos": {
                                  "type": "object",
                                  "properties": {
                                    "cantidad": {
                                      "type": "integer",
                                      "example": 1,
                                      "default": 0
                                    },
                                    "precio_unitario": {
                                      "type": "number",
                                      "example": 0.8621,
                                      "default": 0
                                    },
                                    "subtotal": {
                                      "type": "number",
                                      "example": 0.8621,
                                      "default": 0
                                    },
                                    "beca": {
                                      "type": "integer",
                                      "example": 0,
                                      "default": 0
                                    },
                                    "descuento": {
                                      "type": "integer",
                                      "example": 0,
                                      "default": 0
                                    },
                                    "saldo_pendiente": {
                                      "type": "number",
                                      "example": 0.8621,
                                      "default": 0
                                    },
                                    "recargos": {
                                      "type": "integer",
                                      "example": 0,
                                      "default": 0
                                    },
                                    "importe": {
                                      "type": "number",
                                      "example": 0.8621,
                                      "default": 0
                                    },
                                    "impuesto": {
                                      "type": "number",
                                      "example": 0.1379,
                                      "default": 0
                                    },
                                    "total": {
                                      "type": "integer",
                                      "example": 1,
                                      "default": 0
                                    }
                                  }
                                },
                                "beca": {
                                  "type": "object",
                                  "properties": {
                                    "id": {
                                      "type": "integer",
                                      "example": 0,
                                      "default": 0
                                    },
                                    "nombre": {
                                      "type": "string",
                                      "example": ""
                                    },
                                    "monto": {
                                      "type": "integer",
                                      "example": 0,
                                      "default": 0
                                    },
                                    "porcentaje": {
                                      "type": "integer",
                                      "example": 0,
                                      "default": 0
                                    },
                                    "tipo_beca": {
                                      "type": "object",
                                      "properties": {
                                        "id": {
                                          "type": "integer",
                                          "example": 0,
                                          "default": 0
                                        },
                                        "nombre": {
                                          "type": "string",
                                          "example": ""
                                        }
                                      }
                                    }
                                  }
                                },
                                "descuento": {
                                  "type": "object",
                                  "properties": {
                                    "id": {
                                      "type": "integer",
                                      "example": 0,
                                      "default": 0
                                    },
                                    "monto": {
                                      "type": "integer",
                                      "example": 0,
                                      "default": 0
                                    },
                                    "porcentaje": {
                                      "type": "integer",
                                      "example": 0,
                                      "default": 0
                                    },
                                    "tipo": {
                                      "type": "object",
                                      "properties": {
                                        "id": {
                                          "type": "integer",
                                          "example": 0,
                                          "default": 0
                                        },
                                        "nombre": {
                                          "type": "string",
                                          "example": ""
                                        }
                                      }
                                    },
                                    "dias_habiles": {
                                      "type": "boolean",
                                      "example": false,
                                      "default": true
                                    },
                                    "fecha_limite": {}
                                  }
                                },
                                "recargo": {
                                  "type": "object",
                                  "properties": {
                                    "monto": {
                                      "type": "integer",
                                      "example": 0,
                                      "default": 0
                                    },
                                    "porcentaje": {
                                      "type": "integer",
                                      "example": 0,
                                      "default": 0
                                    },
                                    "fecha_limite": {
                                      "type": "string",
                                      "example": "2026-06-15 00:00:00"
                                    }
                                  }
                                }
                              }
                            }
                          },
                          "datos_academicos": {
                            "type": "object",
                            "properties": {
                              "periodo": {
                                "type": "string",
                                "example": "2026-1"
                              },
                              "plantel": {
                                "type": "string",
                                "example": "UNIVERSIDAD ACADEMIC"
                              },
                              "oferta_educativa": {
                                "type": "string",
                                "example": "SCRUM MASTER"
                              },
                              "grado": {
                                "type": "integer",
                                "example": 7,
                                "default": 0
                              },
                              "horario": {
                                "type": "string",
                                "example": "Matutino"
                              },
                              "inscripcion_folio": {
                                "type": "integer",
                                "example": 11236,
                                "default": 0
                              },
                              "inscripcion_fecha": {
                                "type": "string",
                                "example": "2026-05-04T00:00:00"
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
                              "example": 1,
                              "default": 0
                            },
                            "total_paginas": {
                              "type": "integer",
                              "example": 1,
                              "default": 0
                            },
                            "pagina_actual": {
                              "type": "integer",
                              "example": 1,
                              "default": 0
                            },
                            "filas_por_pagina": {
                              "type": "integer",
                              "example": 5,
                              "default": 0
                            },
                            "primera_pagina": {
                              "type": "string",
                              "example": "https://developertest.academic.lat/v3/administration/sales/V2?FolioVenta=37465&Fecha=2026-05-13&pageNumber=1&rowsPerPage=5"
                            },
                            "pagina_anterior": {},
                            "siguiente_pagina": {},
                            "ultima_pagina": {
                              "type": "string",
                              "example": "https://developertest.academic.lat/v3/administration/sales/V2?FolioVenta=37465&Fecha=2026-05-13&pageNumber=1&rowsPerPage=5"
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
  "_id": "62cc652af4a8ba02efae1899:69013b1a87a6909b44ccf103"
}
```
