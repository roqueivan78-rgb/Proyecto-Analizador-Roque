// Generated from /Users/ivanroque010/Desktop/Analizador/Pseint-antlr/PSeint.g4 by ANTLR 4.13.1
// jshint ignore: start
import antlr4 from 'antlr4';
import PSeintListener from './PSeintListener.js';
import PSeintVisitor from './PSeintVisitor.js';

const serializedATN = [4,1,42,177,2,0,7,0,2,1,7,1,2,2,7,2,2,3,7,3,2,4,7,
4,2,5,7,5,2,6,7,6,2,7,7,7,2,8,7,8,2,9,7,9,2,10,7,10,2,11,7,11,2,12,7,12,
2,13,7,13,2,14,7,14,2,15,7,15,2,16,7,16,1,0,1,0,1,0,3,0,38,8,0,1,0,1,0,5,
0,42,8,0,10,0,12,0,45,9,0,1,0,1,0,1,0,1,0,1,1,1,1,4,1,53,8,1,11,1,12,1,54,
1,2,1,2,1,2,1,2,5,2,61,8,2,10,2,12,2,64,9,2,1,2,1,2,1,3,1,3,1,4,1,4,1,4,
1,4,1,4,1,4,3,4,76,8,4,1,5,1,5,1,5,1,5,1,5,1,6,1,6,1,6,1,6,1,6,1,6,5,6,89,
8,6,10,6,12,6,92,9,6,1,6,1,6,5,6,96,8,6,10,6,12,6,99,9,6,3,6,101,8,6,1,6,
1,6,1,7,1,7,1,7,1,7,1,7,1,7,1,8,1,8,1,8,1,8,3,8,115,8,8,1,9,1,9,1,10,1,10,
1,10,5,10,122,8,10,10,10,12,10,125,9,10,1,11,1,11,1,11,5,11,130,8,11,10,
11,12,11,133,9,11,1,12,1,12,1,12,3,12,138,8,12,1,13,1,13,1,13,1,13,1,14,
1,14,1,14,1,14,1,14,1,14,5,14,150,8,14,10,14,12,14,153,9,14,1,15,1,15,1,
15,1,15,1,15,1,15,5,15,161,8,15,10,15,12,15,164,9,15,1,16,1,16,1,16,1,16,
1,16,1,16,1,16,1,16,1,16,3,16,175,8,16,1,16,0,2,28,30,17,0,2,4,6,8,10,12,
14,16,18,20,22,24,26,28,30,32,0,4,1,0,6,9,1,0,33,38,1,0,25,26,1,0,27,28,
182,0,34,1,0,0,0,2,50,1,0,0,0,4,56,1,0,0,0,6,67,1,0,0,0,8,75,1,0,0,0,10,
77,1,0,0,0,12,82,1,0,0,0,14,104,1,0,0,0,16,114,1,0,0,0,18,116,1,0,0,0,20,
118,1,0,0,0,22,126,1,0,0,0,24,137,1,0,0,0,26,139,1,0,0,0,28,143,1,0,0,0,
30,154,1,0,0,0,32,174,1,0,0,0,34,35,5,1,0,0,35,37,5,39,0,0,36,38,3,2,1,0,
37,36,1,0,0,0,37,38,1,0,0,0,38,39,1,0,0,0,39,43,5,2,0,0,40,42,3,8,4,0,41,
40,1,0,0,0,42,45,1,0,0,0,43,41,1,0,0,0,43,44,1,0,0,0,44,46,1,0,0,0,45,43,
1,0,0,0,46,47,5,3,0,0,47,48,5,4,0,0,48,49,5,0,0,1,49,1,1,0,0,0,50,52,5,5,
0,0,51,53,3,4,2,0,52,51,1,0,0,0,53,54,1,0,0,0,54,52,1,0,0,0,54,55,1,0,0,
0,55,3,1,0,0,0,56,57,3,6,3,0,57,62,5,39,0,0,58,59,5,30,0,0,59,61,5,39,0,
0,60,58,1,0,0,0,61,64,1,0,0,0,62,60,1,0,0,0,62,63,1,0,0,0,63,65,1,0,0,0,
64,62,1,0,0,0,65,66,5,29,0,0,66,5,1,0,0,0,67,68,7,0,0,0,68,7,1,0,0,0,69,
76,3,10,5,0,70,76,3,12,6,0,71,72,3,16,8,0,72,73,5,29,0,0,73,76,1,0,0,0,74,
76,3,14,7,0,75,69,1,0,0,0,75,70,1,0,0,0,75,71,1,0,0,0,75,74,1,0,0,0,76,9,
1,0,0,0,77,78,5,39,0,0,78,79,5,24,0,0,79,80,3,28,14,0,80,81,5,29,0,0,81,
11,1,0,0,0,82,83,5,10,0,0,83,84,5,31,0,0,84,85,3,18,9,0,85,86,5,32,0,0,86,
90,5,11,0,0,87,89,3,8,4,0,88,87,1,0,0,0,89,92,1,0,0,0,90,88,1,0,0,0,90,91,
1,0,0,0,91,100,1,0,0,0,92,90,1,0,0,0,93,97,5,12,0,0,94,96,3,8,4,0,95,94,
1,0,0,0,96,99,1,0,0,0,97,95,1,0,0,0,97,98,1,0,0,0,98,101,1,0,0,0,99,97,1,
0,0,0,100,93,1,0,0,0,100,101,1,0,0,0,101,102,1,0,0,0,102,103,5,13,0,0,103,
13,1,0,0,0,104,105,5,14,0,0,105,106,5,31,0,0,106,107,3,28,14,0,107,108,5,
32,0,0,108,109,5,29,0,0,109,15,1,0,0,0,110,115,5,20,0,0,111,115,5,21,0,0,
112,115,5,22,0,0,113,115,5,23,0,0,114,110,1,0,0,0,114,111,1,0,0,0,114,112,
1,0,0,0,114,113,1,0,0,0,115,17,1,0,0,0,116,117,3,20,10,0,117,19,1,0,0,0,
118,123,3,22,11,0,119,120,5,15,0,0,120,122,3,22,11,0,121,119,1,0,0,0,122,
125,1,0,0,0,123,121,1,0,0,0,123,124,1,0,0,0,124,21,1,0,0,0,125,123,1,0,0,
0,126,131,3,24,12,0,127,128,5,16,0,0,128,130,3,24,12,0,129,127,1,0,0,0,130,
133,1,0,0,0,131,129,1,0,0,0,131,132,1,0,0,0,132,23,1,0,0,0,133,131,1,0,0,
0,134,135,5,17,0,0,135,138,3,24,12,0,136,138,3,26,13,0,137,134,1,0,0,0,137,
136,1,0,0,0,138,25,1,0,0,0,139,140,3,28,14,0,140,141,7,1,0,0,141,142,3,28,
14,0,142,27,1,0,0,0,143,144,6,14,-1,0,144,145,3,30,15,0,145,151,1,0,0,0,
146,147,10,2,0,0,147,148,7,2,0,0,148,150,3,30,15,0,149,146,1,0,0,0,150,153,
1,0,0,0,151,149,1,0,0,0,151,152,1,0,0,0,152,29,1,0,0,0,153,151,1,0,0,0,154,
155,6,15,-1,0,155,156,3,32,16,0,156,162,1,0,0,0,157,158,10,2,0,0,158,159,
7,3,0,0,159,161,3,32,16,0,160,157,1,0,0,0,161,164,1,0,0,0,162,160,1,0,0,
0,162,163,1,0,0,0,163,31,1,0,0,0,164,162,1,0,0,0,165,175,5,39,0,0,166,175,
5,40,0,0,167,175,5,41,0,0,168,175,5,18,0,0,169,175,5,19,0,0,170,171,5,31,
0,0,171,172,3,28,14,0,172,173,5,32,0,0,173,175,1,0,0,0,174,165,1,0,0,0,174,
166,1,0,0,0,174,167,1,0,0,0,174,168,1,0,0,0,174,169,1,0,0,0,174,170,1,0,
0,0,175,33,1,0,0,0,15,37,43,54,62,75,90,97,100,114,123,131,137,151,162,174];


