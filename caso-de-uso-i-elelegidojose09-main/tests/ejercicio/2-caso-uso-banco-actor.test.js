const fs = require('fs');
const path = require('path');

describe('Ejercicio 2: Diagrama de Casos de Uso - Sistema ATM con Perspectiva del Banco', () => {
  const rootPath = path.join(__dirname, '../../');
  const diagramasPath = path.join(rootPath, 'diagramas', 'casos-de-uso');
  const diagramaPath = path.join(diagramasPath, 'banco-actor.puml');
  
  // Tests para estructura de carpetas
  test('La carpeta diagramas/casos-de-uso debe existir', () => {
    expect(fs.existsSync(diagramasPath)).toBe(true);
    const stats = fs.statSync(diagramasPath);
    expect(stats.isDirectory()).toBe(true);
  });

  test('El archivo diagramas/casos-de-uso/banco-actor.puml debe existir', () => {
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

  test('El diagrama debe tener el título exacto "Casos de Uso – Banco"', () => {
    const content = fs.readFileSync(diagramaPath, 'utf8');
    expect(content).toMatch(/title\s+Casos\s+de\s+Uso\s+–\s+Banco/);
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
  test('El diagrama debe definir exactamente 1 actor: Banco', () => {
    const content = fs.readFileSync(diagramaPath, 'utf8');
    
    // Verificar que existe actor Banco
    expect(content).toMatch(/actor\s+Banco|actor\s+["\']Banco["\']|^Banco\s*$/m);
    
    // Contar actores (debe haber exactamente 1)
    const actorMatches = content.match(/actor\s+/g) || [];
    expect(actorMatches.length).toBe(1);
  });

  // Tests para casos de uso
  test('El diagrama debe definir exactamente 6 casos de uso específicos', () => {
    const content = fs.readFileSync(diagramaPath, 'utf8');
    
    // Casos de uso requeridos con sus alias específicos
    const requiredUseCases = [
      { name: 'Autenticar Usuario', alias: 'UC8' },
      { name: 'Consultar Saldo', alias: 'UC2' },
      { name: 'Transferir Fondos', alias: 'UC4' },
      { name: 'Retirar Efectivo', alias: 'UC1' },
      { name: 'Depositar Fondos', alias: 'UC3' },
      { name: 'Bloquear Tarjeta', alias: 'UC12' }
    ];
    
    requiredUseCases.forEach(useCase => {
      // Verificar que cada caso de uso está presente con su alias correcto
      const regex = new RegExp(`usecase\\s+["\']${useCase.name}["\']\\s+as\\s+${useCase.alias}`, 'i');
      expect(content).toMatch(regex);
    });
    
    // Contar casos de uso totales
    const useCaseMatches = content.match(/usecase\s+/g) || [];
    expect(useCaseMatches.length).toBe(6);
  });

  test('Los casos de uso deben usar los alias específicos requeridos', () => {
    const content = fs.readFileSync(diagramaPath, 'utf8');
    
    // Verificar aliases específicos
    const requiredAliases = ['UC8', 'UC2', 'UC4', 'UC1', 'UC3', 'UC12'];
    
    requiredAliases.forEach(alias => {
      expect(content).toMatch(new RegExp(`as\\s+${alias}`, 'i'));
    });
    
    // Contar aliases
    const aliasMatches = content.match(/as\s+UC\d+/gi) || [];
    expect(aliasMatches.length).toBe(6);
  });

  // Tests para relaciones con etiquetas
  test('El actor Banco debe estar conectado a todos los casos de uso con etiquetas específicas', () => {
    const content = fs.readFileSync(diagramaPath, 'utf8');
    
    // Relaciones requeridas con etiquetas específicas
    const requiredConnections = [
      { target: 'UC8', label: 'valida credenciales' },
      { target: 'UC2', label: 'proporciona saldo' },
      { target: 'UC4', label: 'autoriza y ejecuta' },
      { target: 'UC1', label: 'autoriza retiro' },
      { target: 'UC3', label: 'confirma depósito' },
      { target: 'UC12', label: 'gestiona bloqueo' }
    ];
    
    requiredConnections.forEach(connection => {
      // Verificar cada conexión específica con su etiqueta
      const regex = new RegExp(`Banco\\s*-->\\s*${connection.target}\\s*:\\s*${connection.label}`, 'i');
      expect(content).toMatch(regex);
    });
  });

  test('Todas las conexiones deben usar la sintaxis correcta (-->) con etiquetas', () => {
    const content = fs.readFileSync(diagramaPath, 'utf8');
    
    // Buscar líneas de conexión con etiquetas
    const lines = content.split('\n');
    const connections = lines.filter(line => {
      const trimmed = line.trim();
      return trimmed.match(/^Banco\s*-->\s*UC\d+\s*:\s*.+$/);
    });
    
    // Debe haber exactamente 6 conexiones
    expect(connections.length).toBe(6);
  });

  // Tests para la nota explicativa
  test('Debe incluir una nota a la derecha del caso de uso UC12 (Bloquear Tarjeta)', () => {
    const content = fs.readFileSync(diagramaPath, 'utf8');
    
    // Verificar que existe la nota
    expect(content).toMatch(/note\s+right\s+of\s+UC12/i);
    expect(content).toMatch(/end\s+note/i);
  });

  test('La nota debe contener el contenido específico requerido', () => {
    const content = fs.readFileSync(diagramaPath, 'utf8');
    
    // Verificar contenido específico de la nota
    expect(content).toMatch(/El\s+banco\s+bloquea\s+la\s+tarjeta/i);
    expect(content).toMatch(/3\s+intentos\s+fallidos/i);
    expect(content).toMatch(/PIN\s+o\s+actividad\s+sospechosa/i);
  });

  // Tests para sintaxis y buenas prácticas
  test('El diagrama debe estar bien formateado y sin errores de sintaxis básicos', () => {
    const content = fs.readFileSync(diagramaPath, 'utf8');
    
    // Verificar estructura básica
    const lines = content.split('\n').map(line => line.trim()).filter(line => line.length > 0);
    expect(lines.length).toBeGreaterThan(10); // Debe tener contenido suficiente
    
    // Verificar que empieza con @startuml
    expect(lines[0]).toMatch(/@startuml/);
    
    // Verificar que termina con @enduml
    expect(lines[lines.length - 1]).toMatch(/@enduml/);
  });

  test('Los nombres de casos de uso deben estar en español', () => {
    const content = fs.readFileSync(diagramaPath, 'utf8');
    
    // Verificar términos en español específicos
    expect(content).toMatch(/Autenticar\s+Usuario/i);
    expect(content).toMatch(/Consultar\s+Saldo/i);
    expect(content).toMatch(/Transferir\s+Fondos/i);
    expect(content).toMatch(/Retirar\s+Efectivo/i);
    expect(content).toMatch(/Depositar\s+Fondos/i);
    expect(content).toMatch(/Bloquear\s+Tarjeta/i);
  });

  test('Las etiquetas de relaciones deben estar en español', () => {
    const content = fs.readFileSync(diagramaPath, 'utf8');
    
    // Verificar etiquetas específicas en español
    expect(content).toMatch(/valida\s+credenciales/i);
    expect(content).toMatch(/proporciona\s+saldo/i);
    expect(content).toMatch(/autoriza\s+y\s+ejecuta/i);
    expect(content).toMatch(/autoriza\s+retiro/i);
    expect(content).toMatch(/confirma\s+depósito/i);
    expect(content).toMatch(/gestiona\s+bloqueo/i);
  });

  // Test de estructura completa
  test('El diagrama debe incluir todos los elementos requeridos en el orden correcto', () => {
    const content = fs.readFileSync(diagramaPath, 'utf8');
    
    // Verificar elementos principales
    const hasStartEnd = content.includes('@startuml') && content.includes('@enduml');
    const hasCorrectTitle = /title\s+Casos\s+de\s+Uso\s+–\s+Banco/.test(content);
    const hasLeftToRight = /left\s+to\s+right\s+direction/i.test(content);
    const hasActor = /actor\s+Banco/i.test(content);
    const hasRectangle = /rectangle\s+["\']Sistema ATM["\']/.test(content);
    const hasAllUseCases = (content.match(/usecase\s+/g) || []).length === 6;
    const hasAllConnections = (content.match(/Banco\s*-->\s*UC\d+\s*:/g) || []).length === 6;
    const hasNote = /note\s+right\s+of\s+UC12/.test(content) && /end\s+note/.test(content);
    
    expect(hasStartEnd).toBe(true);
    expect(hasCorrectTitle).toBe(true);
    expect(hasLeftToRight).toBe(true);
    expect(hasActor).toBe(true);
    expect(hasRectangle).toBe(true);
    expect(hasAllUseCases).toBe(true);
    expect(hasAllConnections).toBe(true);
    expect(hasNote).toBe(true);
  });

  // Test de validación del código completo
  test('El diagrama debe coincidir con el código esperado del ejercicio', () => {
    const content = fs.readFileSync(diagramaPath, 'utf8');
    
    // Verificar elementos clave del código esperado
    expect(content).toMatch(/@startuml/);
    expect(content).toMatch(/title\s+Casos\s+de\s+Uso\s+–\s+Banco/);
    expect(content).toMatch(/left\s+to\s+right\s+direction/);
    expect(content).toMatch(/actor\s+Banco/);
    expect(content).toMatch(/rectangle\s+["\']Sistema ATM["\'][\s\S]*{/);
    
    // Verificar casos de uso específicos
    expect(content).toMatch(/usecase\s+["\']Autenticar\s+Usuario["\'][\s\S]*as\s+UC8/i);
    expect(content).toMatch(/usecase\s+["\']Consultar\s+Saldo["\'][\s\S]*as\s+UC2/i);
    expect(content).toMatch(/usecase\s+["\']Transferir\s+Fondos["\'][\s\S]*as\s+UC4/i);
    expect(content).toMatch(/usecase\s+["\']Retirar\s+Efectivo["\'][\s\S]*as\s+UC1/i);
    expect(content).toMatch(/usecase\s+["\']Depositar\s+Fondos["\'][\s\S]*as\s+UC3/i);
    expect(content).toMatch(/usecase\s+["\']Bloquear\s+Tarjeta["\'][\s\S]*as\s+UC12/i);
    
    // Verificar conexiones específicas
    expect(content).toMatch(/Banco\s*-->\s*UC8\s*:\s*valida\s+credenciales/i);
    expect(content).toMatch(/Banco\s*-->\s*UC2\s*:\s*proporciona\s+saldo/i);
    expect(content).toMatch(/Banco\s*-->\s*UC4\s*:\s*autoriza\s+y\s+ejecuta/i);
    expect(content).toMatch(/Banco\s*-->\s*UC1\s*:\s*autoriza\s+retiro/i);
    expect(content).toMatch(/Banco\s*-->\s*UC3\s*:\s*confirma\s+depósito/i);
    expect(content).toMatch(/Banco\s*-->\s*UC12\s*:\s*gestiona\s+bloqueo/i);
    
    expect(content).toMatch(/@enduml/);
  });
});