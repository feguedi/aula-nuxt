# Regímenes fiscales

Obtienes los regímenes fiscales disponibles en el sistema.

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
    "/catalogs/administration/payroll/taxRegimes": {
      "get": {
        "summary": "Regímenes fiscales",
        "description": "Obtienes los regímenes fiscales disponibles en el sistema.",
        "operationId": "catalogos-regimenes-fiscales-listar",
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
                    "value": "{\n  \"informacion\": [\n    {\n      \"id\": 1,\n      \"nombre\": \"Asalariado\",\n      \"clave\": null,\n      \"aplica_persona_fisica\": false,\n      \"aplica_persona_moral\": false\n    },\n    {\n      \"id\": 2,\n      \"nombre\": \"Honorarios (Servicios Profesionales)\",\n      \"clave\": null,\n      \"aplica_persona_fisica\": false,\n      \"aplica_persona_moral\": false\n    },\n    {\n      \"id\": 3,\n      \"nombre\": \"Arrendamiento de inmuebles\",\n      \"clave\": null,\n      \"aplica_persona_fisica\": false,\n      \"aplica_persona_moral\": false\n    },\n    {\n      \"id\": 4,\n      \"nombre\": \"Actividades Empresariales\",\n      \"clave\": null,\n      \"aplica_persona_fisica\": false,\n      \"aplica_persona_moral\": false\n    },\n    {\n      \"id\": 5,\n      \"nombre\": \"Intermediario\",\n      \"clave\": null,\n      \"aplica_persona_fisica\": false,\n      \"aplica_persona_moral\": false\n    },\n    {\n      \"id\": 6,\n      \"nombre\": \"Paqueño contribuyente\",\n      \"clave\": null,\n      \"aplica_persona_fisica\": false,\n      \"aplica_persona_moral\": false\n    },\n    {\n      \"id\": 7,\n      \"nombre\": \"Personas morales con fines no lucrativos\",\n      \"clave\": null,\n      \"aplica_persona_fisica\": false,\n      \"aplica_persona_moral\": false\n    },\n    {\n      \"id\": 8,\n      \"nombre\": \"General\",\n      \"clave\": null,\n      \"aplica_persona_fisica\": false,\n      \"aplica_persona_moral\": false\n    },\n    {\n      \"id\": 9,\n      \"nombre\": \"Sociedad Civil\",\n      \"clave\": null,\n      \"aplica_persona_fisica\": false,\n      \"aplica_persona_moral\": false\n    },\n    {\n      \"id\": 11,\n      \"nombre\": \"RÉGIMEN GENERAL DE LEY DE LAS PERSONAS MORALES\",\n      \"clave\": null,\n      \"aplica_persona_fisica\": false,\n      \"aplica_persona_moral\": false\n    },\n    {\n      \"id\": 12,\n      \"nombre\": \"Régimen de Incorporación Fiscal\",\n      \"clave\": null,\n      \"aplica_persona_fisica\": false,\n      \"aplica_persona_moral\": false\n    },\n    {\n      \"id\": 19,\n      \"nombre\": \"Actividades Agrícolas, Ganaderas, Silvícolas y Pesqueras\",\n      \"clave\": \"622\",\n      \"aplica_persona_fisica\": true,\n      \"aplica_persona_moral\": true\n    },\n    {\n      \"id\": 20,\n      \"nombre\": \"Arrendamiento\",\n      \"clave\": \"606\",\n      \"aplica_persona_fisica\": true,\n      \"aplica_persona_moral\": false\n    },\n    {\n      \"id\": 22,\n      \"nombre\": \"Coordinados\",\n      \"clave\": \"624\",\n      \"aplica_persona_fisica\": false,\n      \"aplica_persona_moral\": true\n    },\n    {\n      \"id\": 24,\n      \"nombre\": \"Demás ingresos\",\n      \"clave\": \"608\",\n      \"aplica_persona_fisica\": true,\n      \"aplica_persona_moral\": false\n    }\n  ],\n  \"resultado\": {\n    \"exito\": true,\n    \"mensaje\": \"La operación se terminó correctamente\",\n    \"detalle\": null\n  },\n  \"meta\": {\n    \"paginacion\": {\n      \"total_resultados\": 30,\n      \"total_paginas\": 2,\n      \"pagina_actual\": 1,\n      \"filas_por_pagina\": 15,\n      \"primera_pagina\": \"http://localhost:49962/v3/catalogs/administration/payroll/taxRegimes?&pageNumber=1&rowsPerPage=15\",\n      \"pagina_anterior\": null,\n      \"siguiente_pagina\": \"http://localhost:49962/v3/catalogs/administration/payroll/taxRegimes?&pageNumber=2&rowsPerPage=15\",\n      \"ultima_pagina\": \"http://localhost:49962/v3/catalogs/administration/payroll/taxRegimes?&pageNumber=2&rowsPerPage=15\"\n    }\n  }\n}"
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
                            "example": 1,
                            "default": 0
                          },
                          "nombre": {
                            "type": "string",
                            "example": "Asalariado"
                          },
                          "clave": {},
                          "aplica_persona_fisica": {
                            "type": "boolean",
                            "example": false,
                            "default": true
                          },
                          "aplica_persona_moral": {
                            "type": "boolean",
                            "example": false,
                            "default": true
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
                              "example": 30,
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
                              "example": "http://localhost:49962/v3/catalogs/administration/payroll/taxRegimes?&pageNumber=1&rowsPerPage=15"
                            },
                            "pagina_anterior": {},
                            "siguiente_pagina": {
                              "type": "string",
                              "example": "http://localhost:49962/v3/catalogs/administration/payroll/taxRegimes?&pageNumber=2&rowsPerPage=15"
                            },
                            "ultima_pagina": {
                              "type": "string",
                              "example": "http://localhost:49962/v3/catalogs/administration/payroll/taxRegimes?&pageNumber=2&rowsPerPage=15"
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
  "_id": "62cc652af4a8ba02efae1899:631fa90e44320e0031047908"
}
```
