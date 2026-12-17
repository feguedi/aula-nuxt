# Listado

Devuelve una lista de inscripciones académicas de una inscripción administrativa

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
    "/schoolControl/students/enrollments/{administrativeRegistrationId}/academicEnrollments": {
      "get": {
        "summary": "Listado",
        "description": "Devuelve una lista de inscripciones académicas de una inscripción administrativa",
        "operationId": "control-escolar-inscripciones-academicas-listado",
        "parameters": [
          {
            "name": "administrativeRegistrationId",
            "in": "path",
            "description": "Indica el ID de la inscripción administrativa de la cual se desea consular sus inscripciones académicas.",
            "schema": {
              "type": "integer",
              "format": "int64"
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
                    "value": "{\n  \"informacion\": [\n    {\n      \"id\": 1553,\n      \"inscripcion_administrativa_id\": 0,\n      \"fecha\": null,\n      \"grupo_configurado\": {\n        \"id\": 693,\n        \"grupo\": {\n          \"id\": 193,\n          \"nombre\": \"A\",\n          \"grado\": {\n            \"id\": 2,\n            \"nombre\": \"Segundo\",\n            \"abreviatura\": \"2°\"\n          }\n        },\n        \"asignatura\": {\n          \"id\": 202,\n          \"nombre\": \"Español\",\n          \"clave\": \"2PE01\",\n          \"es_obligatoria\": false,\n          \"clasificacion\": null\n        },\n        \"plan_estudios\": {\n          \"id\": 4,\n          \"nombre\": \"PRIM\",\n          \"version\": \"PRIM234\",\n          \"rvoe\": {\n            \"clave\": null,\n            \"fecha\": null,\n            \"fecha_formateada\": null\n          },\n          \"plan\": {\n            \"id\": 4,\n            \"nombre\": \"Anual\",\n            \"abreviatura\": \"(Anual)\"\n          }\n        },\n        \"profesor\": {\n          \"id\": 105,\n          \"nombre\": \"Edgar\",\n          \"apellido_paterno\": \"Arzate\",\n          \"apellido_materno\": \"Díaz\",\n          \"plantel\": {\n            \"id\": 0,\n            \"nombre\": null,\n            \"abreviatura\": null\n          }\n        },\n        \"profesor_cotitular\": null,\n        \"aula\": {\n          \"id\": 34,\n          \"nombre\": \"Aula CDMX-4\"\n        },\n        \"periodo\": null\n      },\n      \"plan_estudios\": {\n        \"id\": 0,\n        \"nombre\": null,\n        \"version\": null,\n        \"rvoe\": null,\n        \"cct\": null,\n        \"programa_DGP\": null,\n        \"institucion_DGP\": null\n      }\n    },\n    {\n      \"id\": 1554,\n      \"inscripcion_administrativa_id\": 0,\n      \"fecha\": null,\n      \"grupo_configurado\": {\n        \"id\": 705,\n        \"grupo\": {\n          \"id\": 193,\n          \"nombre\": \"A\",\n          \"grado\": {\n            \"id\": 2,\n            \"nombre\": \"Segundo\",\n            \"abreviatura\": \"2°\"\n          }\n        },\n        \"asignatura\": {\n          \"id\": 203,\n          \"nombre\": \"Matemáticas\",\n          \"clave\": \"2PE02\",\n          \"es_obligatoria\": false,\n          \"clasificacion\": null\n        },\n        \"plan_estudios\": {\n          \"id\": 4,\n          \"nombre\": \"PRIM\",\n          \"version\": \"PRIM234\",\n          \"rvoe\": {\n            \"clave\": null,\n            \"fecha\": null,\n            \"fecha_formateada\": null\n          },\n          \"plan\": {\n            \"id\": 4,\n            \"nombre\": \"Anual\",\n            \"abreviatura\": \"(Anual)\"\n          }\n        },\n        \"profesor\": {\n          \"id\": 105,\n          \"nombre\": \"Edgar\",\n          \"apellido_paterno\": \"Arzate\",\n          \"apellido_materno\": \"Díaz\",\n          \"plantel\": {\n            \"id\": 0,\n            \"nombre\": null,\n            \"abreviatura\": null\n          }\n        },\n        \"profesor_cotitular\": null,\n        \"aula\": {\n          \"id\": 34,\n          \"nombre\": \"Aula CDMX-4\"\n        },\n        \"periodo\": null\n      },\n      \"plan_estudios\": {\n        \"id\": 0,\n        \"nombre\": null,\n        \"version\": null,\n        \"rvoe\": null,\n        \"cct\": null,\n        \"programa_DGP\": null,\n        \"institucion_DGP\": null\n      }\n    },\n    {\n      \"id\": 1555,\n      \"inscripcion_administrativa_id\": 0,\n      \"fecha\": null,\n      \"grupo_configurado\": {\n        \"id\": 696,\n        \"grupo\": {\n          \"id\": 193,\n          \"nombre\": \"A\",\n          \"grado\": {\n            \"id\": 2,\n            \"nombre\": \"Segundo\",\n            \"abreviatura\": \"2°\"\n          }\n        },\n        \"asignatura\": {\n          \"id\": 204,\n          \"nombre\": \"Exp. de la Naturaleza y la Sociedad\",\n          \"clave\": \"2PE03\",\n          \"es_obligatoria\": false,\n          \"clasificacion\": null\n        },\n        \"plan_estudios\": {\n          \"id\": 4,\n          \"nombre\": \"PRIM\",\n          \"version\": \"PRIM234\",\n          \"rvoe\": {\n            \"clave\": null,\n            \"fecha\": null,\n            \"fecha_formateada\": null\n          },\n          \"plan\": {\n            \"id\": 4,\n            \"nombre\": \"Anual\",\n            \"abreviatura\": \"(Anual)\"\n          }\n        },\n        \"profesor\": {\n          \"id\": 105,\n          \"nombre\": \"Edgar\",\n          \"apellido_paterno\": \"Arzate\",\n          \"apellido_materno\": \"Díaz\",\n          \"plantel\": {\n            \"id\": 0,\n            \"nombre\": null,\n            \"abreviatura\": null\n          }\n        },\n        \"profesor_cotitular\": null,\n        \"aula\": {\n          \"id\": 34,\n          \"nombre\": \"Aula CDMX-4\"\n        },\n        \"periodo\": null\n      },\n      \"plan_estudios\": {\n        \"id\": 0,\n        \"nombre\": null,\n        \"version\": null,\n        \"rvoe\": null,\n        \"cct\": null,\n        \"programa_DGP\": null,\n        \"institucion_DGP\": null\n      }\n    },\n    {\n      \"id\": 1556,\n      \"inscripcion_administrativa_id\": 0,\n      \"fecha\": null,\n      \"grupo_configurado\": {\n        \"id\": 699,\n        \"grupo\": {\n          \"id\": 193,\n          \"nombre\": \"A\",\n          \"grado\": {\n            \"id\": 2,\n            \"nombre\": \"Segundo\",\n            \"abreviatura\": \"2°\"\n          }\n        },\n        \"asignatura\": {\n          \"id\": 205,\n          \"nombre\": \"Formación Cívica y Ética\",\n          \"clave\": \"2PE04\",\n          \"es_obligatoria\": false,\n          \"clasificacion\": null\n        },\n        \"plan_estudios\": {\n          \"id\": 4,\n          \"nombre\": \"PRIM\",\n          \"version\": \"PRIM234\",\n          \"rvoe\": {\n            \"clave\": null,\n            \"fecha\": null,\n            \"fecha_formateada\": null\n          },\n          \"plan\": {\n            \"id\": 4,\n            \"nombre\": \"Anual\",\n            \"abreviatura\": \"(Anual)\"\n          }\n        },\n        \"profesor\": {\n          \"id\": 105,\n          \"nombre\": \"Edgar\",\n          \"apellido_paterno\": \"Arzate\",\n          \"apellido_materno\": \"Díaz\",\n          \"plantel\": {\n            \"id\": 0,\n            \"nombre\": null,\n            \"abreviatura\": null\n          }\n        },\n        \"profesor_cotitular\": null,\n        \"aula\": {\n          \"id\": 34,\n          \"nombre\": \"Aula CDMX-4\"\n        },\n        \"periodo\": null\n      },\n      \"plan_estudios\": {\n        \"id\": 0,\n        \"nombre\": null,\n        \"version\": null,\n        \"rvoe\": null,\n        \"cct\": null,\n        \"programa_DGP\": null,\n        \"institucion_DGP\": null\n      }\n    },\n    {\n      \"id\": 1557,\n      \"inscripcion_administrativa_id\": 0,\n      \"fecha\": null,\n      \"grupo_configurado\": {\n        \"id\": 690,\n        \"grupo\": {\n          \"id\": 193,\n          \"nombre\": \"A\",\n          \"grado\": {\n            \"id\": 2,\n            \"nombre\": \"Segundo\",\n            \"abreviatura\": \"2°\"\n          }\n        },\n        \"asignatura\": {\n          \"id\": 206,\n          \"nombre\": \"Educación Física\",\n          \"clave\": \"2PE05\",\n          \"es_obligatoria\": false,\n          \"clasificacion\": null\n        },\n        \"plan_estudios\": {\n          \"id\": 4,\n          \"nombre\": \"PRIM\",\n          \"version\": \"PRIM234\",\n          \"rvoe\": {\n            \"clave\": null,\n            \"fecha\": null,\n            \"fecha_formateada\": null\n          },\n          \"plan\": {\n            \"id\": 4,\n            \"nombre\": \"Anual\",\n            \"abreviatura\": \"(Anual)\"\n          }\n        },\n        \"profesor\": {\n          \"id\": 105,\n          \"nombre\": \"Edgar\",\n          \"apellido_paterno\": \"Arzate\",\n          \"apellido_materno\": \"Díaz\",\n          \"plantel\": {\n            \"id\": 0,\n            \"nombre\": null,\n            \"abreviatura\": null\n          }\n        },\n        \"profesor_cotitular\": null,\n        \"aula\": {\n          \"id\": 34,\n          \"nombre\": \"Aula CDMX-4\"\n        },\n        \"periodo\": null\n      },\n      \"plan_estudios\": {\n        \"id\": 0,\n        \"nombre\": null,\n        \"version\": null,\n        \"rvoe\": null,\n        \"cct\": null,\n        \"programa_DGP\": null,\n        \"institucion_DGP\": null\n      }\n    },\n    {\n      \"id\": 1558,\n      \"inscripcion_administrativa_id\": 0,\n      \"fecha\": null,\n      \"grupo_configurado\": {\n        \"id\": 687,\n        \"grupo\": {\n          \"id\": 193,\n          \"nombre\": \"A\",\n          \"grado\": {\n            \"id\": 2,\n            \"nombre\": \"Segundo\",\n            \"abreviatura\": \"2°\"\n          }\n        },\n        \"asignatura\": {\n          \"id\": 207,\n          \"nombre\": \"Educación Artística\",\n          \"clave\": \"2PE06\",\n          \"es_obligatoria\": false,\n          \"clasificacion\": null\n        },\n        \"plan_estudios\": {\n          \"id\": 4,\n          \"nombre\": \"PRIM\",\n          \"version\": \"PRIM234\",\n          \"rvoe\": {\n            \"clave\": null,\n            \"fecha\": null,\n            \"fecha_formateada\": null\n          },\n          \"plan\": {\n            \"id\": 4,\n            \"nombre\": \"Anual\",\n            \"abreviatura\": \"(Anual)\"\n          }\n        },\n        \"profesor\": {\n          \"id\": 105,\n          \"nombre\": \"Edgar\",\n          \"apellido_paterno\": \"Arzate\",\n          \"apellido_materno\": \"Díaz\",\n          \"plantel\": {\n            \"id\": 0,\n            \"nombre\": null,\n            \"abreviatura\": null\n          }\n        },\n        \"profesor_cotitular\": null,\n        \"aula\": {\n          \"id\": 34,\n          \"nombre\": \"Aula CDMX-4\"\n        },\n        \"periodo\": null\n      },\n      \"plan_estudios\": {\n        \"id\": 0,\n        \"nombre\": null,\n        \"version\": null,\n        \"rvoe\": null,\n        \"cct\": null,\n        \"programa_DGP\": null,\n        \"institucion_DGP\": null\n      }\n    },\n    {\n      \"id\": 1559,\n      \"inscripcion_administrativa_id\": 0,\n      \"fecha\": null,\n      \"grupo_configurado\": {\n        \"id\": 684,\n        \"grupo\": {\n          \"id\": 193,\n          \"nombre\": \"A\",\n          \"grado\": {\n            \"id\": 2,\n            \"nombre\": \"Segundo\",\n            \"abreviatura\": \"2°\"\n          }\n        },\n        \"asignatura\": {\n          \"id\": 208,\n          \"nombre\": \"Dibujo\",\n          \"clave\": \"2PE07\",\n          \"es_obligatoria\": false,\n          \"clasificacion\": null\n        },\n        \"plan_estudios\": {\n          \"id\": 4,\n          \"nombre\": \"PRIM\",\n          \"version\": \"PRIM234\",\n          \"rvoe\": {\n            \"clave\": null,\n            \"fecha\": null,\n            \"fecha_formateada\": null\n          },\n          \"plan\": {\n            \"id\": 4,\n            \"nombre\": \"Anual\",\n            \"abreviatura\": \"(Anual)\"\n          }\n        },\n        \"profesor\": {\n          \"id\": 105,\n          \"nombre\": \"Edgar\",\n          \"apellido_paterno\": \"Arzate\",\n          \"apellido_materno\": \"Díaz\",\n          \"plantel\": {\n            \"id\": 0,\n            \"nombre\": null,\n            \"abreviatura\": null\n          }\n        },\n        \"profesor_cotitular\": null,\n        \"aula\": {\n          \"id\": 34,\n          \"nombre\": \"Aula CDMX-4\"\n        },\n        \"periodo\": null\n      },\n      \"plan_estudios\": {\n        \"id\": 0,\n        \"nombre\": null,\n        \"version\": null,\n        \"rvoe\": null,\n        \"cct\": null,\n        \"programa_DGP\": null,\n        \"institucion_DGP\": null\n      }\n    },\n    {\n      \"id\": 1560,\n      \"inscripcion_administrativa_id\": 0,\n      \"fecha\": null,\n      \"grupo_configurado\": {\n        \"id\": 708,\n        \"grupo\": {\n          \"id\": 193,\n          \"nombre\": \"A\",\n          \"grado\": {\n            \"id\": 2,\n            \"nombre\": \"Segundo\",\n            \"abreviatura\": \"2°\"\n          }\n        },\n        \"asignatura\": {\n          \"id\": 209,\n          \"nombre\": \"Música\",\n          \"clave\": \"2PE08\",\n          \"es_obligatoria\": false,\n          \"clasificacion\": null\n        },\n        \"plan_estudios\": {\n          \"id\": 4,\n          \"nombre\": \"PRIM\",\n          \"version\": \"PRIM234\",\n          \"rvoe\": {\n            \"clave\": null,\n            \"fecha\": null,\n            \"fecha_formateada\": null\n          },\n          \"plan\": {\n            \"id\": 4,\n            \"nombre\": \"Anual\",\n            \"abreviatura\": \"(Anual)\"\n          }\n        },\n        \"profesor\": {\n          \"id\": 105,\n          \"nombre\": \"Edgar\",\n          \"apellido_paterno\": \"Arzate\",\n          \"apellido_materno\": \"Díaz\",\n          \"plantel\": {\n            \"id\": 0,\n            \"nombre\": null,\n            \"abreviatura\": null\n          }\n        },\n        \"profesor_cotitular\": null,\n        \"aula\": {\n          \"id\": 34,\n          \"nombre\": \"Aula CDMX-4\"\n        },\n        \"periodo\": null\n      },\n      \"plan_estudios\": {\n        \"id\": 0,\n        \"nombre\": null,\n        \"version\": null,\n        \"rvoe\": null,\n        \"cct\": null,\n        \"programa_DGP\": null,\n        \"institucion_DGP\": null\n      }\n    },\n    {\n      \"id\": 1561,\n      \"inscripcion_administrativa_id\": 0,\n      \"fecha\": null,\n      \"grupo_configurado\": {\n        \"id\": 681,\n        \"grupo\": {\n          \"id\": 193,\n          \"nombre\": \"A\",\n          \"grado\": {\n            \"id\": 2,\n            \"nombre\": \"Segundo\",\n            \"abreviatura\": \"2°\"\n          }\n        },\n        \"asignatura\": {\n          \"id\": 210,\n          \"nombre\": \"Computación\",\n          \"clave\": \"2PE09\",\n          \"es_obligatoria\": false,\n          \"clasificacion\": null\n        },\n        \"plan_estudios\": {\n          \"id\": 4,\n          \"nombre\": \"PRIM\",\n          \"version\": \"PRIM234\",\n          \"rvoe\": {\n            \"clave\": null,\n            \"fecha\": null,\n            \"fecha_formateada\": null\n          },\n          \"plan\": {\n            \"id\": 4,\n            \"nombre\": \"Anual\",\n            \"abreviatura\": \"(Anual)\"\n          }\n        },\n        \"profesor\": {\n          \"id\": 105,\n          \"nombre\": \"Edgar\",\n          \"apellido_paterno\": \"Arzate\",\n          \"apellido_materno\": \"Díaz\",\n          \"plantel\": {\n            \"id\": 0,\n            \"nombre\": null,\n            \"abreviatura\": null\n          }\n        },\n        \"profesor_cotitular\": null,\n        \"aula\": {\n          \"id\": 34,\n          \"nombre\": \"Aula CDMX-4\"\n        },\n        \"periodo\": null\n      },\n      \"plan_estudios\": {\n        \"id\": 0,\n        \"nombre\": null,\n        \"version\": null,\n        \"rvoe\": null,\n        \"cct\": null,\n        \"programa_DGP\": null,\n        \"institucion_DGP\": null\n      }\n    },\n    {\n      \"id\": 1562,\n      \"inscripcion_administrativa_id\": 0,\n      \"fecha\": null,\n      \"grupo_configurado\": {\n        \"id\": 702,\n        \"grupo\": {\n          \"id\": 193,\n          \"nombre\": \"A\",\n          \"grado\": {\n            \"id\": 2,\n            \"nombre\": \"Segundo\",\n            \"abreviatura\": \"2°\"\n          }\n        },\n        \"asignatura\": {\n          \"id\": 211,\n          \"nombre\": \"Hábitos Personales\",\n          \"clave\": \"2PE10\",\n          \"es_obligatoria\": false,\n          \"clasificacion\": null\n        },\n        \"plan_estudios\": {\n          \"id\": 4,\n          \"nombre\": \"PRIM\",\n          \"version\": \"PRIM234\",\n          \"rvoe\": {\n            \"clave\": null,\n            \"fecha\": null,\n            \"fecha_formateada\": null\n          },\n          \"plan\": {\n            \"id\": 4,\n            \"nombre\": \"Anual\",\n            \"abreviatura\": \"(Anual)\"\n          }\n        },\n        \"profesor\": {\n          \"id\": 105,\n          \"nombre\": \"Edgar\",\n          \"apellido_paterno\": \"Arzate\",\n          \"apellido_materno\": \"Díaz\",\n          \"plantel\": {\n            \"id\": 0,\n            \"nombre\": null,\n            \"abreviatura\": null\n          }\n        },\n        \"profesor_cotitular\": null,\n        \"aula\": {\n          \"id\": 34,\n          \"nombre\": \"Aula CDMX-4\"\n        },\n        \"periodo\": null\n      },\n      \"plan_estudios\": {\n        \"id\": 0,\n        \"nombre\": null,\n        \"version\": null,\n        \"rvoe\": null,\n        \"cct\": null,\n        \"programa_DGP\": null,\n        \"institucion_DGP\": null\n      }\n    }\n  ],\n  \"resultado\": {\n    \"exito\": true,\n    \"mensaje\": \"La operación se terminó correctamente\",\n    \"detalle\": null\n  }\n}"
                  },
                  "Sin Resultados": {
                    "value": "{\n  \"informacion\": null,\n  \"resultado\": {\n    \"exito\": false,\n    \"mensaje\": \"No se encontraron inscripciones academicas que coincidan con tus filtros.\",\n    \"detalle\": null\n  }\n}"
                  }
                },
                "schema": {
                  "oneOf": [
                    {
                      "type": "object",
                      "properties": {
                        "informacion": {
                          "type": "array",
                          "items": {
                            "type": "object",
                            "properties": {
                              "id": {
                                "type": "integer",
                                "example": 1553,
                                "default": 0
                              },
                              "inscripcion_administrativa_id": {
                                "type": "integer",
                                "example": 0,
                                "default": 0
                              },
                              "fecha": {},
                              "grupo_configurado": {
                                "type": "object",
                                "properties": {
                                  "id": {
                                    "type": "integer",
                                    "example": 693,
                                    "default": 0
                                  },
                                  "grupo": {
                                    "type": "object",
                                    "properties": {
                                      "id": {
                                        "type": "integer",
                                        "example": 193,
                                        "default": 0
                                      },
                                      "nombre": {
                                        "type": "string",
                                        "example": "A"
                                      },
                                      "grado": {
                                        "type": "object",
                                        "properties": {
                                          "id": {
                                            "type": "integer",
                                            "example": 2,
                                            "default": 0
                                          },
                                          "nombre": {
                                            "type": "string",
                                            "example": "Segundo"
                                          },
                                          "abreviatura": {
                                            "type": "string",
                                            "example": "2°"
                                          }
                                        }
                                      }
                                    }
                                  },
                                  "asignatura": {
                                    "type": "object",
                                    "properties": {
                                      "id": {
                                        "type": "integer",
                                        "example": 202,
                                        "default": 0
                                      },
                                      "nombre": {
                                        "type": "string",
                                        "example": "Español"
                                      },
                                      "clave": {
                                        "type": "string",
                                        "example": "2PE01"
                                      },
                                      "es_obligatoria": {
                                        "type": "boolean",
                                        "example": false,
                                        "default": true
                                      },
                                      "clasificacion": {}
                                    }
                                  },
                                  "plan_estudios": {
                                    "type": "object",
                                    "properties": {
                                      "id": {
                                        "type": "integer",
                                        "example": 4,
                                        "default": 0
                                      },
                                      "nombre": {
                                        "type": "string",
                                        "example": "PRIM"
                                      },
                                      "version": {
                                        "type": "string",
                                        "example": "PRIM234"
                                      },
                                      "rvoe": {
                                        "type": "object",
                                        "properties": {
                                          "clave": {},
                                          "fecha": {},
                                          "fecha_formateada": {}
                                        }
                                      },
                                      "plan": {
                                        "type": "object",
                                        "properties": {
                                          "id": {
                                            "type": "integer",
                                            "example": 4,
                                            "default": 0
                                          },
                                          "nombre": {
                                            "type": "string",
                                            "example": "Anual"
                                          },
                                          "abreviatura": {
                                            "type": "string",
                                            "example": "(Anual)"
                                          }
                                        }
                                      }
                                    }
                                  },
                                  "profesor": {
                                    "type": "object",
                                    "properties": {
                                      "id": {
                                        "type": "integer",
                                        "example": 105,
                                        "default": 0
                                      },
                                      "nombre": {
                                        "type": "string",
                                        "example": "Edgar"
                                      },
                                      "apellido_paterno": {
                                        "type": "string",
                                        "example": "Arzate"
                                      },
                                      "apellido_materno": {
                                        "type": "string",
                                        "example": "Díaz"
                                      },
                                      "plantel": {
                                        "type": "object",
                                        "properties": {
                                          "id": {
                                            "type": "integer",
                                            "example": 0,
                                            "default": 0
                                          },
                                          "nombre": {},
                                          "abreviatura": {}
                                        }
                                      }
                                    }
                                  },
                                  "profesor_cotitular": {},
                                  "aula": {
                                    "type": "object",
                                    "properties": {
                                      "id": {
                                        "type": "integer",
                                        "example": 34,
                                        "default": 0
                                      },
                                      "nombre": {
                                        "type": "string",
                                        "example": "Aula CDMX-4"
                                      }
                                    }
                                  },
                                  "periodo": {}
                                }
                              },
                              "plan_estudios": {
                                "type": "object",
                                "properties": {
                                  "id": {
                                    "type": "integer",
                                    "example": 0,
                                    "default": 0
                                  },
                                  "nombre": {},
                                  "version": {},
                                  "rvoe": {},
                                  "cct": {},
                                  "programa_DGP": {},
                                  "institucion_DGP": {}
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
                              "example": "No se encontraron inscripciones academicas que coincidan con tus filtros."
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
  "_id": "62cc652af4a8ba02efae1899:62d9894e70fd50003f0692ae"
}
```
