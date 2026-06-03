[![Open in Codespaces](https://classroom.github.com/assets/launch-codespace-2972f46106e565e64193e422d61a12cf1da4916b45550586e14ef0a7c637dd04.svg)](https://classroom.github.com/open-in-codespaces?assignment_repo_id=24066305)
# Análisis y Diseño de Sistemas - Diagramas de Casos de Uso

Este repositorio contiene una serie de ejercicios prácticos para aprender a crear diagramas de casos de uso utilizando PlantUML. Cada ejercicio incluye pruebas automatizadas para autocorrección y calificación automática.

## Estructura del Proyecto

```
./
├── ejercicios/                    # Ejercicios a realizar
│   ├── ejercicio-1-caso-uso-banco-atm.md
│   ├── ejercicio-2-caso-uso-banco-actor.md
│   └── ejercicio-3-caso-uso-tecnico.md
├── diagramas/                     # Carpeta donde crear los diagramas
│   └── casos-de-uso/             # Diagramas PlantUML (.puml)
├── tests/                        # Pruebas automatizadas (no modificar)
│   └── ejercicio/                # Tests específicos por ejercicio
├── .github/workflows/            # Configuración de GitHub Actions (no modificar)
└── package.json                  # Dependencias para las pruebas (no modificar)
```

## Ejercicios de Diagramas de Casos de Uso

### Ejercicio 1: Sistema ATM Bancario - Perspectiva del Cliente
**Archivo**: `ejercicio-1-caso-uso-banco-atm.md`  
**Objetivo**: Aprender los fundamentos de diagramas de casos de uso con PlantUML, modelando las interacciones entre clientes, banco y sistema ATM.

**Conceptos clave**:
- Sintaxis básica de PlantUML
- Definición de actores (Cliente, Banco)
- 6 casos de uso básicos del ATM
- Relaciones directas entre actores y casos de uso
- Estructura de packages y aliases

### Ejercicio 2: Sistema ATM - Perspectiva del Banco
**Archivo**: `ejercicio-2-caso-uso-banco-actor.md`  
**Objetivo**: Profundizar en el modelado desde la perspectiva del banco como actor principal, incluyendo autorizaciones y validaciones.

**Conceptos clave**:
- Modelado desde perspectiva bancaria
- Relaciones con etiquetas descriptivas
- Notas explicativas (`note right of`)
- 6 casos de uso de autorización y gestión
- Reglas de negocio en diagramas

### Ejercicio 3: Sistema ATM - Perspectiva del Técnico
**Archivo**: `ejercicio-3-caso-uso-tecnico.md`  
**Objetivo**: Modelar casos de uso técnicos y de mantenimiento, utilizando múltiples tipos de notas y conexiones avanzadas.

**Conceptos clave**:
- Casos de uso de mantenimiento técnico
- Múltiples tipos de notas (posicionales e independientes)
- Conexiones de notas con elementos (`..`)
- 5 casos de uso especializados
- Acceso físico y credenciales especiales

## Progresión de Dificultad

Los ejercicios están diseñados con una progresión de dificultad creciente:

1. **Básico**: Sintaxis fundamental de PlantUML y conceptos básicos de casos de uso
2. **Intermedio**: Etiquetas en relaciones, notas explicativas y perspectivas específicas
3. **Avanzado**: Múltiples tipos de notas, conexiones especiales y casos de uso especializados

## Herramientas Necesarias

### PlantUML en VS Code
- Instala la extensión "PlantUML" en VS Code
- Usa `Ctrl+Shift+P` → `PlantUML: Preview Current Diagram`
- O presiona `Alt+D` para vista previa rápida

### Ejecución de Pruebas

Para ejecutar las pruebas localmente:

```bash
npm install
npm test
```

Para ejecutar un ejercicio específico:
```bash
npm test tests/ejercicio/1-caso-uso-banco-atm.test.js
npm test tests/ejercicio/2-caso-uso-banco-actor.test.js
npm test tests/ejercicio/3-caso-uso-tecnico.test.js
```

## Cómo Usar Este Repositorio

1. **Clona el repositorio** en tu máquina local o codespace
2. **Navega** a la carpeta del proyecto
3. **Instala dependencias** ejecutando `npm install`
4. **Lee las instrucciones** en los archivos `.md` de la carpeta `ejercicios/`
5. **Crea los diagramas** PlantUML en la carpeta `diagramas/casos-de-uso/`
6. **Ejecuta las pruebas** con `npm test` para verificar tu trabajo
7. **Previsualiza** tus diagramas con la extensión PlantUML de VS Code

## Recursos de Documentación

- [PlantUML Use Case Diagram](https://plantuml.com/es/use-case-diagram)
- [Casos de Uso - Conceptos Básicos](https://webtecnodidacticahoy.web.app/analisis/Diagramas/diagramas_de_casos_de_uso.html)
- [PlantUML Notes and Comments](https://plantuml.com/es/commons)

## Estructura de Archivos Esperada

Al completar todos los ejercicios, deberás tener los siguientes archivos:

```
diagramas/casos-de-uso/
├── banco-atm.puml      # Ejercicio 1
├── banco-actor.puml    # Ejercicio 2
└── tecnico-atm.puml    # Ejercicio 3
```

¡Buena suerte aprendiendo UML y PlantUML con diagramas de casos de uso!