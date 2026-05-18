// Generated from /Users/ivanroque010/Pseint-antlr/PSeInt.g4 by ANTLR 4.13.1
// jshint ignore: start
import antlr4 from 'antlr4';
import PSeIntListener from './PSeIntListener.js';
import PSeIntVisitor from './PSeIntVisitor.js';

const serializedATN = [4,1,37,178,2,0,7,0,2,1,7,1,2,2,7,2,2,3,7,3,2,4,7,
4,2,5,7,5,2,6,7,6,2,7,7,7,2,8,7,8,2,9,7,9,2,10,7,10,2,11,7,11,2,12,7,12,
2,13,7,13,2,14,7,14,2,15,7,15,1,0,1,0,1,0,3,0,36,8,0,1,0,1,0,5,0,40,8,0,
10,0,12,0,43,9,0,1,0,1,0,1,0,1,0,1,1,1,1,4,1,51,8,1,11,1,12,1,52,1,2,1,2,
1,2,1,2,5,2,59,8,2,10,2,12,2,62,9,2,1,2,1,2,1,3,1,3,1,4,1,4,1,4,1,4,1,4,
3,4,73,8,4,1,5,1,5,1,5,1,5,1,5,1,6,1,6,1,6,1,6,1,6,1,6,5,6,86,8,6,10,6,12,
6,89,9,6,1,6,1,6,5,6,93,8,6,10,6,12,6,96,9,6,3,6,98,8,6,1,6,1,6,1,7,1,7,
1,7,1,7,3,7,106,8,7,1,8,1,8,1,9,1,9,1,9,1,9,1,9,1,9,5,9,116,8,9,10,9,12,
9,119,9,9,1,10,1,10,1,10,1,10,1,10,1,10,5,10,127,8,10,10,10,12,10,130,9,
10,1,11,1,11,1,11,1,11,1,11,1,11,1,11,3,11,139,8,11,1,12,1,12,1,12,1,12,
1,13,1,13,1,13,1,13,1,13,1,13,5,13,151,8,13,10,13,12,13,154,9,13,1,14,1,
14,1,14,1,14,1,14,1,14,5,14,162,8,14,10,14,12,14,165,9,14,1,15,1,15,1,15,
1,15,1,15,1,15,1,15,1,15,1,15,3,15,176,8,15,1,15,0,4,18,20,26,28,16,0,2,
4,6,8,10,12,14,16,18,20,22,24,26,28,30,0,4,1,0,14,17,1,0,21,24,1,0,30,31,
1,0,32,33,183,0,32,1,0,0,0,2,48,1,0,0,0,4,54,1,0,0,0,6,65,1,0,0,0,8,72,1,
0,0,0,10,74,1,0,0,0,12,79,1,0,0,0,14,105,1,0,0,0,16,107,1,0,0,0,18,109,1,
0,0,0,20,120,1,0,0,0,22,138,1,0,0,0,24,140,1,0,0,0,26,144,1,0,0,0,28,155,
1,0,0,0,30,175,1,0,0,0,32,33,5,5,0,0,33,35,5,34,0,0,34,36,3,2,1,0,35,34,
1,0,0,0,35,36,1,0,0,0,36,37,1,0,0,0,37,41,5,8,0,0,38,40,3,8,4,0,39,38,1,
0,0,0,40,43,1,0,0,0,41,39,1,0,0,0,41,42,1,0,0,0,42,44,1,0,0,0,43,41,1,0,
0,0,44,45,5,9,0,0,45,46,5,6,0,0,46,47,5,0,0,1,47,1,1,0,0,0,48,50,5,7,0,0,
49,51,3,4,2,0,50,49,1,0,0,0,51,52,1,0,0,0,52,50,1,0,0,0,52,53,1,0,0,0,53,
3,1,0,0,0,54,55,3,6,3,0,55,60,5,34,0,0,56,57,5,27,0,0,57,59,5,34,0,0,58,
56,1,0,0,0,59,62,1,0,0,0,60,58,1,0,0,0,60,61,1,0,0,0,61,63,1,0,0,0,62,60,
1,0,0,0,63,64,5,26,0,0,64,5,1,0,0,0,65,66,7,0,0,0,66,7,1,0,0,0,67,73,3,10,
5,0,68,73,3,12,6,0,69,70,3,14,7,0,70,71,5,26,0,0,71,73,1,0,0,0,72,67,1,0,
0,0,72,68,1,0,0,0,72,69,1,0,0,0,73,9,1,0,0,0,74,75,5,34,0,0,75,76,5,25,0,
0,76,77,3,26,13,0,77,78,5,26,0,0,78,11,1,0,0,0,79,80,5,10,0,0,80,81,5,28,
0,0,81,82,3,16,8,0,82,83,5,29,0,0,83,87,5,11,0,0,84,86,3,8,4,0,85,84,1,0,
0,0,86,89,1,0,0,0,87,85,1,0,0,0,87,88,1,0,0,0,88,97,1,0,0,0,89,87,1,0,0,
0,90,94,5,12,0,0,91,93,3,8,4,0,92,91,1,0,0,0,93,96,1,0,0,0,94,92,1,0,0,0,
94,95,1,0,0,0,95,98,1,0,0,0,96,94,1,0,0,0,97,90,1,0,0,0,97,98,1,0,0,0,98,
99,1,0,0,0,99,100,5,13,0,0,100,13,1,0,0,0,101,106,5,1,0,0,102,106,5,2,0,
0,103,106,5,3,0,0,104,106,5,4,0,0,105,101,1,0,0,0,105,102,1,0,0,0,105,103,
1,0,0,0,105,104,1,0,0,0,106,15,1,0,0,0,107,108,3,18,9,0,108,17,1,0,0,0,109,
110,6,9,-1,0,110,111,3,20,10,0,111,117,1,0,0,0,112,113,10,2,0,0,113,114,
5,19,0,0,114,116,3,20,10,0,115,112,1,0,0,0,116,119,1,0,0,0,117,115,1,0,0,
0,117,118,1,0,0,0,118,19,1,0,0,0,119,117,1,0,0,0,120,121,6,10,-1,0,121,122,
3,22,11,0,122,128,1,0,0,0,123,124,10,2,0,0,124,125,5,18,0,0,125,127,3,22,
11,0,126,123,1,0,0,0,127,130,1,0,0,0,128,126,1,0,0,0,128,129,1,0,0,0,129,
21,1,0,0,0,130,128,1,0,0,0,131,132,5,20,0,0,132,139,3,22,11,0,133,134,5,
28,0,0,134,135,3,16,8,0,135,136,5,29,0,0,136,139,1,0,0,0,137,139,3,24,12,
0,138,131,1,0,0,0,138,133,1,0,0,0,138,137,1,0,0,0,139,23,1,0,0,0,140,141,
3,26,13,0,141,142,7,1,0,0,142,143,3,26,13,0,143,25,1,0,0,0,144,145,6,13,
-1,0,145,146,3,28,14,0,146,152,1,0,0,0,147,148,10,2,0,0,148,149,7,2,0,0,
149,151,3,26,13,3,150,147,1,0,0,0,151,154,1,0,0,0,152,150,1,0,0,0,152,153,
1,0,0,0,153,27,1,0,0,0,154,152,1,0,0,0,155,156,6,14,-1,0,156,157,3,30,15,
0,157,163,1,0,0,0,158,159,10,2,0,0,159,160,7,3,0,0,160,162,3,28,14,3,161,
158,1,0,0,0,162,165,1,0,0,0,163,161,1,0,0,0,163,164,1,0,0,0,164,29,1,0,0,
0,165,163,1,0,0,0,166,167,5,28,0,0,167,168,3,26,13,0,168,169,5,29,0,0,169,
176,1,0,0,0,170,176,5,34,0,0,171,172,5,31,0,0,172,176,3,30,15,0,173,176,
5,35,0,0,174,176,5,36,0,0,175,166,1,0,0,0,175,170,1,0,0,0,175,171,1,0,0,
0,175,173,1,0,0,0,175,174,1,0,0,0,176,31,1,0,0,0,15,35,41,52,60,72,87,94,
97,105,117,128,138,152,163,175];


