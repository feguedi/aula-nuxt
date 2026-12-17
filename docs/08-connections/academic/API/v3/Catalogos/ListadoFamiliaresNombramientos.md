# Nombramientos

Devuelve una lista de nombramientos.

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
    "/catalogs/appointments": {
      "get": {
        "summary": "Nombramientos",
        "description": "Devuelve una lista de nombramientos.",
        "operationId": "catalogos-nombramientos-listar",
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
                    "value": "{\n  \"informacion\": [\n    {\n      \"id\": 17,\n      \"nombre\": \"Almirante\",\n      \"abreviatura\": \"Alm.\"\n    },\n    {\n      \"id\": 6,\n      \"nombre\": \"Arquitecto(a)\",\n      \"abreviatura\": \"Arq.\"\n    },\n    {\n      \"id\": 9,\n      \"nombre\": \"Contador(a)\",\n      \"abreviatura\": \"Cdor.\"\n    },\n    {\n      \"id\": 19,\n      \"nombre\": \"Director(a)\",\n      \"abreviatura\": \"Direc\"\n    },\n    {\n      \"id\": 4,\n      \"nombre\": \"Doctor(a)\",\n      \"abreviatura\": \"Dr.\"\n    },\n    {\n      \"id\": 14,\n      \"nombre\": \"General\",\n      \"abreviatura\": \"Gral.\"\n    },\n    {\n      \"id\": 10,\n      \"nombre\": \"Ingeniero(a)\",\n      \"abreviatura\": \"Ing.\"\n    },\n    {\n      \"id\": 5,\n      \"nombre\": \"Licenciado(a)\",\n      \"abreviatura\": \"Lic.\"\n    },\n    {\n      \"id\": 8,\n      \"nombre\": \"Maestro(a)\",\n      \"abreviatura\": \"Mtro.\"\n    },\n    {\n      \"id\": 12,\n      \"nombre\": \"Monseñor\",\n      \"abreviatura\": \"Mons.\"\n    },\n    {\n      \"id\": 13,\n      \"nombre\": \"Obispo\",\n      \"abreviatura\": \"Ob.\"\n    },\n    {\n      \"id\": 18,\n      \"nombre\": \"Orientador(a)\",\n      \"abreviatura\": \"Orient\"\n    },\n    {\n      \"id\": 7,\n      \"nombre\": \"Profesor(a)\",\n      \"abreviatura\": \"Prof.\"\n    },\n    {\n      \"id\": 20,\n      \"nombre\": \"Rabino\",\n      \"abreviatura\": \"Rab.\"\n    },\n    {\n      \"id\": 11,\n      \"nombre\": \"Reverendo\",\n      \"abreviatura\": \"Rev.\"\n    }\n  ],\n  \"resultado\": {\n    \"exito\": true,\n    \"mensaje\": \"La operación se terminó correctamente\",\n    \"detalle\": null\n  },\n  \"meta\": {\n    \"paginacion\": {\n      \"total_resultados\": 20,\n      \"total_paginas\": 2,\n      \"pagina_actual\": 1,\n      \"filas_por_pagina\": 15,\n      \"primera_pagina\": \"http://localhost:49924/v3/catalogs/appointments?pageNumber=1&rowsPerPage=15\",\n      \"pagina_anterior\": null,\n      \"siguiente_pagina\": \"http://localhost:49924/v3/catalogs/appointments?pageNumber=2&rowsPerPage=15\",\n      \"ultima_pagina\": \"http://localhost:49924/v3/catalogs/appointments?pageNumber=2&rowsPerPage=15\"\n    }\n  }\n}"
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
                            "example": 17,
                            "default": 0
                          },
                          "nombre": {
                            "type": "string",
                            "example": "Almirante"
                          },
                          "abreviatura": {
                            "type": "string",
                            "example": "Alm."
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
                              "example": 20,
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
                              "example": "http://localhost:49924/v3/catalogs/appointments?pageNumber=1&rowsPerPage=15"
                            },
                            "pagina_anterior": {},
                            "siguiente_pagina": {
                              "type": "string",
                              "example": "http://localhost:49924/v3/catalogs/appointments?pageNumber=2&rowsPerPage=15"
                            },
                            "ultima_pagina": {
                              "type": "string",
                              "example": "http://localhost:49924/v3/catalogs/appointments?pageNumber=2&rowsPerPage=15"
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
  "_id": "62cc652af4a8ba02efae1899:631918d1d02ca00021fd32fd"
}
```
