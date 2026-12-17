# Colonias

Devuelve una lista de colonias por código postal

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
    "/catalogs/suburbs/{postCode}": {
      "get": {
        "summary": "Colonias",
        "description": "Devuelve una lista de colonias por código postal",
        "operationId": "catalogos-colonias-listar",
        "parameters": [
          {
            "name": "postCode",
            "in": "path",
            "description": "Código postal",
            "schema": {
              "type": "string"
            },
            "required": true
          }
        ],
        "responses": {
          "200": {
            "description": "200",
            "content": {
              "application/json": {
                "examples": {
                  "Result": {
                    "value": "{\n  \"informacion\": [\n    {\n      \"id\": 1062905809,\n      \"colonia\": \"El Cerrito\",\n      \"municipio\": \"Francisco I. Madero\",\n      \"localidad\": \"-\",\n      \"estado\": \"Coahuila de Zaragoza\",\n      \"pais\": \"México\"\n    }\n  ],\n  \"resultado\": {\n    \"exito\": true,\n    \"mensaje\": \"La operación se terminó correctamente\",\n    \"detalle\": null\n  },\n  \"meta\": {\n    \"paginacion\": {\n      \"total_resultados\": 14,\n      \"total_paginas\": 14,\n      \"pagina_actual\": 1,\n      \"filas_por_pagina\": 1,\n      \"primera_pagina\": \"http://localhost:61093/v3/catalogs/suburbs/27926?pageNumber=1&rowsPerPage=1\",\n      \"pagina_anterior\": null,\n      \"siguiente_pagina\": \"http://localhost:61093/v3/catalogs/suburbs/27926?pageNumber=2&rowsPerPage=1\",\n      \"ultima_pagina\": \"http://localhost:61093/v3/catalogs/suburbs/27926?pageNumber=14&rowsPerPage=1\"\n    }\n  }\n}"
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
                            "example": 1062905809,
                            "default": 0
                          },
                          "colonia": {
                            "type": "string",
                            "example": "El Cerrito"
                          },
                          "municipio": {
                            "type": "string",
                            "example": "Francisco I. Madero"
                          },
                          "localidad": {
                            "type": "string",
                            "example": "-"
                          },
                          "estado": {
                            "type": "string",
                            "example": "Coahuila de Zaragoza"
                          },
                          "pais": {
                            "type": "string",
                            "example": "México"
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
                              "example": 14,
                              "default": 0
                            },
                            "total_paginas": {
                              "type": "integer",
                              "example": 14,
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
                              "example": "http://localhost:61093/v3/catalogs/suburbs/27926?pageNumber=1&rowsPerPage=1"
                            },
                            "pagina_anterior": {},
                            "siguiente_pagina": {
                              "type": "string",
                              "example": "http://localhost:61093/v3/catalogs/suburbs/27926?pageNumber=2&rowsPerPage=1"
                            },
                            "ultima_pagina": {
                              "type": "string",
                              "example": "http://localhost:61093/v3/catalogs/suburbs/27926?pageNumber=14&rowsPerPage=1"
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
  "_id": "62cc652af4a8ba02efae1899:633c4776fc5463002576608b"
}
```