const atn = new antlr4.atn.ATNDeserializer().deserialize(serializedATN);

const decisionsToDFA = atn.decisionToState.map( (ds, index) => new antlr4.dfa.DFA(ds, index) );

const sharedContextCache = new antlr4.atn.PredictionContextCache();

export default class PSeIntParser extends antlr4.Parser {

    static grammarFileName = "PSeInt.g4";
    static literalNames = [ null, "'Intento Fuera De Horario'", "'Bloqueo De Tarjeta'", 
                            "'Excede Limite De Intentos'", "'Cuenta Inactiva'", 
                            "'Programa'", "'FinPrograma'", "'Variables'", 
                            "'Inicio'", "'Fin'", "'Si'", "'Entonces'", "'Sino'", 
                            "'FinSi'", "'Entero'", "'Real'", "'Cadena'", 
                            "'Booleano'", "'Y'", "'O'", "'No'", "'=='", 
                            "'!='", "'<'", "'>'", "'='", "';'", "','", "'('", 
                            "')'", "'+'", "'-'", "'*'", "'/'" ];
    static symbolicNames = [ null, "INTENTO_HORARIO", "BLOQUEO_TARJETA", 
                             "EXCEDE_LIMITES", "CUENTA_INACTIVA", "PROGRAMA", 
                             "FIN_PROGRAMA", "VARIABLES", "INICIO", "FIN", 
                             "SI", "ENTONCES", "SINO", "FIN_SI", "ENTERO", 
                             "REAL", "CADENA", "BOOLEANO", "Y", "O", "NO", 
                             "IGUAL_IGUAL", "DISTINTO", "MENOR", "MAYOR", 
                             "IGUAL", "PUNTO_COMA", "COMA", "PAR_IZQ", "PAR_DER", 
                             "MAS", "MENOS", "POR", "DIVIDIDO", "ID", "NUMERO", 
                             "CADENA_LITERAL", "WS" ];
    static ruleNames = [ "programa", "declaraciones", "declaracion", "tipo", 
                         "instruccion", "asignacion", "condicional", "frase_control", 
                         "condicion", "expresion_logica", "termino_logico", 
                         "factor_logico", "comparacion", "expresion", "termino", 
                         "factor" ];

    constructor(input) {
        super(input);
        this._interp = new antlr4.atn.ParserATNSimulator(this, atn, decisionsToDFA, sharedContextCache);
        this.ruleNames = PSeIntParser.ruleNames;
        this.literalNames = PSeIntParser.literalNames;
        this.symbolicNames = PSeIntParser.symbolicNames;
    }

    sempred(localctx, ruleIndex, predIndex) {
    	switch(ruleIndex) {
    	case 9:
    	    		return this.expresion_logica_sempred(localctx, predIndex);
    	case 10:
    	    		return this.termino_logico_sempred(localctx, predIndex);
    	case 13:
    	    		return this.expresion_sempred(localctx, predIndex);
    	case 14:
    	    		return this.termino_sempred(localctx, predIndex);
        default:
            throw "No predicate with index:" + ruleIndex;
       }
    }

    expresion_logica_sempred(localctx, predIndex) {
    	switch(predIndex) {
    		case 0:
    			return this.precpred(this._ctx, 2);
    		default:
    			throw "No predicate with index:" + predIndex;
    	}
    };

    termino_logico_sempred(localctx, predIndex) {
    	switch(predIndex) {
    		case 1:
    			return this.precpred(this._ctx, 2);
    		default:
    			throw "No predicate with index:" + predIndex;
    	}
    };

    expresion_sempred(localctx, predIndex) {
    	switch(predIndex) {
    		case 2:
    			return this.precpred(this._ctx, 2);
    		default:
    			throw "No predicate with index:" + predIndex;
    	}
    };

    termino_sempred(localctx, predIndex) {
    	switch(predIndex) {
    		case 3:
    			return this.precpred(this._ctx, 2);
    		default:
    			throw "No predicate with index:" + predIndex;
    	}
    };




