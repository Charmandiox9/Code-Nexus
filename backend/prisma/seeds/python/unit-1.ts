import { LessonType } from '@prisma/client';
import type { SectionSeed } from '../types';

export const unit1: SectionSeed = {
  concept: {
    slug: 'primeros-pasos-python',
    previousSlugs: ['python-basics'],
    title: 'Fundamentos y datos básicos',
    description:
      'Da tus primeros pasos en Python imprimiendo salidas limpias, operando con números enteros y flotantes, manipulando cadenas con f-strings y realizando conversiones seguras entre tipos básicos.',
    orderIndex: 1,
  },
  lessons: [
    {
      title: 'Tu primer script y `print()`',
      previousTitles: ['Tu primer programa', 'Conectando a la Red'],
      type: LessonType.INTRO,
      xpReward: 20,
      content: {
        context:
          'Todo servicio o herramienta de línea de comandos necesita emitir registros claros para quien lo opera. Formatear separadores, saltos de línea y comentarios legibles permite inspeccionar el estado de un programa sin ambigüedades desde el primer día.',
        theory: [
          'Python es un lenguaje interpretado que ejecuta cada sentencia en orden secuencial de arriba hacia abajo. La función integrada `print()` recibe uno o más valores separados por comas y los convierte en texto visible en la salida estándar (`stdout`).',
          'Por defecto, `print(a, b)` inserta un espacio entre cada argumento (`sep=" "`) y coloca un salto de línea al final (`end="\\n"`). Puedes personalizar ambos parámetros con nombre para construir reportes tabulares o líneas continuas sin concatenaciones manuales innecesarias.',
          'Además, los comentarios comienzan con `#` y son ignorados por el intérprete: existen para explicar *por qué* se toma una decisión, no para repetir lo obvio. La guía de estilo oficial **PEP 8** recomienda nombres descriptivos en `snake_case`, líneas claras de hasta 79–88 caracteres y un espacio después de `#` en comentarios y después de cada coma.',
        ].join('\n\n'),
        comparison: [
          '- `print("A", "B")` añade automáticamente un espacio entre `"A"` y `"B"`; en cambio, `print("A" + "B")` pega ambas cadenas sin espacio (`AB`).',
          '- Olvidar cerrar comillas o mezclar comilla simple inicial con doble final provoca `SyntaxError`.',
          '- Escribir `Print(...)` con mayúscula inicial falla con `NameError`, porque Python distingue entre mayúsculas y minúsculas.',
        ].join('\n'),
        instructions:
          'Escribe dos instrucciones `print()` para mostrar exactamente `Bienvenido a Python` en la primera línea y `Listo para programar` en la segunda.',
        initialCode: '# Escribe aquí tus dos llamadas a print()\n',
        expectedOutput: 'Bienvenido a Python\nListo para programar',
        examples: [
          {
            id: 'py-u1-l1-ejemplo-1',
            title: 'Salida con separador personalizado (sep)',
            explanation:
              'Muestra cómo `sep` evita tener que unir manualmente palabras o códigos con `+`.',
            code: [
              '# Registro de evento con separador legible',
              'print("INFO", "auth", "inicio_sesion", sep=" | ")',
              'print(2026, 12, 2, sep="-")',
            ].join('\n'),
            expectedOutput: 'INFO | auth | inicio_sesion\n2026-12-2',
          },
          {
            id: 'py-u1-l1-ejemplo-2',
            title: 'Continuar en la misma línea con end',
            explanation:
              'Demuestra cómo dos llamadas a `print()` pueden escribir en una única línea usando `end`.',
            code: [
              'print("Estado:", end=" ")',
              'print("operativo")',
              'print("Carga:", 100, "%", sep="")',
            ].join('\n'),
            expectedOutput: 'Estado: operativo\nCarga:100%',
          },
        ],
        exercises: [
          {
            id: 'py-u1-l1-ex1',
            title: 'Saludo inicial limpio',
            prompt:
              'Escribe dos instrucciones `print()` para mostrar exactamente `Bienvenido a Python` en la primera línea y `Listo para programar` en la segunda.',
            hint: 'Cada llamada a `print("...")` agrega automáticamente un salto de línea al final.',
            initialCode: '# Escribe aquí tus dos llamadas a print()\n',
            expectedOutput: 'Bienvenido a Python\nListo para programar',
            referenceSolution: [
              'print("Bienvenido a Python")',
              'print("Listo para programar")',
            ].join('\n'),
            mustContain: ['print('],
            mustNotContain: ['input('],
          },
          {
            id: 'py-u1-l1-ex2',
            title: 'Fecha y código con sep',
            prompt:
              'Imprime los valores `"SRV"`, `"04"` y `"OK"` en una sola llamada a `print()` separados por `"-"`, y en la siguiente línea imprime `"Hora"`, `"09:30"` separados por `": "`.',
            hint: 'Añade `, sep="-"` dentro del primer `print` y `, sep=": "` en el segundo.',
            initialCode: [
              '# Completa usando el parámetro sep en ambas líneas',
              'print("SRV", "04", "OK")',
              'print("Hora", "09:30")',
            ].join('\n'),
            expectedOutput: 'SRV-04-OK\nHora: 09:30',
            referenceSolution: [
              'print("SRV", "04", "OK", sep="-")',
              'print("Hora", "09:30", sep=": ")',
            ].join('\n'),
            mustContain: ['sep='],
            mustNotContain: ['"SRV-04-OK"'],
          },
          {
            id: 'py-u1-l1-ex3',
            title: 'Corregir errores de sintaxis y mayúsculas',
            prompt:
              'El siguiente script tiene tres errores sencillos que impiden su ejecución o cambian la salida esperada. Corrígelo para que imprima `Modulo activo` y luego `Paso 1 -> Paso 2`.',
            hint: 'Convierte la primera línea en comentario con `#`, escribe `print` en minúsculas y usa el mismo tipo de comilla al abrir y cerrar.',
            initialCode: [
              'Inicio del reporte',
              'Print("Modulo activo\')',
              'print("Paso 1", end=" -> ")',
              'print("Paso 2")',
            ].join('\n'),
            expectedOutput: 'Modulo activo\nPaso 1 -> Paso 2',
            referenceSolution: [
              '# Inicio del reporte',
              'print("Modulo activo")',
              'print("Paso 1", end=" -> ")',
              'print("Paso 2")',
            ].join('\n'),
            mustContain: ['#', 'print('],
            mustNotContain: ['Print('],
          },
          {
            id: 'py-u1-l1-ex4',
            title: 'Tarjeta de resumen en una línea y cierre',
            prompt:
              'Usa tres llamadas a `print()` para construir exactamente la ficha de dos líneas mostrada en la salida esperada: la primera línea combina tres partes con `end=" | "` y la tercera imprime el total con `sep="="`.',
            hint: 'Usa `print("Curso", "Python", sep=" | ", end=" | ")` seguido de `print("Nivel", 1, sep="=")` y una última línea `print("Fin del resumen")`.',
            initialCode:
              '# Construye la primera línea uniendo "Curso", "Python" y luego "Nivel=1"\n',
            expectedOutput: 'Curso | Python | Nivel=1\nFin del resumen',
            referenceSolution: [
              'print("Curso", "Python", sep=" | ", end=" | ")',
              'print("Nivel", 1, sep="=")',
              'print("Fin del resumen")',
            ].join('\n'),
            mustContain: ['end=', 'sep='],
            mustNotContain: ['"Curso | Python | Nivel=1"'],
          },
        ],
      },
    },
    {
      title: 'Variables y tipos numéricos',
      previousTitles: [
        'Guardar un valor en una variable',
        'Asignación de Variables',
        'Cambiar el valor de una variable',
        'Tipado Dinámico',
        'Hacer cálculos con números',
        'Operaciones Matemáticas',
        'Combinar operaciones en una expresión',
        'Evaluación de Precedencia de Operadores',
      ],
      type: LessonType.EXERCISE_GUIDED,
      xpReward: 25,
      content: {
        context:
          'En aplicaciones financieras, cálculos de envío, conversiones de tiempo o métricas de rendimiento es indispensable distinguir cuándo usar división exacta (`/`), división entera (`//`) y residuo (`%`), evitando errores de redondeo o precedencia.',
        theory: [
          'En Python, una variable es un nombre que apunta a un valor en memoria mediante el operador de asignación `=`. No necesitas declarar el tipo previamente: el valor asignado determina si el dato es un entero (`int`, como `42` o `-7`) o un número decimal de coma flotante (`float`, como `3.5`). Como el tipado es dinámico, una misma variable puede reasignarse a otro valor e incluso a otro tipo, aunque por claridad conviene mantener un significado coherente.',
          'Python ofrece siete operadores aritméticos esenciales: suma (`+`), resta (`-`), multiplicación (`*`), división exacta (`/` —siempre devuelve `float`, por ejemplo `8 / 2` es `4.0`), división entera (`//` —descarta hacia abajo al entero inferior), módulo o residuo (`%`) y potencia (`**`).',
          'La precedencia sigue el orden matemático habitual: primero los paréntesis `()`, luego las potencias `**`, después `*`, `/`, `//`, `%` de izquierda a derecha, y finalmente `+` y `-`. También existen operadores compuestos como `+=`, `-=` y `*=`.',
        ].join('\n\n'),
        comparison: [
          '- `7 / 2` produce `3.5` (`float`), mientras que `7 // 2` produce `3` (`int`) y `7 % 2` produce `1`.',
          '- En números negativos, `//` redondea hacia menos infinito: `-7 // 2` es `-4`, no `-3`.',
          '- Escribir `x + 1 = total` es inválido (`SyntaxError`): el nombre de la variable que recibe el resultado siempre va a la izquierda de `=`.',
        ].join('\n'),
        instructions:
          'Define `ancho = 12` y `alto = 5`. Calcula `area` y `perimetro` usando fórmulas aritméticas e imprímelos en dos líneas.',
        initialCode: [
          'ancho = 12',
          'alto = 5',
          '# Calcula area y perimetro y muéstralos',
        ].join('\n'),
        expectedOutput: '60\n34',
        examples: [
          {
            id: 'py-u1-l2-ejemplo-1',
            title: 'División exacta, entera y residuo en empaquetado',
            explanation:
              'Calcula cuántas cajas completas de 6 unidades se llenan con 29 artículos y cuántos sobran.',
            code: [
              'articulos = 29',
              'por_caja = 6',
              'cajas = articulos // por_caja',
              'sueltos = articulos % por_caja',
              'promedio_exacto = articulos / por_caja',
              '',
              'print("Cajas:", cajas)',
              'print("Sueltos:", sueltos)',
              'print("Exacto:", round(promedio_exacto, 2))',
            ].join('\n'),
            expectedOutput: 'Cajas: 4\nSueltos: 5\nExacto: 4.83',
          },
          {
            id: 'py-u1-l2-ejemplo-2',
            title: 'Precedencia y actualización con operadores compuestos',
            explanation:
              'Muestra cómo los paréntesis cambian el resultado de una potencia combinada con multiplicación y suma.',
            code: [
              'base = 3',
              'sin_parentesis = 2 + base * 2 ** 2',
              'con_parentesis = (2 + base) * 2 ** 2',
              '',
              'acumulado = 10',
              'acumulado *= 3',
              'acumulado -= 4',
              '',
              'print(sin_parentesis, con_parentesis, acumulado)',
            ].join('\n'),
            expectedOutput: '14 20 26',
          },
        ],
        exercises: [
          {
            id: 'py-u1-l2-ex1',
            title: 'Área y perímetro de un panel',
            prompt:
              'Define `ancho = 12` y `alto = 5`. Calcula `area` y `perimetro` usando fórmulas aritméticas e imprímelos en dos líneas.',
            hint: 'El perímetro es `2 * (ancho + alto)`.',
            initialCode: [
              'ancho = 12',
              'alto = 5',
              '# Calcula area y perimetro y muéstralos',
            ].join('\n'),
            expectedOutput: '60\n34',
            referenceSolution: [
              'ancho = 12',
              'alto = 5',
              'area = ancho * alto',
              'perimetro = 2 * (ancho + alto)',
              'print(area)',
              'print(perimetro)',
            ].join('\n'),
            mustContain: ['ancho', 'alto', '*'],
            mustNotContain: ['60', '34'],
          },
          {
            id: 'py-u1-l2-ex2',
            title: 'Conversión de segundos con // y %',
            prompt:
              'Una pista de audio dura `total_segundos = 195`. Calcula `minutos` completos con `//` y los `segundos` restantes con `%`, e imprime ambos valores separados por `"m "` y `"s"` en formato `3m 15s`.',
            hint: 'Cada minuto tiene `60` segundos: divide entre `60` con `//` para los minutos y usa `% 60` para el sobrante.',
            initialCode: [
              'total_segundos = 195',
              'minutos = 0',
              'segundos = 0',
              'print(f"{minutos}m {segundos}s")',
            ].join('\n'),
            expectedOutput: '3m 15s',
            referenceSolution: [
              'total_segundos = 195',
              'minutos = total_segundos // 60',
              'segundos = total_segundos % 60',
              'print(f"{minutos}m {segundos}s")',
            ].join('\n'),
            mustContain: ['//', '%'],
            mustNotContain: ['minutos = 3', 'segundos = 15'],
          },
          {
            id: 'py-u1-l2-ex3',
            title: 'Depurar cálculo de descuento y precedencia',
            prompt:
              'El código pretende calcular el precio final tras aplicar un 20 % de descuento sobre `precio = 80` y luego dividir el pago en 2 cuotas exactas. Corrige los paréntesis y el operador de división para obtener `64.0` y `32.0`.',
            hint: 'Usa `/` en lugar de `//` para que el descuento y la cuota conserven resultado `float`.',
            initialCode: [
              'precio = 80',
              'tasa = 20',
              'final = precio - precio * tasa // 100',
              'cuota = final // 2',
              'print(final)',
              'print(cuota)',
            ].join('\n'),
            expectedOutput: '64.0\n32.0',
            referenceSolution: [
              'precio = 80',
              'tasa = 20',
              'final = precio - (precio * tasa / 100)',
              'cuota = final / 2',
              'print(final)',
              'print(cuota)',
            ].join('\n'),
            mustContain: ['/'],
            mustNotContain: ['64.0', '32.0'],
          },
          {
            id: 'py-u1-l2-ex4',
            title: 'Simulador de puntos con potencias y actualización',
            prompt:
              'Un jugador comienza con `puntos = 10`. Primero duplica su puntaje (`*= 2`), luego suma un bono de nivel igual a `3 ** 2` (`+=`), y finalmente calcula cuántas medallas completas de `7` puntos obtiene (`// 7`) y cuánto sobra (`% 7`). Imprime puntos finales, medallas y sobrante en tres líneas.',
            hint: 'Tras duplicar (`20`) y sumar `3 ** 2` (`9`), `puntos` vale `29`; `29 // 7` da `4` y `29 % 7` da `1`.',
            initialCode: [
              'puntos = 10',
              '# Aplica las actualizaciones y calcula medallas y sobrante',
            ].join('\n'),
            expectedOutput: '29\n4\n1',
            referenceSolution: [
              'puntos = 10',
              'puntos *= 2',
              'puntos += 3 ** 2',
              'medallas = puntos // 7',
              'sobrante = puntos % 7',
              'print(puntos)',
              'print(medallas)',
              'print(sobrante)',
            ].join('\n'),
            mustContain: ['*=', '+=', '**', '//', '%'],
            mustNotContain: ['29'],
          },
        ],
      },
    },
    {
      title: 'Cadenas y f-strings',
      previousTitles: [
        'Crear mensajes con texto y variables',
        'Manipulación de Cadenas',
        'Reparar un cálculo y un mensaje',
        'Arregla el Script Roto',
      ],
      type: LessonType.EXERCISE_FREE,
      xpReward: 30,
      content: {
        context:
          'Los datos reales provenientes de archivos CSV, formularios o bitácoras suelen llegar con espacios sobrantes, mayúsculas inconsistentes y separadores fijos. Limpiarlos y formatearlos con f-strings permite presentar recibos, reportes e identificadores consistentes.',
        theory: [
          'En Python, una cadena (`str`) es una secuencia ordenada e **inmutable** de caracteres Unicode. Inmutable significa que métodos como `.strip()` o `.lower()` no alteran la cadena original: siempre devuelven una **nueva cadena**, por lo que debes guardar el resultado en una variable si deseas conservarlo.',
          'Puedes acceder a caracteres individuales mediante índices desde `0` (o negativos desde `-1` para el final) y extraer subcadenas mediante **slicing** con `texto[inicio:fin]` (donde `inicio` es inclusivo y `fin` exclusivo) o `texto[inicio:fin:paso]`.',
          'Para transformar texto destacan `.strip()` (quita espacios/saltos en ambos extremos), `.lower()` / `.upper()` / `.title()`, `.replace(viejo, nuevo)` y `.split(separador)` (que divide una cadena en una lista de partes). Para construir texto dinámico, las **f-strings** (`f"...{expresion}..."`) permiten interpolar variables y aplicar especificadores tras dos puntos, como `f"{precio:.2f}"` (dos decimales) o `f"{codigo:03d}"` (relleno de ceros a 3 dígitos).',
        ].join('\n\n'),
        comparison: [
          '- Llamar a `texto.strip()` sin reasignar (`texto = texto.strip()`) deja `texto` intacto porque las cadenas son inmutables.',
          '- Intentar modificar un carácter con `texto[0] = "A"` lanza `TypeError`.',
          '- En `texto[1:4]`, el carácter en el índice `4` queda fuera; para invertir una cadena se usa el modismo `texto[::-1]`.',
        ].join('\n'),
        instructions:
          'Limpia `entrada = "  Ada_Lovelace  "` quitando los espacios exteriores y pasándolo a minúsculas en `usuario`, luego imprímelo.',
        initialCode: [
          'entrada = "  Ada_Lovelace  "',
          '# Limpia y convierte a minúsculas',
          'usuario = ""',
          'print(usuario)',
        ].join('\n'),
        expectedOutput: 'ada_lovelace',
        examples: [
          {
            id: 'py-u1-l3-ejemplo-1',
            title: 'Limpieza, división y slicing de un código',
            explanation:
              'Normaliza una línea con espacios y guiones y extrae sus componentes.',
            code: [
              'registro = "  usr_ANA_42  "',
              'limpio = registro.strip().lower()',
              'partes = limpio.split("_")',
              'inicial = partes[1][0].upper()',
              '',
              'print(limpio)',
              'print(partes)',
              'print("Inicial:", inicial)',
            ].join('\n'),
            expectedOutput: "usr_ana_42\n['usr', 'ana', '42']\nInicial: A",
          },
          {
            id: 'py-u1-l3-ejemplo-2',
            title: 'f-strings con formato numérico y alineación',
            explanation:
              'Formatea precios con dos decimales e identificadores con ceros a la izquierda.',
            code: [
              'folio = 7',
              'producto = "Teclado"',
              'precio = 49.5',
              '',
              'print(f"Folio #{folio:04d} | {producto:<10} | ${precio:.2f}")',
            ].join('\n'),
            expectedOutput: 'Folio #0007 | Teclado    | $49.50',
          },
        ],
        exercises: [
          {
            id: 'py-u1-l3-ex1',
            title: 'Normalizar un nombre de usuario',
            prompt:
              'Limpia `entrada = "  Ada_Lovelace  "` quitando los espacios exteriores y pasándolo a minúsculas en `usuario`, luego imprímelo.',
            hint: 'Puedes encadenar `entrada.strip().lower()`.',
            initialCode: [
              'entrada = "  Ada_Lovelace  "',
              '# Limpia y convierte a minúsculas',
              'usuario = ""',
              'print(usuario)',
            ].join('\n'),
            expectedOutput: 'ada_lovelace',
            referenceSolution: [
              'entrada = "  Ada_Lovelace  "',
              'usuario = entrada.strip().lower()',
              'print(usuario)',
            ].join('\n'),
            mustContain: ['.strip()', '.lower()'],
            mustNotContain: ['"ada_lovelace"'],
          },
          {
            id: 'py-u1-l3-ex2',
            title: 'Extraer prefijo y sufijo con slicing',
            prompt:
              'Dada `referencia = "DEV-2026-AR"`, extrae los primeros 3 caracteres en `area` y los últimos 2 en `pais` usando slicing, e imprime `Area: DEV | Pais: AR`.',
            hint: '`referencia[:3]` toma los tres primeros caracteres y `referencia[-2:]` los dos últimos.',
            initialCode: [
              'referencia = "DEV-2026-AR"',
              '# Usa slicing para obtener area y pais',
              'area = ""',
              'pais = ""',
              'print(f"Area: {area} | Pais: {pais}")',
            ].join('\n'),
            expectedOutput: 'Area: DEV | Pais: AR',
            referenceSolution: [
              'referencia = "DEV-2026-AR"',
              'area = referencia[:3]',
              'pais = referencia[-2:]',
              'print(f"Area: {area} | Pais: {pais}")',
            ].join('\n'),
            mustContain: ['[', ':', 'f"'],
            mustNotContain: ['"DEV"', '"AR"'],
          },
          {
            id: 'py-u1-l3-ex3',
            title: 'Corregir inmutabilidad olvidada y reemplazo',
            prompt:
              'El siguiente programa intenta quitar `"#"` y convertir los guiones en espacios sobre `etiqueta = "  #python-basico  "`, pero imprime el texto original sin cambios. Corrígelo para imprimir `Python Basico`.',
            hint: 'Reasigna `etiqueta = ...` con cada transformación o encadénalas en una sola asignación.',
            initialCode: [
              'etiqueta = "  #python-basico  "',
              'etiqueta.strip()',
              'etiqueta.replace("#", "")',
              'etiqueta.replace("-", " ")',
              'etiqueta.title()',
              'print(etiqueta)',
            ].join('\n'),
            expectedOutput: 'Python Basico',
            referenceSolution: [
              'etiqueta = "  #python-basico  "',
              'etiqueta = etiqueta.strip()',
              'etiqueta = etiqueta.replace("#", "")',
              'etiqueta = etiqueta.replace("-", " ")',
              'etiqueta = etiqueta.title()',
              'print(etiqueta)',
            ].join('\n'),
            mustContain: ['=', '.replace(', '.title()'],
            mustNotContain: ['"Python Basico"'],
          },
          {
            id: 'py-u1-l3-ex4',
            title: 'Formatear línea de factura desde texto crudo',
            prompt:
              'Recibes `linea = " 9 ; cuaderno ; 12.5 "`. Separa sus campos por `";"`, limpia espacios alrededor del nombre, convierte los números y muestra exactamente `Item 009 - Cuaderno: $12.50`.',
            hint: 'Después de `partes = linea.split(";")`, usa `int(partes[0].strip())`, `partes[1].strip().title()` y `float(partes[2].strip())`.',
            initialCode: [
              'linea = " 9 ; cuaderno ; 12.5 "',
              '# Separa por ";", limpia y formatea con f-string',
            ].join('\n'),
            expectedOutput: 'Item 009 - Cuaderno: $12.50',
            referenceSolution: [
              'linea = " 9 ; cuaderno ; 12.5 "',
              'partes = linea.split(";")',
              'codigo = int(partes[0].strip())',
              'nombre = partes[1].strip().title()',
              'precio = float(partes[2].strip())',
              'print(f"Item {codigo:03d} - {nombre}: ${precio:.2f}")',
            ].join('\n'),
            mustContain: ['.split(', ':03d', ':.2f'],
            mustNotContain: ['"Item 009 - Cuaderno: $12.50"'],
          },
        ],
      },
    },
    {
      title: 'Booleanos, `None` y conversiones seguras',
      previousTitles: ['Valores verdadero y falso', 'Álgebra Booleana'],
      type: LessonType.PROJECT,
      xpReward: 35,
      content: {
        context:
          'Antes de tomar decisiones o guardar registros, los programas reciben textos que deben convertirse a números, valores opcionales representados con `None` y colecciones que pueden estar vacías. Entender *truthiness* e identidad con `is None` evita errores sutiles de validación.',
        theory: [
          'El tipo `bool` solo posee dos valores: `True` y `False` (con inicial mayúscula). Suelen nacer de comparaciones (`==`, `!=`, `<`, `<=`, `>`, `>=`) o de evaluar si un valor representa presencia o ausencia (**truthiness**). En Python son considerados *falsy* (`bool(x) == False`): `False`, `None`, `0`, `0.0`, `""`, `[]`, `{}` y `set()`. Cualquier número distinto de cero o colección/texto no vacío es *truthy*.',
          '`None` es un objeto único (`NoneType`) que representa explícitamente "sin valor" o dato ausente; no equivale a `0` ni a `""`. Para comprobar si una variable es `None`, el estilo idiomático es `valor is None` o `valor is not None`, nunca `== None`.',
          'Dado que Python tiene **tipado fuerte** además de dinámico, no suma implícitamente `"5" + 3` (`TypeError`): exige conversiones explícitas con `int()`, `float()`, `str()` y `bool()`. Atención: `bool("False")` devuelve `True` porque `"False"` es una cadena no vacía.',
        ].join('\n\n'),
        comparison: [
          '- `int("3.5")` lanza `ValueError`; primero convierte a `float("3.5")` si el texto incluye decimales.',
          '- `bool("0")` es `True` (es texto de longitud 1), mientras que `bool(0)` es `False`.',
          '- Comparar con `is None` comprueba identidad del objeto único `None`; usar `==` funciona en tipos simples pero puede fallar con objetos personalizados.',
        ].join('\n'),
        instructions:
          'Tienes `unidades_txt = "4"` y `precio_txt = "7.5"`. Convierte cada dato al tipo adecuado, calcula `total` y muestra su valor junto con el nombre de su tipo (`float`).',
        initialCode: [
          'unidades_txt = "4"',
          'precio_txt = "7.5"',
          '# Convierte ambos textos y calcula total',
          'total = 0',
          'print(total, type(total).__name__)',
        ].join('\n'),
        expectedOutput: '30.0 float',
        examples: [
          {
            id: 'py-u1-l4-ejemplo-1',
            title: 'Conversiones entre texto, enteros, flotantes y booleanos',
            explanation:
              'Compara las conversiones válidas y muestra la diferencia entre `bool(0)` y `bool("0")`.',
            code: [
              'cantidad = int("12")',
              'precio = float("4.50")',
              'total = cantidad * precio',
              '',
              'print(total, type(total).__name__)',
              'print(bool(0), bool("0"), bool(""))',
            ].join('\n'),
            expectedOutput: '54.0 float\nFalse True False',
          },
          {
            id: 'py-u1-l4-ejemplo-2',
            title: 'Uso de None como marcador de valor opcional',
            explanation:
              'Muestra cómo distinguir entre un descuento de `0` y un descuento no asignado (`None`).',
            code: [
              'descuento_a = None',
              'descuento_b = 0',
              '',
              'print(descuento_a is None, descuento_b is None)',
              'print(descuento_a is not None, bool(descuento_b))',
            ].join('\n'),
            expectedOutput: 'True False\nFalse False',
          },
        ],
        exercises: [
          {
            id: 'py-u1-l4-ex1',
            title: 'Sumar textos numéricos convertidos',
            prompt:
              'Tienes `unidades_txt = "4"` y `precio_txt = "7.5"`. Convierte cada dato al tipo adecuado, calcula `total` y muestra su valor junto con el nombre de su tipo (`float`).',
            hint: 'Multiplica `int(unidades_txt) * float(precio_txt)`.',
            initialCode: [
              'unidades_txt = "4"',
              'precio_txt = "7.5"',
              '# Convierte ambos textos y calcula total',
              'total = 0',
              'print(total, type(total).__name__)',
            ].join('\n'),
            expectedOutput: '30.0 float',
            referenceSolution: [
              'unidades_txt = "4"',
              'precio_txt = "7.5"',
              'total = int(unidades_txt) * float(precio_txt)',
              'print(total, type(total).__name__)',
            ].join('\n'),
            mustContain: ['int(', 'float('],
            mustNotContain: ['30.0'],
          },
          {
            id: 'py-u1-l4-ex2',
            title: 'Verificar None y truthiness de campos',
            prompt:
              'Evalúa tres datos de un perfil: `apodo = None`, `bio = ""` y `puntos = 15`. Imprime en tres líneas si `apodo` es `None`, si `bio` tiene contenido (`bool(bio)`) y si `puntos` es distinto de cero (`bool(puntos)`).',
            hint: 'Usa `print(apodo is None)`, `print(bool(bio))` y `print(bool(puntos))`.',
            initialCode: [
              'apodo = None',
              'bio = ""',
              'puntos = 15',
              '# Imprime las tres comprobaciones booleanas',
            ].join('\n'),
            expectedOutput: 'True\nFalse\nTrue',
            referenceSolution: [
              'apodo = None',
              'bio = ""',
              'puntos = 15',
              'print(apodo is None)',
              'print(bool(bio))',
              'print(bool(puntos))',
            ].join('\n'),
            mustContain: ['is None', 'bool('],
            mustNotContain: ['== None'],
          },
          {
            id: 'py-u1-l4-ex3',
            title: 'Depurar error de conversión decimal y bool("False")',
            prompt:
              'El siguiente bloque intenta obtener la parte entera de `"12.9"` (`12`) y comprobar si `activo_txt = "False"` representa verdadero o falso comparándolo explícitamente con `"True"`. Corrige las dos líneas erróneas.',
            hint: 'Convierte `"12.9"` primero con `float(...)` y luego con `int(...)`; para `es_activo`, compara `activo_txt == "True"`.',
            initialCode: [
              'precio_txt = "12.9"',
              'activo_txt = "False"',
              'entero = int(precio_txt)',
              'es_activo = bool(activo_txt)',
              'print(entero, es_activo)',
            ].join('\n'),
            expectedOutput: '12 False',
            referenceSolution: [
              'precio_txt = "12.9"',
              'activo_txt = "False"',
              'entero = int(float(precio_txt))',
              'es_activo = activo_txt == "True"',
              'print(entero, es_activo)',
            ].join('\n'),
            mustContain: ['float(', '== "True"'],
            mustNotContain: ['12, False'],
          },
          {
            id: 'py-u1-l4-ex4',
            title: 'Contar cifras de un producto y detectar dato ausente',
            prompt:
              'Dado `lote_txt = "25"`, `factor_txt = "4"` y `nota = None`, calcula el producto entero (`100`), convierte ese resultado a texto para obtener cuántas cifras tiene con `len()`, e imprime en una línea `Producto: 100 | Cifras: 3 | Con nota: False`.',
            hint: '`con_nota = nota is not None` y `cifras = len(str(producto))`.',
            initialCode: [
              'lote_txt = "25"',
              'factor_txt = "4"',
              'nota = None',
              '# Calcula producto, cifras y con_nota',
            ].join('\n'),
            expectedOutput: 'Producto: 100 | Cifras: 3 | Con nota: False',
            referenceSolution: [
              'lote_txt = "25"',
              'factor_txt = "4"',
              'nota = None',
              'producto = int(lote_txt) * int(factor_txt)',
              'cifras = len(str(producto))',
              'con_nota = nota is not None',
              'print(f"Producto: {producto} | Cifras: {cifras} | Con nota: {con_nota}")',
            ].join('\n'),
            mustContain: ['int(', 'str(', 'len(', 'is not None'],
            mustNotContain: ['"Producto: 100'],
          },
        ],
      },
    },
  ],
  exam: {
    title: 'Examen de la Unidad 1: Fundamentos y datos básicos',
    description:
      'Valida el dominio de `print()`, variables, aritmética, cadenas, f-strings, `None` y conversiones de tipo. Aprobar este examen otorga **100 XP** y desbloquea la **Unidad 2**.',
    passingScore: 70,
    xpReward: 100,
    theoryQuestions: [
      {
        id: 'py-u1-q1',
        prompt: '¿Cuál es la salida exacta del siguiente fragmento?',
        codeSnippet: 'print("A", "B", sep="-", end="!")\nprint("C")',
        options: ['A-B!\\nC', 'A-B!C', 'A B!C', 'A-B\\n!C'],
        correctIndex: 1,
        explanation:
          '`sep="-"` separa `"A"` y `"B"` con un guion; `end="!"` reemplaza el salto de línea final por `"!"`, así que `"C"` se imprime inmediatamente en la misma línea.',
      },
      {
        id: 'py-u1-q2',
        prompt: '¿Qué valor y tipo produce la expresión `9 // 2 + 8 / 4`?',
        options: ['6 (int)', '6.5 (float)', '6.0 (float)', '5.0 (float)'],
        correctIndex: 2,
        explanation:
          '`9 // 2` produce `4` (`int`) y `8 / 4` produce `2.0` (`float`). Al sumar `int` + `float`, Python promueve el resultado a `6.0` (`float`).',
      },
      {
        id: 'py-u1-q3',
        prompt: '¿Qué muestra este código en consola?',
        codeSnippet: 'curso = " python "\ncurso.strip()\nprint(len(curso))',
        options: ['6', '7', '0', '8'],
        correctIndex: 3,
        explanation:
          'Como `str` es inmutable, `curso.strip()` devuelve una nueva cadena pero no modifica `curso`, que sigue teniendo 8 caracteres incluidos los dos espacios.',
      },
      {
        id: 'py-u1-q4',
        prompt: '¿Cuál de las siguientes expresiones evalúa a `False`?',
        options: ['bool("0")', 'bool("False")', 'bool(0.0)', 'bool(" ")'],
        correctIndex: 2,
        explanation:
          '`0.0` es un número igual a cero, por lo que es *falsy*. Las otras tres opciones son cadenas no vacías (incluso `" "` tiene un espacio) y evalúan a `True`.',
      },
      {
        id: 'py-u1-q5',
        prompt:
          '¿Cuál es la forma recomendada en Python para comprobar si `respuesta` no tiene valor asignado (`None`)?',
        options: [
          'respuesta is None',
          'respuesta == "None"',
          'bool(respuesta) == False',
          'int(respuesta) == 0',
        ],
        correctIndex: 0,
        explanation:
          '`is None` compara la identidad contra el objeto único `None`; `bool(respuesta) == False` confundiría `None` con `0` o `""`.',
      },
    ],
    practicalTasks: [
      {
        id: 'py-u1-p1',
        title: 'Analizador de etiqueta de envío',
        prompt:
          'Dada la cadena `paquete = "  mx-07-express  "`, límpiala y conviértela a mayúsculas, extrae el código de país (`MX`) y el número (`07`) con slicing o `.split("-")`, suma `3` al número entero y muestra `MX | Lote: 10 | EXPRESS`.',
        hint: 'Después de `partes = paquete.strip().upper().split("-")`, convierte `partes[1]` con `int()` y súmale `3`.',
        initialCode: [
          'paquete = "  mx-07-express  "',
          '# Limpia, separa los campos, calcula el lote y muestra el resumen',
        ].join('\n'),
        expectedOutput: 'MX | Lote: 10 | EXPRESS',
        referenceSolution: [
          'paquete = "  mx-07-express  "',
          'partes = paquete.strip().upper().split("-")',
          'pais = partes[0]',
          'lote = int(partes[1]) + 3',
          'servicio = partes[2]',
          'print(f"{pais} | Lote: {lote} | {servicio}")',
        ].join('\n'),
        mustContain: ['.strip()', '.upper()', 'int(', 'f"'],
        mustNotContain: ['"MX | Lote: 10'],
      },
      {
        id: 'py-u1-p2',
        title: 'Calculadora de reparto y formato de recibo',
        prompt:
          'Tienes `monto_txt = "125"`, `personas_txt = "4"` y `propina = None`. Convierte los montos, calcula la cuota entera por persona (`//`) y el centavo/unidad sobrante (`%`), y muestra exactamente dos líneas:\n`Cuota: 31 | Resto: 1`\n`Sin propina: True`',
        hint: 'Calcula `cuota = monto // personas`, `resto = monto % personas` y `sin_propina = propina is None`.',
        initialCode: [
          'monto_txt = "125"',
          'personas_txt = "4"',
          'propina = None',
          '# Convierte, calcula e imprime las dos líneas',
        ].join('\n'),
        expectedOutput: 'Cuota: 31 | Resto: 1\nSin propina: True',
        referenceSolution: [
          'monto_txt = "125"',
          'personas_txt = "4"',
          'propina = None',
          'monto = int(monto_txt)',
          'personas = int(personas_txt)',
          'cuota = monto // personas',
          'resto = monto % personas',
          'sin_propina = propina is None',
          'print(f"Cuota: {cuota} | Resto: {resto}")',
          'print(f"Sin propina: {sin_propina}")',
        ].join('\n'),
        mustContain: ['int(', '//', '%', 'is None'],
        mustNotContain: ['31', 'Resto: 1'],
      },
    ],
  },
};
