import PSeintVisitor from './generated/PSeintVisitor.js';

export default class CustomPSeintVisitor extends PSeintVisitor {
    constructor() {
        super();
        this.terminado = false;
        // Esta es la RAM de nuestro programa. Acá guardamos variables.
        this.memoria = new Map(); 
        this.symbolTable = new Map();
        this.errors = [];
    }

    visitPrograma(ctx) {
        return this.visitChildren(ctx);
    }

    // ==============================================
    // MANEJO DE INSTRUCCIONES
    // ==============================================
    visitInstAsignacion(ctx) {
        if (this.terminado) return;
        // Obtenemos el nombre de la variable y el valor de su expresion
        const id = ctx.asignacion().ID().getText();
        const valor = this.visit(ctx.asignacion().expresion());
        
        // Guardamos o actualizamos en la RAM
        this.memoria.set(id, valor); 
    }

    visitInstSalida(ctx) {
        if (this.terminado) return;
        const valor = this.visit(ctx.accion_salida().expresion());
        console.log(`>> ${valor}`);
    }

    visitInstCondicional(ctx) {
        if (this.terminado) return;
        this.visit(ctx.condicional());
    }

    visitCondicional(ctx) {
        if (this.terminado) return;
        
        // 1. Evaluamos la condición matemática/lógica
        const condicion = this.visit(ctx.condicion());
        
        // 2. Bandera para saber si debemos ejecutar la instrucción actual
        let ejecutar = condicion; 

        // 3. Recorremos los nodos hijos uno por uno para saber en qué bloque estamos
        for (let i = 0; i < ctx.getChildCount(); i++) {
            let hijo = ctx.getChild(i);
            let texto = hijo.getText();

            if (texto === 'Entonces') {
                // Acá arranca el bloque verdadero (no hacemos nada, mantenemos el estado de 'ejecutar')
            } else if (texto === 'Sino') {
                // Llegamos al else: invertimos la bandera
                ejecutar = !condicion;
            } else if (hijo.constructor.name.includes('InstruccionContext')) {
                // Si el nodo es una instrucción y la bandera está levantada, lo ejecutamos
                if (ejecutar) {
                    this.visit(hijo);
                }
    
            }
        }
    }
    visitDeclaracion(ctx) {
    const tipo = ctx.tipo().getText();
    const ids = ctx.ID();

    ids.forEach(idToken => {
        const id = idToken.getText();

        if (this.symbolTable.has(id)) {
            this.errors.push(`❌ Error semántico: variable '${id}' ya declarada`);
        } else {
            this.symbolTable.set(id, tipo);
        }
    });
    }
    // ==============================================
    // ERRORES DEL CAJERO (Frases de Control)
    // ==============================================
    visitInstFraseControl(ctx) {
        if (this.terminado) return;
        this.visit(ctx.frase_control()); // Derivamos al error específico
    }

    visitErrorHorario(ctx) {
        this.terminado = true;
        console.log("🛑 BLOQUEO DE SEGURIDAD: Intento fuera de horario.");
    }

    visitErrorBloqueo(ctx) {
        this.terminado = true;
        console.log("🛑 BLOQUEO DE SEGURIDAD: Tarjeta bloqueada por el usuario.");
    }

    visitErrorLimite(ctx) {
        this.terminado = true;
        console.log("🛑 BLOQUEO DE SEGURIDAD: Exceso de límite de intentos.");
    }

    visitErrorInactiva(ctx) {
        this.terminado = true;
        console.log("🛑 BLOQUEO DE SEGURIDAD: La cuenta se encuentra inactiva.");
    }

    // ==============================================
    // EXPRESIONES MATEMÁTICAS Y LÓGICAS
    // ==============================================
    visitCondicion(ctx) {
        return this.visit(ctx.expresion_logica());
    }

    visitExpresion_logica(ctx) {
        let terminos = ctx.termino_logica();
        let resultado = this.visit(terminos[0]);
        // Resolvemos todos los operadores "O" (OR)
        for (let i = 1; i < terminos.length; i++) {
            resultado = resultado || this.visit(terminos[i]);
        }
        return resultado;
    }