	programa() {
	    let localctx = new ProgramaContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 0, PSeIntParser.RULE_programa);
	    var _la = 0;
	    try {
	        this.enterOuterAlt(localctx, 1);
	        this.state = 32;
	        this.match(PSeIntParser.PROGRAMA);
	        this.state = 33;
	        this.match(PSeIntParser.ID);
	        this.state = 35;
	        this._errHandler.sync(this);
	        _la = this._input.LA(1);
	        if(_la===7) {
	            this.state = 34;
	            this.declaraciones();
	        }

	        this.state = 37;
	        this.match(PSeIntParser.INICIO);
	        this.state = 41;
	        this._errHandler.sync(this);
	        _la = this._input.LA(1);
	        while((((_la) & ~0x1f) === 0 && ((1 << _la) & 1054) !== 0) || _la===34) {
	            this.state = 38;
	            this.instruccion();
	            this.state = 43;
	            this._errHandler.sync(this);
	            _la = this._input.LA(1);
	        }
	        this.state = 44;
	        this.match(PSeIntParser.FIN);
	        this.state = 45;
	        this.match(PSeIntParser.FIN_PROGRAMA);
	        this.state = 46;
	        this.match(PSeIntParser.EOF);
	    } catch (re) {
	    	if(re instanceof antlr4.error.RecognitionException) {
		        localctx.exception = re;
		        this._errHandler.reportError(this, re);
		        this._errHandler.recover(this, re);
		    } else {
		    	throw re;
		    }
	    } finally {
	        this.exitRule();
	    }
	    return localctx;
	}



	declaraciones() {
	    let localctx = new DeclaracionesContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 2, PSeIntParser.RULE_declaraciones);
	    var _la = 0;
	    try {
	        this.enterOuterAlt(localctx, 1);
	        this.state = 48;
	        this.match(PSeIntParser.VARIABLES);
	        this.state = 50; 
	        this._errHandler.sync(this);
	        _la = this._input.LA(1);
	        do {
	            this.state = 49;
	            this.declaracion();
	            this.state = 52; 
	            this._errHandler.sync(this);
	            _la = this._input.LA(1);
	        } while((((_la) & ~0x1f) === 0 && ((1 << _la) & 245760) !== 0));
	    } catch (re) {
	    	if(re instanceof antlr4.error.RecognitionException) {
		        localctx.exception = re;
		        this._errHandler.reportError(this, re);
		        this._errHandler.recover(this, re);
		    } else {
		    	throw re;
		    }
	    } finally {
	        this.exitRule();
	    }
	    return localctx;
	}



	declaracion() {
	    let localctx = new DeclaracionContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 4, PSeIntParser.RULE_declaracion);
	    var _la = 0;
	    try {
	        this.enterOuterAlt(localctx, 1);
	        this.state = 54;
	        this.tipo();
	        this.state = 55;
	        this.match(PSeIntParser.ID);
	        this.state = 60;
	        this._errHandler.sync(this);
	        _la = this._input.LA(1);
	        while(_la===27) {
	            this.state = 56;
	            this.match(PSeIntParser.COMA);
	            this.state = 57;
	            this.match(PSeIntParser.ID);
	            this.state = 62;
	            this._errHandler.sync(this);
	            _la = this._input.LA(1);
	        }
	        this.state = 63;
	        this.match(PSeIntParser.PUNTO_COMA);
	    } catch (re) {
	    	if(re instanceof antlr4.error.RecognitionException) {
		        localctx.exception = re;
		        this._errHandler.reportError(this, re);
		        this._errHandler.recover(this, re);
		    } else {
		    	throw re;
		    }
	    } finally {
	        this.exitRule();
	    }
	    return localctx;
	}



	tipo() {
	    let localctx = new TipoContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 6, PSeIntParser.RULE_tipo);
	    var _la = 0;
	    try {
	        this.enterOuterAlt(localctx, 1);
	        this.state = 65;
	        _la = this._input.LA(1);
	        if(!((((_la) & ~0x1f) === 0 && ((1 << _la) & 245760) !== 0))) {
	        this._errHandler.recoverInline(this);
	        }
	        else {
	        	this._errHandler.reportMatch(this);
	            this.consume();
	        }
	    } catch (re) {
	    	if(re instanceof antlr4.error.RecognitionException) {
		        localctx.exception = re;
		        this._errHandler.reportError(this, re);
		        this._errHandler.recover(this, re);
		    } else {
		    	throw re;
		    }
	    } finally {
	        this.exitRule();
	    }
	    return localctx;
	}



	instruccion() {
	    let localctx = new InstruccionContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 8, PSeIntParser.RULE_instruccion);
	    try {
	        this.state = 72;
	        this._errHandler.sync(this);
	        switch(this._input.LA(1)) {
	        case 34:
	            localctx = new InstAsignacionContext(this, localctx);
	            this.enterOuterAlt(localctx, 1);
	            this.state = 67;
	            this.asignacion();
	            break;
	        case 10:
	            localctx = new InstCondicionalContext(this, localctx);
	            this.enterOuterAlt(localctx, 2);
	            this.state = 68;
	            this.condicional();
	            break;
	        case 1:
	        case 2:
	        case 3:
	        case 4:
	            localctx = new InstFraseControlContext(this, localctx);
	            this.enterOuterAlt(localctx, 3);
	            this.state = 69;
	            this.frase_control();
	            this.state = 70;
	            this.match(PSeIntParser.PUNTO_COMA);
	            break;
	        default:
	            throw new antlr4.error.NoViableAltException(this);
	        }
	    } catch (re) {
	    	if(re instanceof antlr4.error.RecognitionException) {
		        localctx.exception = re;
		        this._errHandler.reportError(this, re);
		        this._errHandler.recover(this, re);
		    } else {
		    	throw re;
		    }
	    } finally {
	        this.exitRule();
	    }
	    return localctx;
	}



	asignacion() {
	    let localctx = new AsignacionContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 10, PSeIntParser.RULE_asignacion);
	    try {
	        this.enterOuterAlt(localctx, 1);
	        this.state = 74;
	        this.match(PSeIntParser.ID);
	        this.state = 75;
	        this.match(PSeIntParser.IGUAL);
	        this.state = 76;
	        this.expresion(0);
	        this.state = 77;
	        this.match(PSeIntParser.PUNTO_COMA);
	    } catch (re) {
	    	if(re instanceof antlr4.error.RecognitionException) {
		        localctx.exception = re;
		        this._errHandler.reportError(this, re);
		        this._errHandler.recover(this, re);
		    } else {
		    	throw re;
		    }
	    } finally {
	        this.exitRule();
	    }
	    return localctx;
	}



	condicional() {
	    let localctx = new CondicionalContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 12, PSeIntParser.RULE_condicional);
	    var _la = 0;
	    try {
	        this.enterOuterAlt(localctx, 1);
	        this.state = 79;
	        this.match(PSeIntParser.SI);
	        this.state = 80;
	        this.match(PSeIntParser.PAR_IZQ);
	        this.state = 81;
	        this.condicion();
	        this.state = 82;
	        this.match(PSeIntParser.PAR_DER);
	        this.state = 83;
	        this.match(PSeIntParser.ENTONCES);
	        this.state = 87;
	        this._errHandler.sync(this);
	        _la = this._input.LA(1);
	        while((((_la) & ~0x1f) === 0 && ((1 << _la) & 1054) !== 0) || _la===34) {
	            this.state = 84;
	            this.instruccion();
	            this.state = 89;
	            this._errHandler.sync(this);
	            _la = this._input.LA(1);
	        }
	        this.state = 97;
	        this._errHandler.sync(this);
	        _la = this._input.LA(1);
	        if(_la===12) {
	            this.state = 90;
	            this.match(PSeIntParser.SINO);
	            this.state = 94;
	            this._errHandler.sync(this);
	            _la = this._input.LA(1);
	            while((((_la) & ~0x1f) === 0 && ((1 << _la) & 1054) !== 0) || _la===34) {
	                this.state = 91;
	                this.instruccion();
	                this.state = 96;
	                this._errHandler.sync(this);
	                _la = this._input.LA(1);
	            }
	        }

	        this.state = 99;
	        this.match(PSeIntParser.FIN_SI);
	    } catch (re) {
	    	if(re instanceof antlr4.error.RecognitionException) {
		        localctx.exception = re;
		        this._errHandler.reportError(this, re);
		        this._errHandler.recover(this, re);
		    } else {
		    	throw re;
		    }
	    } finally {
	        this.exitRule();
	    }
	    return localctx;
	}



	frase_control() {
	    let localctx = new Frase_controlContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 14, PSeIntParser.RULE_frase_control);
	    try {
	        this.state = 105;
	        this._errHandler.sync(this);
	        switch(this._input.LA(1)) {
	        case 1:
	            localctx = new ErrorHorarioContext(this, localctx);
	            this.enterOuterAlt(localctx, 1);
	            this.state = 101;
	            this.match(PSeIntParser.INTENTO_HORARIO);
	            break;
	        case 2:
	            localctx = new ErrorBloqueoContext(this, localctx);
	            this.enterOuterAlt(localctx, 2);
	            this.state = 102;
	            this.match(PSeIntParser.BLOQUEO_TARJETA);
	            break;
	        case 3:
	            localctx = new ErrorLimiteContext(this, localctx);
	            this.enterOuterAlt(localctx, 3);
	            this.state = 103;
	            this.match(PSeIntParser.EXCEDE_LIMITES);
	            break;
	        case 4:
	            localctx = new ErrorInactivaContext(this, localctx);
	            this.enterOuterAlt(localctx, 4);
	            this.state = 104;
	            this.match(PSeIntParser.CUENTA_INACTIVA);
	            break;
	        default:
	            throw new antlr4.error.NoViableAltException(this);
	        }
	    } catch (re) {
	    	if(re instanceof antlr4.error.RecognitionException) {
		        localctx.exception = re;
		        this._errHandler.reportError(this, re);
		        this._errHandler.recover(this, re);
		    } else {
		    	throw re;
		    }
	    } finally {
	        this.exitRule();
	    }
	    return localctx;
	}



	condicion() {
	    let localctx = new CondicionContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 16, PSeIntParser.RULE_condicion);
	    try {
	        localctx = new ExpLogicaContext(this, localctx);
	        this.enterOuterAlt(localctx, 1);
	        this.state = 107;
	        this.expresion_logica(0);
	    } catch (re) {
	    	if(re instanceof antlr4.error.RecognitionException) {
		        localctx.exception = re;
		        this._errHandler.reportError(this, re);
		        this._errHandler.recover(this, re);
		    } else {
		    	throw re;
		    }
	    } finally {
	        this.exitRule();
	    }
	    return localctx;
	}


	expresion_logica(_p) {
		if(_p===undefined) {
		    _p = 0;
		}
	    const _parentctx = this._ctx;
	    const _parentState = this.state;
	    let localctx = new Expresion_logicaContext(this, this._ctx, _parentState);
	    let _prevctx = localctx;
	    const _startState = 18;
	    this.enterRecursionRule(localctx, 18, PSeIntParser.RULE_expresion_logica, _p);
	    try {
	        this.enterOuterAlt(localctx, 1);
	        localctx = new SoloTerminoLogicoContext(this, localctx);
	        this._ctx = localctx;
	        _prevctx = localctx;

	        this.state = 110;
	        this.termino_logico(0);
	        this._ctx.stop = this._input.LT(-1);
	        this.state = 117;
	        this._errHandler.sync(this);
	        var _alt = this._interp.adaptivePredict(this._input,9,this._ctx)
	        while(_alt!=2 && _alt!=antlr4.atn.ATN.INVALID_ALT_NUMBER) {
	            if(_alt===1) {
	                if(this._parseListeners!==null) {
	                    this.triggerExitRuleEvent();
	                }
	                _prevctx = localctx;
	                localctx = new ExpLogicaOContext(this, new Expresion_logicaContext(this, _parentctx, _parentState));
	                this.pushNewRecursionContext(localctx, _startState, PSeIntParser.RULE_expresion_logica);
	                this.state = 112;
	                if (!( this.precpred(this._ctx, 2))) {
	                    throw new antlr4.error.FailedPredicateException(this, "this.precpred(this._ctx, 2)");
	                }
	                this.state = 113;
	                this.match(PSeIntParser.O);
	                this.state = 114;
	                this.termino_logico(0); 
	            }
	            this.state = 119;
	            this._errHandler.sync(this);
	            _alt = this._interp.adaptivePredict(this._input,9,this._ctx);
	        }

	    } catch( error) {
	        if(error instanceof antlr4.error.RecognitionException) {
		        localctx.exception = error;
		        this._errHandler.reportError(this, error);
		        this._errHandler.recover(this, error);
		    } else {
		    	throw error;
		    }
	    } finally {
	        this.unrollRecursionContexts(_parentctx)
	    }
	    return localctx;
	}


	termino_logico(_p) {
		if(_p===undefined) {
		    _p = 0;
		}
	    const _parentctx = this._ctx;
	    const _parentState = this.state;
	    let localctx = new Termino_logicoContext(this, this._ctx, _parentState);
	    let _prevctx = localctx;
	    const _startState = 20;
	    this.enterRecursionRule(localctx, 20, PSeIntParser.RULE_termino_logico, _p);
	    try {
	        this.enterOuterAlt(localctx, 1);
	        localctx = new SoloFactorLogicoContext(this, localctx);
	        this._ctx = localctx;
	        _prevctx = localctx;

	        this.state = 121;
	        this.factor_logico();
	        this._ctx.stop = this._input.LT(-1);
	        this.state = 128;
	        this._errHandler.sync(this);
	        var _alt = this._interp.adaptivePredict(this._input,10,this._ctx)
	        while(_alt!=2 && _alt!=antlr4.atn.ATN.INVALID_ALT_NUMBER) {
	            if(_alt===1) {
	                if(this._parseListeners!==null) {
	                    this.triggerExitRuleEvent();
	                }
	                _prevctx = localctx;
	                localctx = new TerminoLogicaYContext(this, new Termino_logicoContext(this, _parentctx, _parentState));
	                this.pushNewRecursionContext(localctx, _startState, PSeIntParser.RULE_termino_logico);
	                this.state = 123;
	                if (!( this.precpred(this._ctx, 2))) {
	                    throw new antlr4.error.FailedPredicateException(this, "this.precpred(this._ctx, 2)");
	                }
	                this.state = 124;
	                this.match(PSeIntParser.Y);
	                this.state = 125;
	                this.factor_logico(); 
	            }
	            this.state = 130;
	            this._errHandler.sync(this);
	            _alt = this._interp.adaptivePredict(this._input,10,this._ctx);
	        }

	    } catch( error) {
	        if(error instanceof antlr4.error.RecognitionException) {
		        localctx.exception = error;
		        this._errHandler.reportError(this, error);
		        this._errHandler.recover(this, error);
		    } else {
		    	throw error;
		    }
	    } finally {
	        this.unrollRecursionContexts(_parentctx)
	    }
	    return localctx;
	}



	factor_logico() {
	    let localctx = new Factor_logicoContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 22, PSeIntParser.RULE_factor_logico);
	    try {
	        this.state = 138;
	        this._errHandler.sync(this);
	        var la_ = this._interp.adaptivePredict(this._input,11,this._ctx);
	        switch(la_) {
	        case 1:
	            localctx = new LogicaNegacionContext(this, localctx);
	            this.enterOuterAlt(localctx, 1);
	            this.state = 131;
	            this.match(PSeIntParser.NO);
	            this.state = 132;
	            this.factor_logico();
	            break;

	        case 2:
	            localctx = new CondicionParentesisContext(this, localctx);
	            this.enterOuterAlt(localctx, 2);
	            this.state = 133;
	            this.match(PSeIntParser.PAR_IZQ);
	            this.state = 134;
	            this.condicion();
	            this.state = 135;
	            this.match(PSeIntParser.PAR_DER);
	            break;

	        case 3:
	            localctx = new LogicaComparacionContext(this, localctx);
	            this.enterOuterAlt(localctx, 3);
	            this.state = 137;
	            this.comparacion();
	            break;

	        }
	    } catch (re) {
	    	if(re instanceof antlr4.error.RecognitionException) {
		        localctx.exception = re;
		        this._errHandler.reportError(this, re);
		        this._errHandler.recover(this, re);
		    } else {
		    	throw re;
		    }
	    } finally {
	        this.exitRule();
	    }
	    return localctx;
	}



	comparacion() {
	    let localctx = new ComparacionContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 24, PSeIntParser.RULE_comparacion);
	    var _la = 0;
	    try {
	        this.enterOuterAlt(localctx, 1);
	        this.state = 140;
	        this.expresion(0);
	        this.state = 141;
	        localctx.op = this._input.LT(1);
	        _la = this._input.LA(1);
	        if(!((((_la) & ~0x1f) === 0 && ((1 << _la) & 31457280) !== 0))) {
	            localctx.op = this._errHandler.recoverInline(this);
	        }
	        else {
	        	this._errHandler.reportMatch(this);
	            this.consume();
	        }
	        this.state = 142;
	        this.expresion(0);
	    } catch (re) {
	    	if(re instanceof antlr4.error.RecognitionException) {
		        localctx.exception = re;
		        this._errHandler.reportError(this, re);
		        this._errHandler.recover(this, re);
		    } else {
		    	throw re;
		    }
	    } finally {
	        this.exitRule();
	    }
	    return localctx;
	}


	expresion(_p) {
		if(_p===undefined) {
		    _p = 0;
		}
	    const _parentctx = this._ctx;
	    const _parentState = this.state;
	    let localctx = new ExpresionContext(this, this._ctx, _parentState);
	    let _prevctx = localctx;
	    const _startState = 26;
	    this.enterRecursionRule(localctx, 26, PSeIntParser.RULE_expresion, _p);
	    var _la = 0;
	    try {
	        this.enterOuterAlt(localctx, 1);
	        localctx = new SoloTerminoArithContext(this, localctx);
	        this._ctx = localctx;
	        _prevctx = localctx;

	        this.state = 145;
	        this.termino(0);
	        this._ctx.stop = this._input.LT(-1);
	        this.state = 152;
	        this._errHandler.sync(this);
	        var _alt = this._interp.adaptivePredict(this._input,12,this._ctx)
	        while(_alt!=2 && _alt!=antlr4.atn.ATN.INVALID_ALT_NUMBER) {
	            if(_alt===1) {
	                if(this._parseListeners!==null) {
	                    this.triggerExitRuleEvent();
	                }
	                _prevctx = localctx;
	                localctx = new ArithAddSubContext(this, new ExpresionContext(this, _parentctx, _parentState));
	                this.pushNewRecursionContext(localctx, _startState, PSeIntParser.RULE_expresion);
	                this.state = 147;
	                if (!( this.precpred(this._ctx, 2))) {
	                    throw new antlr4.error.FailedPredicateException(this, "this.precpred(this._ctx, 2)");
	                }
	                this.state = 148;
	                localctx.op = this._input.LT(1);
	                _la = this._input.LA(1);
	                if(!(_la===30 || _la===31)) {
	                    localctx.op = this._errHandler.recoverInline(this);
	                }
	                else {
	                	this._errHandler.reportMatch(this);
	                    this.consume();
	                }
	                this.state = 149;
	                this.expresion(3); 
	            }
	            this.state = 154;
	            this._errHandler.sync(this);
	            _alt = this._interp.adaptivePredict(this._input,12,this._ctx);
	        }

	    } catch( error) {
	        if(error instanceof antlr4.error.RecognitionException) {
		        localctx.exception = error;
		        this._errHandler.reportError(this, error);
		        this._errHandler.recover(this, error);
		    } else {
		    	throw error;
		    }
	    } finally {
	        this.unrollRecursionContexts(_parentctx)
	    }
	    return localctx;
	}


	termino(_p) {
		if(_p===undefined) {
		    _p = 0;
		}
	    const _parentctx = this._ctx;
	    const _parentState = this.state;
	    let localctx = new TerminoContext(this, this._ctx, _parentState);
	    let _prevctx = localctx;
	    const _startState = 28;
	    this.enterRecursionRule(localctx, 28, PSeIntParser.RULE_termino, _p);
	    var _la = 0;
	    try {
	        this.enterOuterAlt(localctx, 1);
	        localctx = new SoloFactorArithContext(this, localctx);
	        this._ctx = localctx;
	        _prevctx = localctx;

	        this.state = 156;
	        this.factor();
	        this._ctx.stop = this._input.LT(-1);
	        this.state = 163;
	        this._errHandler.sync(this);
	        var _alt = this._interp.adaptivePredict(this._input,13,this._ctx)
	        while(_alt!=2 && _alt!=antlr4.atn.ATN.INVALID_ALT_NUMBER) {
	            if(_alt===1) {
	                if(this._parseListeners!==null) {
	                    this.triggerExitRuleEvent();
	                }
	                _prevctx = localctx;
	                localctx = new ArithMulDivContext(this, new TerminoContext(this, _parentctx, _parentState));
	                this.pushNewRecursionContext(localctx, _startState, PSeIntParser.RULE_termino);
	                this.state = 158;
	                if (!( this.precpred(this._ctx, 2))) {
	                    throw new antlr4.error.FailedPredicateException(this, "this.precpred(this._ctx, 2)");
	                }
	                this.state = 159;
	                localctx.op = this._input.LT(1);
	                _la = this._input.LA(1);
	                if(!(_la===32 || _la===33)) {
	                    localctx.op = this._errHandler.recoverInline(this);
	                }
	                else {
	                	this._errHandler.reportMatch(this);
	                    this.consume();
	                }
	                this.state = 160;
	                this.termino(3); 
	            }
	            this.state = 165;
	            this._errHandler.sync(this);
	            _alt = this._interp.adaptivePredict(this._input,13,this._ctx);
	        }

	    } catch( error) {
	        if(error instanceof antlr4.error.RecognitionException) {
		        localctx.exception = error;
		        this._errHandler.reportError(this, error);
		        this._errHandler.recover(this, error);
		    } else {
		    	throw error;
		    }
	    } finally {
	        this.unrollRecursionContexts(_parentctx)
	    }
	    return localctx;
	}



	factor() {
	    let localctx = new FactorContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 30, PSeIntParser.RULE_factor);
	    try {
	        this.state = 175;
	        this._errHandler.sync(this);
	        switch(this._input.LA(1)) {
	        case 28:
	            localctx = new ExpresionParentesisContext(this, localctx);
	            this.enterOuterAlt(localctx, 1);
	            this.state = 166;
	            this.match(PSeIntParser.PAR_IZQ);
	            this.state = 167;
	            this.expresion(0);
	            this.state = 168;
	            this.match(PSeIntParser.PAR_DER);
	            break;
	        case 34:
	            localctx = new VariableContext(this, localctx);
	            this.enterOuterAlt(localctx, 2);
	            this.state = 170;
	            this.match(PSeIntParser.ID);
	            break;
	        case 31:
	            localctx = new ValorNegativoContext(this, localctx);
	            this.enterOuterAlt(localctx, 3);
	            this.state = 171;
	            this.match(PSeIntParser.MENOS);
	            this.state = 172;
	            this.factor();
	            break;
	        case 35:
	            localctx = new ValorNumericoContext(this, localctx);
	            this.enterOuterAlt(localctx, 4);
	            this.state = 173;
	            this.match(PSeIntParser.NUMERO);
	            break;
	        case 36:
	            localctx = new ValorCadenaContext(this, localctx);
	            this.enterOuterAlt(localctx, 5);
	            this.state = 174;
	            this.match(PSeIntParser.CADENA_LITERAL);
	            break;
	        default:
	            throw new antlr4.error.NoViableAltException(this);
	        }
	    } catch (re) {
	    	if(re instanceof antlr4.error.RecognitionException) {
		        localctx.exception = re;
		        this._errHandler.reportError(this, re);
		        this._errHandler.recover(this, re);
		    } else {
		    	throw re;
		    }
	    } finally {
	        this.exitRule();
	    }
	    return localctx;
	}


}

