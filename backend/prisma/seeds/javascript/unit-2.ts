import { LessonType } from '@prisma/client';
import type { SectionSeed } from '../types';

export const unit2: SectionSeed = {
  "concept": {
    "slug": "control-de-flujo-js",
    "previousSlugs": [
      "control-flow"
    ],
    "title": "Control de flujo y operadores modernos",
    "description": "Control de flujo y operadores modernos",
    "orderIndex": 2
  },
  "lessons": [
    {
      "title": "Condicionales `if`/`else if`/`else`, `switch` y operador ternario",
      "previousTitles": [
        "Tomar decisiones con if",
        "Rutas de Ramificación",
        "Elegir entre opciones con switch",
        "El Cuadro de Distribución"
      ],
      type: LessonType.EXERCISE_GUIDED,
      "xpReward": 150,
      "content": {
        "context": "Las reglas de negocio rara vez son lineales: calcular el costo de envío según rangos de compra, despachar comandos de una CLI según su código o etiquetar si un usuario está activo o suspendido.",
        "theory": "Para decidir qué bloque ejecutar:\n- **`if / else if / else`**: evalúa condiciones booleanas en orden estricto de arriba abajo y ejecuta **solo el primer bloque** cuya condición resulte verdadera. `else` actúa como respaldo final si ninguna condición anterior coincidió. Resulta ideal para **rangos** (`edad >= 18`, `puntaje >= 90`) o condiciones combinadas.\n- **`switch (expresion)`**: compara `expresion` con cada `case valor:` usando **igualdad estricta (`===`)**. Es fundamental incluir `break;` al final de cada caso para evitar el *fall-through* (seguir ejecutando los casos inferiores por accidente). `default:` maneja cualquier valor no previsto.\n- **Operador ternario (`condicion ? valorSi : valorNo`)**: es una **expresión** (no una sentencia) que devuelve uno de dos valores. Úsalo para asignaciones cortas y legibles; si necesitas varias líneas o más de dos ramas, prefiere `if/else` para no sacrificar claridad.",
        "comparison": "- **Olvidar `break` en `switch`**: provoca que tras coincidir `case \"A\"`, también se ejecute el cuerpo de `case \"B\"` y `default` hasta encontrar un `break`.\n- **Orden invertido en `else if` de rangos**: comprobar `nota >= 60` antes que `nota >= 90` atrapa un `95` en la primera rama y nunca alcanza la segunda. Ordena los rangos de mayor a menor (o de menor a mayor de forma excluyente).\n- **Anidar ternarios en cadena**: `a ? b : c ? d : e` reduce drásticamente la legibilidad frente a `if/else if/else`.",
        "instructions": "Si `totalCompra` es mayor o igual a `50`, `envio` debe valer `\"gratis\"`; de lo contrario, `\"5 USD\"`. Usa el operador ternario e imprime `envio`.",
        "initialCode": "const totalCompra = 65;\nconst envio = \"\"; // Usa el operador ternario\nconsole.log(envio);",
        "expectedOutput": "gratis",
        "examples": [
          {
            "id": "js-u2-l1-example-1",
            "title": "Clasificación de rangos con `if/else if/else` y ternario",
            "explanation": "**Ejemplo 1 (`js-u2-l1-example-1`) — Clasificación de rangos con `if/else if/else` y ternario**\nEvaluamos un puntaje de mayor a menor y usamos un ternario para mostrar el estado de aprobación.",
            "code": "const puntaje = 84;\nlet categoria;\n\nif (puntaje >= 90) {\n  categoria = \"Sobresaliente\";\n} else if (puntaje >= 70) {\n  categoria = \"Aprobado\";\n} else {\n  categoria = \"En progreso\";\n}\n\nconst insignia = puntaje >= 70 ? \"SI\" : \"NO\";\nconsole.log(`${categoria} | Avanza: ${insignia}`);",
            "expectedOutput": "Aprobado | Avanza: SI"
          },
          {
            "id": "js-u2-l1-example-2",
            "title": "Enrutamiento de acciones con `switch`",
            "explanation": "**Ejemplo 2 (`js-u2-l1-example-2`) — Enrutamiento de acciones con `switch`**\nMapeamos códigos de operación de una API interna con un caso por defecto seguro.",
            "code": "const metodo = \"POST\";\nlet permiso;\n\nswitch (metodo) {\n  case \"GET\":\n    permiso = \"lectura\";\n    break;\n  case \"POST\":\n  case \"PUT\":\n    permiso = \"escritura\";\n    break;\n  default:\n    permiso = \"desconocido\";\n}\n\nconsole.log(`Permiso requerido: ${permiso}`);",
            "expectedOutput": "Permiso requerido: escritura"
          }
        ],
        "exercises": [
          {
            "id": "js-u2-l1-ex1",
            "title": "Etiqueta de envío con operador ternario",
            "prompt": "Si `totalCompra` es mayor o igual a `50`, `envio` debe valer `\"gratis\"`; de lo contrario, `\"5 USD\"`. Usa el operador ternario e imprime `envio`.",
            "hint": "`const envio = totalCompra >= 50 ? \"gratis\" : \"5 USD\";`.",
            "initialCode": "const totalCompra = 65;\nconst envio = \"\"; // Usa el operador ternario\nconsole.log(envio);",
            "expectedOutput": "gratis",
            "referenceSolution": "const totalCompra = 65;\nconst envio = totalCompra >= 50 ? \"gratis\" : \"5 USD\";\nconsole.log(envio);",
            "mustContain": [
              "?",
              ":"
            ],
            "mustNotContain": [
              "if"
            ]
          },
          {
            "id": "js-u2-l1-ex2",
            "title": "Traductor de códigos HTTP con `switch`",
            "prompt": "Evalúa `codigo` con `switch`: para `200` asigna `\"OK\"`, para `404` asigna `\"No encontrado\"`, para `500` asigna `\"Error interno\"`, y en `default` asigna `\"Otro\"`. Imprime `mensaje` para `codigo = 404`.",
            "hint": "No olvides colocar `break;` al final de cada `case` para evitar que caiga en `default`.",
            "initialCode": "const codigo = 404;\nlet mensaje = \"\";\n// Implementa el switch sobre codigo\nconsole.log(mensaje);",
            "expectedOutput": "No encontrado",
            "referenceSolution": "const codigo=404;let mensaje=\"\";switch(codigo){case 200:mensaje=\"OK\";break;case 404:mensaje=\"No encontrado\";break;case 500:mensaje=\"Error interno\";break;default:mensaje=\"Otro\";}console.log(mensaje);",
            "mustContain": [
              "switch",
              "case",
              "break",
              "default"
            ],
            "mustNotContain": []
          },
          {
            "id": "js-u2-l1-ex3",
            "title": "Reparar orden de rangos y `break` faltante",
            "prompt": "Con `temperatura = 35` debería imprimirse `\"Alta\"` y con `zona = \"B\"` debería imprimirse `\"Bodega B\"`, pero el código tiene dos fallos clásicos. Corrígelos para obtener `Alta - Bodega B`.",
            "hint": "Evalúa `temperatura >= 30` antes que `temperatura >= 20`, y agrega `break;` en `case \"A\"` y `case \"B\"`.",
            "initialCode": "const temperatura = 35;\nlet alerta;\nif (temperatura >= 20) {\n  alerta = \"Media\";\n} else if (temperatura >= 30) {\n  alerta = \"Alta\";\n} else {\n  alerta = \"Baja\";\n}\n\nconst zona = \"B\";\nlet ubicacion;\nswitch (zona) {\n  case \"A\":\n    ubicacion = \"Bodega A\";\n  case \"B\":\n    ubicacion = \"Bodega B\";\n  default:\n    ubicacion = \"Sin asignar\";\n}\n\nconsole.log(`${alerta} - ${ubicacion}`);",
            "expectedOutput": "Alta - Bodega B",
            "referenceSolution": "const temperatura=35;let alerta;if(temperatura>=30)alerta=\"Alta\";else if(temperatura>=20)alerta=\"Media\";else alerta=\"Baja\";const zona=\"B\";let ubicacion;switch(zona){case \"A\":ubicacion=\"Bodega A\";break;case \"B\":ubicacion=\"Bodega B\";break;default:ubicacion=\"Sin asignar\";}console.log(`${alerta} - ${ubicacion}`);",
            "mustContain": [
              "if",
              "switch",
              "break"
            ],
            "mustNotContain": []
          },
          {
            "id": "js-u2-l1-ex4",
            "title": "Calculadora de tarifa por edad y plan",
            "prompt": "Para `plan = \"pro\"` y `edad = 16`: primero usa `switch` sobre `plan` para fijar `base` (`\"basico\"` → `10`, `\"pro\"` → `20`, `default` → `0`). Luego aplica descuento con un ternario: si `edad < 18`, `final = base - 5`, si no, `final = base`. Imprime `Plan pro: 15 USD`.",
            "hint": "`const final = edad < 18 ? base - 5 : base;` y luego `console.log(\\`Plan ${plan}: ${final} USD\\`);`.",
            "initialCode": "const plan = \"pro\";\nconst edad = 16;\nlet base = 0;\n// Usa switch para base, luego ternario para final e imprime el resultado",
            "expectedOutput": "Plan pro: 15 USD",
            "referenceSolution": "const plan=\"pro\";const edad=16;let base=0;switch(plan){case \"basico\":base=10;break;case \"pro\":base=20;break;default:base=0;}const final=edad<18?base-5:base;console.log(`Plan ${plan}: ${final} USD`);",
            "mustContain": [
              "switch",
              "break",
              "?",
              ":"
            ],
            "mustNotContain": []
          }
        ]
      }
    },
    {
      "title": "Truthy/Falsy, corto circuito (`&&`, `||`), nullish coalescing (`??`) y optional chaining (`?.`)",
      "previousTitles": [
        "Combinar condiciones y paridad",
        "Omisión de Seguridad"
      ],
      type: LessonType.EXERCISE_GUIDED,
      "xpReward": 150,
      "content": {
        "context": "Cuando recibes configuraciones parciales desde una API (`{ limite: 0, perfil: null }`), usar `config.limite || 10` sobrescribe erróneamente el `0` por `10`, y leer `usuario.direccion.ciudad` cuando `direccion` falta hace caer todo el proceso con un `TypeError`.",
        "theory": "En contextos booleanos (`if`, `!`, `&&`, `||`), JavaScript evalúa cualquier valor como verdadero (*truthy*) salvo exactamente **6 valores *falsy*** principales (más `-0`/`0n`):\n- `false`, `0`, `\"\"` (cadena vacía), `null`, `undefined` y `NaN`.\nTodo lo demás —incluidos `\"0\"`, `\"false\"`, `[]` y `{}`— es **truthy**.\n\nLos operadores lógicos funcionan por **cortocircuito** (dejan de evaluar en cuanto conocen el resultado) y devuelven uno de los operandos reales:\n- **`a && b`**: si `a` es *falsy*, devuelve `a` sin evaluar `b`; si `a` es *truthy*, devuelve `b`.\n- **`a || b`**: si `a` es *truthy*, devuelve `a`; si es *falsy*, devuelve `b`.\n- **Nullish coalescing (`a ?? b`)**: solo recurre a `b` cuando `a` es **`null` o `undefined`**, preservando `0`, `\"\"` y `false` como valores legítimos.\n- **Optional chaining (`obj?.prop`)**: si `obj` es `null` o `undefined`, detiene la cadena y devuelve `undefined` en lugar de lanzar `TypeError`. Se combina naturalmente con `??`: `usuario?.ciudad ?? \"Sin ciudad\"`.",
        "comparison": "- **`||` frente a `??` con el número `0` o cadena `\"\"`**: `0 || 10` devuelve `10`, mientras que `0 ?? 10` conserva `0`. Usa `??` para valores por defecto numéricos o booleanos.\n- **Asumir que `[]` o `{}` son *falsy***: en JavaScript `Boolean([])` es `true`. Para saber si un arreglo está vacío comprueba `arr.length === 0`.\n- **Abusar de `?.` en la raíz no declarada**: `noExiste?.prop` lanza `ReferenceError` si la variable ni siquiera fue declarada; `?.` protege valores que existen como `null` o `undefined`.",
        "instructions": "Imprime en una línea separados por espacios el resultado de `Boolean()` para `0`, `\"0\"`, `\"\"` y `[]`.",
        "initialCode": "// Imprime Boolean(0), Boolean(\"0\"), Boolean(\"\") y Boolean([])",
        "expectedOutput": "false true false true",
        "examples": [
          {
            "id": "js-u2-l2-example-1",
            "title": "Diferencia práctica entre `||` y `??`",
            "explanation": "**Ejemplo 1 (`js-u2-l2-example-1`) — Diferencia práctica entre `||` y `??`**\nObserva cómo `??` respeta `0` y `false`, mientras que `||` los reemplaza por el respaldo.",
            "code": "const reintentos = 0;\nconst silencio = false;\nconst alias = undefined;\n\nconsole.log(reintentos || 5, reintentos ?? 5);\nconsole.log(silencio || true, silencio ?? true);\nconsole.log(alias ?? \"anónimo\");",
            "expectedOutput": "5 0\ntrue false\nanónimo"
          },
          {
            "id": "js-u2-l2-example-2",
            "title": "Optional chaining `?.` con respaldo `??` y `&&`",
            "explanation": "**Ejemplo 2 (`js-u2-l2-example-2`) — Optional chaining `?.` con respaldo `??` y `&&`**\nLeemos datos opcionales sin riesgo de `TypeError` y verificamos dos condiciones con `&&`.",
            "code": "const perfil = { nombre: \"Elena\", ajustes: null };\nconst ciudad = perfil.ajustes?.ciudad ?? \"No definida\";\nconst puedeEntrar = Boolean(perfil.nombre) && perfil.ajustes === null;\n\nconsole.log(`${perfil.nombre} | ${ciudad} | ${puedeEntrar}`);",
            "expectedOutput": "Elena | No definida | true"
          }
        ],
        "exercises": [
          {
            "id": "js-u2-l2-ex1",
            "title": "Identificar truthy y falsy con `Boolean()`",
            "prompt": "Imprime en una línea separados por espacios el resultado de `Boolean()` para `0`, `\"0\"`, `\"\"` y `[]`.",
            "hint": "Una cadena no vacía como `\"0\"` y un arreglo vacío `[]` siempre son *truthy*.",
            "initialCode": "// Imprime Boolean(0), Boolean(\"0\"), Boolean(\"\") y Boolean([])",
            "expectedOutput": "false true false true",
            "referenceSolution": "console.log(Boolean(0),Boolean(\"0\"),Boolean(\"\"),Boolean([]));",
            "mustContain": [
              "Boolean("
            ],
            "mustNotContain": []
          },
          {
            "id": "js-u2-l2-ex2",
            "title": "Preservar `0` y `\"\"` con `??`",
            "prompt": "Tienes `descuento = 0`, `nota = \"\"` y `cupon = null`. Asigna los valores efectivos usando `??` con respaldos `10`, `\"sin nota\"` y `\"BIENVENIDA\"`, e imprímelos separados por `\" | \"`.",
            "hint": "`const descFinal = descuento ?? 10;` mantiene `0` intacto.",
            "initialCode": "const descuento = 0;\nconst nota = \"\";\nconst cupon = null;\n// Aplica ?? a cada variable e imprime \"0 | sin nota | BIENVENIDA\"",
            "expectedOutput": "0 | sin nota | BIENVENIDA",
            "referenceSolution": "const descuento=0,nota=\"\",cupon=null;const descFinal=descuento??10;const notaBase=nota??\"sin nota\";const notaFinal=notaBase||\"sin nota\";const cuponFinal=cupon??\"BIENVENIDA\";console.log(`${descFinal} | ${notaFinal} | ${cuponFinal}`);",
            "mustContain": [
              "??"
            ],
            "mustNotContain": []
          },
          {
            "id": "js-u2-l2-ex3",
            "title": "Evitar `TypeError` en objeto anidado ausente",
            "prompt": "La línea `const correo = cuenta.contacto.correo;` falla porque `contacto` es `undefined`. Corrígela usando `?.` y `??` para mostrar `\"Sin correo\"` si falta.",
            "hint": "Escribe `cuenta.contacto?.correo ?? \"Sin correo\"`.",
            "initialCode": "const cuenta = { id: 12 };\nconst correo = cuenta.contacto.correo;\nconsole.log(correo);",
            "expectedOutput": "Sin correo",
            "referenceSolution": "const cuenta={id:12};const correo=cuenta.contacto?.correo??\"Sin correo\";console.log(correo);",
            "mustContain": [
              "?.",
              "??"
            ],
            "mustNotContain": []
          },
          {
            "id": "js-u2-l2-ex4",
            "title": "Regla de acceso por cortocircuito y respaldo",
            "prompt": "Dado `sesion = { activa: true, limites: { maxPeticiones: 0 }, rol: undefined }`: calcula `permitido = sesion.activa && (sesion.limites?.maxPeticiones ?? 5) === 0` y `rolFinal = sesion.rol ?? \"lector\"`. Imprime `${permitido} - ${rolFinal}`.",
            "hint": "Rodea `(sesion.limites?.maxPeticiones ?? 5)` con paréntesis antes de comparar `=== 0`.",
            "initialCode": "const sesion = { activa: true, limites: { maxPeticiones: 0 }, rol: undefined };\n// Calcula permitido y rolFinal e imprime \"true - lector\"",
            "expectedOutput": "true - lector",
            "referenceSolution": "const sesion={activa:true,limites:{maxPeticiones:0},rol:undefined};const permitido=sesion.activa&&(sesion.limites?.maxPeticiones??5)===0;const rolFinal=sesion.rol??\"lector\";console.log(`${permitido} - ${rolFinal}`);",
            "mustContain": [
              "&&",
              "?.",
              "??"
            ],
            "mustNotContain": [
              "||"
            ]
          }
        ]
      }
    },
    {
      "title": "Bucles clásicos y modernos (`for`, `while`, `for...of`, `break` y `continue`)",
      "previousTitles": [
        "Repetir instrucciones con for",
        "Ciclos de Bucle",
        "Repetir mientras una condición sea verdadera",
        "Evitar el Bucle Infinito",
        "Salir de un bucle con break",
        "Cuestionario de Puerta Lógica"
      ],
      type: LessonType.EXERCISE_GUIDED,
      "xpReward": 150,
      "content": {
        "context": "Procesar lotes de pedidos, buscar la primera alarma crítica en un historial de sensores o calcular totales omitiendo registros cancelados requiere repetir pasos con límites claros y salidas controladas.",
        "theory": "JavaScript ofrece tres estructuras principales de repetición:\n1. **`for (inicialización; condición; actualización)`**: concentra el contador en la cabecera. Ideal cuando sabes cuántas veces iterar o necesitas el índice numérico (`for (let i = 0; i < 5; i++)`).\n2. **`while (condición)`**: repite el bloque mientras la condición siga siendo verdadera. Útil cuando el número de pasos no es fijo de antemano (por ejemplo, dividir un monto o consumir intentos hasta cumplir una meta). Debes asegurarte de modificar la variable de control dentro del cuerpo para evitar un bucle infinito.\n3. **`for (const elemento of iterable)`**: forma moderna y legible de recorrer directamente los valores de un arreglo o caracteres de un `string` sin manejar índices manuales.\n\nPara controlar el flujo interno de cualquier bucle:\n- **`continue`**: salta el resto de la iteración actual y pasa inmediatamente a la siguiente vuelta.\n- **`break`**: interrumpe por completo el bucle actual y continúa tras la llave de cierre.",
        "comparison": "- **Bucle `while` infinito**: olvidar actualizar el contador o hacerlo en dirección contraria (`intentos++` cuando la condición es `intentos > 0`) bloquea el programa hasta agotar el tiempo límite.\n- **Error *off-by-one* (`<=` vs `<`)**: recorrer un arreglo de longitud `n` con `i <= arr.length` intenta leer `arr[n]`, que es `undefined`. Para índices válidos usa `i < arr.length` o prefiere `for...of`.\n- **Usar `for...in` en arreglos**: `for...in` recorre claves enumerables como texto (incluidas propiedades extra), mientras que `for...of` recorre los valores en orden.",
        "instructions": "Usa un bucle `for` del `1` al `5` (ambos incluidos) para sumar todos los números en `total` e imprime el resultado.",
        "initialCode": "let total = 0;\n// Suma del 1 al 5 con for\nconsole.log(total);",
        "expectedOutput": "15",
        "examples": [
          {
            "id": "js-u2-l3-example-1",
            "title": "`for...of` filtrando y deteniendo con `continue` y `break`",
            "explanation": "**Ejemplo 1 (`js-u2-l3-example-1`) — `for...of` filtrando y deteniendo con `continue` y `break`**\nOmitimos lecturas inválidas (`null`) y detenemos la búsqueda al detectar `\"STOP\"`.",
            "code": "const eventos = [\"OK\", null, \"WARN\", \"STOP\", \"OK\"];\nconst registrados = [];\n\nfor (const evento of eventos) {\n  if (evento === null) continue;\n  if (evento === \"STOP\") break;\n  registrados.push(evento);\n}\n\nconsole.log(registrados.join(\", \"));",
            "expectedOutput": "OK, WARN"
          },
          {
            "id": "js-u2-l3-example-2",
            "title": "`for` clásico y `while` con convergencia",
            "explanation": "**Ejemplo 2 (`js-u2-l3-example-2`) — `for` clásico y `while` con convergencia**\nSumamos múltiplos con `for` y contamos pasos de reducción a la mitad con `while`.",
            "code": "let suma = 0;\nfor (let n = 2; n <= 6; n += 2) {\n  suma += n;\n}\n\nlet energia = 16;\nlet pasos = 0;\nwhile (energia > 2) {\n  energia /= 2;\n  pasos++;\n}\n\nconsole.log(`Suma: ${suma} | Pasos: ${pasos}`);",
            "expectedOutput": "Suma: 12 | Pasos: 3"
          }
        ],
        "exercises": [
          {
            "id": "js-u2-l3-ex1",
            "title": "Suma acumulada con `for`",
            "prompt": "Usa un bucle `for` del `1` al `5` (ambos incluidos) para sumar todos los números en `total` e imprime el resultado.",
            "hint": "`for (let i = 1; i <= 5; i++) { total += i; }`.",
            "initialCode": "let total = 0;\n// Suma del 1 al 5 con for\nconsole.log(total);",
            "expectedOutput": "15",
            "referenceSolution": "let total = 0;\n// Suma del 1 al 5 con for\nfor (let i = 1; i <= 5; i++) { total += i; }\nconsole.log(total);",
            "mustContain": [
              "for"
            ],
            "mustNotContain": []
          },
          {
            "id": "js-u2-l3-ex2",
            "title": "Contar vocales con `for...of`",
            "prompt": "Recorre `palabra = \"codenexus\"` con `for...of` y cuenta cuántas vocales (`\"aeiou\".includes(letra)`) contiene. Imprime la cantidad total.",
            "hint": "En cada iteración comprueba `if (\"aeiou\".includes(letra)) vocales++;`.",
            "initialCode": "const palabra = \"codenexus\";\nlet vocales = 0;\n// Recorre palabra con for...of y cuenta las vocales\nconsole.log(vocales);",
            "expectedOutput": "4",
            "referenceSolution": "const palabra=\"codenexus\";let vocales=0;for(const letra of palabra){if(\"aeiou\".includes(letra))vocales++;}console.log(vocales);",
            "mustContain": [
              "for",
              "of"
            ],
            "mustNotContain": []
          },
          {
            "id": "js-u2-l3-ex3",
            "title": "Reparar bucle `while` sin avance y `continue` mal puesto",
            "prompt": "Este `while` quiere imprimir los números del `1` al `5` saltando el `3`, pero si `n === 3` ejecuta `continue` **antes** de incrementar `n`, quedando atrapado infinitamente. Corrige el orden para evitar el bucle infinito y mostrar `1 2 4 5` en una línea.",
            "hint": "Mueve `n++;` antes del `if (n === 3)` para que el contador siempre avance antes de saltar.",
            "initialCode": "let n = 0;\nconst salida = [];\nwhile (n < 5) {\n  if (n === 3) {\n    continue;\n  }\n  n++;\n  salida.push(n);\n}\nconsole.log(salida.join(\" \"));",
            "expectedOutput": "1 2 4 5",
            "referenceSolution": "let n=0;const salida=[];while(n<5){n++;if(n===3)continue;salida.push(n);}console.log(salida.join(\" \"));",
            "mustContain": [
              "while",
              "continue"
            ],
            "mustNotContain": []
          },
          {
            "id": "js-u2-l3-ex4",
            "title": "Buscador de umbral con `break` y `continue`",
            "prompt": "Recorre `lotes = [10, -5, 25, 40, 15]` acumulando en `suma`: ignora números negativos con `continue` y detén el bucle con `break` en cuanto `suma` sea mayor o igual a `50` (después de sumar el elemento que alcanzó el umbral). Imprime `${suma} en ${contados} lotes`.",
            "hint": "Primero verifica `if (lote < 0) continue;`, luego suma y cuenta, y al final verifica `if (suma >= 50) break;`.",
            "initialCode": "const lotes = [10, -5, 25, 40, 15];\nlet suma = 0;\nlet contados = 0;\n// Recorre con for...of, ignora negativos, detén al llegar a >= 50\nconsole.log(`${suma} en ${contados} lotes`);",
            "expectedOutput": "75 en 3 lotes",
            "referenceSolution": "const lotes=[10,-5,25,40,15];let suma=0,contados=0;for(const lote of lotes){if(lote<0)continue;suma+=lote;contados++;if(suma>=50)break;}console.log(`${suma} en ${contados} lotes`);",
            "mustContain": [
              "for",
              "of",
              "continue",
              "break"
            ],
            "mustNotContain": []
          }
        ]
      }
    }
  ],
  "exam": {
    "title": "Evaluaci?n U2",
    "description": "Examen de unidad 2",
    "passingScore": 70,
    "xpReward": 250,
    "theoryQuestions": [
      {
        "id": "js-u2-q1",
        "prompt": "¿Qué imprime el siguiente bloque `switch` al faltar un `break`?",
        "options": [
          "`B`",
          "`BC`",
          "`BCD`",
          "`ABC`"
        ],
        "correctIndex": 1,
        "explanation": "Revisa la regla del lenguaje.",
        "codeSnippet": "const nivel = 2;\nlet etiqueta = \"\";\nswitch (nivel) {\n  case 1: etiqueta += \"A\";\n  case 2: etiqueta += \"B\";\n  case 3: etiqueta += \"C\"; break;\n  default: etiqueta += \"D\";\n}\nconsole.log(etiqueta);"
      },
      {
        "id": "js-u2-q2",
        "prompt": "Si `const stock = 0;`, ¿qué devuelven `stock || 5` y `stock ?? 5` respectivamente?",
        "options": [
          "`0` y `5`",
          "`0` y `0`",
          "`5` y `5`",
          "`5` y `0`"
        ],
        "correctIndex": 3,
        "explanation": "Revisa la regla del lenguaje."
      },
      {
        "id": "js-u2-q3",
        "prompt": "¿Cuál de los siguientes valores se evalúa como **truthy** en un `if`?",
        "options": [
          "`\"false\"`",
          "`NaN`",
          "`\"\"`",
          "`0`"
        ],
        "correctIndex": 0,
        "explanation": "Revisa la regla del lenguaje."
      },
      {
        "id": "js-u2-q4",
        "prompt": "¿Qué produce `const obj = { a: null }; console.log(obj.a?.b ?? \"vacío\");`?",
        "options": [
          "Lanza `TypeError`",
          "`undefined`",
          "`\"vacío\"`",
          "`null`"
        ],
        "correctIndex": 2,
        "explanation": "Revisa la regla del lenguaje."
      },
      {
        "id": "js-u2-q5",
        "prompt": "¿Cuál es la diferencia exacta entre `continue` y `break` dentro de un bucle `for`?",
        "options": [
          "Ambos terminan el bucle por completo.",
          "`continue` reinicia el contador a `0` y `break` pausa el bucle.",
          "`continue` salta a la siguiente iteración (ejecutando la actualización) y `break` sale del bucle inmediatamente.",
          "`continue` solo funciona en `while` y `break` solo en `switch`."
        ],
        "correctIndex": 2,
        "explanation": "Revisa la regla del lenguaje."
      },
      {
        "id": "js-u2-q6",
        "prompt": "¿Qué recorre `for (const item of [\"x\", \"y\"])` en cada iteración?",
        "options": [
          "Los índices `\"0\"` y `\"1\"` como cadenas.",
          "Los valores `\"x\"` y `\"y\"` directamente.",
          "Pares `[0, \"x\"]` y `[1, \"y\"]`.",
          "La longitud del arreglo."
        ],
        "correctIndex": 1,
        "explanation": "Revisa la regla del lenguaje."
      }
    ],
    "practicalTasks": [
      {
        "id": "js-u2-p1",
        "title": "Clasificador de alertas con `switch` y ternario",
        "prompt": "Dado `codigo = \"W\"` y `silenciada = false`: usa `switch` para mapear `\"E\"` → `\"Error\"`, `\"W\"` → `\"Advertencia\"`, `\"I\"` → `\"Info\"`, `default` → `\"Desconocida\"`. Luego usa un ternario sobre `silenciada` para imprimir `\"[SILENCIADA] ...\"` o `\"[ACTIVA] ...\"`.",
        "hint": "Construye el prefijo con `const estado = silenciada ? \"SILENCIADA\" : \"ACTIVA\";`.",
        "initialCode": "const codigo = \"W\";\nconst silenciada = false;\n// Traduce el código con switch, aplica el ternario e imprime \"[ACTIVA] Advertencia\"",
        "expectedOutput": "[ACTIVA] Advertencia",
        "referenceSolution": "const codigo=\"W\",silenciada=false;let mensaje;switch(codigo){case \"E\":mensaje=\"Error\";break;case \"W\":mensaje=\"Advertencia\";break;case \"I\":mensaje=\"Info\";break;default:mensaje=\"Desconocida\";}const estado=silenciada?\"SILENCIADA\":\"ACTIVA\";console.log(`[${estado}] ${mensaje}`);",
        "mustContain": [
          "switch",
          "break",
          "?",
          ":"
        ],
        "mustNotContain": []
      },
      {
        "id": "js-u2-p2",
        "title": "Lector seguro de configuración de red",
        "prompt": "Recibes `cfg = { servidor: { puerto: 0, host: undefined } }`. Obtén `puerto` usando `?.` y `??` con respaldo `3000`, y `host` con respaldo `\"localhost\"`. Calcula `listo = puerto >= 0 && Boolean(host)`. Imprime `${host}:${puerto} (${listo})`.",
        "hint": "`const puerto = cfg.servidor?.puerto ?? 3000;`.",
        "initialCode": "const cfg = { servidor: { puerto: 0, host: undefined } };\n// Extrae puerto y host con ?. y ??, valida con && e imprime \"localhost:0 (true)\"",
        "expectedOutput": "localhost:0 (true)",
        "referenceSolution": "const cfg={servidor:{puerto:0,host:undefined}};const puerto=cfg.servidor?.puerto??3000;const host=cfg.servidor?.host??\"localhost\";const listo=puerto>=0&&Boolean(host);console.log(`${host}:${puerto} (${listo})`);",
        "mustContain": [
          "?.",
          "??",
          "&&"
        ],
        "mustNotContain": [
          "||"
        ]
      },
      {
        "id": "js-u2-p3",
        "title": "Auditoría de lecturas con `for...of`",
        "prompt": "Recorre `lecturas = [12, 0, -3, 18, 999, 20]` con `for...of`: omite valores `<= 0` usando `continue`, detente con `break` si encuentras `999` (centinela de fin), y suma los valores válidos. Imprime `Total válido: 30`.",
        "hint": "Comprueba `if (valor === 999) break;` antes o después de filtrar `if (valor <= 0) continue;`.",
        "initialCode": "const lecturas = [12, 0, -3, 18, 999, 20];\nlet total = 0;\n// Procesa lecturas con for...of, continue y break\nconsole.log(`Total válido: ${total}`);",
        "expectedOutput": "Total válido: 30",
        "referenceSolution": "const lecturas=[12,0,-3,18,999,20];let total=0;for(const valor of lecturas){if(valor===999)break;if(valor<=0)continue;total+=valor;}console.log(`Total v\\u00e1lido: ${total}`);",
        "mustContain": [
          "for",
          "of",
          "continue",
          "break"
        ],
        "mustNotContain": []
      }
    ]
  }
};
