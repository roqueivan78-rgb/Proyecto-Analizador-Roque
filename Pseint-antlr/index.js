import antlr4 from 'antlr4';
import fs from 'fs';

import PSeintLexer from './generated/PSeintLexer.js';
import PSeintParser from './generated/PSeintParser.js';

import CustomPseintVisitor from './CustomPseintVisitor.js';
import CustomPseintTranslator from './CustomPseintTranslator.js';

// =========================
// ERROR LISTENER (SINTÁCTICO)
// =========================
class SyntaxErrorListener extends antlr4.error.ErrorListener {
    syntaxError(recognizer, offendingSymbol, line, column, msg) {
        throw {
            type: "ERROR SINTÁCTICO",
            line,
            column,
            message: msg
        };
    }
}

// =========================
// MAIN
// =========================
try {

    // =========================
    // INPUT
    // =========================
    const input = fs.readFileSync('input.txt', 'utf8');

    // =========================
    // LEXER
    // =========================
    const chars = new antlr4.InputStream(input);
    const lexer = new PSeintLexer(chars);
    const tokens = new antlr4.CommonTokenStream(lexer);

    // (Opcional) mostrar tabla léxica
    console.log("===== TABLA LEXEMA - TOKEN =====");
    tokens.fill();

    tokens.tokens.forEach(t => {
        if (t.type !== antlr4.Token.EOF) {
            console.log(`Lexema: '${t.text}' -> Token: ${t.type}`);
        }
    });

    // =========================
    // PARSER
    // =========================
    const parser = new PSeintParser(tokens);
    parser.buildParseTrees = true;

    parser.removeErrorListeners();
    parser.addErrorListener(new SyntaxErrorListener());

    const tree = parser.programa();

    console.log("\n===== ÁRBOL SINTÁCTICO =====");
    console.log(tree.toStringTree(parser.ruleNames));

    // =========================
    // EJECUCIÓN (VISITOR)
    // =========================
    console.log("\n===== TRADUCCIÓN A JAVASCRIPT =====\n");

const translator = new CustomPseintTranslator();
const jsCode = translator.visit(tree);


const visitor = new CustomPseintVisitor();
visitor.visit(tree);

if (visitor.errors.length > 0) {
    console.log("\n===== ERRORES SEMÁNTICOS =====");
    visitor.errors.forEach(e => console.log(e));
}

} catch (err) {

    console.log("\n===== ERROR DETECTADO =====");

    if (err.type) {
        console.log(`❌ ${err.type}`);
        console.log(`📍 Línea: ${err.line}`);
        console.log(`📍 Columna: ${err.column}`);
        console.log(`💬 ${err.message}`);
    } else {
        console.log("❌ ERROR DESCONOCIDO");
        console.log(err);
    }
}
