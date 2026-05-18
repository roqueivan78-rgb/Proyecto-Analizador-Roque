import PSeintVisitor from './generated/PSeintVisitor.js';

export default class CustomPseintTranslator extends PSeintVisitor {

    constructor() {
        super();
        this.output = "";
    }

    // ======================================
    // PROGRAMA
    // ======================================
    visitPrograma(ctx) {
        this.output = "";
        this.output += "// ==============================\n";
        this.output += "// Código generado desde PSeInt\n";
        this.output += "// ==============================\n\n";

        this.visitChildren(ctx);
        return this.output;
    }

    // ======================================
    // VARIABLES (opcional, las ignoramos o usamos let)
    // ======================================
    visitDeclaracion(ctx) {
        const ids = ctx.ID().map(id => id.getText());
        const tipo = ctx.tipo().getText();

        ids.forEach(id => {
            this.output += `let ${id}; // ${tipo}\n`;
        });
    }

    // ======================================
    // ASIGNACIÓN
    // ======================================
    visitInstAsignacion(ctx) {
        const id = ctx.asignacion().ID().getText();
        const value = this.visit(ctx.asignacion().expresion());

        this.output += `let ${id} = ${value};\n`;
    }

    // ======================================
    // SALIDA
    // ======================================
    visitInstSalida(ctx) {
        const value = this.visit(ctx.accion_salida().expresion());
        this.output += `console.log(${value});\n`;
    }

    // ======================================
    // CONDICIONAL IF / ELSE
    // ======================================
    visitInstCondicional(ctx) {
        const cond = this.visit(ctx.condicional().condicion());

        const instrucciones = ctx.condicional().instruccion();

        this.output += `if (${cond}) {\n`;

        if (instrucciones && instrucciones.length > 0) {
            // bloque IF
            instrucciones[0].forEach(inst => this.visit(inst));
        }

        this.output += `}`;

        // detectar SI hay ELSE
        const hasElse = ctx.condicional().SINO();

        if (hasElse) {
            this.output += ` else {\n`;

            if (instrucciones && instrucciones.length > 1) {
                instrucciones[1].forEach(inst => this.visit(inst));
            }

            this.output += `}\n`;
        } else {
            this.output += `\n`;
        }
    }

    // ======================================
    // EXPRESIONES ARITMÉTICAS
    // ======================================
    visitExpresion(ctx) {
        if (ctx.getChildCount() === 1) {
            return this.visit(ctx.termino());
        }

        const left = this.visit(ctx.expresion());
        const right = this.visit(ctx.termino());
        const op = ctx.getChild(1).getText();

        return `${left} ${op} ${right}`;
    }

    visitTermino(ctx) {
        if (ctx.getChildCount() === 1) {
            return this.visit(ctx.factor());
        }

        const left = this.visit(ctx.termino());
        const right = this.visit(ctx.factor());
        const op = ctx.getChild(1).getText();

        return `${left} ${op} ${right}`;
    }

    visitFactor(ctx) {
        if (ctx.NUMERO()) return ctx.NUMERO().getText();
        if (ctx.ID()) return ctx.ID().getText();
        if (ctx.TEXTO()) {
            return ctx.TEXTO().getText();
        }
        if (ctx.TRUE()) return "true";
        if (ctx.FALSE()) return "false";

        if (ctx.expresion()) {
            return `(${this.visit(ctx.expresion())})`;
        }
    }

    // ======================================
    // LÓGICA
    // ======================================
    visitCondicion(ctx) {
        return this.visit(ctx.expresion_logica());
    }

    visitExpresion_logica(ctx) {
        const terms = ctx.termino_logica();
        return terms.map(t => this.visit(t)).join(" || ");
    }

    visitTermino_logica(ctx) {
        const factors = ctx.factor_logica();
        return factors.map(f => this.visit(f)).join(" && ");
    }

    visitFactor_logica(ctx) {
        if (ctx.NO()) {
            return `!(${this.visit(ctx.factor_logica())})`;
        }
        return this.visit(ctx.expresion_relacional());
    }

    // ======================================
    // RELACIONALES
    // ======================================
    visitExpresion_relacional(ctx) {
        const left = this.visit(ctx.expresion(0));

        if (ctx.expresion().length === 1) {
            return left;
        }

        const right = this.visit(ctx.expresion(1));
        const op = ctx.getChild(1).getText();

        return `${left} ${op} ${right}`;
    }

    // ======================================
    // FRASÉ CONTROL (errores)
    // ======================================
    visitInstFraseControl(ctx) {
        const text = ctx.frase_control().getText();
        this.output += `// ERROR: ${text}\n`;
    }
}