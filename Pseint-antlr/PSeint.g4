grammar PSeInt ;

// =================================================================
// REGLAS DEL PARSER 
// =================================================================

programa
    : PROGRAMA ID declaraciones? INICIO instruccion* FIN FIN_PROGRAMA EOF
    ;

declaraciones
    : VARIABLES declaracion+
    ;

declaracion
    : tipo ID (COMA ID)* PUNTO_COMA
    ;

tipo
    : ENTERO
    | REAL
    | CADENA
    | BOOLEANO
    ;

instruccion
    : asignacion                 # InstAsignacion  
    | condicional               # InstCondicional
    | frase_control PUNTO_COMA   # InstFraseControl
    ;

asignacion
    : ID IGUAL expresion PUNTO_COMA
    ;

condicional
    : SI PAR_IZQ condicion PAR_DER ENTONCES instruccion* (SINO instruccion*)? FIN_SI
    ;

frase_control
    : INTENTO_HORARIO        # ErrorHorario
    | BLOQUEO_TARJETA        # ErrorBloqueo
    | EXCEDE_LIMITES         # ErrorLimite
    | CUENTA_INACTIVA        # ErrorInactiva
    ;

condicion
    : expresion_logica       # ExpLogica  
    ;

expresion_logica
    : expresion_logica O termino_logico    # ExpLogicaO
    | termino_logico                       # SoloTerminoLogico
    ;

termino_logico
    : termino_logico Y factor_logico       # TerminoLogicaY
    | factor_logico                        # SoloFactorLogico
    ;

factor_logico
    : NO factor_logico                     # LogicaNegacion
    | PAR_IZQ condicion PAR_DER            # CondicionParentesis
    | comparacion                          # LogicaComparacion
    ;

comparacion
    : expresion op=(IGUAL_IGUAL | DISTINTO | MENOR | MAYOR) expresion
    ;

expresion
    : expresion op=(MAS | MENOS) expresion   # ArithAddSub
    | termino                                # SoloTerminoArith
    ;

termino
    : termino op=(POR | DIVIDIDO) termino    # ArithMulDiv
    | factor                                 # SoloFactorArith
    ;

factor
    : PAR_IZQ expresion PAR_DER              # ExpresionParentesis
    | ID                                     # Variable
    | MENOS factor                           # ValorNegativo
    | NUMERO                                 # ValorNumerico
    | CADENA_LITERAL                         # ValorCadena
    ;


// =================================================================
// REGLAS DEL LEXER (Léxico - En MAYÚSCULAS)
// =================================================================

// 1. TOKENS DE FRASES DE CONTROL (Prioridad Máxima sobre ID)
INTENTO_HORARIO : 'Intento Fuera De Horario' ;
BLOQUEO_TARJETA : 'Bloqueo De Tarjeta' ;
EXCEDE_LIMITES  : 'Excede Limite De Intentos' ;
CUENTA_INACTIVA : 'Cuenta Inactiva' ;

// 2. Palabras Clave de estructura general
PROGRAMA     : 'Programa' ;
FIN_PROGRAMA : 'FinPrograma' ;
VARIABLES    : 'Variables' ;
INICIO       : 'Inicio' ;
FIN          : 'Fin' ;
SI           : 'Si' ;
ENTONCES     : 'Entonces' ;
SINO         : 'Sino' ;
FIN_SI       : 'FinSi' ;

// 3. Palabras Clave de Tipos de Datos
ENTERO       : 'Entero' ;
REAL         : 'Real' ;
CADENA       : 'Cadena' ;
BOOLEANO     : 'Booleano' ;

// 4. Operadores Lógicos
Y  : 'Y' ;
O  : 'O' ;
NO : 'No' ;

// 5. Operadores de Comparación y Símbolos aritméticos/puntuación
IGUAL_IGUAL : '==' ;
DISTINTO    : '!=' ;
MENOR       : '<' ;
MAYOR       : '>' ;
IGUAL       : '=' ;
PUNTO_COMA  : ';' ;
COMA        : ',' ;
PAR_IZQ     : '(' ;
PAR_DER     : ')' ;
MAS         : '+' ;
MENOS       : '-' ;
POR         : '*' ;
DIVIDIDO    : '/' ;

// 6. Identificadores y literales (Ubicados al final para menor prioridad)
ID : [a-zA-Z] [a-zA-Z0-9_]* ;
NUMERO : [0-9]+ ('.' [0-9]+)? ;
CADENA_LITERAL : '"' ~['"\r\n]* '"' ;

// Ignorar espacios, tabulaciones y saltos de línea
WS : [ \t\r\n]+ -> skip ;
