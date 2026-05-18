import  PSeIntVisitor from './generated/PSeIntVisitor.js';

export default class PSeintTraslatorImpl extends PSeIntVisitor {

    visitPrograma(ctx) {
        let codigo = "function main() {\n";
        codigo += this.visitChildren(ctx);
        codigo += "\n}\n\nmain();";
        return codigo;
    }

    visitInstAsignacion(ctx) {
        return this.visit(ctx.asignacion());
    }

    visitAsignacion(ctx) {
        const id = ctx.ID().getText();
        const expr = this.visit(ctx.expresion());
        return `let ${id} = ${expr};\n`;
    }

    visitValorNumerico(ctx) {
        return ctx.getText();
    }

    visitVariable(ctx) {
        return ctx.getText();
    }

    visitArithAddSub(ctx) {
        const left = this.visit(ctx.expresion(0));
        const right = this.visit(ctx.expresion(1));
        return `${left} ${ctx.op.text} ${right}`;
    }

    visitArithMulDiv(ctx) {
        const left = this.visit(ctx.termino(0));
        const right = this.visit(ctx.termino(1));
        return `${left} ${ctx.op.text} ${right}`;
    }
}