# Regímenes de contratación

Obtienes los regímenes de contratación disponibles en el sistema.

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
    "/catalogs/administration/payroll/hiringRegimes": {
      "get": {
        "summary": "Regímenes de contratación",
        "description": "Obtienes los regímenes de contratación disponibles en el sistema.",
        "operationId": "catalogos-regimenes-de-contratacion-listar",
        "parameters": [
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
                    "value": "{\n  \"informacion\": [\n    {\n      \"id\": 2,\n      \"nombre\": \"Sueldos\",\n      \"clave\": \"02\"\n    },\n    {\n      \"id\": 3,\n      \"nombre\": \"Jubilados\",\n      \"clave\": \"03\"\n    },\n    {\n      \"id\": 4,\n      \"nombre\": \"Pensionados\",\n      \"clave\": \"04\"\n    },\n    {\n      \"id\": 5,\n      \"nombre\": \"Asimilados Miembros Sociedades Cooperativas Produccion\",\n      \"clave\": \"05\"\n    },\n    {\n      \"id\": 6,\n      \"nombre\": \"Asimilados Integrantes Sociedades Asociaciones Civiles\",\n      \"clave\": \"06\"\n    },\n    {\n      \"id\": 7,\n      \"nombre\": \"Asimilados Miembros consejos\",\n      \"clave\": \"07\"\n    },\n    {\n      \"id\": 8,\n      \"nombre\": \"Asimilados comisionistas\",\n      \"clave\": \"08\"\n    },\n    {\n      \"id\": 9,\n      \"nombre\": \"Asimilados Honorarios\",\n      \"clave\": \"09\"\n    },\n    {\n      \"id\": 10,\n      \"nombre\": \"Asimilados acciones\",\n      \"clave\": \"10\"\n    },\n    {\n      \"id\": 11,\n      \"nombre\": \"Asimilados otros\",\n      \"clave\": \"11\"\n    },\n    {\n      \"id\": 12,\n      \"nombre\": \"Jubilados o Pensionados\",\n      \"clave\": \"12\"\n    },\n    {\n      \"id\": 13,\n      \"nombre\": \"Indemnización o Separación\",\n      \"clave\": \"13\"\n    },\n    {\n      \"id\": 99,\n      \"nombre\": \"Otro Regimen\",\n      \"clave\": \"99\"\n    }\n  ],\n  \"resultado\": {\n    \"exito\": true,\n    \"mensaje\": \"La operación se terminó correctamente\",\n    \"detalle\": null\n  },\n  \"meta\": {\n    \"paginacion\": {\n      \"total_resultados\": 13,\n      \"total_paginas\": 1,\n      \"pagina_actual\": 1,\n      \"filas_por_pagina\": 15,\n      \"primera_pagina\": \"http://localhost:49962/v3/catalogs/administration/payroll/hiringRegimes?&pageNumber=1&rowsPerPage=15\",\n      \"pagina_anterior\": null,\n      \"siguiente_pagina\": null,\n      \"ultima_pagina\": \"http://localhost:49962/v3/catalogs/administration/payroll/hiringRegimes?&pageNumber=1&rowsPerPage=15\"\n    }\n  }\n}"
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
                            "example": 2,
                            "default": 0
                          },
                          "nombre": {
                            "type": "string",
                            "example": "Sueldos"
                          },
                          "clave": {
                            "type": "string",
                            "example": "02"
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
                              "example": 13,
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
                              "example": 15,
                              "default": 0
                            },
                            "primera_pagina": {
                              "type": "string",
                              "example": "http://localhost:49962/v3/catalogs/administration/payroll/hiringRegimes?&pageNumber=1&rowsPerPage=15"
                            },
                            "pagina_anterior": {},
                            "siguiente_pagina": {},
                            "ultima_pagina": {
                              "type": "string",
                              "example": "http://localhost:49962/v3/catalogs/administration/payroll/hiringRegimes?&pageNumber=1&rowsPerPage=15"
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
  "_id": "62cc652af4a8ba02efae1899:631fa8c4b23db200401b17ed"
}
```
