# Datos Adicionales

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
    "/catalogs/AdditionalData": {
      "get": {
        "summary": "Datos Adicionales",
        "description": "",
        "operationId": "catalogos-datos-adicionales-listar",
        "responses": {
          "200": {
            "description": "200",
            "content": {
              "application/json": {
                "examples": {
                  "Result": {
                    "value": "{\n  \"informacion\": {\n    \"categoria\": {\n      \"id\": 4,\n      \"nombre\": \"Tipo de empresa \",\n      \"orden\": 2\n    },\n    \"datos\": [\n      {\n        \"id\": 1,\n        \"nombre\": \"Interese deportivos \",\n        \"valores\": [\n          {\n            \"id\": 1,\n            \"nombre\": \"Fútbol \"\n          },\n          {\n            \"id\": 3,\n            \"nombre\": \"Fútbol Americano \"\n          },\n          {\n            \"id\": 2,\n            \"nombre\": \"Natación \"\n          }\n        ],\n        \"es_abierto\": false,\n        \"orden\": 0\n      },\n      {\n        \"id\": 2,\n        \"nombre\": \"Ocupación actual \",\n        \"valores\": null,\n        \"es_abierto\": false,\n        \"orden\": 0\n      },\n      {\n        \"id\": 64,\n        \"nombre\": \"tipo de sangre\",\n        \"valores\": null,\n        \"es_abierto\": false,\n        \"orden\": 0\n      },\n      {\n        \"id\": 3,\n        \"nombre\": \"Tipo empresa \",\n        \"valores\": null,\n        \"es_abierto\": false,\n        \"orden\": 0\n      }\n    ]\n  },\n  \"resultado\": {\n    \"exito\": true,\n    \"mensaje\": \"La operación se terminó correctamente\",\n    \"detalle\": null\n  }\n}"
                  }
                },
                "schema": {
                  "type": "object",
                  "properties": {
                    "informacion": {
                      "type": "object",
                      "properties": {
                        "categoria": {
                          "type": "object",
                          "properties": {
                            "id": {
                              "type": "integer",
                              "example": 4,
                              "default": 0
                            },
                            "nombre": {
                              "type": "string",
                              "example": "Tipo de empresa "
                            },
                            "orden": {
                              "type": "integer",
                              "example": 2,
                              "default": 0
                            }
                          }
                        },
                        "datos": {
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
                                "example": "Interese deportivos "
                              },
                              "valores": {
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
                                      "example": "Fútbol "
                                    }
                                  }
                                }
                              },
                              "es_abierto": {
                                "type": "boolean",
                                "example": false,
                                "default": true
                              },
                              "orden": {
                                "type": "integer",
                                "example": 0,
                                "default": 0
                              }
                            }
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
  "_id": "62cc652af4a8ba02efae1899:630e213a0d6f7b0028accf79"
}
```
