# Jerarquía Familiares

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
    "/v3/catalogs/familyHierarchies": {
      "get": {
        "summary": "Jerarquía Familiares",
        "description": "",
        "operationId": "catalogos-jerarquía-familiares-listar",
        "responses": {
          "200": {
            "description": "200",
            "content": {
              "application/json": {
                "examples": {
                  "Result": {
                    "value": "{\n  \"informacion\": [\n    {\n      \"id\": 6,\n      \"nombre\": \"Abuelo(a)\"\n    },\n    {\n      \"id\": 3,\n      \"nombre\": \"Hijo(a)\"\n    },\n    {\n      \"id\": 2,\n      \"nombre\": \"Mamá\"\n    },\n    {\n      \"id\": 7,\n      \"nombre\": \"Nieto(a)\"\n    },\n    {\n      \"id\": 8,\n      \"nombre\": \"Otro\"\n    },\n    {\n      \"id\": 1,\n      \"nombre\": \"Papá\"\n    },\n    {\n      \"id\": 5,\n      \"nombre\": \"Sobrino(a)\"\n    },\n    {\n      \"id\": 4,\n      \"nombre\": \"Tío(a)\"\n    }\n  ],\n  \"resultado\": {\n    \"exito\": true,\n    \"mensaje\": \"La operación se terminó correctamente\",\n    \"detalle\": null\n  }\n}"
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
                            "example": 6,
                            "default": 0
                          },
                          "nombre": {
                            "type": "string",
                            "example": "Abuelo(a)"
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
  "_id": "62cc652af4a8ba02efae1899:633c5578a877a2008c75ea70"
}
```
