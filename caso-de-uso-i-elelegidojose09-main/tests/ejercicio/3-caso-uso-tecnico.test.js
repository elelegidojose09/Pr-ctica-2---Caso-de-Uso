const fs = require('fs');
const path = require('path');

describe('Ejercicio 3: Diagrama de Casos de Uso - Sistema ATM con Perspectiva del Técnico', () => {
  const rootPath = path.join(__dirname, '../../');
  const diagramasPath = path.join(rootPath, 'diagramas', 'casos-de-uso');
  const diagramaPath = path.join(diagramasPath, 'tecnico-atm.puml');
  
  // Tests para estructura de carpetas
  test('La carpeta diagramas/casos-de-uso debe existir', () => {
    expect(fs.existsSync(diagramasPath)).toBe(true);
    const stats = fs.statSync(diagramasPath);
    expect(stats.isDirectory()).toBe(true);
  });

  test('El archivo diagramas/casos-de-uso/tecnico-atm.puml debe existir', () => {
    expect(fs.existsSync(diagramaPath)).toBe(true);
    const stats = fs.statSync(diagramaPath);
    expect(stats.isFile()).toBe(true);
  });

  test('El archivo debe tener extensión .puml', () => {
    expect(diagramaPath).toMatch(/\.puml$/);
  });

  // Tests para estructura básica de PlantUML
  test('El diagrama debe tener delimitadores @startuml y @enduml', () => {
    const content = fs.readFileSync(diagramaPath, 'utf8');
    expect(content).toMatch(/@startuml/);
    expect(content).toMatch(/@enduml/);
  });

  test('El diagrama debe tener el título exacto "Casos de Uso – Técnico"', () => {
    const content = fs.readFileSync(diagramaPath, 'utf8');
    expect(content).toMatch(/title\s+Casos\s+de\s+Uso\s+–\s+Técnico/);
  });

  test('El diagrama debe incluir rectangle "Sistema ATM"', () => {
    const content = fs.readFileSync(diagramaPath, 'utf8');
    expect(content).toMatch(/rectangle\s+["\']Sistema ATM["\']|rectangle\s+Sistema\s+ATM/);
  });

  test('El diagrama debe estar organizado de izquierda a derecha', () => {
    const content = fs.readFileSync(diagramaPath, 'utf8');
    expect(content).toMatch(/left\s+to\s+right\s+direction/i);
  });

  // Tests para actor
  test('El diagrama debe definir exactamente 1 actor: Técnico', () => {
    const content = fs.readFileSync(diagramaPath, 'utf8');
    
    // Verificar que existe actor Técnico
    expect(content).toMatch(/actor\s+Técnico|actor\s+["\']Técnico["\']|^Técnico\s*$/m);
    
    // Contar actores (debe haber exactamente 1)
    const actorMatches = content.match(/actor\s+/g) || [];
    expect(actorMatches.length).toBe(1);
  });

  // Tests para casos de uso
  test('El diagrama debe definir exactamente 5 casos de uso específicos', () => {
    const content = fs.readFileSync(diagramaPath, 'utf8');
    
    // Casos de uso requeridos con sus alias específicos
    const requiredUseCases = [
      { name: 'Reiniciar Sistema', alias: 'UC9' },
      { name: 'Reabastecer Efectivo', alias: 'UC10' },
      { name: 'Reportar Falla', alias: 'UC11' },
      { name: 'Diagnosticar Hardware', alias: 'UC13' },
      { name: 'Actualizar Software', alias: 'UC14' }
    ];
    
    requiredUseCases.forEach(useCase => {
      // Verificar que cada caso de uso está presente con su alias correcto
      const regex = new RegExp(`usecase\\s+["\']${useCase.name}["\']\\s+as\\s+${useCase.alias}`, 'i');
      expect(content).toMatch(regex);
    });
    
    // Contar casos de uso totales
    const useCaseMatches = content.match(/usecase\s+/g) || [];
    expect(useCaseMatches.length).toBe(5);
  });

  test('Los casos de uso deben usar los alias específicos requeridos', () => {
    const content = fs.readFileSync(diagramaPath, 'utf8');
    
    // Verificar aliases específicos
    const requiredAliases = ['UC9', 'UC10', 'UC11', 'UC13', 'UC14'];
    
    requiredAliases.forEach(alias => {
      expect(content).toMatch(new RegExp(`as\\s+${alias}`, 'i'));
    });
    
    // Contar aliases
    const aliasMatches = content.match(/as\s+UC\d+/gi) || [];
    expect(aliasMatches.length).toBe(5);
  });

  // Tests para relaciones sin etiquetas
  test('El actor Técnico debe estar conectado a todos los casos de uso SIN etiquetas', () => {
    const content = fs.readFileSync(diagramaPath, 'utf8');
    
    // Relaciones requeridas SIN etiquetas
    const requiredConnections = ['UC9', 'UC10', 'UC11', 'UC13', 'UC14'];
    
    requiredConnections.forEach(ucAlias => {
      // Verificar cada conexión específica SIN etiqueta
      const regex = new RegExp(`Técnico\\s*-->\\s*${ucAlias}\\s*$`, 'm');
      expect(content).toMatch(regex);
    });
  });

  test('Las conexiones NO deben incluir etiquetas descriptivas', () => {
    const content = fs.readFileSync(diagramaPath, 'utf8');
    
    // Buscar líneas de conexión
    const lines = content.split('\n');
    const connections = lines.filter(line => {
      const trimmed = line.trim();
      return trimmed.match(/^Técnico\s*-->\s*UC\d+/);
    });
    
    // Verificar que ninguna conexión tiene etiquetas (no debe haber ":")
    connections.forEach(connection => {
      expect(connection).not.toMatch(/:/);
    });
    
    // Debe haber exactamente 5 conexiones
    expect(connections.length).toBe(5);
  });

  // Tests para las notas explicativas
  test('Debe incluir una nota a la derecha del caso de uso UC11 (Reportar Falla)', () => {
    const content = fs.readFileSync(diagramaPath, 'utf8');
    
    // Verificar que existe la nota
    expect(content).toMatch(/note\s+right\s+of\s+UC11/i);
    expect(content).toMatch(/end\s+note/i);
  });

  test('La primera nota debe contener el contenido específico requerido', () => {
    const content = fs.readFileSync(diagramaPath, 'utf8');
    
    // Verificar contenido específico de la nota sobre alertas automáticas
    expect(content).toMatch(/El\s+sistema\s+puede\s+generar/i);
    expect(content).toMatch(/alertas\s+automáticas\s+de\s+fallo/i);
    expect(content).toMatch(/sin\s+efectivo,\s+error\s+de\s+lector/i);
  });

  test('Debe incluir una nota independiente sobre acceso físico', () => {
    const content = fs.readFileSync(diagramaPath, 'utf8');
    
    // Verificar que existe la nota independiente
    expect(content).toMatch(/note\s+["\']Acceso\s+físico.*["\'][\s\S]*as\s+N2/i);
    expect(content).toMatch(/Acceso\s+físico/i);
    expect(content).toMatch(/con\s+llave\s+o\s+credenciales/i);
  });

  test('La nota N2 debe estar conectada a UC9, UC10 y UC13 usando (..) ', () => {
    const content = fs.readFileSync(diagramaPath, 'utf8');
    
    // Verificar conexiones específicas de la nota N2
    const requiredConnections = ['UC9', 'UC10', 'UC13'];
    
    requiredConnections.forEach(ucAlias => {
      const regex = new RegExp(`N2\\s*\\.\\.\\s*${ucAlias}`, 'i');
      expect(content).toMatch(regex);
    });
    
    // Contar conexiones con puntos
    const dotConnections = content.match(/N2\s*\.\.\s*UC\d+/gi) || [];
    expect(dotConnections.length).toBe(3);
  });

  // Tests para sintaxis y buenas prácticas
  test('El diagrama debe estar bien formateado y sin errores de sintaxis básicos', () => {
    const content = fs.readFileSync(diagramaPath, 'utf8');
    
    // Verificar estructura básica
    const lines = content.split('\n').map(line => line.trim()).filter(line => line.length > 0);
    expect(lines.length).toBeGreaterThan(15); // Debe tener contenido suficiente
    
    // Verificar que empieza con @startuml
    expect(lines[0]).toMatch(/@startuml/);
    
    // Verificar que termina con @enduml
    expect(lines[lines.length - 1]).toMatch(/@enduml/);
  });

  test('Los nombres de casos de uso deben estar en español', () => {
    const content = fs.readFileSync(diagramaPath, 'utf8');
    
    // Verificar términos en español específicos
    expect(content).toMatch(/Reiniciar\s+Sistema/i);
    expect(content).toMatch(/Reabastecer\s+Efectivo/i);
    expect(content).toMatch(/Reportar\s+Falla/i);
    expect(content).toMatch(/Diagnosticar\s+Hardware/i);
    expect(content).toMatch(/Actualizar\s+Software/i);
  });

  test('Las notas deben estar en español', () => {
    const content = fs.readFileSync(diagramaPath, 'utf8');
    
    // Verificar texto de las notas en español
    expect(content).toMatch(/sistema\s+puede\s+generar/i);
    expect(content).toMatch(/alertas\s+automáticas/i);
    expect(content).toMatch(/Acceso\s+físico/i);
    expect(content).toMatch(/llave\s+o\s+credenciales/i);
  });

  // Tests para verificar que NO hay elementos que no deberían estar
  test('Las relaciones NO deben tener etiquetas (verificación adicional)', () => {
    const content = fs.readFileSync(diagramaPath, 'utf8');
    
    // Buscar todas las líneas que contienen -->
    const lines = content.split('\n');
    const arrowLines = lines.filter(line => line.includes('-->') && line.includes('Técnico'));
    
    // Ninguna línea de relación debe contener ":"
    arrowLines.forEach(line => {
      expect(line).not.toMatch(/:/);
    });
  });

  // Test de estructura completa
  test('El diagrama debe incluir todos los elementos requeridos en el orden correcto', () => {
    const content = fs.readFileSync(diagramaPath, 'utf8');
    
    // Verificar elementos principales
    const hasStartEnd = content.includes('@startuml') && content.includes('@enduml');
    const hasCorrectTitle = /title\s+Casos\s+de\s+Uso\s+–\s+Técnico/.test(content);
    const hasLeftToRight = /left\s+to\s+right\s+direction/i.test(content);
    const hasActor = /actor\s+Técnico/i.test(content);
    const hasRectangle = /rectangle\s+["\']Sistema ATM["\']/.test(content);
    const hasAllUseCases = (content.match(/usecase\s+/g) || []).length === 5;
    const hasAllConnections = (content.match(/Técnico\s*-->\s*UC\d+\s*$/gm) || []).length === 5;
    const hasFirstNote = /note\s+right\s+of\s+UC11/.test(content) && /end\s+note/.test(content);
    const hasSecondNote = /note\s+["\'].*["\'][\s\S]*as\s+N2/.test(content);
    const hasDotConnections = (content.match(/N2\s*\.\.\s*UC\d+/gi) || []).length === 3;
    
    expect(hasStartEnd).toBe(true);
    expect(hasCorrectTitle).toBe(true);
    expect(hasLeftToRight).toBe(true);
    expect(hasActor).toBe(true);
    expect(hasRectangle).toBe(true);
    expect(hasAllUseCases).toBe(true);
    expect(hasAllConnections).toBe(true);
    expect(hasFirstNote).toBe(true);
    expect(hasSecondNote).toBe(true);
    expect(hasDotConnections).toBe(true);
  });

  // Test de validación del código completo
  test('El diagrama debe coincidir con el código esperado del ejercicio', () => {
    const content = fs.readFileSync(diagramaPath, 'utf8');
    
    // Verificar elementos clave del código esperado
    expect(content).toMatch(/@startuml/);
    expect(content).toMatch(/title\s+Casos\s+de\s+Uso\s+–\s+Técnico/);
    expect(content).toMatch(/left\s+to\s+right\s+direction/);
    expect(content).toMatch(/actor\s+Técnico/);
    expect(content).toMatch(/rectangle\s+["\']Sistema ATM["\'][\s\S]*{/);
    
    // Verificar casos de uso específicos
    expect(content).toMatch(/usecase\s+["\']Reiniciar\s+Sistema["\'][\s\S]*as\s+UC9/i);
    expect(content).toMatch(/usecase\s+["\']Reabastecer\s+Efectivo["\'][\s\S]*as\s+UC10/i);
    expect(content).toMatch(/usecase\s+["\']Reportar\s+Falla["\'][\s\S]*as\s+UC11/i);
    expect(content).toMatch(/usecase\s+["\']Diagnosticar\s+Hardware["\'][\s\S]*as\s+UC13/i);
    expect(content).toMatch(/usecase\s+["\']Actualizar\s+Software["\'][\s\S]*as\s+UC14/i);
    
    // Verificar conexiones específicas SIN etiquetas
    expect(content).toMatch(/Técnico\s*-->\s*UC9\s*$/m);
    expect(content).toMatch(/Técnico\s*-->\s*UC10\s*$/m);
    expect(content).toMatch(/Técnico\s*-->\s*UC11\s*$/m);
    expect(content).toMatch(/Técnico\s*-->\s*UC13\s*$/m);
    expect(content).toMatch(/Técnico\s*-->\s*UC14\s*$/m);
    
    // Verificar notas
    expect(content).toMatch(/note\s+right\s+of\s+UC11[\s\S]*end\s+note/i);
    expect(content).toMatch(/note\s+["\']Acceso\s+físico[\s\S]*as\s+N2/i);
    expect(content).toMatch(/N2\s*\.\.\s*UC9/i);
    expect(content).toMatch(/N2\s*\.\.\s*UC10/i);
    expect(content).toMatch(/N2\s*\.\.\s*UC13/i);
    
    expect(content).toMatch(/@enduml/);
  });
});