PSeIntParser.EOF = antlr4.Token.EOF;
PSeIntParser.INTENTO_HORARIO = 1;
PSeIntParser.BLOQUEO_TARJETA = 2;
PSeIntParser.EXCEDE_LIMITES = 3;
PSeIntParser.CUENTA_INACTIVA = 4;
PSeIntParser.PROGRAMA = 5;
PSeIntParser.FIN_PROGRAMA = 6;
PSeIntParser.VARIABLES = 7;
PSeIntParser.INICIO = 8;
PSeIntParser.FIN = 9;
PSeIntParser.SI = 10;
PSeIntParser.ENTONCES = 11;
PSeIntParser.SINO = 12;
PSeIntParser.FIN_SI = 13;
PSeIntParser.ENTERO = 14;
PSeIntParser.REAL = 15;
PSeIntParser.CADENA = 16;
PSeIntParser.BOOLEANO = 17;
PSeIntParser.Y = 18;
PSeIntParser.O = 19;
PSeIntParser.NO = 20;
PSeIntParser.IGUAL_IGUAL = 21;
PSeIntParser.DISTINTO = 22;
PSeIntParser.MENOR = 23;
PSeIntParser.MAYOR = 24;
PSeIntParser.IGUAL = 25;
PSeIntParser.PUNTO_COMA = 26;
PSeIntParser.COMA = 27;
PSeIntParser.PAR_IZQ = 28;
PSeIntParser.PAR_DER = 29;
PSeIntParser.MAS = 30;
PSeIntParser.MENOS = 31;
PSeIntParser.POR = 32;
PSeIntParser.DIVIDIDO = 33;
PSeIntParser.ID = 34;
PSeIntParser.NUMERO = 35;
PSeIntParser.CADENA_LITERAL = 36;
PSeIntParser.WS = 37;

