# Aulas

Obtienes las aulas disponibles en el sistema.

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
    "/schoolControl/Classroom": {
      "get": {
        "summary": "Aulas",
        "description": "Obtienes las aulas disponibles en el sistema.",
        "operationId": "grupos-copy",
        "responses": {
          "200": {
            "description": "200",
            "content": {
              "application/json": {
                "examples": {
                  "Result": {
                    "value": "{\n  \"informacion\": [\n    {\n      \"id\": 1,\n      \"nombre\": \"Aula MET-1\",\n      \"descripcion\": null,\n      \"capacidad\": 30,\n      \"plantel_id\": 1,\n      \"plantel\": \"METEPEC\",\n      \"especializada\": false\n    },\n    {\n      \"id\": 2,\n      \"nombre\": \"Aula MET-2\",\n      \"descripcion\": null,\n      \"capacidad\": 30,\n      \"plantel_id\": 1,\n      \"plantel\": \"METEPEC\",\n      \"especializada\": false\n    },\n    {\n      \"id\": 3,\n      \"nombre\": \"Aula MET-3\",\n      \"descripcion\": null,\n      \"capacidad\": 30,\n      \"plantel_id\": 1,\n      \"plantel\": \"METEPEC\",\n      \"especializada\": false\n    },\n    {\n      \"id\": 4,\n      \"nombre\": \"Aula MET-4\",\n      \"descripcion\": null,\n      \"capacidad\": 30,\n      \"plantel_id\": 1,\n      \"plantel\": \"METEPEC\",\n      \"especializada\": false\n    }\n  ],\n  \"resultado\": {\n    \"exito\": true,\n    \"mensaje\": \"La operación se terminó correctamente\",\n    \"detalle\": null\n  }\n}"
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
                            "example": "Aula MET-1"
                          },
                          "descripcion": {},
                          "capacidad": {
                            "type": "integer",
                            "example": 30,
                            "default": 0
                          },
                          "plantel_id": {
                            "type": "integer",
                            "example": 1,
                            "default": 0
                          },
                          "plantel": {
                            "type": "string",
                            "example": "METEPEC"
                          },
                          "especializada": {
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
  "_id": "62cc652af4a8ba02efae1899:695c065667237e63ecb05c20"
}
```
