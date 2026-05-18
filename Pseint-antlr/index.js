import antlr4 from 'antlr4';
import fs from 'fs';

import PSeIntLexer from './generated/PSeIntLexer.js';
import PSeIntParser from './generated/PSeIntParser.js';

import PSeIntVisitorImpl from './PSeIntVisitorImpl.js';
import PSeIntTraslatorImpl from './PSeIntTraslatorImpl.js';

const input = fs.readFileSync('input.txt', 'utf8');

const chars = new antlr4.InputStream(input);
const lexer = new PSeIntLexer(chars);
const tokens = new antlr4.CommonTokenStream(lexer);

tokens.fill();

console.log("===== TABLA LEXEMA - TOKEN =====");

tokens.tokens.forEach(token => {
    if (token.type !== antlr4.Token.EOF) {
        const tokenName = PSeIntParser.symbolicNames[token.type];
        console.log(`Lexema: '${token.text}' -> Token: ${tokenName}`);
    }
});

const parser = new PSeIntParser(tokens);
parser.buildParseTrees = true;

const tree = parser.programa();

console.log("\n===== ÁRBOL SINTÁCTICO =====");
console.log(tree.toStringTree(parser.ruleNames));

console.log("\n===== INTERPRETACIÓN =====");
const visitor = new PSeIntVisitorImpl();
visitor.visit(tree);

console.log("\n===== TRADUCCIÓN A JAVASCRIPT =====");
const translator = new PSeIntTraslatorImpl();
const jsCode = translator.visit(tree);
console.log(jsCode);