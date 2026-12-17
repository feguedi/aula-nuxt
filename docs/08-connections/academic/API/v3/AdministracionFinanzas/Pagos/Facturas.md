# Facturas

Obtiene los comprobantes fiscales (CFDI) registrados en el sistema.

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
    "/administration/payments/sales/invoice/V2": {
      "get": {
        "summary": "Facturas",
        "description": "Obtiene los comprobantes fiscales (CFDI) registrados en el sistema.",
        "operationId": "pagos-copy",
        "parameters": [
          {
            "name": "FolioPago",
            "in": "query",
            "description": "ID de folio del pago",
            "schema": {
              "type": "integer",
              "format": "int32"
            }
          },
          {
            "name": "RfcEmisor",
            "in": "query",
            "description": "rfc del emisor",
            "schema": {
              "type": "string"
            }
          },
          {
            "name": "Fecha",
            "in": "query",
            "description": "Fecha de factura",
            "schema": {
              "type": "string",
              "format": "date"
            }
          },
          {
            "name": "pageNumber",
            "in": "query",
            "description": "rowsPerPage",
            "schema": {
              "type": "integer",
              "format": "int32"
            }
          },
          {
            "name": "rowsPerPage",
            "in": "query",
            "description": "Numero de filas por paginas",
            "schema": {
              "type": "integer",
              "format": "int32"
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
                    "value": "{\n  \"informacion\": [\n    {\n      \"tenant\": {\n        \"id\": 121,\n        \"alias\": \"alfa\",\n        \"nombre\": \"INSTITUTO PROJECTS\"\n      },\n      \"uuid\": \"5E6D78A2-F6D2-4272-B230-4F1252673AE0\",\n      \"folio\": \"A-18\",\n      \"fecha\": \"2025-08-20T11:54:25.25\",\n      \"monto\": 2500.0000,\n      \"conceptos\": \" Colegiatura Mes de pago: Mayo\",\n      \"receptor\": {\n        \"razon_social\": \"PÚBLICO GENERAL NACIONAL\",\n        \"rfc\": \"XAXX010101000\"\n      },\n      \"emisor\": {\n        \"razon_social\": \"BIT TECHNOLOGIES MEXICO\",\n        \"rfc\": \"BTM070202365\"\n      },\n      \"url\": {\n        \"pdf\": \"https://d3g4v0cf6ioz32.cloudfront.net/alfa/Facturacion/Facturas/PDF/BTM070202365_A18_20250820T120547_5E6D78A2F6D24272B2304F1252673AE0.pdf\",\n        \"xml\": \"https://d3g4v0cf6ioz32.cloudfront.net/alfa/Facturacion/Facturas/XML/BTM070202365_A18_20250820T120547_5E6D78A2F6D24272B2304F1252673AE0.xml\",\n        \"uuid\": \"5E6D78A2-F6D2-4272-B230-4F1252673AE0\"\n      }\n    },\n    {\n      \"tenant\": {\n        \"id\": 121,\n        \"alias\": \"alfa\",\n        \"nombre\": \"INSTITUTO PROJECTS\"\n      },\n      \"uuid\": \"5E6D78A2-F6D2-4272-B230-4F1252673AE0\",\n      \"folio\": \"A-18\",\n      \"fecha\": \"2025-08-20T11:54:25.25\",\n      \"monto\": 2500.0000,\n      \"conceptos\": \" Colegiatura Mes de pago: Mayo\",\n      \"receptor\": {\n        \"razon_social\": \"PÚBLICO GENERAL NACIONAL\",\n        \"rfc\": \"XAXX010101000\"\n      },\n      \"emisor\": {\n        \"razon_social\": \"BIT TECHNOLOGIES MEXICO\",\n        \"rfc\": \"BTM070202365\"\n      },\n      \"url\": {\n        \"pdf\": \"https://d3g4v0cf6ioz32.cloudfront.net/alfa/Facturacion/Facturas/PDF/BTM070202365_A18_20250820T120547_5E6D78A2F6D24272B2304F1252673AE0.pdf\",\n        \"xml\": \"https://d3g4v0cf6ioz32.cloudfront.net/alfa/Facturacion/Facturas/XML/BTM070202365_A18_20250820T120547_5E6D78A2F6D24272B2304F1252673AE0.xml\",\n        \"uuid\": \"5E6D78A2-F6D2-4272-B230-4F1252673AE0\"\n      }\n    },\n    {\n      \"tenant\": {\n        \"id\": 121,\n        \"alias\": \"alfa\",\n        \"nombre\": \"INSTITUTO PROJECTS\"\n      },\n      \"uuid\": \"5E6D78A2-F6D2-4272-B230-4F1252673AE0\",\n      \"folio\": \"A-18\",\n      \"fecha\": \"2025-08-20T11:54:25.25\",\n      \"monto\": 2500.0000,\n      \"conceptos\": \" Colegiatura Mes de pago: Mayo\",\n      \"receptor\": {\n        \"razon_social\": \"PÚBLICO GENERAL NACIONAL\",\n        \"rfc\": \"XAXX010101000\"\n      },\n      \"emisor\": {\n        \"razon_social\": \"BIT TECHNOLOGIES MEXICO\",\n        \"rfc\": \"BTM070202365\"\n      },\n      \"url\": {\n        \"pdf\": \"https://d3g4v0cf6ioz32.cloudfront.net/alfa/Facturacion/Facturas/PDF/BTM070202365_A18_20250820T120547_5E6D78A2F6D24272B2304F1252673AE0.pdf\",\n        \"xml\": \"https://d3g4v0cf6ioz32.cloudfront.net/alfa/Facturacion/Facturas/XML/BTM070202365_A18_20250820T120547_5E6D78A2F6D24272B2304F1252673AE0.xml\",\n        \"uuid\": \"5E6D78A2-F6D2-4272-B230-4F1252673AE0\"\n      }\n    },\n    {\n      \"tenant\": {\n        \"id\": 121,\n        \"alias\": \"alfa\",\n        \"nombre\": \"INSTITUTO PROJECTS\"\n      },\n      \"uuid\": \"5E6D78A2-F6D2-4272-B230-4F1252673AE0\",\n      \"folio\": \"A-18\",\n      \"fecha\": \"2025-08-20T11:54:25.25\",\n      \"monto\": 2500.0000,\n      \"conceptos\": \" Colegiatura Mes de pago: Mayo\",\n      \"receptor\": {\n        \"razon_social\": \"PÚBLICO GENERAL NACIONAL\",\n        \"rfc\": \"XAXX010101000\"\n      },\n      \"emisor\": {\n        \"razon_social\": \"BIT TECHNOLOGIES MEXICO\",\n        \"rfc\": \"BTM070202365\"\n      },\n      \"url\": {\n        \"pdf\": \"https://d3g4v0cf6ioz32.cloudfront.net/alfa/Facturacion/Facturas/PDF/BTM070202365_A18_20250820T120547_5E6D78A2F6D24272B2304F1252673AE0.pdf\",\n        \"xml\": \"https://d3g4v0cf6ioz32.cloudfront.net/alfa/Facturacion/Facturas/XML/BTM070202365_A18_20250820T120547_5E6D78A2F6D24272B2304F1252673AE0.xml\",\n        \"uuid\": \"5E6D78A2-F6D2-4272-B230-4F1252673AE0\"\n      }\n    },\n    {\n      \"tenant\": {\n        \"id\": 121,\n        \"alias\": \"alfa\",\n        \"nombre\": \"INSTITUTO PROJECTS\"\n      },\n      \"uuid\": \"5E6D78A2-F6D2-4272-B230-4F1252673AE0\",\n      \"folio\": \"A-18\",\n      \"fecha\": \"2025-08-20T11:54:25.25\",\n      \"monto\": 2500.0000,\n      \"conceptos\": \" Colegiatura Mes de pago: Mayo\",\n      \"receptor\": {\n        \"razon_social\": \"PÚBLICO GENERAL NACIONAL\",\n        \"rfc\": \"XAXX010101000\"\n      },\n      \"emisor\": {\n        \"razon_social\": \"BIT TECHNOLOGIES MEXICO\",\n        \"rfc\": \"BTM070202365\"\n      },\n      \"url\": {\n        \"pdf\": \"https://d3g4v0cf6ioz32.cloudfront.net/alfa/Facturacion/Facturas/PDF/BTM070202365_A18_20250820T120547_5E6D78A2F6D24272B2304F1252673AE0.pdf\",\n        \"xml\": \"https://d3g4v0cf6ioz32.cloudfront.net/alfa/Facturacion/Facturas/XML/BTM070202365_A18_20250820T120547_5E6D78A2F6D24272B2304F1252673AE0.xml\",\n        \"uuid\": \"5E6D78A2-F6D2-4272-B230-4F1252673AE0\"\n      }\n    }\n  ],\n  \"resultado\": {\n    \"exito\": true,\n    \"mensaje\": \"La operación se terminó correctamente\",\n    \"detalle\": null\n  },\n  \"meta\": {\n    \"paginacion\": {\n      \"total_resultados\": 31,\n      \"total_paginas\": 7,\n      \"pagina_actual\": 1,\n      \"filas_por_pagina\": 5,\n      \"primera_pagina\": \"http://localhost:51289/v3/administration/payments/sales/invoice/V2?Fecha=2025-08-20&pageNumber=1&rowsPerPage=5\",\n      \"pagina_anterior\": null,\n      \"siguiente_pagina\": \"http://localhost:51289/v3/administration/payments/sales/invoice/V2?Fecha=2025-08-20&pageNumber=2&rowsPerPage=5\",\n      \"ultima_pagina\": \"http://localhost:51289/v3/administration/payments/sales/invoice/V2?Fecha=2025-08-20&pageNumber=7&rowsPerPage=5\"\n    }\n  }\n}\n"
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
                                "example": 121,
                                "default": 0
                              },
                              "alias": {
                                "type": "string",
                                "example": "alfa"
                              },
                              "nombre": {
                                "type": "string",
                                "example": "INSTITUTO PROJECTS"
                              }
                            }
                          },
                          "uuid": {
                            "type": "string",
                            "example": "5E6D78A2-F6D2-4272-B230-4F1252673AE0"
                          },
                          "folio": {
                            "type": "string",
                            "example": "A-18"
                          },
                          "fecha": {
                            "type": "string",
                            "example": "2025-08-20T11:54:25.25"
                          },
                          "monto": {
                            "type": "integer",
                            "example": 2500,
                            "default": 0
                          },
                          "conceptos": {
                            "type": "string",
                            "example": " Colegiatura Mes de pago: Mayo"
                          },
                          "receptor": {
                            "type": "object",
                            "properties": {
                              "razon_social": {
                                "type": "string",
                                "example": "PÚBLICO GENERAL NACIONAL"
                              },
                              "rfc": {
                                "type": "string",
                                "example": "XAXX010101000"
                              }
                            }
                          },
                          "emisor": {
                            "type": "object",
                            "properties": {
                              "razon_social": {
                                "type": "string",
                                "example": "BIT TECHNOLOGIES MEXICO"
                              },
                              "rfc": {
                                "type": "string",
                                "example": "BTM070202365"
                              }
                            }
                          },
                          "url": {
                            "type": "object",
                            "properties": {
                              "pdf": {
                                "type": "string",
                                "example": "https://d3g4v0cf6ioz32.cloudfront.net/alfa/Facturacion/Facturas/PDF/BTM070202365_A18_20250820T120547_5E6D78A2F6D24272B2304F1252673AE0.pdf"
                              },
                              "xml": {
                                "type": "string",
                                "example": "https://d3g4v0cf6ioz32.cloudfront.net/alfa/Facturacion/Facturas/XML/BTM070202365_A18_20250820T120547_5E6D78A2F6D24272B2304F1252673AE0.xml"
                              },
                              "uuid": {
                                "type": "string",
                                "example": "5E6D78A2-F6D2-4272-B230-4F1252673AE0"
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
                              "example": 31,
                              "default": 0
                            },
                            "total_paginas": {
                              "type": "integer",
                              "example": 7,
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
                              "example": "http://localhost:51289/v3/administration/payments/sales/invoice/V2?Fecha=2025-08-20&pageNumber=1&rowsPerPage=5"
                            },
                            "pagina_anterior": {},
                            "siguiente_pagina": {
                              "type": "string",
                              "example": "http://localhost:51289/v3/administration/payments/sales/invoice/V2?Fecha=2025-08-20&pageNumber=2&rowsPerPage=5"
                            },
                            "ultima_pagina": {
                              "type": "string",
                              "example": "http://localhost:51289/v3/administration/payments/sales/invoice/V2?Fecha=2025-08-20&pageNumber=7&rowsPerPage=5"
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
  "_id": "62cc652af4a8ba02efae1899:6902c04131722addeaa38c58"
}
```
