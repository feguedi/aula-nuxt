# Planteles

Obtienes los planteles disponibles en el sistema.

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
    "/catalogs/campuses": {
      "get": {
        "summary": "Planteles",
        "description": "Obtienes los planteles disponibles en el sistema.",
        "operationId": "catalogos-planteles-listar",
        "responses": {
          "200": {
            "description": "200",
            "content": {
              "application/json": {
                "examples": {
                  "Result": {
                    "value": "{\n  \"informacion\": [\n    {\n      \"id\": 3,\n      \"nombre\": \"GUADALAJARA\",\n      \"abreviatura\": \"GDL\",\n      \"director\": \"  \",\n      \"imagen\": \"https://d3g4v0cf6ioz32.cloudfront.net/institucion/Escudos/89a3061b_0ca5_447c_b0fc_0c5a7983a8d21.png\",\n      \"informacion_contacto\": {\n        \"telefono_casa\": null,\n        \"telefono_oficina\": \"\",\n        \"telefono_movil\": null,\n        \"correo_electronico\": \"\"\n      },\n      \"registro_patronal\": \"\",\n      \"domicilio\": {\n        \"id\": null,\n        \"nombre\": null,\n        \"calle\": \"\",\n        \"entre_calle_1\": \"\",\n        \"entre_calle_2\": \"\",\n        \"referencia\": \"\",\n        \"colonia\": {\n          \"id\": 0,\n          \"nombre\": null\n        },\n        \"codigo_postal\": \"\",\n        \"municipio\": null,\n        \"estado\": null,\n        \"pais\": \"\",\n        \"region\": \"\",\n        \"colonia_fiscal\": null,\n        \"numero_interno\": null,\n        \"numero_externo\": null,\n        \"localidad\": null\n      },\n      \"domicilio_fiscal\": {\n        \"id\": null,\n        \"nombre\": null,\n        \"calle\": \"Calle\",\n        \"entre_calle_1\": null,\n        \"entre_calle_2\": null,\n        \"referencia\": null,\n        \"colonia\": {\n          \"id\": 0,\n          \"nombre\": null\n        },\n        \"codigo_postal\": \"76544\",\n        \"municipio\": \"municipio\",\n        \"estado\": \"estado\",\n        \"pais\": \"país\",\n        \"region\": null,\n        \"colonia_fiscal\": \"colonisa\",\n        \"numero_interno\": null,\n        \"numero_externo\": null,\n        \"localidad\": \"localidad\"\n      }\n    }\n  ],\n  \"resultado\": {\n    \"exito\": true,\n    \"mensaje\": \"La operación se terminó correctamente\",\n    \"detalle\": null\n  }\n}"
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
                            "example": "GUADALAJARA"
                          },
                          "abreviatura": {
                            "type": "string",
                            "example": "GDL"
                          },
                          "director": {
                            "type": "string",
                            "example": "  "
                          },
                          "imagen": {
                            "type": "string",
                            "example": "https://d3g4v0cf6ioz32.cloudfront.net/institucion/Escudos/89a3061b_0ca5_447c_b0fc_0c5a7983a8d21.png"
                          },
                          "informacion_contacto": {
                            "type": "object",
                            "properties": {
                              "telefono_casa": {},
                              "telefono_oficina": {
                                "type": "string",
                                "example": ""
                              },
                              "telefono_movil": {},
                              "correo_electronico": {
                                "type": "string",
                                "example": ""
                              }
                            }
                          },
                          "registro_patronal": {
                            "type": "string",
                            "example": ""
                          },
                          "domicilio": {
                            "type": "object",
                            "properties": {
                              "id": {},
                              "nombre": {},
                              "calle": {
                                "type": "string",
                                "example": ""
                              },
                              "entre_calle_1": {
                                "type": "string",
                                "example": ""
                              },
                              "entre_calle_2": {
                                "type": "string",
                                "example": ""
                              },
                              "referencia": {
                                "type": "string",
                                "example": ""
                              },
                              "colonia": {
                                "type": "object",
                                "properties": {
                                  "id": {
                                    "type": "integer",
                                    "example": 0,
                                    "default": 0
                                  },
                                  "nombre": {}
                                }
                              },
                              "codigo_postal": {
                                "type": "string",
                                "example": ""
                              },
                              "municipio": {},
                              "estado": {},
                              "pais": {
                                "type": "string",
                                "example": ""
                              },
                              "region": {
                                "type": "string",
                                "example": ""
                              },
                              "colonia_fiscal": {},
                              "numero_interno": {},
                              "numero_externo": {},
                              "localidad": {}
                            }
                          },
                          "domicilio_fiscal": {
                            "type": "object",
                            "properties": {
                              "id": {},
                              "nombre": {},
                              "calle": {
                                "type": "string",
                                "example": "Calle"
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
                                  "nombre": {}
                                }
                              },
                              "codigo_postal": {
                                "type": "string",
                                "example": "76544"
                              },
                              "municipio": {
                                "type": "string",
                                "example": "municipio"
                              },
                              "estado": {
                                "type": "string",
                                "example": "estado"
                              },
                              "pais": {
                                "type": "string",
                                "example": "país"
                              },
                              "region": {},
                              "colonia_fiscal": {
                                "type": "string",
                                "example": "colonisa"
                              },
                              "numero_interno": {},
                              "numero_externo": {},
                              "localidad": {
                                "type": "string",
                                "example": "localidad"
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
  "_id": "62cc652af4a8ba02efae1899:62eac1b2d8cc39046d105a8f"
}
```
