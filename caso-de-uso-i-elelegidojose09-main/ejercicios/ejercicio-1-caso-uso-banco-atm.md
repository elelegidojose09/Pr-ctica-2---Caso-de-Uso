# Ejercicio 1: Diagrama de Casos de Uso - Sistema ATM Bancario

## Objetivo

El objetivo de este ejercicio es aprender a crear diagramas de casos de uso utilizando PlantUML para representar las interacciones entre los actores y el sistema ATM de un banco. Los estudiantes desarrollarán habilidades en modelado UML y sintaxis PlantUML.

## 🎯 Conceptos a evalúar:

   - Sintaxis básica de PlantUML para casos de uso
   - Identificación de actores en un sistema
   - Definición de casos de uso apropiados
   - Relaciones entre actores y casos de uso
   - Organización y estructura de diagramas UML
   - Buenas prácticas en modelado de sistemas

### Documentación
- [PlantUML Use Case Diagram](https://plantuml.com/es/use-case-diagram)
- [Casos de Uso - Conceptos Básicos](https://webtecnodidacticahoy.web.app/analisis/Diagramas/diagramas_de_casos_de_uso.html)

## Instrucciones

1. Este ejercicio se creará dentro de la carpeta `diagramas/casos-de-uso`.

2. Crear la estructura de carpetas necesaria:
   ```
   diagramas/casos-de-uso/
   └── banco-atm.puml
   ```

3. **Crear un archivo llamado `banco-atm.puml`** con la siguiente estructura:

![Estructura Inicial](images/base.png)
  

4. **Requisitos del diagrama**:

   **Actores requeridos**:
   - `Cliente` - Usuario del ATM
   - `Banco` - Entidad bancaria que valida operaciones

   **Casos de uso requeridos** (exactamente 6):
   - `Autenticar usuario` - Validación de credenciales
   - `Consultar saldo` - Ver el saldo de la cuenta
   - `Retirar efectivo` - Extraer dinero de la cuenta
   - `Depositar efectivo` - Ingresar dinero a la cuenta
   - `Transferir fondos` - Mover dinero entre cuentas
   - `Cambiar PIN` - Modificar código de seguridad

5. **Estructura PlantUML requerida**:
   - Usar `@startuml` y `@enduml` para delimitar el diagrama
   - Incluir un `title` descriptivo
   - Usar `package "Sistema ATM"` para agrupar casos de uso
   - Definir actores con `actor`
   - Definir casos de uso con `usecase`
   - Usar alias para casos de uso (ej: `"Autenticar usuario" as UC1`)
   - Conectar actores con casos de uso usando `-->`

6. **Sintaxis específica PlantUML**:
![Estructura Inicial](images/base2.png)
   

7. **Requisitos de relaciones**:
   - El actor `Cliente` debe estar conectado a TODOS los casos de uso
   - El actor `Banco` debe estar conectado ÚNICAMENTE a `Autenticar usuario`
   - Todas las conexiones deben usar la sintaxis `-->`

8. **Buenas prácticas PlantUML**:
   - Usar nombres descriptivos y consistentes
   - Agrupar casos de uso relacionados en packages
   - Usar aliases (UC1, UC2, etc.) para facilitar las conexiones
   - Incluir comentarios con `'` para documentar el código
   - Mantener una estructura limpia y organizada

9. **Validación del diagrama**:
   - El archivo debe tener extensión `.puml`
   - El diagrama debe compilar sin errores en PlantUML
   - Debe incluir exactamente 2 actores y 6 casos de uso
   - Los diagramas deben estar organizados de izquierda a derecha. `left to right direction`
   - Los paquetes deben estar en estilo de rectángulos. `skinparam packageStyle rectangle`
   - Todas las conexiones deben ser válidas

## Entrega  

Una vez que hayas completado el ejercicio ejecuta:
```bash
npm test tests/ejercicio/1-caso-uso-banco-atm.test.js
```

Si pasa todos los tests, haz commit de tus cambios y súbelos a tu repositorio de GitHub. Asegúrate de probar tu diagrama PlantUML usando:
- `Ctrl+Shift+P` → `PlantUML: Preview Current Diagram`
- O presiona `Alt+D` para vista previa rápida

## Conceptos clave

- **Actor**: Entidad externa que interactúa con el sistema (persona, organización u otro sistema)
- **Caso de uso**: Funcionalidad específica que el sistema proporciona a los actores
- **Relación**: Conexión que indica qué actores pueden utilizar qué casos de uso
- **Package**: Agrupación lógica de elementos relacionados en el diagrama
- **Alias**: Identificador corto para facilitar las referencias en PlantUML
- **@startuml/@enduml**: Delimitadores que marcan el inicio y fin del diagrama
- **Title**: Título descriptivo del diagrama para mayor claridad
- **Sintaxis PlantUML**: Lenguaje específico para crear diagramas UML de forma textual

## Ejemplo de referencia

Tu diagrama final debe ser similar a la estructura mostrada en `diagramas/casos-de-uso/sistema-academico.puml` pero siguiendo exactamente los requisitos especificados en este ejercicio.

![alt text](images/sistema-academico-caso-de-uso.png)

¡Buena suerte creando tu primer diagrama de casos de uso con PlantUML!