const atn = new antlr4.atn.ATNDeserializer().deserialize(serializedATN);

const decisionsToDFA = atn.decisionToState.map( (ds, index) => new antlr4.dfa.DFA(ds, index) );

const sharedContextCache = new antlr4.atn.PredictionContextCache();

export default class PSeintParser extends antlr4.Parser {

    static grammarFileName = "PSeint.g4";
    static literalNames = [ null, "'Programa'", "'Inicio'", "'Fin'", "'FinPrograma'", 
                            "'Variables'", "'Entero'", "'Real'", "'Cadena'", 
                            "'Booleano'", "'Si'", "'Entonces'", "'Sino'", 
                            "'FinSi'", null, "'O'", "'Y'", "'No'", "'Verdadero'", 
                            "'Falso'", "'Intento Fuera De Horario'", "'Bloqueo De Tarjeta'", 
                            "'Excede Limite De Intentos'", "'Cuenta Inactiva'", 
                            "'='", "'+'", "'-'", "'*'", "'/'", "';'", "','", 
                            "'('", "')'", "'=='", "'!='", "'<'", "'<='", 
                            "'>'", "'>='" ];
    static symbolicNames = [ null, "PROGRAMA", "INICIO", "FIN", "FIN_PROGRAMA", 
                             "VARIABLES", "ENTERO", "REAL", "CADENA", "BOOLEANO", 
                             "SI", "ENTONCES", "SINO", "FIN_SI", "MOSTRAR", 
                             "O", "Y", "NO", "TRUE", "FALSE", "INTENTO_HORARIO", 
                             "BLOQUEO_TARJETA", "EXCEDE_LIMITES", "CUENTA_INACTIVA", 
                             "IGUAL", "MAS", "MENOS", "MULT", "DIV", "PUNTO_COMA", 
                             "COMA", "PAR_IZQ", "PAR_DER", "IGUAL_QUE", 
                             "DISTINTO_QUE", "MENOR_QUE", "MENOR_IGUAL", 
                             "MAYOR_QUE", "MAYOR_IGUAL", "ID", "NUMERO", 
                             "TEXTO", "WS" ];
    static ruleNames = [ "programa", "declaraciones", "declaracion", "tipo", 
                         "instruccion", "asignacion", "condicional", "accion_salida", 
                         "frase_control", "condicion", "expresion_logica", 
                         "termino_logica", "factor_logica", "expresion_relacional", 
                         "expresion", "termino", "factor" ];

    constructor(input) {
        super(input);
        this._interp = new antlr4.atn.ParserATNSimulator(this, atn, decisionsToDFA, sharedContextCache);
        this.ruleNames = PSeintParser.ruleNames;
        this.literalNames = PSeintParser.literalNames;
        this.symbolicNames = PSeintParser.symbolicNames;
    }

    sempred(localctx, ruleIndex, predIndex) {
    	switch(ruleIndex) {
    	case 14:
    	    		return this.expresion_sempred(localctx, predIndex);
    	case 15:
    	    		return this.termino_sempred(localctx, predIndex);
        default:
            throw "No predicate with index:" + ruleIndex;
       }
    }

    expresion_sempred(localctx, predIndex) {
    	switch(predIndex) {
    		case 0:
    			return this.precpred(this._ctx, 2);
    		default:
    			throw "No predicate with index:" + predIndex;
    	}
    };

    termino_sempred(localctx, predIndex) {
    	switch(predIndex) {
    		case 1:
    			return this.precpred(this._ctx, 2);
    		default:
    			throw "No predicate with index:" + predIndex;
    	}
    };




