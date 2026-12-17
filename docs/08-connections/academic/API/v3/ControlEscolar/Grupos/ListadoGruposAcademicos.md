# Grupos

Obtienes los grupos académicos disponibles en el sistema.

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
    "/schoolControl/Groups": {
      "get": {
        "summary": "Grupos",
        "description": "Obtienes los grupos académicos disponibles en el sistema.",
        "operationId": "planteles-copy",
        "responses": {
          "200": {
            "description": "200",
            "content": {
              "application/json": {
                "examples": {
                  "Result": {
                    "value": "{\n  \"informacion\": [\n    {\n      \"id\": 1,\n      \"plantelID\": 1,\n      \"planEstudiosID\": 8,\n      \"grado\": 1,\n      \"nombre\": \"D101\",\n      \"tipoHorarioID\": 1,\n      \"capacidadID\": 35,\n      \"capacidadMinimaID\": 1,\n      \"esIntersemestral\": false,\n      \"grupoAnteriorID\": null\n    },\n    {\n      \"id\": 2,\n      \"plantelID\": 1,\n      \"planEstudiosID\": 8,\n      \"grado\": 2,\n      \"nombre\": \"D102\",\n      \"tipoHorarioID\": 1,\n      \"capacidadID\": 35,\n      \"capacidadMinimaID\": 1,\n      \"esIntersemestral\": false,\n      \"grupoAnteriorID\": null\n    },\n    {\n      \"id\": 3,\n      \"plantelID\": 1,\n      \"planEstudiosID\": 8,\n      \"grado\": 3,\n      \"nombre\": \"D103\",\n      \"tipoHorarioID\": 1,\n      \"capacidadID\": 35,\n      \"capacidadMinimaID\": 1,\n      \"esIntersemestral\": false,\n      \"grupoAnteriorID\": null\n    },\n    {\n      \"id\": 4,\n      \"plantelID\": 1,\n      \"planEstudiosID\": 8,\n      \"grado\": 4,\n      \"nombre\": \"D104\",\n      \"tipoHorarioID\": 1,\n      \"capacidadID\": 35,\n      \"capacidadMinimaID\": 1,\n      \"esIntersemestral\": false,\n      \"grupoAnteriorID\": null\n    },\n    {\n      \"id\": 5,\n      \"plantelID\": 1,\n      \"planEstudiosID\": 6,\n      \"grado\": 1,\n      \"nombre\": \"IS101\",\n      \"tipoHorarioID\": 1,\n      \"capacidadID\": 35,\n      \"capacidadMinimaID\": 1,\n      \"esIntersemestral\": false,\n      \"grupoAnteriorID\": null\n    },\n    {\n      \"id\": 6,\n      \"plantelID\": 1,\n      \"planEstudiosID\": 6,\n      \"grado\": 2,\n      \"nombre\": \"IS201\",\n      \"tipoHorarioID\": 1,\n      \"capacidadID\": 35,\n      \"capacidadMinimaID\": 1,\n      \"esIntersemestral\": false,\n      \"grupoAnteriorID\": null\n    },\n    {\n      \"id\": 7,\n      \"plantelID\": 1,\n      \"planEstudiosID\": 6,\n      \"grado\": 3,\n      \"nombre\": \"IS301\",\n      \"tipoHorarioID\": 1,\n      \"capacidadID\": 35,\n      \"capacidadMinimaID\": 1,\n      \"esIntersemestral\": false,\n      \"grupoAnteriorID\": null\n    },\n    {\n      \"id\": 8,\n      \"plantelID\": 1,\n      \"planEstudiosID\": 6,\n      \"grado\": 4,\n      \"nombre\": \"IS401\",\n      \"tipoHorarioID\": 1,\n      \"capacidadID\": 35,\n      \"capacidadMinimaID\": 1,\n      \"esIntersemestral\": false,\n      \"grupoAnteriorID\": null\n    },\n    {\n      \"id\": 9,\n      \"plantelID\": 3,\n      \"planEstudiosID\": 5,\n      \"grado\": 1,\n      \"nombre\": \"MTYP1\",\n      \"tipoHorarioID\": 1,\n      \"capacidadID\": 35,\n      \"capacidadMinimaID\": 1,\n      \"esIntersemestral\": false,\n      \"grupoAnteriorID\": null\n    },\n    {\n      \"id\": 10,\n      \"plantelID\": 1,\n      \"planEstudiosID\": 8,\n      \"grado\": 5,\n      \"nombre\": \"501\",\n      \"tipoHorarioID\": 1,\n      \"capacidadID\": 25,\n      \"capacidadMinimaID\": 1,\n      \"esIntersemestral\": false,\n      \"grupoAnteriorID\": null\n    },\n    {\n      \"id\": 11,\n      \"plantelID\": 1,\n      \"planEstudiosID\": 8,\n      \"grado\": 6,\n      \"nombre\": \"601\",\n      \"tipoHorarioID\": 1,\n      \"capacidadID\": 25,\n      \"capacidadMinimaID\": 1,\n      \"esIntersemestral\": false,\n      \"grupoAnteriorID\": null\n    },\n    {\n      \"id\": 12,\n      \"plantelID\": 1,\n      \"planEstudiosID\": 3,\n      \"grado\": 1,\n      \"nombre\": \"A\",\n      \"tipoHorarioID\": 1,\n      \"capacidadID\": 25,\n      \"capacidadMinimaID\": 1,\n      \"esIntersemestral\": false,\n      \"grupoAnteriorID\": null\n    },\n    {\n      \"id\": 13,\n      \"plantelID\": 1,\n      \"planEstudiosID\": 3,\n      \"grado\": 2,\n      \"nombre\": \"A\",\n      \"tipoHorarioID\": 1,\n      \"capacidadID\": 25,\n      \"capacidadMinimaID\": 1,\n      \"esIntersemestral\": false,\n      \"grupoAnteriorID\": null\n    }\n  ],\n  \"resultado\": {\n    \"exito\": true,\n    \"mensaje\": \"La operación se terminó correctamente\",\n    \"detalle\": null\n  }\n}"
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
                          "plantelID": {
                            "type": "integer",
                            "example": 1,
                            "default": 0
                          },
                          "planEstudiosID": {
                            "type": "integer",
                            "example": 8,
                            "default": 0
                          },
                          "grado": {
                            "type": "integer",
                            "example": 1,
                            "default": 0
                          },
                          "nombre": {
                            "type": "string",
                            "example": "D101"
                          },
                          "tipoHorarioID": {
                            "type": "integer",
                            "example": 1,
                            "default": 0
                          },
                          "capacidadID": {
                            "type": "integer",
                            "example": 35,
                            "default": 0
                          },
                          "capacidadMinimaID": {
                            "type": "integer",
                            "example": 1,
                            "default": 0
                          },
                          "esIntersemestral": {
                            "type": "boolean",
                            "example": false,
                            "default": true
                          },
                          "grupoAnteriorID": {}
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
  "_id": "62cc652af4a8ba02efae1899:695c05358b4d83018039256d"
}
```
