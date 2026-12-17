# Estados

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
    "/catalogs/countries/{paisID}/states": {
      "get": {
        "summary": "Estados",
        "description": "",
        "operationId": "catalogo-estado-listar",
        "parameters": [
          {
            "name": "paisID",
            "in": "path",
            "schema": {
              "type": "integer",
              "format": "int32",
              "default": 484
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
                    "value": "{\n  \"informacion\": [\n    {\n      \"id\": 1,\n      \"nombre\": \"Aguascalientes\",\n      \"abreviatura\": \"MX-AGU\"\n    },\n    {\n      \"id\": 2,\n      \"nombre\": \"Baja California\",\n      \"abreviatura\": \"MX-BCN\"\n    },\n    {\n      \"id\": 3,\n      \"nombre\": \"Baja California Sur\",\n      \"abreviatura\": \"MX-BCN\"\n    },\n    {\n      \"id\": 4,\n      \"nombre\": \"Campeche\",\n      \"abreviatura\": \"MX-CAM\"\n    },\n    {\n      \"id\": 7,\n      \"nombre\": \"Chiapas\",\n      \"abreviatura\": \"MX-CHP\"\n    },\n    {\n      \"id\": 8,\n      \"nombre\": \"Chihuahua\",\n      \"abreviatura\": \"MX-CHH\"\n    },\n    {\n      \"id\": 9,\n      \"nombre\": \"Ciudad de México\",\n      \"abreviatura\": \"MX-DIF\"\n    },\n    {\n      \"id\": 5,\n      \"nombre\": \"Coahuila de Zaragoza\",\n      \"abreviatura\": \"MX-COA\"\n    },\n    {\n      \"id\": 6,\n      \"nombre\": \"Colima\",\n      \"abreviatura\": \"MX-COL\"\n    },\n    {\n      \"id\": 10,\n      \"nombre\": \"Durango\",\n      \"abreviatura\": \"MX-DUR\"\n    },\n    {\n      \"id\": 15,\n      \"nombre\": \"Estado de México\",\n      \"abreviatura\": \"MX-MEX\"\n    },\n    {\n      \"id\": 11,\n      \"nombre\": \"Guanajuato\",\n      \"abreviatura\": \"MX-GUA\"\n    },\n    {\n      \"id\": 12,\n      \"nombre\": \"Guerrero\",\n      \"abreviatura\": \"MX-GRO\"\n    },\n    {\n      \"id\": 13,\n      \"nombre\": \"Hidalgo\",\n      \"abreviatura\": \"MX-HID\"\n    },\n    {\n      \"id\": 14,\n      \"nombre\": \"Jalisco\",\n      \"abreviatura\": \"MX-JAL\"\n    },\n    {\n      \"id\": 16,\n      \"nombre\": \"Michoacán de Ocampo\",\n      \"abreviatura\": \"MX-MIC\"\n    },\n    {\n      \"id\": 17,\n      \"nombre\": \"Morelos\",\n      \"abreviatura\": \"MX-MOR\"\n    },\n    {\n      \"id\": 33,\n      \"nombre\": \"Nacido en el Extranjero\",\n      \"abreviatura\": \"MX-NE\"\n    },\n    {\n      \"id\": 18,\n      \"nombre\": \"Nayarit\",\n      \"abreviatura\": \"MX-NAY\"\n    },\n    {\n      \"id\": 19,\n      \"nombre\": \"Nuevo León\",\n      \"abreviatura\": \"MX-NLE\"\n    },\n    {\n      \"id\": 20,\n      \"nombre\": \"Oaxaca\",\n      \"abreviatura\": \"MX-OAX\"\n    },\n    {\n      \"id\": 21,\n      \"nombre\": \"Puebla\",\n      \"abreviatura\": \"MX-PUE\"\n    },\n    {\n      \"id\": 22,\n      \"nombre\": \"Querétaro Arteaga\",\n      \"abreviatura\": \"MX-QUE\"\n    },\n    {\n      \"id\": 23,\n      \"nombre\": \"Quintana Roo\",\n      \"abreviatura\": \"MX-ROO\"\n    },\n    {\n      \"id\": 24,\n      \"nombre\": \"San Luis Potosí\",\n      \"abreviatura\": \"MX-SLP\"\n    },\n    {\n      \"id\": 25,\n      \"nombre\": \"Sinaloa\",\n      \"abreviatura\": \"MX-SIN\"\n    },\n    {\n      \"id\": 26,\n      \"nombre\": \"Sonora\",\n      \"abreviatura\": \"MX-SON\"\n    },\n    {\n      \"id\": 27,\n      \"nombre\": \"Tabasco\",\n      \"abreviatura\": \"MX-TAB\"\n    },\n    {\n      \"id\": 28,\n      \"nombre\": \"Tamaulipas\",\n      \"abreviatura\": \"MX-TAM\"\n    },\n    {\n      \"id\": 29,\n      \"nombre\": \"Tlaxcala\",\n      \"abreviatura\": \"MX-TLA\"\n    },\n    {\n      \"id\": 30,\n      \"nombre\": \"Veracruz Llave\",\n      \"abreviatura\": \"MX-VER\"\n    },\n    {\n      \"id\": 31,\n      \"nombre\": \"Yucatán\",\n      \"abreviatura\": \"MX-YUC\"\n    },\n    {\n      \"id\": 32,\n      \"nombre\": \"Zacatecas\",\n      \"abreviatura\": \"MX-ZAC\"\n    }\n  ],\n  \"resultado\": {\n    \"exito\": true,\n    \"mensaje\": \"La operación se terminó correctamente\",\n    \"detalle\": null\n  }\n}"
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
                            "example": "Aguascalientes"
                          },
                          "abreviatura": {
                            "type": "string",
                            "example": "MX-AGU"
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
  "_id": "62cc652af4a8ba02efae1899:62eac1e64923680c0ab2db3c"
}
```
