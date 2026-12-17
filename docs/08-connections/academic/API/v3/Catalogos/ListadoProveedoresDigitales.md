# Proveedores Digitales

API consulta de proveedores digitales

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
    "/catalogs/DigitalProviders": {
      "get": {
        "summary": "Proveedores Digitales",
        "description": "API consulta de proveedores digitales",
        "operationId": "catalogos-generales-proveedores-digitales-listar",
        "responses": {
          "200": {
            "description": "200",
            "content": {
              "application/json": {
                "examples": {
                  "Result": {
                    "value": "{\n  \"informacion\": [\n    {\n      \"id\": 3,\n      \"nombre\": \"Educaedu\",\n      \"color\": \"#674614\",\n      \"descripcion\": \"Educaedu\"\n    },\n    {\n      \"id\": 2,\n      \"nombre\": \"Facebook\",\n      \"color\": \"#3c3d8b\",\n      \"descripcion\": \"Facebook\"\n    },\n    {\n      \"id\": 1,\n      \"nombre\": \"Unitips\",\n      \"color\": \"#173a80\",\n      \"descripcion\": \"Pruebas\"\n    }\n  ],\n  \"resultado\": {\n    \"exito\": true,\n    \"mensaje\": \"La operación se terminó correctamente\",\n    \"detalle\": null\n  }\n}"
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
                            "example": 3,
                            "default": 0
                          },
                          "nombre": {
                            "type": "string",
                            "example": "Educaedu"
                          },
                          "color": {
                            "type": "string",
                            "example": "#674614"
                          },
                          "descripcion": {
                            "type": "string",
                            "example": "Educaedu"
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
  "_id": "62cc652af4a8ba02efae1899:62f3b685fe89ce009aaf49a3"
}
```
