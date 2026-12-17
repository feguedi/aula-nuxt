# Escuelas Procedencia

API consulta Escuelas de procedencia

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
    "/catalogs/schoolsorigin": {
      "get": {
        "summary": "Escuelas Procedencia",
        "description": "API consulta Escuelas de procedencia",
        "operationId": "catalogos-generales-escuelas-procedencia-listar",
        "responses": {
          "200": {
            "description": "200",
            "content": {
              "application/json": {
                "examples": {
                  "Result": {
                    "value": "{\n  \"informacion\": [\n    {\n      \"id\": 6,\n      \"nombre\": \"Aristos \",\n      \"correo\": \"\",\n      \"telefonos\": \"\",\n      \"responsable\": \"\",\n      \"domicilio\": {\n        \"plan_estudios\": \"\",\n        \"entre_calle_1\": null,\n        \"entre_calle_2\": null,\n        \"referencia\": null,\n        \"colonia\": {\n          \"id\": 0,\n          \"nombre\": \"\"\n        },\n        \"codigo_postal\": \"\",\n        \"municipio\": \"\",\n        \"estado\": \"\",\n        \"pais\": \"\"\n      }\n    }\n  ],\n  \"resultado\": {\n    \"exito\": true,\n    \"mensaje\": \"La operación se terminó correctamente\",\n    \"detalle\": null\n  }\n}"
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
                            "example": "Aristos "
                          },
                          "correo": {
                            "type": "string",
                            "example": ""
                          },
                          "telefonos": {
                            "type": "string",
                            "example": ""
                          },
                          "responsable": {
                            "type": "string",
                            "example": ""
                          },
                          "domicilio": {
                            "type": "object",
                            "properties": {
                              "plan_estudios": {
                                "type": "string",
                                "example": ""
                              },
                              "entre_calle_1": {},
                              "entre_calle_2": {},
                              "referencia": {},
                              "colonia": {
                                "type": "object",
                                "properties": {
                                  "id": {
                                    "type": "integer",
                                    "example": 0,
                                    "default": 0
                                  },
                                  "nombre": {
                                    "type": "string",
                                    "example": ""
                                  }
                                }
                              },
                              "codigo_postal": {
                                "type": "string",
                                "example": ""
                              },
                              "municipio": {
                                "type": "string",
                                "example": ""
                              },
                              "estado": {
                                "type": "string",
                                "example": ""
                              },
                              "pais": {
                                "type": "string",
                                "example": ""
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
  "_id": "62cc652af4a8ba02efae1899:62f3cf63f285590074b406ef"
}
```
