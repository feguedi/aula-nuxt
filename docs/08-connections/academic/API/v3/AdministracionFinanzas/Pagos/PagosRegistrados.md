# Pagos

Obtienes los pagos registrados en el sistema.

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
    "/administration/payments/sales/V2": {
      "get": {
        "summary": "Pagos",
        "description": "Obtienes los pagos registrados en el sistema.",
        "operationId": "ventas-copy",
        "parameters": [
          {
            "name": "FolioVenta",
            "in": "query",
            "description": "ID de folio de venta",
            "schema": {
              "type": "integer",
              "format": "int32",
              "default": null
            }
          },
          {
            "name": "Fecha",
            "in": "query",
            "description": "Fecha",
            "schema": {
              "type": "string",
              "format": "date"
            }
          },
          {
            "name": "pageNumber",
            "in": "query",
            "description": "primera fila de resultados",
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
          }
        ],
        "responses": {
          "200": {
            "description": "200",
            "content": {
              "application/json": {
                "examples": {
                  "Result": {
                    "value": "{\n  \"informacion\": {\n    \"tenant\": \n{\n      \"id\": 188,\n      \"alias\": \"institucion\",\n      \"nombre\": \"INSTITUTO DEMO ACADEMIC\"\n    },\n    \"id\": 2,\n    \"folio\": 1,\n    \"fecha_operacion\": \"2019-06-10T16:04:51\",\n    \"estatus\": \"\",\n    \"observaciones\": \"\",\n    \"plantel_operacion\": \"METEPEC\",\n    \"procesado_por\": \"Alan Pérez \",\n    \"metodo_pago\": {\n\n      \"forma\": \"Efectivo\",\n      \"mecanismo\": \"Caja\"\n    },\n    \"montos\": {\n\n      \"total_pagado\": 0.0000,\n      \"comision\": 0.0000,\n      \"abono_importe\": 3500.0000,\n      \"abono_recargo\": 700.0000,\n      \"abono_monto\": 4200.0000,\n      \"abono_saldo_anterior\": 4200.0000\n    },\n    \"transacciones\": {\n\n      \"receptor_banco\": \"\",\n      \"receptor_cuenta\": \"\",\n      \"emisor_banco\": \"\",\n      \"emisor_cuenta\": \"\"\n    },\n    \"factura\": {\n\n      \"pdf\": \"\",\n      \"xml\": \"\",\n      \"uuid\": \"\"\n    },\n    \"alumno\": {\n\n      \"id\": 209,\n      \"matricula\": \"ALU0209\",\n      \"nombre\": \"Heliodoro Alam Simo\",\n      \"curp\": \"\",\n      \"correo_electronico\": \"helio2@gmail.com\"\n    },\n    \"responsable\": {\n\n      \"id\": 5,\n      \"nombre\": \"Alan Pérez \"\n    },\n    \"datos_academicos\": {\n\n      \"periodo\": \"Febrero 2019\",\n      \"plantel\": \"METEPEC\",\n      \"oferta_educativa\": \"LICENCIATURA EN ADMINISTRACIÓN\",\n      \"grado\": 1,\n      \"grupo\": \"LAM2019-MET-1-1\",\n      \"horario\": \"Matutino\",\n      \"inscripcion_folio\": 209,\n      \"inscripcion_fecha\": \"2019-05-30T14:09:36.413\"\n    },\n    \"conceptos\": [\n\n      {\n\n        \"venta\": {\n\n          \"id\": 1727,\n          \"folio\": 1727,\n          \"descripcion\": \"\",\n          \"clasificacion_concepto\": \"Colegiaturas\"\n        },\n        \"nombre\": \" Colegiatura_ Mes de pago: Febrero\",\n        \"tipo\": \"Servicio\",\n        \"etiqueta\": \"\"\n      }\n    ]\n  },\n  \"resultado\": {\n\n    \"exito\": true,\n    \"mensaje\": \"La operación se terminó correctamente\",\n    \"detalle\": null\n  }\n}\n"
                  }
                },
                "schema": {
                  "type": "object",
                  "properties": {
                    "informacion": {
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
                              "example": "INSTITUTO DEMO ACADEMIC"
                            }
                          }
                        },
                        "id": {
                          "type": "integer",
                          "example": 2,
                          "default": 0
                        },
                        "folio": {
                          "type": "integer",
                          "example": 1,
                          "default": 0
                        },
                        "fecha_operacion": {
                          "type": "string",
                          "example": "2019-06-10T16:04:51"
                        },
                        "estatus": {
                          "type": "string",
                          "example": ""
                        },
                        "observaciones": {
                          "type": "string",
                          "example": ""
                        },
                        "plantel_operacion": {
                          "type": "string",
                          "example": "METEPEC"
                        },
                        "procesado_por": {
                          "type": "string",
                          "example": "Alan Pérez "
                        },
                        "metodo_pago": {
                          "type": "object",
                          "properties": {
                            "forma": {
                              "type": "string",
                              "example": "Efectivo"
                            },
                            "mecanismo": {
                              "type": "string",
                              "example": "Caja"
                            }
                          }
                        },
                        "montos": {
                          "type": "object",
                          "properties": {
                            "total_pagado": {
                              "type": "integer",
                              "example": 0,
                              "default": 0
                            },
                            "comision": {
                              "type": "integer",
                              "example": 0,
                              "default": 0
                            },
                            "abono_importe": {
                              "type": "integer",
                              "example": 3500,
                              "default": 0
                            },
                            "abono_recargo": {
                              "type": "integer",
                              "example": 700,
                              "default": 0
                            },
                            "abono_monto": {
                              "type": "integer",
                              "example": 4200,
                              "default": 0
                            },
                            "abono_saldo_anterior": {
                              "type": "integer",
                              "example": 4200,
                              "default": 0
                            }
                          }
                        },
                        "transacciones": {
                          "type": "object",
                          "properties": {
                            "receptor_banco": {
                              "type": "string",
                              "example": ""
                            },
                            "receptor_cuenta": {
                              "type": "string",
                              "example": ""
                            },
                            "emisor_banco": {
                              "type": "string",
                              "example": ""
                            },
                            "emisor_cuenta": {
                              "type": "string",
                              "example": ""
                            }
                          }
                        },
                        "factura": {
                          "type": "object",
                          "properties": {
                            "pdf": {
                              "type": "string",
                              "example": ""
                            },
                            "xml": {
                              "type": "string",
                              "example": ""
                            },
                            "uuid": {
                              "type": "string",
                              "example": ""
                            }
                          }
                        },
                        "alumno": {
                          "type": "object",
                          "properties": {
                            "id": {
                              "type": "integer",
                              "example": 209,
                              "default": 0
                            },
                            "matricula": {
                              "type": "string",
                              "example": "ALU0209"
                            },
                            "nombre": {
                              "type": "string",
                              "example": "Heliodoro Alam Simo"
                            },
                            "curp": {
                              "type": "string",
                              "example": ""
                            },
                            "correo_electronico": {
                              "type": "string",
                              "example": "helio2@gmail.com"
                            }
                          }
                        },
                        "responsable": {
                          "type": "object",
                          "properties": {
                            "id": {
                              "type": "integer",
                              "example": 5,
                              "default": 0
                            },
                            "nombre": {
                              "type": "string",
                              "example": "Alan Pérez "
                            }
                          }
                        },
                        "datos_academicos": {
                          "type": "object",
                          "properties": {
                            "periodo": {
                              "type": "string",
                              "example": "Febrero 2019"
                            },
                            "plantel": {
                              "type": "string",
                              "example": "METEPEC"
                            },
                            "oferta_educativa": {
                              "type": "string",
                              "example": "LICENCIATURA EN ADMINISTRACIÓN"
                            },
                            "grado": {
                              "type": "integer",
                              "example": 1,
                              "default": 0
                            },
                            "grupo": {
                              "type": "string",
                              "example": "LAM2019-MET-1-1"
                            },
                            "horario": {
                              "type": "string",
                              "example": "Matutino"
                            },
                            "inscripcion_folio": {
                              "type": "integer",
                              "example": 209,
                              "default": 0
                            },
                            "inscripcion_fecha": {
                              "type": "string",
                              "example": "2019-05-30T14:09:36.413"
                            }
                          }
                        },
                        "conceptos": {
                          "type": "array",
                          "items": {
                            "type": "object",
                            "properties": {
                              "venta": {
                                "type": "object",
                                "properties": {
                                  "id": {
                                    "type": "integer",
                                    "example": 1727,
                                    "default": 0
                                  },
                                  "folio": {
                                    "type": "integer",
                                    "example": 1727,
                                    "default": 0
                                  },
                                  "descripcion": {
                                    "type": "string",
                                    "example": ""
                                  },
                                  "clasificacion_concepto": {
                                    "type": "string",
                                    "example": "Colegiaturas"
                                  }
                                }
                              },
                              "nombre": {
                                "type": "string",
                                "example": " Colegiatura_ Mes de pago: Febrero"
                              },
                              "tipo": {
                                "type": "string",
                                "example": "Servicio"
                              },
                              "etiqueta": {
                                "type": "string",
                                "example": ""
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
  "_id": "62cc652af4a8ba02efae1899:6902bf84a2c2608e92d8b80d"
}
```
