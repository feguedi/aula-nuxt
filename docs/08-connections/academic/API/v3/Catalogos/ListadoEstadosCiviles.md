# Estados civiles

Lista el catálogo de estados civiles disponibles en el sistema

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
    "/v3/catalogs/MaritalStatus": {
      "get": {
        "summary": "Estados civiles",
        "description": "Lista el catálogo de estados civiles disponibles en el sistema",
        "operationId": "estados-civiles",
        "responses": {
          "200": {
            "description": "200",
            "content": {
              "application/json": {
                "examples": {
                  "Result": {
                    "value": "{\n    \"informacion\": [\n        {\n            \"id\": 1,\n            \"nombre\": \"Soltero\"\n        },\n        {\n            \"id\": 2,\n            \"nombre\": \"Casado\"\n        },\n        {\n            \"id\": 3,\n            \"nombre\": \"Unión libre\"\n        },\n        {\n            \"id\": 4,\n            \"nombre\": \"Viudo o divorciado\"\n        },\n        {\n            \"id\": 5,\n            \"nombre\": \"Desconocido\"\n        }\n    ],\n    \"resultado\": {\n        \"exito\": true,\n        \"mensaje\": \"La operación se terminó correctamente\",\n        \"detalle\": null\n    }\n}"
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
                            "example": "Soltero"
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
  "_id": "62cc652af4a8ba02efae1899:69d4004bc110a4ce551d243a"
}
```
