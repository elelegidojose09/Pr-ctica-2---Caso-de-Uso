# Ejercicio 3: Diagrama de Casos de Uso - Sistema ATM con Perspectiva del Técnico

## Objetivo

El objetivo de este ejercicio es desarrollar habilidades avanzadas en modelado de casos de uso desde la perspectiva del actor Técnico, comprendiendo las responsabilidades de mantenimiento, diagnóstico y soporte técnico del sistema ATM. Los estudiantes aprenderán a modelar casos de uso técnicos y de mantenimiento, así como a utilizar múltiples tipos de notas explicativas en PlantUML.

## 🎯 Conceptos a evaluar:

   - Modelado de casos de uso desde la perspectiva técnica y de mantenimiento
   - Casos de uso de diagnóstico y mantenimiento de hardware/software
   - Gestión de fallos y alertas automáticas del sistema
   - Múltiples tipos de notas explicativas (note right of, note as)
   - Conexiones de notas con elementos del diagrama usando (..)
   - Casos de uso que requieren acceso físico especializado

### Documentación
- [PlantUML Use Case Diagram](https://plantuml.com/es/use-case-diagram)
- [Casos de Uso - Conceptos Básicos](https://webtecnodidacticahoy.web.app/analisis/Diagramas/diagramas_de_casos_de_uso.html)
- [PlantUML Notes and Comments](https://plantuml.com/es/commons)

## Instrucciones

1. Este ejercicio se creará dentro de la carpeta `diagramas/casos-de-uso`.

2. Crear la estructura de carpetas necesaria:
   ```
   diagramas/casos-de-uso/
   └── tecnico-atm.puml
   ```

3. **Crear un archivo llamado `tecnico-atm.puml`** con la siguiente estructura:

   ```plantuml
   @startuml
   title Casos de Uso – Técnico

   left to right direction
   actor Técnico

   rectangle "Sistema ATM" {
     ' Casos de uso aquí
   }

   ' Relaciones aquí
   
   ' Notas explicativas aquí

   @enduml
   ```

4. **Requisitos del diagrama**:

   **Actor único requerido**:
   - `Técnico` - Especialista en mantenimiento y soporte técnico del ATM

   **Casos de uso requeridos** (exactamente 5):
   - `Reiniciar Sistema` - Reinicio completo del sistema ATM
   - `Reabastecer Efectivo` - Cargar dinero en el dispensador del ATM
   - `Reportar Falla` - Documentar y notificar problemas técnicos
   - `Diagnosticar Hardware` - Analizar componentes físicos del ATM
   - `Actualizar Software` - Instalar actualizaciones y parches del sistema

5. **Estructura PlantUML requerida**:
   - Usar `@startuml` y `@enduml` para delimitar el diagrama
   - Incluir título: `title Casos de Uso – Técnico`
   - Usar `rectangle "Sistema ATM"` para agrupar casos de uso
   - Definir el actor con `actor Técnico`
   - Definir casos de uso con `usecase` y alias específicos
   - Usar alias: UC9, UC10, UC11, UC13, UC14 (en ese orden)
   - Conectar el técnico con casos de uso usando `-->` (sin etiquetas)

6. **Sintaxis específica PlantUML**:
   ```plantuml
   left to right direction
   actor Técnico
   
   rectangle "Sistema ATM" {
     usecase "Reiniciar Sistema" as UC9
     usecase "Reabastecer Efectivo" as UC10
     usecase "Reportar Falla" as UC11
     usecase "Diagnosticar Hardware" as UC13
     usecase "Actualizar Software" as UC14
   }
   
   Técnico --> UC9
   Técnico --> UC10
   ' ... más relaciones sin etiquetas
   ```

7. **Requisitos de relaciones**:
   - `Técnico --> UC9`
   - `Técnico --> UC10`
   - `Técnico --> UC11`
   - `Técnico --> UC13`
   - `Técnico --> UC14`
   - **Nota importante**: Las relaciones NO deben incluir etiquetas descriptivas

8. **Notas explicativas requeridas**:

   **Primera nota** (note right of UC11):
   ```plantuml
   note right of UC11
     El sistema puede generar
     alertas automáticas de fallo
     (ej: sin efectivo, error de lector).
   end note
   ```

   **Segunda nota** (note independiente con conexiones):
   ```plantuml
   note "Acceso físico\nrequerido\n(con llave o credenciales)." as N2
   N2 .. UC9
   N2 .. UC10
   N2 .. UC13
   ```

9. **Validación del diagrama**:
   - El archivo debe tener extensión `.puml`
   - El diagrama debe compilar sin errores en PlantUML
   - Debe incluir exactamente 1 actor y 5 casos de uso
   - Las relaciones NO deben incluir etiquetas
   - Debe incluir las dos notas explicativas especificadas
   - Los alias deben seguir el orden especificado (UC9, UC10, UC11, UC13, UC14)
   - La segunda nota debe estar conectada con 3 casos de uso usando (..)

## Entrega  

Una vez que hayas completado el ejercicio ejecuta:
```bash
npm test tests/ejercicio/3-caso-uso-tecnico.test.js
```

Si pasa todos los tests, haz commit de tus cambios y súbelos a tu repositorio de GitHub. Asegúrate de probar tu diagrama PlantUML usando:
- `Ctrl+Shift+P` → `PlantUML: Preview Current Diagram`
- O presiona `Alt+D` para vista previa rápida

## Conceptos clave

- **Actor Técnico**: Especialista responsable del mantenimiento y funcionamiento del ATM
- **Casos de uso técnicos**: Operaciones especializadas que requieren conocimiento técnico
- **Diagnóstico de hardware**: Análisis de componentes físicos para detectar problemas
- **Alertas automáticas**: Sistema de notificaciones que detecta fallos sin intervención humana
- **Acceso físico**: Requisitos de seguridad para operaciones que requieren llaves o credenciales
- **Notas múltiples**: Diferentes tipos de documentación que clarifican aspectos específicos
- **Conexiones de notas**: Enlaces visuales entre notas y elementos usando (..)

## Diferencias con los Ejercicios Anteriores

- **Perspectiva**: Enfoque en mantenimiento técnico vs. operaciones financieras
- **Sin etiquetas**: Las relaciones son directas sin descripciones adicionales
- **Múltiples notas**: Dos tipos diferentes de notas explicativas
- **Conexiones especiales**: Una nota conectada a múltiples casos de uso
- **Acceso físico**: Casos de uso que requieren presencia física y credenciales especiales

## Casos de uso técnicos explicados

- **Reiniciar Sistema**: Reinicio completo para resolver problemas de software o memoria
- **Reabastecer Efectivo**: Carga física de billetes en el dispensador del ATM
- **Reportar Falla**: Documentación y notificación de problemas para escalamiento
- **Diagnosticar Hardware**: Pruebas de componentes físicos (lector, dispensador, pantalla)
- **Actualizar Software**: Instalación de nuevas versiones o parches de seguridad

## Ejemplo de código esperado

Tu diagrama final debe seguir exactamente esta estructura:

```plantuml
@startuml
title Casos de Uso – Técnico

left to right direction
actor Técnico

rectangle "Sistema ATM" {
  usecase "Reiniciar Sistema" as UC9
  usecase "Reabastecer Efectivo" as UC10
  usecase "Reportar Falla" as UC11
  usecase "Diagnosticar Hardware" as UC13
  usecase "Actualizar Software" as UC14
}

Técnico --> UC9
Técnico --> UC10
Técnico --> UC11
Técnico --> UC13
Técnico --> UC14

note right of UC11
  El sistema puede generar
  alertas automáticas de fallo
  (ej: sin efectivo, error de lector).
end note

note "Acceso físico\nrequerido\n(con llave o credenciales)." as N2
N2 .. UC9
N2 .. UC10
N2 .. UC13

@enduml
```

¡Éxito modelando las operaciones técnicas y de mantenimiento del sistema ATM!