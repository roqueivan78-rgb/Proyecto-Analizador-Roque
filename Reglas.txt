grammar PSeint ;

// ============ REGLAS DEL PARSER (Sintáctico) ============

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
    : ENTERO | REAL | CADENA | BOOLEANO
    ;

instruccion
    : asignacion                 # InstAsignacion
    | condicional                # InstCondicional
    | frase_control PUNTO_COMA   # InstFraseControl
    | accion_salida              # InstSalida         
    ;

asignacion
    : ID IGUAL expresion PUNTO_COMA
    ;

condicional
    : SI PAR_IZQ condicion PAR_DER ENTONCES instruccion* (SINO instruccion*)? FIN_SI
    ;

// Esta es la nueva regla que define formalmente la acción tras ser derivada
accion_salida
    : MOSTRAR PAR_IZQ expresion PAR_DER PUNTO_COMA
    ;

frase_control
    : INTENTO_HORARIO        # ErrorHorario
    | BLOQUEO_TARJETA        # ErrorBloqueo
    | EXCEDE_LIMITES         # ErrorLimite
    | CUENTA_INACTIVA        # ErrorInactiva
    ;

condicion
    : expresion_logica
    ;

expresion_logica
    : termino_logica (O termino_logica)*
    ;

termino_logica
    : factor_logica (Y factor_logica)*
    ;

factor_logica
    : NO factor_logica
    | expresion_relacional
    ;

expresion_relacional
    : expresion (IGUAL_QUE | DISTINTO_QUE | MENOR_QUE | MENOR_IGUAL | MAYOR_QUE | MAYOR_IGUAL) expresion
    ;

expresion
    : expresion (MAS | MENOS) termino
    | termino
    ;

termino
    : termino (MULT | DIV) factor
    | factor
    ;

factor
    : ID
    | NUMERO
    | TEXTO
    | TRUE
    | FALSE
    | PAR_IZQ expresion PAR_DER
    ;


// ============ REGLAS DEL LEXER (Léxico) ============

// Palabras reservadas del Programa
PROGRAMA     : 'Programa' ;
INICIO       : 'Inicio' ;
FIN          : 'Fin' ;
FIN_PROGRAMA : 'FinPrograma' ;
VARIABLES    : 'Variables' ;

// Tipos de datos
ENTERO       : 'Entero' ;
REAL         : 'Real' ;
CADENA       : 'Cadena' ;
BOOLEANO     : 'Booleano' ;

// Estructuras de control
SI           : 'Si' ;
ENTONCES     : 'Entonces' ;
SINO         : 'Sino' ;
FIN_SI       : 'FinSi' ;

// NUEVO TOKEN: Comando para ejecutar la acción de salida
MOSTRAR      : 'Mostrar' | 'Escribir' ; // <-- NUEVA AGREGACIÓN

// Palabras reservadas lógicas
O            : 'O' ;
Y            : 'Y' ;
NO           : 'No' ;
TRUE         : 'Verdadero' ;
FALSE        : 'Falso' ;

// TOKENS ÚNICOS: Frases de control unificadas para evitar conflictos en el Lexer
INTENTO_HORARIO : 'Intento Fuera De Horario' ;
BLOQUEO_TARJETA : 'Bloqueo De Tarjeta' ;
EXCEDE_LIMITES  : 'Excede Limite De Intentos' ;
CUENTA_INACTIVA : 'Cuenta Inactiva' ;

// Operadores y signos
IGUAL        : '=' ;
MAS          : '+' ;
MENOS        : '-' ;
MULT         : '*' ;
DIV          : '/' ;
PUNTO_COMA   : ';' ;
COMA         : ',' ;
PAR_IZQ      : '(' ;
PAR_DER      : ')' ;

// Operadores relacionales
IGUAL_QUE    : '==' ;
DISTINTO_QUE : '!=' ;
MENOR_QUE    : '<' ;
MENOR_IGUAL  : '<=' ;
MAYOR_QUE    : '>' ;
MAYOR_IGUAL  : '>=' ;

// Literales y Variables
ID           : [a-zA-Z_][a-zA-Z0-9_]* ;
NUMERO       : [0-9]+('.'[0-9]+)? ;
TEXTO        : '"' (~['"\r\n])* '"' ;

// Ignorar espacios en blanco, tabulaciones y saltos de línea
WS           : [ \t\r\n]+ -> skip ;