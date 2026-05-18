import PSeIntVisitor from './generated/PSeIntVisitor.js';

export default class PSeIntVisitorImpl extends PSeIntVisitor {

    constructor() {
        super();
        this.memoria = {};
    }

    visitPrograma(ctx) {
        return this.visitChildren(ctx);
    }

    visitInstAsignacion(ctx) {
        const id = ctx.asignacion().ID().getText();
        const valor = this.visit(ctx.asignacion().expresion());

        this.memoria[id] = valor;
        console.log(`Asignación ejecutada: ${id} = ${valor}`);
        return valor;
    }

    visitValorNumerico(ctx) {
        return Number(ctx.getText());
    }

    visitVariable(ctx) {
        const nombre = ctx.getText();
        return this.memoria[nombre] ?? 0;
    }

    visitArithAddSub(ctx) {
        const left = this.visit(ctx.expresion(0));
        const right = this.visit(ctx.expresion(1));
        const op = ctx.op.text;

        if (op === '+') return left + right;
        if (op === '-') return left - right;
    }

    visitArithMulDiv(ctx) {
        const left = this.visit(ctx.termino(0));
        const right = this.visit(ctx.termino(1));
        const op = ctx.op.text;

        if (op === '*') return left * right;
        if (op === '/') return left / right;
    }
}