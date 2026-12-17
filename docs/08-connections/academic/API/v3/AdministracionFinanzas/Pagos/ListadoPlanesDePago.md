# Planes de pago

Obtienes los planes de pago disponibles en el sistema.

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
    "/catalogs/administration/paymentPlans": {
      "get": {
        "summary": "Planes de pago",
        "description": "Obtienes los planes de pago disponibles en el sistema.",
        "operationId": "catalogos-planes-de-pago-listar",
        "parameters": [
          {
            "name": "planType",
            "in": "query",
            "description": "ID del tipo de plan que se desea consultar",
            "schema": {
              "type": "integer",
              "format": "int32",
              "default": null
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
                    "value": "{\n  \"informacion\": [\n    {\n      \"id\": 26,\n      \"nombre\": \"Josefa  Enero\",\n      \"nombre_general\": \"Josefa \",\n      \"mes_inicial\": {\n        \"id\": 1,\n        \"nombre\": \"Enero\",\n        \"abreviatura\": \"Ene\"\n      },\n      \"tipo_plan\": {\n        \"id\": 1,\n        \"nombre\": \"Trimestral\",\n        \"duracion\": 3\n      }\n    }\n  ],\n  \"resultado\": {\n    \"exito\": true,\n    \"mensaje\": \"La operación se terminó correctamente\",\n    \"detalle\": null\n  },\n  \"meta\": {\n    \"paginacion\": {\n      \"total_resultados\": 72,\n      \"total_paginas\": 72,\n      \"pagina_actual\": 1,\n      \"filas_por_pagina\": 1,\n      \"primera_pagina\": \"http://localhost:49924/v3/catalogs/administration/paymentPlans?pageNumber=1&rowsPerPage=1\",\n      \"pagina_anterior\": null,\n      \"siguiente_pagina\": \"http://localhost:49924/v3/catalogs/administration/paymentPlans?pageNumber=2&rowsPerPage=1\",\n      \"ultima_pagina\": \"http://localhost:49924/v3/catalogs/administration/paymentPlans?pageNumber=72&rowsPerPage=1\"\n    }\n  }\n}"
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
                          "id": {
                            "type": "integer",
                            "example": 26,
                            "default": 0
                          },
                          "nombre": {
                            "type": "string",
                            "example": "Josefa  Enero"
                          },
                          "nombre_general": {
                            "type": "string",
                            "example": "Josefa "
                          },
                          "mes_inicial": {
                            "type": "object",
                            "properties": {
                              "id": {
                                "type": "integer",
                                "example": 1,
                                "default": 0
                              },
                              "nombre": {
                                "type": "string",
                                "example": "Enero"
                              },
                              "abreviatura": {
                                "type": "string",
                                "example": "Ene"
                              }
                            }
                          },
                          "tipo_plan": {
                            "type": "object",
                            "properties": {
                              "id": {
                                "type": "integer",
                                "example": 1,
                                "default": 0
                              },
                              "nombre": {
                                "type": "string",
                                "example": "Trimestral"
                              },
                              "duracion": {
                                "type": "integer",
                                "example": 3,
                                "default": 0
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
                              "example": 72,
                              "default": 0
                            },
                            "total_paginas": {
                              "type": "integer",
                              "example": 72,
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
                              "example": "http://localhost:49924/v3/catalogs/administration/paymentPlans?pageNumber=1&rowsPerPage=1"
                            },
                            "pagina_anterior": {},
                            "siguiente_pagina": {
                              "type": "string",
                              "example": "http://localhost:49924/v3/catalogs/administration/paymentPlans?pageNumber=2&rowsPerPage=1"
                            },
                            "ultima_pagina": {
                              "type": "string",
                              "example": "http://localhost:49924/v3/catalogs/administration/paymentPlans?pageNumber=72&rowsPerPage=1"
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
        "deprecated": false,
        "x-readme": {
          "code-samples": [
            {
              "language": "text",
              "code": "\n"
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
  "_id": "62cc652af4a8ba02efae1899:631bc255701f7d0016d8c172"
}
```
