const fs = require('fs');
const path = require('path');

describe('Ejercicio 1: Diagrama de Casos de Uso - Sistema ATM Bancario', () => {
  const rootPath = path.join(__dirname, '../../');
  const diagramasPath = path.join(rootPath, 'diagramas', 'casos-de-uso');
  const diagramaPath = path.join(diagramasPath, 'banco-atm.puml');
  
  // Tests para estructura de carpetas
  test('La carpeta diagramas/casos-de-uso debe existir', () => {
    expect(fs.existsSync(diagramasPath)).toBe(true);
    const stats = fs.statSync(diagramasPath);
    expect(stats.isDirectory()).toBe(true);
  });

  test('El archivo diagramas/casos-de-uso/banco-atm.puml debe existir', () => {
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

  test('El diagrama debe tener un título descriptivo', () => {
    const content = fs.readFileSync(diagramaPath, 'utf8');
    expect(content).toMatch(/title\s+.*ATM.*|title\s+.*Bancario.*|title\s+.*Sistema.*/i);
  });

  test('El diagrama debe incluir package "Sistema ATM"', () => {
    const content = fs.readFileSync(diagramaPath, 'utf8');
    expect(content).toMatch(/package\s+["\']Sistema ATM["\']|package\s+Sistema\s+ATM/i);
  });

  test('El diagrama debe estar organizado de izquierda a derecha', () => {
    const content = fs.readFileSync(diagramaPath, 'utf8');
    expect(content).toMatch(/left\s+to\s+right\s+direction/i);
  });

  test('Los paquetes deben estar en estilo de rectángulo', () => {
    const content = fs.readFileSync(diagramaPath, 'utf8');
    expect(content).toMatch(/skinparam\s+packageStyle\s+rectangle/i);
  });

  // Tests para actores
  test('El diagrama debe definir exactamente 2 actores: Cliente y Banco', () => {
    const content = fs.readFileSync(diagramaPath, 'utf8');
    
    // Verificar que existe actor Cliente
    expect(content).toMatch(/actor\s+Cliente|actor\s+["\']Cliente["\']|Cliente\s*$/m);
    
    // Verificar que existe actor Banco
    expect(content).toMatch(/actor\s+Banco|actor\s+["\']Banco["\']|Banco\s*$/m);
    
    // Contar actores (no debe haber más de 2)
    const actorMatches = content.match(/actor\s+/g) || [];
    expect(actorMatches.length).toBe(2);
  });

  // Tests para casos de uso
  test('El diagrama debe definir exactamente 6 casos de uso específicos', () => {
    const content = fs.readFileSync(diagramaPath, 'utf8');
    
    // Casos de uso requeridos
    const requiredUseCases = [
      'Autenticar usuario',
      'Consultar saldo',
      'Retirar efectivo',
      'Depositar efectivo',
      'Transferir fondos',
      'Cambiar PIN'
    ];
    
    requiredUseCases.forEach(useCase => {
      // Verificar que cada caso de uso está presente
      const regex = new RegExp(`usecase\\s+["\']${useCase}["\']|["\']${useCase}["\']\\s+as\\s+\\w+`, 'i');
      expect(content).toMatch(regex);
    });
    
    // Contar casos de uso totales
    const useCaseMatches = content.match(/usecase\s+/g) || [];
    expect(useCaseMatches.length).toBe(6);
  });

  test('Los casos de uso deben usar aliases (UC1, UC2, etc.)', () => {
    const content = fs.readFileSync(diagramaPath, 'utf8');
    
    // Verificar que se usan aliases
    expect(content).toMatch(/as\s+UC\d+|as\s+\w+\d+/i);
    
    // Contar aliases
    const aliasMatches = content.match(/as\s+\w+\d+/gi) || [];
    expect(aliasMatches.length).toBe(6);
  });

  // Tests para relaciones
  test('El actor Cliente debe estar conectado a todos los casos de uso', () => {
    const content = fs.readFileSync(diagramaPath, 'utf8');
    
    // Buscar líneas que conecten Cliente con UC
    const lines = content.split('\n');
    const clienteConnections = lines.filter(line => 
      line.trim().match(/^Cliente\s*-->\s*UC\d+$/) || 
      line.trim().match(/^UC\d+\s*-->\s*Cliente$/)
    );
    
    expect(clienteConnections.length).toBe(6);
  });

  test('El actor Banco debe estar conectado únicamente a Autenticar usuario', () => {
    const content = fs.readFileSync(diagramaPath, 'utf8');
    
    // Buscar líneas que conecten Banco con UC
    const lines = content.split('\n');
    const bancoConnections = lines.filter(line => 
      line.trim().match(/^Banco\s*-->\s*UC\d+$/) || 
      line.trim().match(/^UC\d+\s*-->\s*Banco$/)
    );
    
    expect(bancoConnections.length).toBe(1);
    
    // Verificar que la conexión es con UC1 (Autenticar usuario)
    const hasUC1Connection = lines.some(line => 
      line.trim().match(/^Banco\s*-->\s*UC1$/) || 
      line.trim().match(/^UC1\s*-->\s*Banco$/)
    );
    expect(hasUC1Connection).toBe(true);
  });

  test('Todas las conexiones deben usar la sintaxis correcta (-->)', () => {
    const content = fs.readFileSync(diagramaPath, 'utf8');
    
    // Buscar líneas de conexión específicas entre actores y casos de uso
    const lines = content.split('\n');
    const connections = lines.filter(line => {
      const trimmed = line.trim();
      return trimmed.match(/^(Cliente|Banco)\s*-->\s*UC\d+$/) || 
             trimmed.match(/^UC\d+\s*-->\s*(Cliente|Banco)$/);
    });
    
    // Debe haber exactamente 7 conexiones (6 del Cliente + 1 del Banco)
    expect(connections.length).toBe(7);
  });

  // Tests para sintaxis y buenas prácticas
  test('El diagrama debe estar bien formateado y sin errores de sintaxis básicos', () => {
    const content = fs.readFileSync(diagramaPath, 'utf8');
    
    // Verificar estructura básica
    const lines = content.split('\n').map(line => line.trim()).filter(line => line.length > 0);
    expect(lines.length).toBeGreaterThan(5); // Debe tener contenido suficiente
    
    // Verificar que empieza con @startuml
    expect(lines[0]).toMatch(/@startuml/);
    
    // Verificar que termina con @enduml
    expect(lines[lines.length - 1]).toMatch(/@enduml/);
    
    // Verificar que no hay caracteres problemáticos en identificadores
    expect(content).not.toMatch(/[\[\]]/); // No debe tener corchetes cuadrados
  });

  test('El diagrama debe incluir comentarios descriptivos', () => {
    const content = fs.readFileSync(diagramaPath, 'utf8');
    
    // Buscar comentarios (líneas que empiecen con ')
    const comments = content.match(/^\s*'/gm) || [];
    expect(comments.length).toBeGreaterThan(0);
  });

  test('Los nombres de casos de uso deben estar en español y ser descriptivos', () => {
    const content = fs.readFileSync(diagramaPath, 'utf8');
    
    // Verificar términos en español
    expect(content).toMatch(/usuario|saldo|efectivo|fondos|PIN/i);
    
    // Verificar que no hay términos en inglés comunes
    expect(content).not.toMatch(/user|balance|cash|money|password/i);
  });

  // Test de integración
  test('El diagrama completo debe seguir la estructura requerida', () => {
    const content = fs.readFileSync(diagramaPath, 'utf8');
    
    // Verificar estructura mínima completa
    const hasStartEnd = content.includes('@startuml') && content.includes('@enduml');
    const hasTitle = /title\s+/i.test(content);
    const hasPackage = /package\s+/i.test(content);
    const hasActors = /actor\s+Cliente/i.test(content) && /actor\s+Banco/i.test(content);
    const hasUseCases = (content.match(/usecase\s+/g) || []).length === 6;
    const hasConnections = (content.match(/-->/g) || []).length >= 7;
    const hasLeftToRight = /left\s+to\s+right\s+direction/i.test(content);
    const hasRectangleStyle = /skinparam\s+packageStyle\s+rectangle/i.test(content);
    
    expect(hasStartEnd).toBe(true);
    expect(hasTitle).toBe(true);
    expect(hasPackage).toBe(true);
    expect(hasActors).toBe(true);
    expect(hasUseCases).toBe(true);
    expect(hasConnections).toBe(true);
    expect(hasLeftToRight).toBe(true);
    expect(hasRectangleStyle).toBe(true);
  });
});