	programa() {
	    let localctx = new ProgramaContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 0, PSeintParser.RULE_programa);
	    var _la = 0;
	    try {
	        this.enterOuterAlt(localctx, 1);
	        this.state = 34;
	        this.match(PSeintParser.PROGRAMA);
	        this.state = 35;
	        this.match(PSeintParser.ID);
	        this.state = 37;
	        this._errHandler.sync(this);
	        _la = this._input.LA(1);
	        if(_la===5) {
	            this.state = 36;
	            this.declaraciones();
	        }

	        this.state = 39;
	        this.match(PSeintParser.INICIO);
	        this.state = 43;
	        this._errHandler.sync(this);
	        _la = this._input.LA(1);
	        while(((((_la - 10)) & ~0x1f) === 0 && ((1 << (_la - 10)) & 536886289) !== 0)) {
	            this.state = 40;
	            this.instruccion();
	            this.state = 45;
	            this._errHandler.sync(this);
	            _la = this._input.LA(1);
	        }
	        this.state = 46;
	        this.match(PSeintParser.FIN);
	        this.state = 47;
	        this.match(PSeintParser.FIN_PROGRAMA);
	        this.state = 48;
	        this.match(PSeintParser.EOF);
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
	    this.enterRule(localctx, 2, PSeintParser.RULE_declaraciones);
	    var _la = 0;
	    try {
	        this.enterOuterAlt(localctx, 1);
	        this.state = 50;
	        this.match(PSeintParser.VARIABLES);
	        this.state = 52; 
	        this._errHandler.sync(this);
	        _la = this._input.LA(1);
	        do {
	            this.state = 51;
	            this.declaracion();
	            this.state = 54; 
	            this._errHandler.sync(this);
	            _la = this._input.LA(1);
	        } while((((_la) & ~0x1f) === 0 && ((1 << _la) & 960) !== 0));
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
	    this.enterRule(localctx, 4, PSeintParser.RULE_declaracion);
	    var _la = 0;
	    try {
	        this.enterOuterAlt(localctx, 1);
	        this.state = 56;
	        this.tipo();
	        this.state = 57;
	        this.match(PSeintParser.ID);
	        this.state = 62;
	        this._errHandler.sync(this);
	        _la = this._input.LA(1);
	        while(_la===30) {
	            this.state = 58;
	            this.match(PSeintParser.COMA);
	            this.state = 59;
	            this.match(PSeintParser.ID);
	            this.state = 64;
	            this._errHandler.sync(this);
	            _la = this._input.LA(1);
	        }
	        this.state = 65;
	        this.match(PSeintParser.PUNTO_COMA);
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
	    this.enterRule(localctx, 6, PSeintParser.RULE_tipo);
	    var _la = 0;
	    try {
	        this.enterOuterAlt(localctx, 1);
	        this.state = 67;
	        _la = this._input.LA(1);
	        if(!((((_la) & ~0x1f) === 0 && ((1 << _la) & 960) !== 0))) {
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
	    this.enterRule(localctx, 8, PSeintParser.RULE_instruccion);
	    try {
	        this.state = 75;
	        this._errHandler.sync(this);
	        switch(this._input.LA(1)) {
	        case 39:
	            localctx = new InstAsignacionContext(this, localctx);
	            this.enterOuterAlt(localctx, 1);
	            this.state = 69;
	            this.asignacion();
	            break;
	        case 10:
	            localctx = new InstCondicionalContext(this, localctx);
	            this.enterOuterAlt(localctx, 2);
	            this.state = 70;
	            this.condicional();
	            break;
	        case 20:
	        case 21:
	        case 22:
	        case 23:
	            localctx = new InstFraseControlContext(this, localctx);
	            this.enterOuterAlt(localctx, 3);
	            this.state = 71;
	            this.frase_control();
	            this.state = 72;
	            this.match(PSeintParser.PUNTO_COMA);
	            break;
	        case 14:
	            localctx = new InstSalidaContext(this, localctx);
	            this.enterOuterAlt(localctx, 4);
	            this.state = 74;
	            this.accion_salida();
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
	    this.enterRule(localctx, 10, PSeintParser.RULE_asignacion);
	    try {
	        this.enterOuterAlt(localctx, 1);
	        this.state = 77;
	        this.match(PSeintParser.ID);
	        this.state = 78;
	        this.match(PSeintParser.IGUAL);
	        this.state = 79;
	        this.expresion(0);
	        this.state = 80;
	        this.match(PSeintParser.PUNTO_COMA);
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
	    this.enterRule(localctx, 12, PSeintParser.RULE_condicional);
	    var _la = 0;
	    try {
	        this.enterOuterAlt(localctx, 1);
	        this.state = 82;
	        this.match(PSeintParser.SI);
	        this.state = 83;
	        this.match(PSeintParser.PAR_IZQ);
	        this.state = 84;
	        this.condicion();
	        this.state = 85;
	        this.match(PSeintParser.PAR_DER);
	        this.state = 86;
	        this.match(PSeintParser.ENTONCES);
	        this.state = 90;
	        this._errHandler.sync(this);
	        _la = this._input.LA(1);
	        while(((((_la - 10)) & ~0x1f) === 0 && ((1 << (_la - 10)) & 536886289) !== 0)) {
	            this.state = 87;
	            this.instruccion();
	            this.state = 92;
	            this._errHandler.sync(this);
	            _la = this._input.LA(1);
	        }
	        this.state = 100;
	        this._errHandler.sync(this);
	        _la = this._input.LA(1);
	        if(_la===12) {
	            this.state = 93;
	            this.match(PSeintParser.SINO);
	            this.state = 97;
	            this._errHandler.sync(this);
	            _la = this._input.LA(1);
	            while(((((_la - 10)) & ~0x1f) === 0 && ((1 << (_la - 10)) & 536886289) !== 0)) {
	                this.state = 94;
	                this.instruccion();
	                this.state = 99;
	                this._errHandler.sync(this);
	                _la = this._input.LA(1);
	            }
	        }

	        this.state = 102;
	        this.match(PSeintParser.FIN_SI);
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



	accion_salida() {
	    let localctx = new Accion_salidaContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 14, PSeintParser.RULE_accion_salida);
	    try {
	        this.enterOuterAlt(localctx, 1);
	        this.state = 104;
	        this.match(PSeintParser.MOSTRAR);
	        this.state = 105;
	        this.match(PSeintParser.PAR_IZQ);
	        this.state = 106;
	        this.expresion(0);
	        this.state = 107;
	        this.match(PSeintParser.PAR_DER);
	        this.state = 108;
	        this.match(PSeintParser.PUNTO_COMA);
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
	    this.enterRule(localctx, 16, PSeintParser.RULE_frase_control);
	    try {
	        this.state = 114;
	        this._errHandler.sync(this);
	        switch(this._input.LA(1)) {
	        case 20:
	            localctx = new ErrorHorarioContext(this, localctx);
	            this.enterOuterAlt(localctx, 1);
	            this.state = 110;
	            this.match(PSeintParser.INTENTO_HORARIO);
	            break;
	        case 21:
	            localctx = new ErrorBloqueoContext(this, localctx);
	            this.enterOuterAlt(localctx, 2);
	            this.state = 111;
	            this.match(PSeintParser.BLOQUEO_TARJETA);
	            break;
	        case 22:
	            localctx = new ErrorLimiteContext(this, localctx);
	            this.enterOuterAlt(localctx, 3);
	            this.state = 112;
	            this.match(PSeintParser.EXCEDE_LIMITES);
	            break;
	        case 23:
	            localctx = new ErrorInactivaContext(this, localctx);
	            this.enterOuterAlt(localctx, 4);
	            this.state = 113;
	            this.match(PSeintParser.CUENTA_INACTIVA);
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
	    this.enterRule(localctx, 18, PSeintParser.RULE_condicion);
	    try {
	        this.enterOuterAlt(localctx, 1);
	        this.state = 116;
	        this.expresion_logica();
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



	expresion_logica() {
	    let localctx = new Expresion_logicaContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 20, PSeintParser.RULE_expresion_logica);
	    var _la = 0;
	    try {
	        this.enterOuterAlt(localctx, 1);
	        this.state = 118;
	        this.termino_logica();
	        this.state = 123;
	        this._errHandler.sync(this);
	        _la = this._input.LA(1);
	        while(_la===15) {
	            this.state = 119;
	            this.match(PSeintParser.O);
	            this.state = 120;
	            this.termino_logica();
	            this.state = 125;
	            this._errHandler.sync(this);
	            _la = this._input.LA(1);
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



	termino_logica() {
	    let localctx = new Termino_logicaContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 22, PSeintParser.RULE_termino_logica);
	    var _la = 0;
	    try {
	        this.enterOuterAlt(localctx, 1);
	        this.state = 126;
	        this.factor_logica();
	        this.state = 131;
	        this._errHandler.sync(this);
	        _la = this._input.LA(1);
	        while(_la===16) {
	            this.state = 127;
	            this.match(PSeintParser.Y);
	            this.state = 128;
	            this.factor_logica();
	            this.state = 133;
	            this._errHandler.sync(this);
	            _la = this._input.LA(1);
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



	factor_logica() {
	    let localctx = new Factor_logicaContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 24, PSeintParser.RULE_factor_logica);
	    try {
	        this.state = 137;
	        this._errHandler.sync(this);
	        switch(this._input.LA(1)) {
	        case 17:
	            this.enterOuterAlt(localctx, 1);
	            this.state = 134;
	            this.match(PSeintParser.NO);
	            this.state = 135;
	            this.factor_logica();
	            break;
	        case 18:
	        case 19:
	        case 31:
	        case 39:
	        case 40:
	        case 41:
	            this.enterOuterAlt(localctx, 2);
	            this.state = 136;
	            this.expresion_relacional();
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



	expresion_relacional() {
	    let localctx = new Expresion_relacionalContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 26, PSeintParser.RULE_expresion_relacional);
	    var _la = 0;
	    try {
	        this.enterOuterAlt(localctx, 1);
	        this.state = 139;
	        this.expresion(0);
	        this.state = 140;
	        _la = this._input.LA(1);
	        if(!(((((_la - 33)) & ~0x1f) === 0 && ((1 << (_la - 33)) & 63) !== 0))) {
	        this._errHandler.recoverInline(this);
	        }
	        else {
	        	this._errHandler.reportMatch(this);
	            this.consume();
	        }
	        this.state = 141;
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
	    const _startState = 28;
	    this.enterRecursionRule(localctx, 28, PSeintParser.RULE_expresion, _p);
	    var _la = 0;
	    try {
	        this.enterOuterAlt(localctx, 1);
	        this.state = 144;
	        this.termino(0);
	        this._ctx.stop = this._input.LT(-1);
	        this.state = 151;
	        this._errHandler.sync(this);
	        var _alt = this._interp.adaptivePredict(this._input,12,this._ctx)
	        while(_alt!=2 && _alt!=antlr4.atn.ATN.INVALID_ALT_NUMBER) {
	            if(_alt===1) {
	                if(this._parseListeners!==null) {
	                    this.triggerExitRuleEvent();
	                }
	                _prevctx = localctx;
	                localctx = new ExpresionContext(this, _parentctx, _parentState);
	                this.pushNewRecursionContext(localctx, _startState, PSeintParser.RULE_expresion);
	                this.state = 146;
	                if (!( this.precpred(this._ctx, 2))) {
	                    throw new antlr4.error.FailedPredicateException(this, "this.precpred(this._ctx, 2)");
	                }
	                this.state = 147;
	                _la = this._input.LA(1);
	                if(!(_la===25 || _la===26)) {
	                this._errHandler.recoverInline(this);
	                }
	                else {
	                	this._errHandler.reportMatch(this);
	                    this.consume();
	                }
	                this.state = 148;
	                this.termino(0); 
	            }
	            this.state = 153;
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
	    const _startState = 30;
	    this.enterRecursionRule(localctx, 30, PSeintParser.RULE_termino, _p);
	    var _la = 0;
	    try {
	        this.enterOuterAlt(localctx, 1);
	        this.state = 155;
	        this.factor();
	        this._ctx.stop = this._input.LT(-1);
	        this.state = 162;
	        this._errHandler.sync(this);
	        var _alt = this._interp.adaptivePredict(this._input,13,this._ctx)
	        while(_alt!=2 && _alt!=antlr4.atn.ATN.INVALID_ALT_NUMBER) {
	            if(_alt===1) {
	                if(this._parseListeners!==null) {
	                    this.triggerExitRuleEvent();
	                }
	                _prevctx = localctx;
	                localctx = new TerminoContext(this, _parentctx, _parentState);
	                this.pushNewRecursionContext(localctx, _startState, PSeintParser.RULE_termino);
	                this.state = 157;
	                if (!( this.precpred(this._ctx, 2))) {
	                    throw new antlr4.error.FailedPredicateException(this, "this.precpred(this._ctx, 2)");
	                }
	                this.state = 158;
	                _la = this._input.LA(1);
	                if(!(_la===27 || _la===28)) {
	                this._errHandler.recoverInline(this);
	                }
	                else {
	                	this._errHandler.reportMatch(this);
	                    this.consume();
	                }
	                this.state = 159;
	                this.factor(); 
	            }
	            this.state = 164;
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
	    this.enterRule(localctx, 32, PSeintParser.RULE_factor);
	    try {
	        this.state = 174;
	        this._errHandler.sync(this);
	        switch(this._input.LA(1)) {
	        case 39:
	            this.enterOuterAlt(localctx, 1);
	            this.state = 165;
	            this.match(PSeintParser.ID);
	            break;
	        case 40:
	            this.enterOuterAlt(localctx, 2);
	            this.state = 166;
	            this.match(PSeintParser.NUMERO);
	            break;
	        case 41:
	            this.enterOuterAlt(localctx, 3);
	            this.state = 167;
	            this.match(PSeintParser.TEXTO);
	            break;
	        case 18:
	            this.enterOuterAlt(localctx, 4);
	            this.state = 168;
	            this.match(PSeintParser.TRUE);
	            break;
	        case 19:
	            this.enterOuterAlt(localctx, 5);
	            this.state = 169;
	            this.match(PSeintParser.FALSE);
	            break;
	        case 31:
	            this.enterOuterAlt(localctx, 6);
	            this.state = 170;
	            this.match(PSeintParser.PAR_IZQ);
	            this.state = 171;
	            this.expresion(0);
	            this.state = 172;
	            this.match(PSeintParser.PAR_DER);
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

PSeintParser.EOF = antlr4.Token.EOF;
PSeintParser.PROGRAMA = 1;
PSeintParser.INICIO = 2;
PSeintParser.FIN = 3;
PSeintParser.FIN_PROGRAMA = 4;
PSeintParser.VARIABLES = 5;
PSeintParser.ENTERO = 6;
PSeintParser.REAL = 7;
PSeintParser.CADENA = 8;
PSeintParser.BOOLEANO = 9;
PSeintParser.SI = 10;
PSeintParser.ENTONCES = 11;
PSeintParser.SINO = 12;
PSeintParser.FIN_SI = 13;
PSeintParser.MOSTRAR = 14;
PSeintParser.O = 15;
PSeintParser.Y = 16;
PSeintParser.NO = 17;
PSeintParser.TRUE = 18;
PSeintParser.FALSE = 19;
PSeintParser.INTENTO_HORARIO = 20;
PSeintParser.BLOQUEO_TARJETA = 21;
PSeintParser.EXCEDE_LIMITES = 22;
PSeintParser.CUENTA_INACTIVA = 23;
PSeintParser.IGUAL = 24;
PSeintParser.MAS = 25;
PSeintParser.MENOS = 26;
PSeintParser.MULT = 27;
PSeintParser.DIV = 28;
PSeintParser.PUNTO_COMA = 29;
PSeintParser.COMA = 30;
PSeintParser.PAR_IZQ = 31;
PSeintParser.PAR_DER = 32;
PSeintParser.IGUAL_QUE = 33;
PSeintParser.DISTINTO_QUE = 34;
PSeintParser.MENOR_QUE = 35;
PSeintParser.MENOR_IGUAL = 36;
PSeintParser.MAYOR_QUE = 37;
PSeintParser.MAYOR_IGUAL = 38;
PSeintParser.ID = 39;
PSeintParser.NUMERO = 40;
PSeintParser.TEXTO = 41;
PSeintParser.WS = 42;

PSeintParser.RULE_programa = 0;
PSeintParser.RULE_declaraciones = 1;
PSeintParser.RULE_declaracion = 2;
PSeintParser.RULE_tipo = 3;
PSeintParser.RULE_instruccion = 4;
PSeintParser.RULE_asignacion = 5;
PSeintParser.RULE_condicional = 6;
PSeintParser.RULE_accion_salida = 7;
PSeintParser.RULE_frase_control = 8;
PSeintParser.RULE_condicion = 9;
PSeintParser.RULE_expresion_logica = 10;
PSeintParser.RULE_termino_logica = 11;
PSeintParser.RULE_factor_logica = 12;
PSeintParser.RULE_expresion_relacional = 13;
PSeintParser.RULE_expresion = 14;
PSeintParser.RULE_termino = 15;
PSeintParser.RULE_factor = 16;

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
        this.ruleIndex = PSeintParser.RULE_programa;
    }

	PROGRAMA() {
	    return this.getToken(PSeintParser.PROGRAMA, 0);
	};

	ID() {
	    return this.getToken(PSeintParser.ID, 0);
	};

	INICIO() {
	    return this.getToken(PSeintParser.INICIO, 0);
	};

	FIN() {
	    return this.getToken(PSeintParser.FIN, 0);
	};

	FIN_PROGRAMA() {
	    return this.getToken(PSeintParser.FIN_PROGRAMA, 0);
	};

	EOF() {
	    return this.getToken(PSeintParser.EOF, 0);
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
	    if(listener instanceof PSeintListener ) {
	        listener.enterPrograma(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof PSeintListener ) {
	        listener.exitPrograma(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof PSeintVisitor ) {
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
        this.ruleIndex = PSeintParser.RULE_declaraciones;
    }

	VARIABLES() {
	    return this.getToken(PSeintParser.VARIABLES, 0);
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
	    if(listener instanceof PSeintListener ) {
	        listener.enterDeclaraciones(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof PSeintListener ) {
	        listener.exitDeclaraciones(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof PSeintVisitor ) {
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
        this.ruleIndex = PSeintParser.RULE_declaracion;
    }

	tipo() {
	    return this.getTypedRuleContext(TipoContext,0);
	};

	ID = function(i) {
		if(i===undefined) {
			i = null;
		}
	    if(i===null) {
	        return this.getTokens(PSeintParser.ID);
	    } else {
	        return this.getToken(PSeintParser.ID, i);
	    }
	};


	PUNTO_COMA() {
	    return this.getToken(PSeintParser.PUNTO_COMA, 0);
	};

	COMA = function(i) {
		if(i===undefined) {
			i = null;
		}
	    if(i===null) {
	        return this.getTokens(PSeintParser.COMA);
	    } else {
	        return this.getToken(PSeintParser.COMA, i);
	    }
	};


	enterRule(listener) {
	    if(listener instanceof PSeintListener ) {
	        listener.enterDeclaracion(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof PSeintListener ) {
	        listener.exitDeclaracion(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof PSeintVisitor ) {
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
        this.ruleIndex = PSeintParser.RULE_tipo;
    }

	ENTERO() {
	    return this.getToken(PSeintParser.ENTERO, 0);
	};

	REAL() {
	    return this.getToken(PSeintParser.REAL, 0);
	};

	CADENA() {
	    return this.getToken(PSeintParser.CADENA, 0);
	};

	BOOLEANO() {
	    return this.getToken(PSeintParser.BOOLEANO, 0);
	};

	enterRule(listener) {
	    if(listener instanceof PSeintListener ) {
	        listener.enterTipo(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof PSeintListener ) {
	        listener.exitTipo(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof PSeintVisitor ) {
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
        this.ruleIndex = PSeintParser.RULE_instruccion;
    }


	 
		copyFrom(ctx) {
			super.copyFrom(ctx);
		}

}


class InstSalidaContext extends InstruccionContext {

    constructor(parser, ctx) {
        super(parser);
        super.copyFrom(ctx);
    }

	accion_salida() {
	    return this.getTypedRuleContext(Accion_salidaContext,0);
	};

	enterRule(listener) {
	    if(listener instanceof PSeintListener ) {
	        listener.enterInstSalida(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof PSeintListener ) {
	        listener.exitInstSalida(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof PSeintVisitor ) {
	        return visitor.visitInstSalida(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}

PSeintParser.InstSalidaContext = InstSalidaContext;

class InstCondicionalContext extends InstruccionContext {

    constructor(parser, ctx) {
        super(parser);
        super.copyFrom(ctx);
    }

	condicional() {
	    return this.getTypedRuleContext(CondicionalContext,0);
	};

	enterRule(listener) {
	    if(listener instanceof PSeintListener ) {
	        listener.enterInstCondicional(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof PSeintListener ) {
	        listener.exitInstCondicional(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof PSeintVisitor ) {
	        return visitor.visitInstCondicional(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}

PSeintParser.InstCondicionalContext = InstCondicionalContext;

class InstAsignacionContext extends InstruccionContext {

    constructor(parser, ctx) {
        super(parser);
        super.copyFrom(ctx);
    }

	asignacion() {
	    return this.getTypedRuleContext(AsignacionContext,0);
	};

	enterRule(listener) {
	    if(listener instanceof PSeintListener ) {
	        listener.enterInstAsignacion(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof PSeintListener ) {
	        listener.exitInstAsignacion(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof PSeintVisitor ) {
	        return visitor.visitInstAsignacion(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}

PSeintParser.InstAsignacionContext = InstAsignacionContext;

class InstFraseControlContext extends InstruccionContext {

    constructor(parser, ctx) {
        super(parser);
        super.copyFrom(ctx);
    }

	frase_control() {
	    return this.getTypedRuleContext(Frase_controlContext,0);
	};

	PUNTO_COMA() {
	    return this.getToken(PSeintParser.PUNTO_COMA, 0);
	};

	enterRule(listener) {
	    if(listener instanceof PSeintListener ) {
	        listener.enterInstFraseControl(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof PSeintListener ) {
	        listener.exitInstFraseControl(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof PSeintVisitor ) {
	        return visitor.visitInstFraseControl(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}

PSeintParser.InstFraseControlContext = InstFraseControlContext;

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
        this.ruleIndex = PSeintParser.RULE_asignacion;
    }

	ID() {
	    return this.getToken(PSeintParser.ID, 0);
	};

	IGUAL() {
	    return this.getToken(PSeintParser.IGUAL, 0);
	};

	expresion() {
	    return this.getTypedRuleContext(ExpresionContext,0);
	};

	PUNTO_COMA() {
	    return this.getToken(PSeintParser.PUNTO_COMA, 0);
	};

	enterRule(listener) {
	    if(listener instanceof PSeintListener ) {
	        listener.enterAsignacion(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof PSeintListener ) {
	        listener.exitAsignacion(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof PSeintVisitor ) {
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
        this.ruleIndex = PSeintParser.RULE_condicional;
    }

	SI() {
	    return this.getToken(PSeintParser.SI, 0);
	};

	PAR_IZQ() {
	    return this.getToken(PSeintParser.PAR_IZQ, 0);
	};

	condicion() {
	    return this.getTypedRuleContext(CondicionContext,0);
	};

	PAR_DER() {
	    return this.getToken(PSeintParser.PAR_DER, 0);
	};

	ENTONCES() {
	    return this.getToken(PSeintParser.ENTONCES, 0);
	};

	FIN_SI() {
	    return this.getToken(PSeintParser.FIN_SI, 0);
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
	    return this.getToken(PSeintParser.SINO, 0);
	};

	enterRule(listener) {
	    if(listener instanceof PSeintListener ) {
	        listener.enterCondicional(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof PSeintListener ) {
	        listener.exitCondicional(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof PSeintVisitor ) {
	        return visitor.visitCondicional(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}



class Accion_salidaContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = PSeintParser.RULE_accion_salida;
    }

	MOSTRAR() {
	    return this.getToken(PSeintParser.MOSTRAR, 0);
	};

	PAR_IZQ() {
	    return this.getToken(PSeintParser.PAR_IZQ, 0);
	};

	expresion() {
	    return this.getTypedRuleContext(ExpresionContext,0);
	};

	PAR_DER() {
	    return this.getToken(PSeintParser.PAR_DER, 0);
	};

	PUNTO_COMA() {
	    return this.getToken(PSeintParser.PUNTO_COMA, 0);
	};

	enterRule(listener) {
	    if(listener instanceof PSeintListener ) {
	        listener.enterAccion_salida(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof PSeintListener ) {
	        listener.exitAccion_salida(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof PSeintVisitor ) {
	        return visitor.visitAccion_salida(this);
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
        this.ruleIndex = PSeintParser.RULE_frase_control;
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
	    return this.getToken(PSeintParser.INTENTO_HORARIO, 0);
	};

	enterRule(listener) {
	    if(listener instanceof PSeintListener ) {
	        listener.enterErrorHorario(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof PSeintListener ) {
	        listener.exitErrorHorario(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof PSeintVisitor ) {
	        return visitor.visitErrorHorario(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}

PSeintParser.ErrorHorarioContext = ErrorHorarioContext;

class ErrorLimiteContext extends Frase_controlContext {

    constructor(parser, ctx) {
        super(parser);
        super.copyFrom(ctx);
    }

	EXCEDE_LIMITES() {
	    return this.getToken(PSeintParser.EXCEDE_LIMITES, 0);
	};

	enterRule(listener) {
	    if(listener instanceof PSeintListener ) {
	        listener.enterErrorLimite(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof PSeintListener ) {
	        listener.exitErrorLimite(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof PSeintVisitor ) {
	        return visitor.visitErrorLimite(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}

PSeintParser.ErrorLimiteContext = ErrorLimiteContext;

class ErrorInactivaContext extends Frase_controlContext {

    constructor(parser, ctx) {
        super(parser);
        super.copyFrom(ctx);
    }

	CUENTA_INACTIVA() {
	    return this.getToken(PSeintParser.CUENTA_INACTIVA, 0);
	};

	enterRule(listener) {
	    if(listener instanceof PSeintListener ) {
	        listener.enterErrorInactiva(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof PSeintListener ) {
	        listener.exitErrorInactiva(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof PSeintVisitor ) {
	        return visitor.visitErrorInactiva(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}

PSeintParser.ErrorInactivaContext = ErrorInactivaContext;

class ErrorBloqueoContext extends Frase_controlContext {

    constructor(parser, ctx) {
        super(parser);
        super.copyFrom(ctx);
    }

	BLOQUEO_TARJETA() {
	    return this.getToken(PSeintParser.BLOQUEO_TARJETA, 0);
	};

	enterRule(listener) {
	    if(listener instanceof PSeintListener ) {
	        listener.enterErrorBloqueo(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof PSeintListener ) {
	        listener.exitErrorBloqueo(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof PSeintVisitor ) {
	        return visitor.visitErrorBloqueo(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}

PSeintParser.ErrorBloqueoContext = ErrorBloqueoContext;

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
        this.ruleIndex = PSeintParser.RULE_condicion;
    }

	expresion_logica() {
	    return this.getTypedRuleContext(Expresion_logicaContext,0);
	};

	enterRule(listener) {
	    if(listener instanceof PSeintListener ) {
	        listener.enterCondicion(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof PSeintListener ) {
	        listener.exitCondicion(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof PSeintVisitor ) {
	        return visitor.visitCondicion(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}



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
        this.ruleIndex = PSeintParser.RULE_expresion_logica;
    }

	termino_logica = function(i) {
	    if(i===undefined) {
	        i = null;
	    }
	    if(i===null) {
	        return this.getTypedRuleContexts(Termino_logicaContext);
	    } else {
	        return this.getTypedRuleContext(Termino_logicaContext,i);
	    }
	};

	O = function(i) {
		if(i===undefined) {
			i = null;
		}
	    if(i===null) {
	        return this.getTokens(PSeintParser.O);
	    } else {
	        return this.getToken(PSeintParser.O, i);
	    }
	};


	enterRule(listener) {
	    if(listener instanceof PSeintListener ) {
	        listener.enterExpresion_logica(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof PSeintListener ) {
	        listener.exitExpresion_logica(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof PSeintVisitor ) {
	        return visitor.visitExpresion_logica(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}



class Termino_logicaContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = PSeintParser.RULE_termino_logica;
    }

	factor_logica = function(i) {
	    if(i===undefined) {
	        i = null;
	    }
	    if(i===null) {
	        return this.getTypedRuleContexts(Factor_logicaContext);
	    } else {
	        return this.getTypedRuleContext(Factor_logicaContext,i);
	    }
	};

	Y = function(i) {
		if(i===undefined) {
			i = null;
		}
	    if(i===null) {
	        return this.getTokens(PSeintParser.Y);
	    } else {
	        return this.getToken(PSeintParser.Y, i);
	    }
	};


	enterRule(listener) {
	    if(listener instanceof PSeintListener ) {
	        listener.enterTermino_logica(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof PSeintListener ) {
	        listener.exitTermino_logica(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof PSeintVisitor ) {
	        return visitor.visitTermino_logica(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}



class Factor_logicaContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = PSeintParser.RULE_factor_logica;
    }

	NO() {
	    return this.getToken(PSeintParser.NO, 0);
	};

	factor_logica() {
	    return this.getTypedRuleContext(Factor_logicaContext,0);
	};

	expresion_relacional() {
	    return this.getTypedRuleContext(Expresion_relacionalContext,0);
	};

	enterRule(listener) {
	    if(listener instanceof PSeintListener ) {
	        listener.enterFactor_logica(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof PSeintListener ) {
	        listener.exitFactor_logica(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof PSeintVisitor ) {
	        return visitor.visitFactor_logica(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}



class Expresion_relacionalContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = PSeintParser.RULE_expresion_relacional;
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

	IGUAL_QUE() {
	    return this.getToken(PSeintParser.IGUAL_QUE, 0);
	};

	DISTINTO_QUE() {
	    return this.getToken(PSeintParser.DISTINTO_QUE, 0);
	};

	MENOR_QUE() {
	    return this.getToken(PSeintParser.MENOR_QUE, 0);
	};

	MENOR_IGUAL() {
	    return this.getToken(PSeintParser.MENOR_IGUAL, 0);
	};

	MAYOR_QUE() {
	    return this.getToken(PSeintParser.MAYOR_QUE, 0);
	};

	MAYOR_IGUAL() {
	    return this.getToken(PSeintParser.MAYOR_IGUAL, 0);
	};

	enterRule(listener) {
	    if(listener instanceof PSeintListener ) {
	        listener.enterExpresion_relacional(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof PSeintListener ) {
	        listener.exitExpresion_relacional(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof PSeintVisitor ) {
	        return visitor.visitExpresion_relacional(this);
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
        this.ruleIndex = PSeintParser.RULE_expresion;
    }

	termino() {
	    return this.getTypedRuleContext(TerminoContext,0);
	};

	expresion() {
	    return this.getTypedRuleContext(ExpresionContext,0);
	};

	MAS() {
	    return this.getToken(PSeintParser.MAS, 0);
	};

	MENOS() {
	    return this.getToken(PSeintParser.MENOS, 0);
	};

	enterRule(listener) {
	    if(listener instanceof PSeintListener ) {
	        listener.enterExpresion(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof PSeintListener ) {
	        listener.exitExpresion(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof PSeintVisitor ) {
	        return visitor.visitExpresion(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}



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
        this.ruleIndex = PSeintParser.RULE_termino;
    }

	factor() {
	    return this.getTypedRuleContext(FactorContext,0);
	};

	termino() {
	    return this.getTypedRuleContext(TerminoContext,0);
	};

	MULT() {
	    return this.getToken(PSeintParser.MULT, 0);
	};

	DIV() {
	    return this.getToken(PSeintParser.DIV, 0);
	};

	enterRule(listener) {
	    if(listener instanceof PSeintListener ) {
	        listener.enterTermino(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof PSeintListener ) {
	        listener.exitTermino(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof PSeintVisitor ) {
	        return visitor.visitTermino(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}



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
        this.ruleIndex = PSeintParser.RULE_factor;
    }

	ID() {
	    return this.getToken(PSeintParser.ID, 0);
	};

	NUMERO() {
	    return this.getToken(PSeintParser.NUMERO, 0);
	};

	TEXTO() {
	    return this.getToken(PSeintParser.TEXTO, 0);
	};

	TRUE() {
	    return this.getToken(PSeintParser.TRUE, 0);
	};

	FALSE() {
	    return this.getToken(PSeintParser.FALSE, 0);
	};

	PAR_IZQ() {
	    return this.getToken(PSeintParser.PAR_IZQ, 0);
	};

	expresion() {
	    return this.getTypedRuleContext(ExpresionContext,0);
	};

	PAR_DER() {
	    return this.getToken(PSeintParser.PAR_DER, 0);
	};

	enterRule(listener) {
	    if(listener instanceof PSeintListener ) {
	        listener.enterFactor(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof PSeintListener ) {
	        listener.exitFactor(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof PSeintVisitor ) {
	        return visitor.visitFactor(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}




PSeintParser.ProgramaContext = ProgramaContext; 
PSeintParser.DeclaracionesContext = DeclaracionesContext; 
PSeintParser.DeclaracionContext = DeclaracionContext; 
PSeintParser.TipoContext = TipoContext; 
PSeintParser.InstruccionContext = InstruccionContext; 
PSeintParser.AsignacionContext = AsignacionContext; 
PSeintParser.CondicionalContext = CondicionalContext; 
PSeintParser.Accion_salidaContext = Accion_salidaContext; 
PSeintParser.Frase_controlContext = Frase_controlContext; 
PSeintParser.CondicionContext = CondicionContext; 
PSeintParser.Expresion_logicaContext = Expresion_logicaContext; 
PSeintParser.Termino_logicaContext = Termino_logicaContext; 
PSeintParser.Factor_logicaContext = Factor_logicaContext; 
PSeintParser.Expresion_relacionalContext = Expresion_relacionalContext; 
PSeintParser.ExpresionContext = ExpresionContext; 
PSeintParser.TerminoContext = TerminoContext; 
PSeintParser.FactorContext = FactorContext; 
