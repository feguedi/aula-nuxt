# Información

Devuelve la información de una familia.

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
    "/schoolControl/families/{id}": {
      "get": {
        "summary": "Información",
        "description": "Devuelve la información de una familia.",
        "operationId": "familias-informacion",
        "parameters": [
          {
            "name": "id",
            "in": "path",
            "description": "ID de la familia que se desea consultar",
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
                    "value": "{\n  \"informacion\": \n    {\n      \"id\": 320,\n      \"nombre\": null,\n      \"tutor\": {\n        \"id\": 639,\n        \"nombre\": null,\n        \"apellido_paterno\": null,\n        \"apellido_materno\": null,\n        \"foto\": \"\",\n        \"jerarquia\": null,\n        \"información_contacto\": null,\n        \"ocupacion\": null\n      },\n      \"fecha_registro\": \"2019-06-19T00:00:00\",\n      \"publicidad_origen\": {\n        \"id\": 24,\n        \"nombre\": \"Cambaceo\"\n      },\n      \"plantel\": {\n        \"id\": 1,\n        \"nombre\": \"METEPEC\",\n        \"abreviatura\": \"MET\"\n      },\n      \"domicilio\": null,\n      \"familiar_emergencia\": {\n        \"id\": 639,\n        \"nombre\": null,\n        \"apellido_paterno\": null,\n        \"apellido_materno\": null,\n        \"foto\": \"\",\n        \"jerarquia\": null,\n        \"información_contacto\": null,\n        \"ocupacion\": null\n      },\n      \"integrantes\": [\n        {\n          \"id\": 0,\n          \"nombre\": \"\",\n          \"apellido_paterno\": \"\",\n          \"apellido_materno\": \"\",\n          \"foto\": \"\",\n          \"jerarquia\": \"\",\n          \"información_contacto\": {\n            \"telefono_casa\": \"\",\n            \"telefono_oficina\": \"\",\n            \"telefono_movil\": \"\",\n            \"correo_electronico\": \"\"\n          },\n          \"ocupacion\": {\n            \"nombre\": \"\",\n            \"empresa\": \"\",\n            \"puesto\": \"\"\n          }\n        }\n      ],\n      \"clave\": null\n    }\n  ,\n  \"resultado\": {\n    \"exito\": true,\n    \"mensaje\": \"La operación se terminó correctamente\",\n    \"detalle\": null\n  }\n}"
                  },
                  "Sin Resultados": {
                    "value": "{\n  \"informacion\": null,\n  \"resultado\": {\n    \"exito\": false,\n    \"mensaje\": \"No se encontraron familias que coincidan con tus filtros.\",\n    \"detalle\": null\n  }\n}"
                  }
                },
                "schema": {
                  "oneOf": [
                    {
                      "type": "object",
                      "properties": {
                        "informacion": {
                          "type": "object",
                          "properties": {
                            "id": {
                              "type": "integer",
                              "example": 320,
                              "default": 0
                            },
                            "nombre": {},
                            "tutor": {
                              "type": "object",
                              "properties": {
                                "id": {
                                  "type": "integer",
                                  "example": 639,
                                  "default": 0
                                },
                                "nombre": {},
                                "apellido_paterno": {},
                                "apellido_materno": {},
                                "foto": {
                                  "type": "string",
                                  "example": ""
                                },
                                "jerarquia": {},
                                "información_contacto": {},
                                "ocupacion": {}
                              }
                            },
                            "fecha_registro": {
                              "type": "string",
                              "example": "2019-06-19T00:00:00"
                            },
                            "publicidad_origen": {
                              "type": "object",
                              "properties": {
                                "id": {
                                  "type": "integer",
                                  "example": 24,
                                  "default": 0
                                },
                                "nombre": {
                                  "type": "string",
                                  "example": "Cambaceo"
                                }
                              }
                            },
                            "plantel": {
                              "type": "object",
                              "properties": {
                                "id": {
                                  "type": "integer",
                                  "example": 1,
                                  "default": 0
                                },
                                "nombre": {
                                  "type": "string",
                                  "example": "METEPEC"
                                },
                                "abreviatura": {
                                  "type": "string",
                                  "example": "MET"
                                }
                              }
                            },
                            "domicilio": {},
                            "familiar_emergencia": {
                              "type": "object",
                              "properties": {
                                "id": {
                                  "type": "integer",
                                  "example": 639,
                                  "default": 0
                                },
                                "nombre": {},
                                "apellido_paterno": {},
                                "apellido_materno": {},
                                "foto": {
                                  "type": "string",
                                  "example": ""
                                },
                                "jerarquia": {},
                                "información_contacto": {},
                                "ocupacion": {}
                              }
                            },
                            "integrantes": {
                              "type": "array",
                              "items": {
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
                                  },
                                  "apellido_paterno": {
                                    "type": "string",
                                    "example": ""
                                  },
                                  "apellido_materno": {
                                    "type": "string",
                                    "example": ""
                                  },
                                  "foto": {
                                    "type": "string",
                                    "example": ""
                                  },
                                  "jerarquia": {
                                    "type": "string",
                                    "example": ""
                                  },
                                  "información_contacto": {
                                    "type": "object",
                                    "properties": {
                                      "telefono_casa": {
                                        "type": "string",
                                        "example": ""
                                      },
                                      "telefono_oficina": {
                                        "type": "string",
                                        "example": ""
                                      },
                                      "telefono_movil": {
                                        "type": "string",
                                        "example": ""
                                      },
                                      "correo_electronico": {
                                        "type": "string",
                                        "example": ""
                                      }
                                    }
                                  },
                                  "ocupacion": {
                                    "type": "object",
                                    "properties": {
                                      "nombre": {
                                        "type": "string",
                                        "example": ""
                                      },
                                      "empresa": {
                                        "type": "string",
                                        "example": ""
                                      },
                                      "puesto": {
                                        "type": "string",
                                        "example": ""
                                      }
                                    }
                                  }
                                }
                              }
                            },
                            "clave": {}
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
                    },
                    {
                      "title": "Sin Resultados",
                      "type": "object",
                      "properties": {
                        "informacion": {},
                        "resultado": {
                          "type": "object",
                          "properties": {
                            "exito": {
                              "type": "boolean",
                              "example": false,
                              "default": true
                            },
                            "mensaje": {
                              "type": "string",
                              "example": "No se encontraron familias que coincidan con tus filtros."
                            },
                            "detalle": {}
                          }
                        }
                      }
                    }
                  ]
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
  "_id": "62cc652af4a8ba02efae1899:63b71365f62516003d9c2834"
}
```