    visitTermino_logica(ctx) {
        let factores = ctx.factor_logica();
        let resultado = this.visit(factores[0]);
        // Resolvemos todos los operadores "Y" (AND)
        for (let i = 1; i < factores.length; i++) {
            resultado = resultado && this.visit(factores[i]);
        }
        return resultado;
    }

    visitFactor_logica(ctx) {
        if (ctx.NO()) return !this.visit(ctx.factor_logica());
        return this.visit(ctx.expresion_relacional());
    }

    visitExpresion_relacional(ctx) {
        let expresiones = ctx.expresion();
        let izq = this.visit(expresiones[0]);
        
        // Si no hay operador relacional (ej: "Verdadero" suelto), devolvemos el valor directo
        if (expresiones.length === 1) return izq;

        let der = this.visit(expresiones[1]);

        if (ctx.IGUAL_QUE()) return izq === der;
        if (ctx.DISTINTO_QUE()) return izq !== der;
        if (ctx.MENOR_QUE()) return izq < der;
        if (ctx.MENOR_IGUAL()) return izq <= der;
        if (ctx.MAYOR_QUE()) return izq > der;
        if (ctx.MAYOR_IGUAL()) return izq >= der;
    }

    visitExpresion(ctx) {
        if (ctx.getChildCount() === 1) return this.visit(ctx.termino());
        
        let izq = this.visit(ctx.expresion());
        let der = this.visit(ctx.termino());
        
        if (ctx.MAS()) return izq + der;
        if (ctx.MENOS()) return izq - der;
    }

    visitTermino(ctx) {
        if (ctx.getChildCount() === 1) return this.visit(ctx.factor());
        
        let izq = this.visit(ctx.termino());
        let der = this.visit(ctx.factor());
        
        if (ctx.MULT()) return izq * der;
        if (ctx.DIV()) return izq / der;
    }
    visitFactor(ctx) {
    if (ctx.ID()) {
        const id = ctx.ID().getText();

        if (!this.symbolTable.has(id)) {
            this.errors.push(`❌ Variable '${id}' no declarada`);
            return 0;
        }

        return this.memoria.get(id) ?? 0;
    }

    if (ctx.NUMERO()) return Number(ctx.NUMERO().getText());
    if (ctx.TEXTO()) return ctx.TEXTO().getText().slice(1, -1);
    if (ctx.TRUE()) return true;
    if (ctx.FALSE()) return false;

    if (ctx.expresion()) return this.visit(ctx.expresion());
    }
    visitInstAsignacion(ctx) {
    const id = ctx.asignacion().ID().getText();
    const value = this.visit(ctx.asignacion().expresion());

    // ❌ no existe variable
    if (!this.symbolTable.has(id)) {
        this.errors.push(`❌ Variable '${id}' no declarada`);
        return;
    }

    const tipo = this.symbolTable.get(id);

    // ❌ chequeo básico de tipo
    if (tipo === "Entero" && typeof value === "string") {
        this.errors.push(`❌ Tipo incorrecto en '${id}': se esperaba Entero`);
    }

    this.memoria.set(id, value);
    }
    visitFactor(ctx) {
        // Base de la recursividad: los literales reales
        if (ctx.NUMERO()) return parseFloat(ctx.NUMERO().getText());
        if (ctx.TRUE()) return true;
        if (ctx.FALSE()) return false;
        
        if (ctx.TEXTO()) {
            let textoStr = ctx.TEXTO().getText();
            return textoStr.substring(1, textoStr.length - 1); // Cortamos comillas
        }
        
        if (ctx.ID()) {
            let id = ctx.ID().getText();
            // Buscamos si la variable existe en RAM
            return this.memoria.has(id) ? this.memoria.get(id) : `[VAR INEXISTENTE]`;
        }
        
        if (ctx.expresion()) return this.visit(ctx.expresion()); // Paréntesis
    }
}