PSeIntParser.RULE_programa = 0;
PSeIntParser.RULE_declaraciones = 1;
PSeIntParser.RULE_declaracion = 2;
PSeIntParser.RULE_tipo = 3;
PSeIntParser.RULE_instruccion = 4;
PSeIntParser.RULE_asignacion = 5;
PSeIntParser.RULE_condicional = 6;
PSeIntParser.RULE_frase_control = 7;
PSeIntParser.RULE_condicion = 8;
PSeIntParser.RULE_expresion_logica = 9;
PSeIntParser.RULE_termino_logico = 10;
PSeIntParser.RULE_factor_logico = 11;
PSeIntParser.RULE_comparacion = 12;
PSeIntParser.RULE_expresion = 13;
PSeIntParser.RULE_termino = 14;
PSeIntParser.RULE_factor = 15;

class ProgramaContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = PSeIntParser.RULE_programa;
    }

	PROGRAMA() {
	    return this.getToken(PSeIntParser.PROGRAMA, 0);
	};

	ID() {
	    return this.getToken(PSeIntParser.ID, 0);
	};

	INICIO() {
	    return this.getToken(PSeIntParser.INICIO, 0);
	};

	FIN() {
	    return this.getToken(PSeIntParser.FIN, 0);
	};

	FIN_PROGRAMA() {
	    return this.getToken(PSeIntParser.FIN_PROGRAMA, 0);
	};

	EOF() {
	    return this.getToken(PSeIntParser.EOF, 0);
	};

	declaraciones() {
	    return this.getTypedRuleContext(DeclaracionesContext,0);
	};

	instruccion = function(i) {
	    if(i===undefined) {
	        i = null;
	    }
	    if(i===null) {
	        return this.getTypedRuleContexts(InstruccionContext);
	    } else {
	        return this.getTypedRuleContext(InstruccionContext,i);
	    }
	};

	enterRule(listener) {
	    if(listener instanceof PSeIntListener ) {
	        listener.enterPrograma(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof PSeIntListener ) {
	        listener.exitPrograma(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof PSeIntVisitor ) {
	        return visitor.visitPrograma(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}



class DeclaracionesContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = PSeIntParser.RULE_declaraciones;
    }

	VARIABLES() {
	    return this.getToken(PSeIntParser.VARIABLES, 0);
	};

	declaracion = function(i) {
	    if(i===undefined) {
	        i = null;
	    }
	    if(i===null) {
	        return this.getTypedRuleContexts(DeclaracionContext);
	    } else {
	        return this.getTypedRuleContext(DeclaracionContext,i);
	    }
	};

	enterRule(listener) {
	    if(listener instanceof PSeIntListener ) {
	        listener.enterDeclaraciones(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof PSeIntListener ) {
	        listener.exitDeclaraciones(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof PSeIntVisitor ) {
	        return visitor.visitDeclaraciones(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}



class DeclaracionContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = PSeIntParser.RULE_declaracion;
    }

	tipo() {
	    return this.getTypedRuleContext(TipoContext,0);
	};

	ID = function(i) {
		if(i===undefined) {
			i = null;
		}
	    if(i===null) {
	        return this.getTokens(PSeIntParser.ID);
	    } else {
	        return this.getToken(PSeIntParser.ID, i);
	    }
	};


	PUNTO_COMA() {
	    return this.getToken(PSeIntParser.PUNTO_COMA, 0);
	};

	COMA = function(i) {
		if(i===undefined) {
			i = null;
		}
	    if(i===null) {
	        return this.getTokens(PSeIntParser.COMA);
	    } else {
	        return this.getToken(PSeIntParser.COMA, i);
	    }
	};


	enterRule(listener) {
	    if(listener instanceof PSeIntListener ) {
	        listener.enterDeclaracion(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof PSeIntListener ) {
	        listener.exitDeclaracion(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof PSeIntVisitor ) {
	        return visitor.visitDeclaracion(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}



class TipoContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = PSeIntParser.RULE_tipo;
    }

	ENTERO() {
	    return this.getToken(PSeIntParser.ENTERO, 0);
	};

	REAL() {
	    return this.getToken(PSeIntParser.REAL, 0);
	};

	CADENA() {
	    return this.getToken(PSeIntParser.CADENA, 0);
	};

	BOOLEANO() {
	    return this.getToken(PSeIntParser.BOOLEANO, 0);
	};

	enterRule(listener) {
	    if(listener instanceof PSeIntListener ) {
	        listener.enterTipo(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof PSeIntListener ) {
	        listener.exitTipo(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof PSeIntVisitor ) {
	        return visitor.visitTipo(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}



class InstruccionContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = PSeIntParser.RULE_instruccion;
    }


	 
		copyFrom(ctx) {
			super.copyFrom(ctx);
		}

}


class InstCondicionalContext extends InstruccionContext {

    constructor(parser, ctx) {
        super(parser);
        super.copyFrom(ctx);
    }

	condicional() {
	    return this.getTypedRuleContext(CondicionalContext,0);
	};

	enterRule(listener) {
	    if(listener instanceof PSeIntListener ) {
	        listener.enterInstCondicional(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof PSeIntListener ) {
	        listener.exitInstCondicional(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof PSeIntVisitor ) {
	        return visitor.visitInstCondicional(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}

PSeIntParser.InstCondicionalContext = InstCondicionalContext;

class InstAsignacionContext extends InstruccionContext {

    constructor(parser, ctx) {
        super(parser);
        super.copyFrom(ctx);
    }

	asignacion() {
	    return this.getTypedRuleContext(AsignacionContext,0);
	};

	enterRule(listener) {
	    if(listener instanceof PSeIntListener ) {
	        listener.enterInstAsignacion(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof PSeIntListener ) {
	        listener.exitInstAsignacion(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof PSeIntVisitor ) {
	        return visitor.visitInstAsignacion(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}

PSeIntParser.InstAsignacionContext = InstAsignacionContext;

class InstFraseControlContext extends InstruccionContext {

    constructor(parser, ctx) {
        super(parser);
        super.copyFrom(ctx);
    }

	frase_control() {
	    return this.getTypedRuleContext(Frase_controlContext,0);
	};

	PUNTO_COMA() {
	    return this.getToken(PSeIntParser.PUNTO_COMA, 0);
	};

	enterRule(listener) {
	    if(listener instanceof PSeIntListener ) {
	        listener.enterInstFraseControl(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof PSeIntListener ) {
	        listener.exitInstFraseControl(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof PSeIntVisitor ) {
	        return visitor.visitInstFraseControl(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}

PSeIntParser.InstFraseControlContext = InstFraseControlContext;

class AsignacionContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = PSeIntParser.RULE_asignacion;
    }

	ID() {
	    return this.getToken(PSeIntParser.ID, 0);
	};

	IGUAL() {
	    return this.getToken(PSeIntParser.IGUAL, 0);
	};

	expresion() {
	    return this.getTypedRuleContext(ExpresionContext,0);
	};

	PUNTO_COMA() {
	    return this.getToken(PSeIntParser.PUNTO_COMA, 0);
	};

	enterRule(listener) {
	    if(listener instanceof PSeIntListener ) {
	        listener.enterAsignacion(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof PSeIntListener ) {
	        listener.exitAsignacion(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof PSeIntVisitor ) {
	        return visitor.visitAsignacion(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}



class CondicionalContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = PSeIntParser.RULE_condicional;
    }

	SI() {
	    return this.getToken(PSeIntParser.SI, 0);
	};

	PAR_IZQ() {
	    return this.getToken(PSeIntParser.PAR_IZQ, 0);
	};

	condicion() {
	    return this.getTypedRuleContext(CondicionContext,0);
	};

	PAR_DER() {
	    return this.getToken(PSeIntParser.PAR_DER, 0);
	};

	ENTONCES() {
	    return this.getToken(PSeIntParser.ENTONCES, 0);
	};

	FIN_SI() {
	    return this.getToken(PSeIntParser.FIN_SI, 0);
	};

	instruccion = function(i) {
	    if(i===undefined) {
	        i = null;
	    }
	    if(i===null) {
	        return this.getTypedRuleContexts(InstruccionContext);
	    } else {
	        return this.getTypedRuleContext(InstruccionContext,i);
	    }
	};

	SINO() {
	    return this.getToken(PSeIntParser.SINO, 0);
	};

	enterRule(listener) {
	    if(listener instanceof PSeIntListener ) {
	        listener.enterCondicional(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof PSeIntListener ) {
	        listener.exitCondicional(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof PSeIntVisitor ) {
	        return visitor.visitCondicional(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}



class Frase_controlContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = PSeIntParser.RULE_frase_control;
    }


	 
		copyFrom(ctx) {
			super.copyFrom(ctx);
		}

}


class ErrorHorarioContext extends Frase_controlContext {

    constructor(parser, ctx) {
        super(parser);
        super.copyFrom(ctx);
    }

	INTENTO_HORARIO() {
	    return this.getToken(PSeIntParser.INTENTO_HORARIO, 0);
	};

	enterRule(listener) {
	    if(listener instanceof PSeIntListener ) {
	        listener.enterErrorHorario(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof PSeIntListener ) {
	        listener.exitErrorHorario(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof PSeIntVisitor ) {
	        return visitor.visitErrorHorario(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}

PSeIntParser.ErrorHorarioContext = ErrorHorarioContext;

class ErrorLimiteContext extends Frase_controlContext {

    constructor(parser, ctx) {
        super(parser);
        super.copyFrom(ctx);
    }

	EXCEDE_LIMITES() {
	    return this.getToken(PSeIntParser.EXCEDE_LIMITES, 0);
	};

	enterRule(listener) {
	    if(listener instanceof PSeIntListener ) {
	        listener.enterErrorLimite(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof PSeIntListener ) {
	        listener.exitErrorLimite(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof PSeIntVisitor ) {
	        return visitor.visitErrorLimite(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}

PSeIntParser.ErrorLimiteContext = ErrorLimiteContext;

class ErrorInactivaContext extends Frase_controlContext {

    constructor(parser, ctx) {
        super(parser);
        super.copyFrom(ctx);
    }

	CUENTA_INACTIVA() {
	    return this.getToken(PSeIntParser.CUENTA_INACTIVA, 0);
	};

	enterRule(listener) {
	    if(listener instanceof PSeIntListener ) {
	        listener.enterErrorInactiva(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof PSeIntListener ) {
	        listener.exitErrorInactiva(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof PSeIntVisitor ) {
	        return visitor.visitErrorInactiva(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}

PSeIntParser.ErrorInactivaContext = ErrorInactivaContext;

class ErrorBloqueoContext extends Frase_controlContext {

    constructor(parser, ctx) {
        super(parser);
        super.copyFrom(ctx);
    }

	BLOQUEO_TARJETA() {
	    return this.getToken(PSeIntParser.BLOQUEO_TARJETA, 0);
	};

	enterRule(listener) {
	    if(listener instanceof PSeIntListener ) {
	        listener.enterErrorBloqueo(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof PSeIntListener ) {
	        listener.exitErrorBloqueo(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof PSeIntVisitor ) {
	        return visitor.visitErrorBloqueo(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}

PSeIntParser.ErrorBloqueoContext = ErrorBloqueoContext;

class CondicionContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = PSeIntParser.RULE_condicion;
    }


	 
		copyFrom(ctx) {
			super.copyFrom(ctx);
		}

}


class ExpLogicaContext extends CondicionContext {

    constructor(parser, ctx) {
        super(parser);
        super.copyFrom(ctx);
    }

	expresion_logica() {
	    return this.getTypedRuleContext(Expresion_logicaContext,0);
	};

	enterRule(listener) {
	    if(listener instanceof PSeIntListener ) {
	        listener.enterExpLogica(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof PSeIntListener ) {
	        listener.exitExpLogica(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof PSeIntVisitor ) {
	        return visitor.visitExpLogica(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}

PSeIntParser.ExpLogicaContext = ExpLogicaContext;

class Expresion_logicaContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = PSeIntParser.RULE_expresion_logica;
    }


	 
		copyFrom(ctx) {
			super.copyFrom(ctx);
		}

}


class SoloTerminoLogicoContext extends Expresion_logicaContext {

    constructor(parser, ctx) {
        super(parser);
        super.copyFrom(ctx);
    }

	termino_logico() {
	    return this.getTypedRuleContext(Termino_logicoContext,0);
	};

	enterRule(listener) {
	    if(listener instanceof PSeIntListener ) {
	        listener.enterSoloTerminoLogico(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof PSeIntListener ) {
	        listener.exitSoloTerminoLogico(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof PSeIntVisitor ) {
	        return visitor.visitSoloTerminoLogico(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}

PSeIntParser.SoloTerminoLogicoContext = SoloTerminoLogicoContext;

class ExpLogicaOContext extends Expresion_logicaContext {

    constructor(parser, ctx) {
        super(parser);
        super.copyFrom(ctx);
    }

	expresion_logica() {
	    return this.getTypedRuleContext(Expresion_logicaContext,0);
	};

	O() {
	    return this.getToken(PSeIntParser.O, 0);
	};

	termino_logico() {
	    return this.getTypedRuleContext(Termino_logicoContext,0);
	};

	enterRule(listener) {
	    if(listener instanceof PSeIntListener ) {
	        listener.enterExpLogicaO(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof PSeIntListener ) {
	        listener.exitExpLogicaO(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof PSeIntVisitor ) {
	        return visitor.visitExpLogicaO(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}

PSeIntParser.ExpLogicaOContext = ExpLogicaOContext;

class Termino_logicoContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = PSeIntParser.RULE_termino_logico;
    }


	 
		copyFrom(ctx) {
			super.copyFrom(ctx);
		}

}


class TerminoLogicaYContext extends Termino_logicoContext {

    constructor(parser, ctx) {
        super(parser);
        super.copyFrom(ctx);
    }

	termino_logico() {
	    return this.getTypedRuleContext(Termino_logicoContext,0);
	};

	Y() {
	    return this.getToken(PSeIntParser.Y, 0);
	};

	factor_logico() {
	    return this.getTypedRuleContext(Factor_logicoContext,0);
	};

	enterRule(listener) {
	    if(listener instanceof PSeIntListener ) {
	        listener.enterTerminoLogicaY(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof PSeIntListener ) {
	        listener.exitTerminoLogicaY(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof PSeIntVisitor ) {
	        return visitor.visitTerminoLogicaY(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}

PSeIntParser.TerminoLogicaYContext = TerminoLogicaYContext;

class SoloFactorLogicoContext extends Termino_logicoContext {

    constructor(parser, ctx) {
        super(parser);
        super.copyFrom(ctx);
    }

	factor_logico() {
	    return this.getTypedRuleContext(Factor_logicoContext,0);
	};

	enterRule(listener) {
	    if(listener instanceof PSeIntListener ) {
	        listener.enterSoloFactorLogico(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof PSeIntListener ) {
	        listener.exitSoloFactorLogico(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof PSeIntVisitor ) {
	        return visitor.visitSoloFactorLogico(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}

PSeIntParser.SoloFactorLogicoContext = SoloFactorLogicoContext;

class Factor_logicoContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = PSeIntParser.RULE_factor_logico;
    }


	 
		copyFrom(ctx) {
			super.copyFrom(ctx);
		}

}


class LogicaNegacionContext extends Factor_logicoContext {

    constructor(parser, ctx) {
        super(parser);
        super.copyFrom(ctx);
    }

	NO() {
	    return this.getToken(PSeIntParser.NO, 0);
	};

	factor_logico() {
	    return this.getTypedRuleContext(Factor_logicoContext,0);
	};

	enterRule(listener) {
	    if(listener instanceof PSeIntListener ) {
	        listener.enterLogicaNegacion(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof PSeIntListener ) {
	        listener.exitLogicaNegacion(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof PSeIntVisitor ) {
	        return visitor.visitLogicaNegacion(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}

PSeIntParser.LogicaNegacionContext = LogicaNegacionContext;

class LogicaComparacionContext extends Factor_logicoContext {

    constructor(parser, ctx) {
        super(parser);
        super.copyFrom(ctx);
    }

	comparacion() {
	    return this.getTypedRuleContext(ComparacionContext,0);
	};

	enterRule(listener) {
	    if(listener instanceof PSeIntListener ) {
	        listener.enterLogicaComparacion(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof PSeIntListener ) {
	        listener.exitLogicaComparacion(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof PSeIntVisitor ) {
	        return visitor.visitLogicaComparacion(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}

PSeIntParser.LogicaComparacionContext = LogicaComparacionContext;

class CondicionParentesisContext extends Factor_logicoContext {

    constructor(parser, ctx) {
        super(parser);
        super.copyFrom(ctx);
    }

	PAR_IZQ() {
	    return this.getToken(PSeIntParser.PAR_IZQ, 0);
	};

	condicion() {
	    return this.getTypedRuleContext(CondicionContext,0);
	};

	PAR_DER() {
	    return this.getToken(PSeIntParser.PAR_DER, 0);
	};

	enterRule(listener) {
	    if(listener instanceof PSeIntListener ) {
	        listener.enterCondicionParentesis(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof PSeIntListener ) {
	        listener.exitCondicionParentesis(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof PSeIntVisitor ) {
	        return visitor.visitCondicionParentesis(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}

PSeIntParser.CondicionParentesisContext = CondicionParentesisContext;

class ComparacionContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = PSeIntParser.RULE_comparacion;
        this.op = null;
    }

	expresion = function(i) {
	    if(i===undefined) {
	        i = null;
	    }
	    if(i===null) {
	        return this.getTypedRuleContexts(ExpresionContext);
	    } else {
	        return this.getTypedRuleContext(ExpresionContext,i);
	    }
	};

	IGUAL_IGUAL() {
	    return this.getToken(PSeIntParser.IGUAL_IGUAL, 0);
	};

	DISTINTO() {
	    return this.getToken(PSeIntParser.DISTINTO, 0);
	};

	MENOR() {
	    return this.getToken(PSeIntParser.MENOR, 0);
	};

	MAYOR() {
	    return this.getToken(PSeIntParser.MAYOR, 0);
	};

	enterRule(listener) {
	    if(listener instanceof PSeIntListener ) {
	        listener.enterComparacion(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof PSeIntListener ) {
	        listener.exitComparacion(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof PSeIntVisitor ) {
	        return visitor.visitComparacion(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}



class ExpresionContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = PSeIntParser.RULE_expresion;
    }


	 
		copyFrom(ctx) {
			super.copyFrom(ctx);
		}

}


class ArithAddSubContext extends ExpresionContext {

    constructor(parser, ctx) {
        super(parser);
        this.op = null;;
        super.copyFrom(ctx);
    }

	expresion = function(i) {
	    if(i===undefined) {
	        i = null;
	    }
	    if(i===null) {
	        return this.getTypedRuleContexts(ExpresionContext);
	    } else {
	        return this.getTypedRuleContext(ExpresionContext,i);
	    }
	};

	MAS() {
	    return this.getToken(PSeIntParser.MAS, 0);
	};

	MENOS() {
	    return this.getToken(PSeIntParser.MENOS, 0);
	};

	enterRule(listener) {
	    if(listener instanceof PSeIntListener ) {
	        listener.enterArithAddSub(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof PSeIntListener ) {
	        listener.exitArithAddSub(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof PSeIntVisitor ) {
	        return visitor.visitArithAddSub(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}

PSeIntParser.ArithAddSubContext = ArithAddSubContext;

class SoloTerminoArithContext extends ExpresionContext {

    constructor(parser, ctx) {
        super(parser);
        super.copyFrom(ctx);
    }

	termino() {
	    return this.getTypedRuleContext(TerminoContext,0);
	};

	enterRule(listener) {
	    if(listener instanceof PSeIntListener ) {
	        listener.enterSoloTerminoArith(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof PSeIntListener ) {
	        listener.exitSoloTerminoArith(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof PSeIntVisitor ) {
	        return visitor.visitSoloTerminoArith(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}

PSeIntParser.SoloTerminoArithContext = SoloTerminoArithContext;

class TerminoContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = PSeIntParser.RULE_termino;
    }


	 
		copyFrom(ctx) {
			super.copyFrom(ctx);
		}

}


class SoloFactorArithContext extends TerminoContext {

    constructor(parser, ctx) {
        super(parser);
        super.copyFrom(ctx);
    }

	factor() {
	    return this.getTypedRuleContext(FactorContext,0);
	};

	enterRule(listener) {
	    if(listener instanceof PSeIntListener ) {
	        listener.enterSoloFactorArith(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof PSeIntListener ) {
	        listener.exitSoloFactorArith(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof PSeIntVisitor ) {
	        return visitor.visitSoloFactorArith(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}

PSeIntParser.SoloFactorArithContext = SoloFactorArithContext;

class ArithMulDivContext extends TerminoContext {

    constructor(parser, ctx) {
        super(parser);
        this.op = null;;
        super.copyFrom(ctx);
    }

	termino = function(i) {
	    if(i===undefined) {
	        i = null;
	    }
	    if(i===null) {
	        return this.getTypedRuleContexts(TerminoContext);
	    } else {
	        return this.getTypedRuleContext(TerminoContext,i);
	    }
	};

	POR() {
	    return this.getToken(PSeIntParser.POR, 0);
	};

	DIVIDIDO() {
	    return this.getToken(PSeIntParser.DIVIDIDO, 0);
	};

	enterRule(listener) {
	    if(listener instanceof PSeIntListener ) {
	        listener.enterArithMulDiv(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof PSeIntListener ) {
	        listener.exitArithMulDiv(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof PSeIntVisitor ) {
	        return visitor.visitArithMulDiv(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}

PSeIntParser.ArithMulDivContext = ArithMulDivContext;

class FactorContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = PSeIntParser.RULE_factor;
    }


	 
		copyFrom(ctx) {
			super.copyFrom(ctx);
		}

}


class ValorNegativoContext extends FactorContext {

    constructor(parser, ctx) {
        super(parser);
        super.copyFrom(ctx);
    }

	MENOS() {
	    return this.getToken(PSeIntParser.MENOS, 0);
	};

	factor() {
	    return this.getTypedRuleContext(FactorContext,0);
	};

	enterRule(listener) {
	    if(listener instanceof PSeIntListener ) {
	        listener.enterValorNegativo(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof PSeIntListener ) {
	        listener.exitValorNegativo(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof PSeIntVisitor ) {
	        return visitor.visitValorNegativo(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}

PSeIntParser.ValorNegativoContext = ValorNegativoContext;

class ExpresionParentesisContext extends FactorContext {

    constructor(parser, ctx) {
        super(parser);
        super.copyFrom(ctx);
    }

	PAR_IZQ() {
	    return this.getToken(PSeIntParser.PAR_IZQ, 0);
	};

	expresion() {
	    return this.getTypedRuleContext(ExpresionContext,0);
	};

	PAR_DER() {
	    return this.getToken(PSeIntParser.PAR_DER, 0);
	};

	enterRule(listener) {
	    if(listener instanceof PSeIntListener ) {
	        listener.enterExpresionParentesis(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof PSeIntListener ) {
	        listener.exitExpresionParentesis(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof PSeIntVisitor ) {
	        return visitor.visitExpresionParentesis(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}

PSeIntParser.ExpresionParentesisContext = ExpresionParentesisContext;

class VariableContext extends FactorContext {

    constructor(parser, ctx) {
        super(parser);
        super.copyFrom(ctx);
    }

	ID() {
	    return this.getToken(PSeIntParser.ID, 0);
	};

	enterRule(listener) {
	    if(listener instanceof PSeIntListener ) {
	        listener.enterVariable(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof PSeIntListener ) {
	        listener.exitVariable(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof PSeIntVisitor ) {
	        return visitor.visitVariable(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}

PSeIntParser.VariableContext = VariableContext;

class ValorNumericoContext extends FactorContext {

    constructor(parser, ctx) {
        super(parser);
        super.copyFrom(ctx);
    }

	NUMERO() {
	    return this.getToken(PSeIntParser.NUMERO, 0);
	};

	enterRule(listener) {
	    if(listener instanceof PSeIntListener ) {
	        listener.enterValorNumerico(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof PSeIntListener ) {
	        listener.exitValorNumerico(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof PSeIntVisitor ) {
	        return visitor.visitValorNumerico(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}

PSeIntParser.ValorNumericoContext = ValorNumericoContext;

class ValorCadenaContext extends FactorContext {

    constructor(parser, ctx) {
        super(parser);
        super.copyFrom(ctx);
    }

	CADENA_LITERAL() {
	    return this.getToken(PSeIntParser.CADENA_LITERAL, 0);
	};

	enterRule(listener) {
	    if(listener instanceof PSeIntListener ) {
	        listener.enterValorCadena(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof PSeIntListener ) {
	        listener.exitValorCadena(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof PSeIntVisitor ) {
	        return visitor.visitValorCadena(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}

PSeIntParser.ValorCadenaContext = ValorCadenaContext;


PSeIntParser.ProgramaContext = ProgramaContext; 
PSeIntParser.DeclaracionesContext = DeclaracionesContext; 
PSeIntParser.DeclaracionContext = DeclaracionContext; 
PSeIntParser.TipoContext = TipoContext; 
PSeIntParser.InstruccionContext = InstruccionContext; 
PSeIntParser.AsignacionContext = AsignacionContext; 
PSeIntParser.CondicionalContext = CondicionalContext; 
PSeIntParser.Frase_controlContext = Frase_controlContext; 
PSeIntParser.CondicionContext = CondicionContext; 
PSeIntParser.Expresion_logicaContext = Expresion_logicaContext; 
PSeIntParser.Termino_logicoContext = Termino_logicoContext; 
PSeIntParser.Factor_logicoContext = Factor_logicoContext; 
PSeIntParser.ComparacionContext = ComparacionContext; 
PSeIntParser.ExpresionContext = ExpresionContext; 
PSeIntParser.TerminoContext = TerminoContext; 
PSeIntParser.FactorContext = FactorContext; 
