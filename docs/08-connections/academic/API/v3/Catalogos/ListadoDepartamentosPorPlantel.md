# Departamentos por plantel

Devuelve una lista de los departamentos del plantel indicado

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
    "/catalogs/campus/{campusID}/departments": {
      "get": {
        "summary": "Departamentos por plantel",
        "description": "Devuelve una lista de los departamentos del plantel indicado",
        "operationId": "catalogos-departamentos-por-plantel-listar",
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
          },
          {
            "name": "campusID",
            "in": "path",
            "description": "ID del plantel",
            "schema": {
              "type": "integer",
              "format": "int32"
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
                    "value": "{\n  \"informacion\": [\n    {\n      \"id\": 20,\n      \"nombre\": \"Adminisiones\",\n      \"responsable\": null\n    },\n    {\n      \"id\": 16,\n      \"nombre\": \"Administración y Finanzas\",\n      \"responsable\": null\n    },\n    {\n      \"id\": 24,\n      \"nombre\": \"Área Académica\",\n      \"responsable\": {\n        \"id\": 25,\n        \"nombre\": \"Javier\",\n        \"apellido_paterno\": \"Cortes\",\n        \"apellido_materno\": \"Luis\",\n        \"nombramiento\": {\n          \"id\": 0,\n          \"nombre\": \"Lic.\",\n          \"abreviatura\": null\n        },\n        \"plantel\": {\n          \"id\": 0,\n          \"nombre\": null,\n          \"abreviatura\": null\n        }\n      }\n    },\n    {\n      \"id\": 19,\n      \"nombre\": \"Atención Preuniversitaria\",\n      \"responsable\": null\n    },\n    {\n      \"id\": 4,\n      \"nombre\": \"Captación\",\n      \"responsable\": {\n        \"id\": 3,\n        \"nombre\": \"Alan\",\n        \"apellido_paterno\": \"Pérez\",\n        \"apellido_materno\": null,\n        \"nombramiento\": {\n          \"id\": 0,\n          \"nombre\": \"Lic.\",\n          \"abreviatura\": null\n        },\n        \"plantel\": {\n          \"id\": 0,\n          \"nombre\": null,\n          \"abreviatura\": null\n        }\n      }\n    },\n    {\n      \"id\": 18,\n      \"nombre\": \"Captación y Atención\",\n      \"responsable\": {\n        \"id\": 3,\n        \"nombre\": \"Alan\",\n        \"apellido_paterno\": \"Pérez\",\n        \"apellido_materno\": null,\n        \"nombramiento\": {\n          \"id\": 0,\n          \"nombre\": \"Lic.\",\n          \"abreviatura\": null\n        },\n        \"plantel\": {\n          \"id\": 0,\n          \"nombre\": null,\n          \"abreviatura\": null\n        }\n      }\n    },\n    {\n      \"id\": 21,\n      \"nombre\": \"Control Escolar\",\n      \"responsable\": null\n    },\n    {\n      \"id\": 23,\n      \"nombre\": \"Incorporación\",\n      \"responsable\": {\n        \"id\": 13,\n        \"nombre\": \"Karla\",\n        \"apellido_paterno\": \"Bolibar\",\n        \"apellido_materno\": \"Salinas\",\n        \"nombramiento\": {\n          \"id\": 0,\n          \"nombre\": \"Lic.\",\n          \"abreviatura\": null\n        },\n        \"plantel\": {\n          \"id\": 0,\n          \"nombre\": null,\n          \"abreviatura\": null\n        }\n      }\n    },\n    {\n      \"id\": 22,\n      \"nombre\": \"Marketing\",\n      \"responsable\": {\n        \"id\": 106,\n        \"nombre\": \"Edbaal Adai\",\n        \"apellido_paterno\": \"Ortiz\",\n        \"apellido_materno\": \"Ortiz\",\n        \"nombramiento\": {\n          \"id\": 0,\n          \"nombre\": \"Sr.\",\n          \"abreviatura\": null\n        },\n        \"plantel\": {\n          \"id\": 0,\n          \"nombre\": null,\n          \"abreviatura\": null\n        }\n      }\n    },\n    {\n      \"id\": 22,\n      \"nombre\": \"Marketing\",\n      \"responsable\": {\n        \"id\": 106,\n        \"nombre\": \"Edbaal Adai\",\n        \"apellido_paterno\": \"Ortiz\",\n        \"apellido_materno\": \"Ortiz\",\n        \"nombramiento\": {\n          \"id\": 0,\n          \"nombre\": \"Sr.\",\n          \"abreviatura\": null\n        },\n        \"plantel\": {\n          \"id\": 0,\n          \"nombre\": null,\n          \"abreviatura\": null\n        }\n      }\n    },\n    {\n      \"id\": 25,\n      \"nombre\": \"Servicios escolares\",\n      \"responsable\": {\n        \"id\": 23,\n        \"nombre\": \"Mateo\",\n        \"apellido_paterno\": \"Nos\",\n        \"apellido_materno\": \"Carballo\",\n        \"nombramiento\": {\n          \"id\": 0,\n          \"nombre\": \"Lic.\",\n          \"abreviatura\": null\n        },\n        \"plantel\": {\n          \"id\": 0,\n          \"nombre\": null,\n          \"abreviatura\": null\n        }\n      }\n    }\n  ],\n  \"resultado\": {\n    \"exito\": true,\n    \"mensaje\": \"La operación se terminó correctamente\",\n    \"detalle\": null\n  },\n  \"meta\": {\n    \"paginacion\": {\n      \"total_resultados\": 11,\n      \"total_paginas\": 1,\n      \"pagina_actual\": 1,\n      \"filas_por_pagina\": 15,\n      \"primera_pagina\": \"http://localhost:64874/v3/catalogs/campus/1/departments?pageNumber=1&rowsPerPage=15\",\n      \"pagina_anterior\": null,\n      \"siguiente_pagina\": null,\n      \"ultima_pagina\": \"http://localhost:64874/v3/catalogs/campus/1/departments?pageNumber=1&rowsPerPage=15\"\n    }\n  }\n}"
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
                          },
                          "responsable": {}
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
                              "example": 11,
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
                              "example": "http://localhost:64874/v3/catalogs/campus/1/departments?pageNumber=1&rowsPerPage=15"
                            },
                            "pagina_anterior": {},
                            "siguiente_pagina": {},
                            "ultima_pagina": {
                              "type": "string",
                              "example": "http://localhost:64874/v3/catalogs/campus/1/departments?pageNumber=1&rowsPerPage=15"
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
  "_id": "62cc652af4a8ba02efae1899:631f6fe8a5392d002b160d6f"
}
```
