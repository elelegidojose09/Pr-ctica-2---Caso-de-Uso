# Ejercicio 2: Diagrama de Casos de Uso - Sistema ATM con Perspectiva del Banco

## Objetivo

El objetivo de este ejercicio es profundizar en el modelado de casos de uso desde la perspectiva del actor Banco, comprendiendo cómo una entidad externa (el banco) interactúa con el sistema ATM para gestionar y autorizar las operaciones financieras. Los estudiantes desarrollarán habilidades avanzadas en modelado UML y comprenderán las responsabilidades del banco en las transacciones ATM.

## 🎯 Conceptos a evaluar:

   - Modelado de casos de uso desde la perspectiva del banco como actor principal
   - Gestión de autorizaciones y validaciones bancarias
   - Casos de uso de seguridad y control de riesgo
   - Relaciones complejas entre el banco y el sistema ATM
   - Notas explicativas en diagramas PlantUML
   - Organización jerárquica de casos de uso por importancia

### Documentación
- [PlantUML Use Case Diagram](https://plantuml.com/es/use-case-diagram)
- [Casos de Uso - Conceptos Básicos](https://webtecnodidacticahoy.web.app/analisis/Diagramas/diagramas_de_casos_de_uso.html)
- [PlantUML Notes and Comments](https://plantuml.com/es/commons)

## Instrucciones

1. Este ejercicio se creará dentro de la carpeta `diagramas/casos-de-uso`.

2. Crear la estructura de carpetas necesaria:
   ```
   diagramas/casos-de-uso/
   └── banco-actor.puml
   ```

3. **Crear un archivo llamado `banco-actor.puml`** con la siguiente estructura:

![Estructura](images/base3.png)
   

4. **Requisitos del diagrama**:

   **Actor único requerido**:
   - `Banco` - Entidad bancaria que gestiona y autoriza operaciones

   **Casos de uso requeridos** (exactamente 6):
   - `Autenticar Usuario` - Validación de credenciales del cliente
   - `Consultar Saldo` - Proporcionar información de saldo al sistema
   - `Transferir Fondos` - Autorizar y ejecutar transferencias entre cuentas
   - `Retirar Efectivo` - Autorizar retiros de efectivo de las cuentas
   - `Depositar Fondos` - Confirmar depósitos realizados en el ATM
   - `Bloquear Tarjeta` - Gestionar bloqueo de tarjetas por seguridad

5. **Estructura PlantUML requerida**:
   - Usar `@startuml` y `@enduml` para delimitar el diagrama
   - Incluir título: `title Casos de Uso – Banco`
   - Usar `rectangle "Sistema ATM"` para agrupar casos de uso
   - Definir el actor con `actor Banco`
   - Definir casos de uso con `usecase` y alias específicos
   - Usar alias: UC8, UC2, UC4, UC1, UC3, UC12 (en ese orden)
   - Conectar el banco con casos de uso usando `-->` con etiquetas descriptivas

6. **Sintaxis específica PlantUML**:

   ![Estructura](images/base4.png)

7. **Requisitos de relaciones con etiquetas**:
   - `Banco --> UC8 : valida credenciales`
   - `Banco --> UC2 : proporciona saldo`
   - `Banco --> UC4 : autoriza y ejecuta`
   - `Banco --> UC1 : autoriza retiro`
   - `Banco --> UC3 : confirma depósito`
   - `Banco --> UC12 : gestiona bloqueo`

8. **Nota explicativa requerida**:
   Debe incluir una nota a la derecha del caso de uso "Bloquear Tarjeta" (UC12) con el siguiente contenido:
  
  ![Nota](images/note.png)`

9. **Validación del diagrama**:
   - El archivo debe tener extensión `.puml`
   - El diagrama debe compilar sin errores en PlantUML
   - Debe incluir exactamente 1 actor y 6 casos de uso
   - Todas las relaciones deben incluir etiquetas descriptivas
   - Debe incluir la nota explicativa especificada
   - Los alias deben seguir el orden especificado (UC8, UC2, UC4, UC1, UC3, UC12)

## Entrega  

Una vez que hayas completado el ejercicio ejecuta:
```bash
npm test tests/ejercicio/2-caso-uso-banco-actor.test.js
```

Si pasa todos los tests, haz commit de tus cambios y súbelos a tu repositorio de GitHub. Asegúrate de probar tu diagrama PlantUML usando:
- `Ctrl+Shift+P` → `PlantUML: Preview Current Diagram`
- O presiona `Alt+D` para vista previa rápida

## Conceptos clave

- **Actor Banco**: Entidad externa que actúa como sistema de autorización y validación
- **Autorización**: Proceso por el cual el banco valida y permite operaciones financieras
- **Gestión de seguridad**: Control de acceso y bloqueo de tarjetas por actividad sospechosa
- **Etiquetas en relaciones**: Texto descriptivo que explica la naturaleza de la interacción
- **Notas explicativas**: Documentación adicional que clarifica reglas de negocio específicas
- **Alias ordenados**: Identificadores que reflejan la importancia o secuencia de los casos de uso
- **Rectangle**: Agrupación visual que representa los límites del sistema ATM

## Diferencias con el Ejercicio 1

- **Perspectiva**: Este ejercicio se enfoca en el banco como actor principal, no en el cliente
- **Responsabilidades**: El banco autoriza, valida y controla, mientras que en el ejercicio 1 el cliente iniciaba acciones
- **Etiquetas**: Las relaciones incluyen descripciones de la acción específica del banco
- **Seguridad**: Se añade el caso de uso "Bloquear Tarjeta" con reglas de negocio específicas
- **Notas**: Se incluyen explicaciones adicionales sobre políticas de seguridad

## Ejemplo de código esperado

Tu diagrama final debe seguir exactamente esta estructura:

![Banco](images/diagrama-actor-banco.png)

¡Éxito modelando desde la perspectiva del banco en el sistema ATM!