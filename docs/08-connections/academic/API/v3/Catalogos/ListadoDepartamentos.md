# Departamentos

Devuelve una lista de los departamentos.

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
    "/catalogs/departments": {
      "get": {
        "summary": "Departamentos",
        "description": "Devuelve una lista de los departamentos.",
        "operationId": "catalogos-departamentos-listar",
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
                    "value": "{\n  \"informacion\": [\n    {\n      \"id\": 20,\n      \"nombre\": \"Adminisiones\"\n    },\n    {\n      \"id\": 14,\n      \"nombre\": \"Administración y Finanzas\"\n    },\n    {\n      \"id\": 16,\n      \"nombre\": \"Administración y Finanzas\"\n    },\n    {\n      \"id\": 24,\n      \"nombre\": \"Área Académica\"\n    },\n    {\n      \"id\": 19,\n      \"nombre\": \"Atención Preuniversitaria\"\n    },\n    {\n      \"id\": 17,\n      \"nombre\": \"Captación\"\n    },\n    {\n      \"id\": 4,\n      \"nombre\": \"Captación\"\n    },\n    {\n      \"id\": 18,\n      \"nombre\": \"Captación y Atención\"\n    },\n    {\n      \"id\": 9,\n      \"nombre\": \"Cobranza \"\n    },\n    {\n      \"id\": 8,\n      \"nombre\": \"Comunicación \"\n    },\n    {\n      \"id\": 13,\n      \"nombre\": \"Contabilidad\"\n    },\n    {\n      \"id\": 12,\n      \"nombre\": \"Control Escolar\"\n    },\n    {\n      \"id\": 15,\n      \"nombre\": \"Control Escolar\"\n    },\n    {\n      \"id\": 1,\n      \"nombre\": \"Control Escolar\"\n    },\n    {\n      \"id\": 21,\n      \"nombre\": \"Control Escolar\"\n    }\n  ],\n  \"resultado\": {\n    \"exito\": true,\n    \"mensaje\": \"La operación se terminó correctamente\",\n    \"detalle\": null\n  },\n  \"meta\": {\n    \"paginacion\": {\n      \"total_resultados\": 25,\n      \"total_paginas\": 2,\n      \"pagina_actual\": 1,\n      \"filas_por_pagina\": 15,\n      \"primera_pagina\": \"http://localhost:49924/v3/catalogs/departments?pageNumber=1&rowsPerPage=15\",\n      \"pagina_anterior\": null,\n      \"siguiente_pagina\": \"http://localhost:49924/v3/catalogs/departments?pageNumber=2&rowsPerPage=15\",\n      \"ultima_pagina\": \"http://localhost:49924/v3/catalogs/departments?pageNumber=2&rowsPerPage=15\"\n    }\n  }\n}"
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
                            "example": 20,
                            "default": 0
                          },
                          "nombre": {
                            "type": "string",
                            "example": "Adminisiones"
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
                              "example": 25,
                              "default": 0
                            },
                            "total_paginas": {
                              "type": "integer",
                              "example": 2,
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
                              "example": "http://localhost:49924/v3/catalogs/departments?pageNumber=1&rowsPerPage=15"
                            },
                            "pagina_anterior": {},
                            "siguiente_pagina": {
                              "type": "string",
                              "example": "http://localhost:49924/v3/catalogs/departments?pageNumber=2&rowsPerPage=15"
                            },
                            "ultima_pagina": {
                              "type": "string",
                              "example": "http://localhost:49924/v3/catalogs/departments?pageNumber=2&rowsPerPage=15"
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
  "_id": "62cc652af4a8ba02efae1899:631ba55ed3260c009bd06e2f"
}
```
