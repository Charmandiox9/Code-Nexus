import type { ExamTheoryQuestionSeed, LanguageSeed, LessonExample, LessonExerciseSeed } from './types';

type Challenge = {
  name: string;
  params: string;
  body: string;
  args: [string, string, string, string, string];
  outputs: [string, string, string, string, string];
  task: string;
  hint: string;
  render?: 'list';
};

const challengeSets: Challenge[][] = [
  [
    { name: 'area_rectangulo', params: 'ancho, alto', body: '    return ancho * alto', args: ['3, 4', '7, 2', '1, 9', '0, 8', '12, 5'], outputs: ['12', '14', '9', '0', '60'], task: 'calcular el área de un rectángulo a partir de sus dos lados', hint: 'Multiplica ambos parámetros y devuelve el producto.' },
    { name: 'total_sesiones', params: 'por_dia, dias', body: '    return por_dia * dias', args: ['2, 5', '3, 4', '1, 7', '0, 6', '8, 3'], outputs: ['10', '12', '7', '0', '24'], task: 'calcular cuántas sesiones se completan en varios días', hint: 'El total es la cantidad diaria multiplicada por los días.' },
    { name: 'precio_final', params: 'precio, descuento', body: '    return precio - precio * descuento // 100', args: ['100, 15', '80, 25', '50, 0', '200, 10', '40, 50'], outputs: ['85', '60', '50', '180', '20'], task: 'calcular el precio después de aplicar un descuento porcentual entero', hint: 'Calcula primero la parte descontada y réstala al precio.' },
    { name: 'segundos_totales', params: 'minutos, segundos', body: '    return minutos * 60 + segundos', args: ['2, 5', '1, 30', '0, 45', '3, 0', '10, 12'], outputs: ['125', '90', '45', '180', '612'], task: 'convertir una duración expresada en minutos y segundos a segundos', hint: 'Cada minuto contiene 60 segundos; luego suma los segundos extra.' },
    { name: 'promedio', params: 'primero, segundo, tercero', body: '    return (primero + segundo + tercero) / 3', args: ['6, 9, 12', '1, 2, 3', '10, 10, 10', '0, 3, 6', '4, 8, 12'], outputs: ['9.0', '2.0', '10.0', '3.0', '8.0'], task: 'obtener el promedio de tres mediciones', hint: 'Suma las tres mediciones y divide el total entre tres.' },
    { name: 'perimetro', params: 'ancho, alto', body: '    return 2 * (ancho + alto)', args: ['3, 4', '5, 2', '1, 1', '0, 6', '12, 8'], outputs: ['14', '14', '4', '12', '40'], task: 'calcular el perímetro de un rectángulo', hint: 'Suma ancho y alto y cuenta dos lados de cada medida.' },
    { name: 'coordenada', params: 'origen, desplazamiento', body: '    return origen + desplazamiento', args: ['40, 5', '0, 7', '-3, 8', '12, -2', '100, 25'], outputs: ['45', '7', '5', '10', '125'], task: 'calcular una coordenada final al sumar un desplazamiento al origen', hint: 'La posición final resulta de sumar origen y desplazamiento.' },
  ],
  [
    { name: 'es_mayor_de_edad', params: 'edad', body: '    return edad >= 18', args: ['20', '17', '18', '0', '65'], outputs: ['True', 'False', 'True', 'False', 'True'], task: 'decidir si una edad alcanza el mínimo de 18 años', hint: 'Compara la edad con 18 usando el operador de inclusión del límite.' },
    { name: 'clasificar_temperatura', params: 'grados', body: '    if grados < 10:\n        return "frio"\n    if grados <= 25:\n        return "templado"\n    return "calido"', args: ['5', '18', '30', '10', '25'], outputs: ['frio', 'templado', 'calido', 'templado', 'templado'], task: 'clasificar una temperatura como frio (<10), templado (10..25) o calido (>25)', hint: 'Evalúa primero el límite inferior y después el superior.' },
    { name: 'puede_enviar', params: 'activo, saldo', body: '    return activo and saldo >= 5', args: ['True, 8', 'False, 12', 'True, 4', 'True, 5', 'False, 0'], outputs: ['True', 'False', 'False', 'True', 'False'], task: 'autorizar el envío solo a cuentas activas con saldo de al menos 5', hint: 'Ambas condiciones deben cumplirse, así que combínalas con and.' },
    { name: 'clasificar_puntaje', params: 'puntaje', body: '    if puntaje >= 90:\n        return "A"\n    if puntaje >= 70:\n        return "B"\n    return "C"', args: ['95', '82', '60', '90', '70'], outputs: ['A', 'B', 'C', 'A', 'B'], task: 'asignar A desde 90, B desde 70 y C al resto', hint: 'Prueba primero el umbral más alto para no clasificarlo antes como B.' },
    { name: 'costo_envio', params: 'subtotal', body: '    if subtotal >= 50:\n        return 0\n    return 6', args: ['30', '50', '49', '100', '0'], outputs: ['6', '0', '6', '0', '6'], task: 'devolver envío gratis para compras de 50 o más y 6 en los demás casos', hint: 'El caso gratuito ocurre cuando subtotal es mayor o igual que 50.' },
    { name: 'esta_en_rango', params: 'valor, minimo, maximo', body: '    return minimo <= valor <= maximo', args: ['5, 1, 9', '0, 1, 9', '10, 1, 9', '1, 1, 9', '9, 1, 9'], outputs: ['True', 'False', 'False', 'True', 'True'], task: 'comprobar si un valor está dentro de un intervalo inclusivo', hint: 'El valor debe ser al menos el mínimo y como máximo el límite superior.' },
    { name: 'puede_acceder', params: 'rol, clave_correcta', body: '    return rol == "admin" and clave_correcta', args: ['"admin", True', '"lector", True', '"admin", False', '"admin", True', '"invitado", False'], outputs: ['True', 'False', 'False', 'True', 'False'], task: 'permitir acceso solo si el rol es admin y la clave fue validada', hint: 'La comparación de rol y el booleano de clave tienen que ser verdaderos.' },
  ],
  [
    { name: 'suma_hasta', params: 'limite', body: '    total = 0\n    for numero in range(1, limite + 1):\n        total += numero\n    return total', args: ['4', '1', '6', '0', '10'], outputs: ['10', '1', '21', '0', '55'], task: 'sumar todos los enteros positivos hasta el límite inclusive', hint: 'Recorre desde 1 hasta límite + 1 y acumula cada número.' },
    { name: 'contar_pares', params: 'limite', body: '    cantidad = 0\n    for numero in range(1, limite + 1):\n        if numero % 2 == 0:\n            cantidad += 1\n    return cantidad', args: ['6', '1', '9', '0', '12'], outputs: ['3', '0', '4', '0', '6'], task: 'contar cuántos números pares positivos hay hasta el límite inclusive', hint: 'Recorre el rango e incrementa el contador cuando el residuo al dividir por 2 sea cero.' },
    { name: 'factorial', params: 'numero', body: '    resultado = 1\n    for factor in range(2, numero + 1):\n        resultado *= factor\n    return resultado', args: ['4', '1', '5', '0', '6'], outputs: ['24', '1', '120', '1', '720'], task: 'calcular el factorial de un entero no negativo', hint: 'Empieza el producto en 1 y multiplica por cada entero hasta numero.' },
    { name: 'contar_vocales', params: 'texto', body: '    return sum(1 for letra in texto.lower() if letra in "aeiou")', args: ['"Python"', '"casa"', '"rhythm"', '"AUDIO"', '""'], outputs: ['1', '2', '0', '4', '0'], task: 'contar las vocales de un texto sin distinguir mayúsculas', hint: 'Recorre las letras en minúscula y cuenta las que pertenecen a aeiou.' },
    { name: 'suma_pares', params: 'limite', body: '    total = 0\n    for numero in range(2, limite + 1, 2):\n        total += numero\n    return total', args: ['8', '2', '9', '1', '12'], outputs: ['20', '2', '20', '0', '42'], task: 'sumar todos los enteros pares positivos hasta el límite inclusive', hint: 'Usa un rango que avance de dos en dos y acumula sus valores.' },
    { name: 'primer_multiplo', params: 'limite, divisor', body: '    for numero in range(1, limite + 1):\n        if numero % divisor == 0:\n            return numero\n    return -1', args: ['10, 4', '7, 3', '12, 5', '0, 6', '20, 7'], outputs: ['4', '3', '5', '-1', '7'], task: 'encontrar el primer múltiplo positivo del divisor dentro del límite', hint: 'Recorre desde uno y retorna en cuanto el residuo sea cero.' },
    { name: 'cuenta_descendente', params: 'inicio', body: '    valores = []\n    while inicio > 0:\n        valores.append(inicio)\n        inicio -= 1\n    return " ".join(str(valor) for valor in valores) if valores else "sin cuenta"', args: ['3', '1', '4', '0', '2'], outputs: ['3 2 1', '1', '4 3 2 1', 'sin cuenta', '2 1'], task: 'construir una cuenta regresiva desde inicio hasta 1, separada por espacios, o indicar que no hay cuenta', hint: 'Mientras el valor sea positivo, agrégalo y luego réstale uno; cubre también inicio igual a cero.' },
  ],
  [
    { name: 'saludo', params: 'nombre', body: '    return f"Hola, {nombre}"', args: ['"Ada"', '"Lin"', '"Sam"', '""', '"Grace Hopper"'], outputs: ['Hola, Ada', 'Hola, Lin', 'Hola, Sam', 'Hola, ', 'Hola, Grace Hopper'], task: 'devolver un saludo personalizado usando el nombre recibido', hint: 'Construye y devuelve el mensaje con una f-string.' },
    { name: 'precio_con_iva', params: 'precio, tasa', body: '    return round(precio * (1 + tasa / 100), 2)', args: ['100, 19', '50, 10', '10, 0', '20, 5', '80, 12'], outputs: ['119.0', '55.0', '10.0', '21.0', '89.6'], task: 'devolver el precio con una tasa porcentual añadida', hint: 'Convierte la tasa a fracción y multiplícala por el precio base.' },
    { name: 'formatear_etiqueta', params: 'numero', body: '    return f"item-{numero:02d}"', args: ['7', '12', '0', '3', '105'], outputs: ['item-07', 'item-12', 'item-00', 'item-03', 'item-105'], task: 'crear una etiqueta item-NN con al menos dos dígitos', hint: 'Usa formato de entero con ancho mínimo 2 y relleno de ceros.' },
    { name: 'maximo', params: 'primero, segundo', body: '    if primero > segundo:\n        return primero\n    return segundo', args: ['8, 3', '2, 9', '-1, -4', '5, 5', '0, -2'], outputs: ['8', '9', '-1', '5', '0'], task: 'devolver el mayor de dos números sin imprimir dentro de la función', hint: 'Compara ambos valores y devuelve el que sea mayor; en empate cualquiera sirve.' },
    { name: 'normalizar_nombre', params: 'nombre', body: '    return nombre.strip().title()', args: ['" ada "', '"lin park"', '"SAM"', '"  jo  "', '"grace hopper"'], outputs: ['Ada', 'Lin Park', 'Sam', 'Jo', 'Grace Hopper'], task: 'quitar espacios exteriores y poner cada palabra del nombre en formato título', hint: 'Encadena strip() para los bordes y title() para las palabras.' },
    { name: 'convertir_minutos', params: 'horas, minutos', body: '    return horas * 60 + minutos', args: ['1, 15', '0, 45', '2, 0', '3, 30', '5, 5'], outputs: ['75', '45', '120', '210', '305'], task: 'devolver una duración total en minutos desde horas y minutos', hint: 'Convierte las horas multiplicando por 60 y suma los minutos restantes.' },
  ],
  [
    { name: 'suma_lista', params: 'valores', body: '    return sum(valores)', args: ['[2, 3, 4]', '[]', '[-2, 5]', '[10]', '[1, 1, 1, 1]'], outputs: ['9', '0', '3', '10', '4'], task: 'sumar todos los elementos de una lista de números', hint: 'Usa un acumulador o la función sum() incorporada.' },
    { name: 'contar_mayores', params: 'valores, umbral', body: '    return sum(1 for valor in valores if valor > umbral)', args: ['[2, 8, 5], 4', '[], 0', '[1, 2, 3], 3', '[9, 9], 8', '[-1, 0, 1], 0'], outputs: ['2', '0', '0', '2', '1'], task: 'contar los valores de la lista que superan estrictamente un umbral', hint: 'Recorre los valores y cuenta solo los que cumplen valor > umbral.' },
    { name: 'duplicar_pares', params: 'valores', body: '    return [valor * 2 for valor in valores if valor % 2 == 0]', args: ['[1, 2, 3, 4]', '[]', '[5, 7]', '[0, 2]', '[-2, 3, 6]'], outputs: ['[4, 8]', '[]', '[]', '[0, 4]', '[-4, 12]'], task: 'crear una lista con el doble de cada elemento par', hint: 'Combina una comprensión de lista con un filtro por residuo.' },
    { name: 'obtener_ciudad', params: 'registro', body: '    return registro["ciudad"]', args: ['{"nombre": "Ada", "ciudad": "Lima"}', '{"nombre": "Lin", "ciudad": "Oslo"}', '{"ciudad": "Quito"}', '{"nombre": "Sam", "ciudad": "Roma"}', '{"ciudad": "Tokyo", "zona": 3}'], outputs: ['Lima', 'Oslo', 'Quito', 'Roma', 'Tokyo'], task: 'leer el campo ciudad de un diccionario de perfil', hint: 'Accede al valor por su clave, no por posición.' },
    { name: 'unicos_ordenados', params: 'valores', body: '    return sorted(set(valores))', args: ['[3, 1, 3, 2]', '[]', '[5, 5, 4]', '[0, -1, 0]', '[8, 2, 8, 1]'], outputs: ['[1, 2, 3]', '[]', '[4, 5]', '[-1, 0]', '[1, 2, 8]'], task: 'eliminar duplicados y ordenar los números de menor a mayor', hint: 'set elimina repeticiones y sorted produce una lista ordenada.' },
    { name: 'buscar_stock', params: 'inventario, producto', body: '    return inventario.get(producto, 0)', args: ['{"te": 4, "cafe": 2}, "te"', '{}, "pan"', '{"pan": 8}, "leche"', '{"uva": 3}, "uva"', '{"a": 1, "b": 2}, "b"'], outputs: ['4', '0', '0', '3', '2'], task: 'consultar la cantidad de un producto y devolver cero si no existe', hint: 'El método get acepta un valor predeterminado para claves ausentes.' },
    { name: 'ordenar_por_longitud', params: 'palabras', body: '    return sorted(palabras, key=len)', args: ['["sol", "montaña", "rio"]', '[]', '["aa", "b", "ccc"]', '["uno", "dos"]', '["Python", "C"]'], outputs: ['[\'sol\', \'rio\', \'montaña\']', '[]', '[\'b\', \'aa\', \'ccc\']', '[\'uno\', \'dos\']', '[\'C\', \'Python\']'], task: 'ordenar palabras por su longitud ascendente', hint: 'Pasa len como clave de ordenamiento.' },
  ],
  [
    { name: 'saldo_con_bono', params: 'saldo, bono', body: '    return saldo + bono', args: ['10, 5', '0, 2', '20, 0', '-3, 8', '100, 25'], outputs: ['15', '2', '20', '5', '125'], task: 'modelar el saldo final de una cuenta después de aplicar un bono', hint: 'La operación debe devolver el nuevo estado, sin depender de variables globales.' },
    { name: 'costo_unidades', params: 'precio, cantidad', body: '    return precio * cantidad', args: ['12, 3', '5, 1', '0, 9', '7, 4', '2, 12'], outputs: ['36', '5', '0', '28', '24'], task: 'calcular el costo total de varias unidades de un producto', hint: 'El método usa el precio y la cantidad para producir el total.' },
    { name: 'duracion_total', params: 'horas, minutos', body: '    return horas * 60 + minutos', args: ['1, 25', '0, 5', '2, 0', '3, 59', '5, 10'], outputs: ['85', '5', '120', '239', '310'], task: 'representar una duración como cantidad total de minutos', hint: 'Convierte horas a minutos y suma la parte restante.' },
    { name: 'heredar_etiqueta', params: 'tipo, nombre', body: '    return f"{tipo}: {nombre}"', args: ['"Libro", "Duna"', '"Video", "Clase 1"', '"Tarea", "Informe"', '"Curso", "Python"', '"Aviso", "Listo"'], outputs: ['Libro: Duna', 'Video: Clase 1', 'Tarea: Informe', 'Curso: Python', 'Aviso: Listo'], task: 'componer una etiqueta de recurso heredando un formato común', hint: 'La especialización aporta tipo y nombre al formato compartido.' },
    { name: 'descuento_membresia', params: 'precio, porcentaje', body: '    return precio - precio * porcentaje // 100', args: ['100, 20', '80, 10', '50, 0', '60, 50', '25, 12'], outputs: ['80', '72', '50', '30', '22'], task: 'calcular el precio de membresía luego de un descuento entero', hint: 'Calcula el descuento con división entera y réstalo del precio.' },
    { name: 'minutos_restantes', params: 'total, transcurridos', body: '    return max(0, total - transcurridos)', args: ['60, 15', '30, 30', '20, 25', '100, 1', '5, 0'], outputs: ['45', '0', '0', '99', '5'], task: 'devolver los minutos restantes sin permitir valores negativos', hint: 'Resta el tiempo transcurrido y limita el resultado mínimo a cero.' },
  ],
  [
    { name: 'cuadrados', params: 'limite', body: '    for numero in range(1, limite + 1):\n        yield numero * numero', args: ['3', '1', '4', '0', '5'], outputs: ['[1, 4, 9]', '[1]', '[1, 4, 9, 16]', '[]', '[1, 4, 9, 16, 25]'], task: 'generar los cuadrados desde 1 hasta el límite sin construirlos de antemano', hint: 'Usa yield dentro del bucle y materializa el generador solo para mostrarlo.', render: 'list' },
    { name: 'leer_texto', params: 'texto', body: '    from io import StringIO\n    with StringIO(texto) as flujo:\n        contenido = flujo.read()\n    return contenido if contenido else "sin datos"', args: ['"datos"', '""', '"linea 1\\nlinea 2"', '"Python"', '"abc"'], outputs: ['datos', 'sin datos', 'linea 1\nlinea 2', 'Python', 'abc'], task: 'leer por completo un flujo temporal que debe cerrarse al salir del bloque e indicar si no contiene datos', hint: 'Envuelve el texto en StringIO, léelo dentro de with y contempla el flujo vacío.' },
    { name: 'doblar_resultado', params: 'valor', body: '    def aplicar(funcion, dato):\n        return funcion(dato) * 2\n    return aplicar(lambda numero: numero + 1, valor)', args: ['3', '0', '5', '-1', '10'], outputs: ['8', '2', '12', '0', '22'], task: 'aplicar una transformación envuelta que suma uno y duplica el resultado', hint: 'La función decoradora puede envolver la llamada y transformar su retorno.' },
    { name: 'etiqueta_modulo', params: 'numero', body: '    return f"item-{numero:02d}"', args: ['7', '1', '12', '0', '105'], outputs: ['item-07', 'item-01', 'item-12', 'item-00', 'item-105'], task: 'exponer una función reutilizable que formatea un identificador estable', hint: 'Mantén el cálculo dentro de la función para poder importarla y probarla.' },
    { name: 'cantidad_segura', params: 'texto', body: '    try:\n        return int(texto)\n    except ValueError:\n        return 0', args: ['"8"', '"x"', '"-3"', '""', '"42"'], outputs: ['8', '0', '-3', '0', '42'], task: 'convertir texto a entero y usar cero solamente ante ValueError', hint: 'Captura la excepción específica que lanza int() para texto inválido.' },
  ],
];

const unitContext = [
  'En una hoja de cálculo o un registro de tiempos, cada dato entra como parámetro y el resultado debe salir de una operación verificable. Las tareas prueban valores distintos para que la solución no dependa de una constante.',
  'Un formulario suele convertir reglas de negocio en decisiones: límites, permisos y alternativas. Probar valores justo antes y justo después del umbral evita aceptar casos incorrectos.',
  'Los reportes procesan colecciones completas y acumuladores; comprobar límites pequeños y entradas vacías ayuda a detectar errores de rango y bucles que no terminan.',
  'Las funciones pequeñas permiten reutilizar cálculos con entradas diferentes. Una buena interfaz recibe datos por parámetros y devuelve el resultado en vez de imprimirlo desde dentro.',
  'Los datos agrupados se consultan, filtran y transforman sin perder la relación entre elemento y valor. Las pruebas incluyen listas vacías, duplicados y claves ausentes.',
  'Un modelo de objetos combina datos de instancia con operaciones. Los ejercicios representan cálculos que podrían encapsularse en métodos y verifican que el resultado depende del estado recibido.',
  'Los programas robustos procesan secuencias de forma incremental, liberan recursos y limitan fallos esperados. Cada reto comprueba un caso habitual y otro límite para validar el contrato.',
];

const unitQuestions: [string, string, [string, string, string], string][][] = [
  [
    ['¿Qué valor produce una función que devuelve ancho * alto?', 'El producto de las dos medidas', ['La suma de las medidas', 'El texto de ambas medidas', 'El número de parámetros'], 'El operador * multiplica los dos valores numéricos.'],
    ['¿Qué operador asigna un valor a una variable?', '=', ['==', '!=', '>='], 'El signo igual asigna; los operadores con dos signos comparan valores.'],
    ['¿Qué tipo devuelve input() antes de convertir el dato?', 'str', ['int', 'bool', 'float'], 'La entrada del usuario es texto y requiere conversión explícita.'],
    ['¿Qué produce 7 // 2?', '3', ['3.5', '1', '4'], 'La división entera descarta la parte fraccionaria.'],
    ['¿Qué interpola una f-string con f"{nombre}"?', 'El valor actual de nombre', ['El nombre literal de la variable', 'El tipo de nombre', 'Un comentario'], 'Las llaves de la f-string evalúan la expresión.'],
  ],
  [
    ['¿Qué resultado tiene una comparación como edad >= 18?', 'Un valor booleano', ['Una lista', 'Una cadena automáticamente', 'Un bloque de código'], 'Las comparaciones evalúan a True o False.'],
    ['¿Cuándo se ejecuta el bloque else de un if?', 'Cuando la condición del if es falsa', ['Siempre después del if', 'Solo cuando hay una excepción', 'Antes de evaluar la condición'], 'else cubre los casos en que la condición no se cumple.'],
    ['¿Qué aporta elif a una cadena de decisiones?', 'Una condición alternativa que se evalúa en orden', ['Un bucle infinito', 'Una función anónima', 'Una asignación local'], 'Python prueba elif después de que las condiciones anteriores resultaron falsas.'],
    ['¿Qué exige a and para resultar verdadero?', 'Que sus dos operandos sean verdaderos', ['Que al menos uno sea verdadero', 'Que ambos sean cadenas', 'Que el primer operando sea falso'], 'and solo es verdadero si ambas condiciones lo son.'],
    ['¿Qué devuelve not False?', 'True', ['False', 'None', '0.5'], 'not invierte el valor booleano.'],
  ],
  [
    ['¿Cuál es el último valor visitado por range(1, 5)?', '4', ['5', '1', '0'], 'El límite superior de range queda excluido.'],
    ['¿Qué evita un while que actualiza su contador?', 'Que la condición siga verdadera para siempre', ['Que el bloque se ejecute una vez', 'Que exista una condición', 'Que la variable tenga un entero'], 'El progreso del estado debe hacer que la condición llegue a ser falsa.'],
    ['¿Qué hace break dentro de un bucle?', 'Termina el bucle más cercano', ['Salta solo la iteración actual', 'Reinicia el programa', 'Devuelve una lista'], 'break sale de inmediato del bucle en curso.'],
    ['¿Qué hace continue dentro de un bucle?', 'Pasa a la siguiente iteración', ['Termina todos los bucles', 'Detiene el intérprete', 'Repite la iteración anterior'], 'continue omite el resto del cuerpo para esa vuelta.'],
    ['¿Qué inicia range(2, 9, 2)?', '2, 4, 6 y 8', ['2, 4, 6, 8, 9', '0, 2, 4, 6, 8', '2, 3, 4, 5, 6, 7, 8'], 'El rango incluye inicio, excluye fin y avanza por el paso.'],
  ],
  [
    ['¿Qué instrucción entrega un resultado al código que llamó una función?', 'return', ['print', 'global', 'pass'], 'return devuelve el valor y termina esa llamada.'],
    ['¿Cómo recibe una función un dato para cada llamada?', 'Mediante un parámetro', ['Mediante un comentario', 'Mediante el nombre del archivo', 'Mediante una variable del depurador'], 'El parámetro nombra el dato que aporta el argumento al llamar.'],
    ['¿Qué es un argumento?', 'El valor suministrado en una llamada', ['El nombre definido en el encabezado', 'El resultado de print', 'Una palabra reservada para bucles'], 'El argumento proporciona el valor que recibe un parámetro.'],
    ['¿Qué ocurre al llamar una función que solo contiene print y no return explícito?', 'Devuelve None', ['Devuelve el texto impreso', 'Devuelve True', 'Lanza siempre un error'], 'Imprimir produce salida, pero no reemplaza el valor de retorno.'],
    ['¿Dónde existe normalmente una variable local?', 'Dentro de la función que la define', ['En todos los módulos', 'Solo en los comentarios', 'En el sistema operativo'], 'El alcance local limita el nombre al cuerpo de la función.'],
  ],
  [
    ['¿Qué permite una comprensión de lista con if?', 'Construir una lista filtrada y transformada', ['Cambiar una tupla en diccionario', 'Ordenar siempre de forma descendente', 'Evitar recorrer los elementos'], 'La expresión y el filtro se aplican a cada elemento recorrido.'],
    ['¿Cuál es el índice del primer elemento de una lista?', '0', ['1', '-1', 'La longitud de la lista'], 'La indexación de listas comienza en cero.'],
    ['¿Qué hace lista.append(valor)?', 'Agrega valor al final de la lista', ['Ordena la lista', 'Quita todos los elementos', 'Devuelve una copia ordenada'], 'append modifica la lista agregando un elemento al final.'],
    ['¿Cómo se consulta una clave posiblemente ausente sin KeyError?', 'diccionario.get(clave, predeterminado)', ['diccionario[clave] siempre', 'diccionario.append(clave)', 'set(diccionario)'], 'get permite ofrecer un valor de respaldo para una clave ausente.'],
    ['¿Qué propiedad tiene un set respecto a sus elementos?', 'No conserva duplicados', ['Conserva siempre el orden de inserción', 'Usa índices numéricos', 'Solo acepta cadenas'], 'Los conjuntos representan elementos únicos.'],
  ],
  [
    ['¿Qué representa self en un método de instancia?', 'La instancia actual', ['La clase base obligatoriamente', 'Una variable global', 'El primer atributo estático'], 'Python pasa la instancia como primer argumento del método.'],
    ['¿Qué hace __init__ al crear una instancia?', 'Inicializa el estado del objeto', ['Elimina la clase', 'Importa el módulo', 'Convierte todos los atributos en globales'], 'El inicializador configura cada objeto recién construido.'],
    ['¿Cómo se expresa herencia en una clase?', 'Indicando la clase base entre paréntesis', ['Usando yield', 'Asignando self a una lista', 'Llamando print en el nombre'], 'La clase base se declara en el encabezado de la clase derivada.'],
    ['¿Qué significa sobrescribir un método?', 'Definir en la subclase una versión con el mismo nombre', ['Borrar la clase base', 'Cambiar el tipo del módulo', 'Volver estático cualquier atributo'], 'La implementación de la subclase reemplaza el comportamiento heredado para esa llamada.'],
    ['¿Qué diferencia a dos instancias de una clase?', 'Cada una puede mantener sus propios atributos de instancia', ['Comparten siempre todos los valores mutables', 'Tienen necesariamente distinto código', 'Una instancia no puede tener métodos'], 'El estado de instancia pertenece a cada objeto creado.'],
  ],
  [
    ['¿Qué ventaja ofrece un generador frente a una lista grande?', 'Entrega valores bajo demanda', ['Reinicia automáticamente al agotarse', 'Ordena los valores sin compararlos', 'Cierra cualquier archivo por sí mismo'], 'yield produce cada valor a medida que el consumidor lo solicita.'],
    ['¿Qué garantiza normalmente with al salir del bloque?', 'La limpieza o cierre asociado al recurso', ['Que el bloque nunca falle', 'Que la variable quede global', 'Que el archivo se importe'], 'El administrador de contexto ejecuta el protocolo de salida incluso ante errores.'],
    ['¿Qué recibe un decorador habitual?', 'Una función y devuelve una función modificada', ['Solo una cadena', 'Una excepción obligatoria', 'Una instancia de archivo'], 'El decorador envuelve o reemplaza el objeto función.'],
    ['¿Cuándo corre el bloque __name__ == "__main__"?', 'Al ejecutar el módulo como programa principal', ['Cada vez que otra función retorna', 'Al importar cualquier módulo', 'Solo al instalar Python'], 'Al importar, __name__ suele ser el nombre del módulo, no __main__.'],
    ['¿Qué excepción conviene capturar al convertir texto con int()?', 'ValueError', ['IndexError', 'StopIteration', 'ImportError'], 'int() lanza ValueError cuando el texto no representa un entero válido.'],
  ],
];

function call(name: string, args: string): string {
  return `${name}(${args})`;
}

function displayedCall(challenge: Challenge, args: string): string {
  const invocation = call(challenge.name, args);
  return challenge.render === 'list' ? `list(${invocation})` : invocation;
}

function taskFor(challenge: Challenge, unit: number, lesson: number, exercise: number): LessonExerciseSeed {
  const args = challenge.args[exercise];
  const output = challenge.outputs[exercise];
  const signature = `def ${challenge.name}(${challenge.params}):\n    pass`;
  const solution = `def ${challenge.name}(${challenge.params}):\n${challenge.body}`;
  return {
    id: `py-u${unit}-l${lesson + 1}-p${exercise + 1}`,
    title: ['Implementación base', 'Segundo caso', 'Límite y variación', 'Prueba integrada'][exercise],
    prompt: `Implementa ${challenge.name} para ${challenge.task}. El editor evalúa la función con ${args} y muestra el valor devuelto.`,
    hint: challenge.hint,
    initialCode: `${signature}\n`,
    expectedOutput: `${output}\n`,
    referenceSolution: `${solution}\n`,
    hiddenValidation: {
      sampleHarness: `print(${displayedCall(challenge, args)})`,
      hiddenHarness: `print(${displayedCall(challenge, challenge.args[4])})`,
      hiddenExpectedOutput: `${challenge.outputs[4]}\n`,
    },
  };
}

function makeExamQuestions(unit: number): ExamTheoryQuestionSeed[] {
  return unitQuestions[unit - 1].map(([prompt, correct, wrong, explanation], index) => {
    const options = [...wrong];
    const correctIndex = (index * 3 + unit) % 4;
    options.splice(correctIndex, 0, correct);
    return { id: `py-u${unit}-concept-${index + 1}`, prompt, options, correctIndex, explanation };
  });
}

export function enrichPythonSeed(seed: LanguageSeed): LanguageSeed {
  seed.sections.forEach((section, unitIndex) => {
    const unit = unitIndex + 1;
    section.lessons.forEach((lesson, lessonIndex) => {
      const content = lesson.content;
      const challenge = challengeSets[unitIndex][lessonIndex % challengeSets[unitIndex].length];
      const originalTheory = content.theory?.trim() ?? '';
      content.theory = `${originalTheory} En una solución completa, identifica qué datos recibe cada operación, qué valor debe devolver y qué casos podrían cambiar el resultado. Las llamadas de práctica usan argumentos explícitos para que puedas seguir la evaluación paso a paso. Si una función debe producir un dato para otra parte del programa, retorna ese valor y deja la presentación a cargo de quien la llama. Al verificar, compara también los límites: cero, valores iguales al umbral, listas vacías o texto no convertible, según el concepto que estés trabajando.`;
      content.context = unitContext[unitIndex];
      content.comparison ??= `Distingue el contrato de ${lesson.title.toLowerCase()} de su presentación: calcula el resultado desde los datos recibidos, devuelve el valor y verifica un caso habitual junto con un límite.`;
      content.examples = challenge.args.slice(0, 2).map((args, index): LessonExample => ({
        id: `py-u${unit}-l${lessonIndex + 1}-ejemplo-${index + 1}`,
        title: index === 0 ? `Aplicación: ${lesson.title}` : `Variación: ${lesson.title}`,
        explanation: `Implementación ejecutable de ${challenge.task}; la segunda llamada cambia los datos para mostrar que el resultado no está fijado.`,
        code: `def ${challenge.name}(${challenge.params}):\n${challenge.body}\n\nprint(${displayedCall(challenge, args)})\n`,
        expectedOutput: `${challenge.outputs[index]}\n`,
      }));
      content.exercises = challenge.args.slice(0, 4).map((_, exerciseIndex) => taskFor(challenge, unit, lessonIndex, exerciseIndex));
    });

    const first = section.lessons[0].content.exercises![2];
    const second = section.lessons[Math.min(1, section.lessons.length - 1)].content.exercises![3];
    section.exam = {
      title: `Examen de unidad: ${section.concept.title}`,
      description: `Evalúa comprensión conceptual y aplicación ejecutable de ${section.concept.title}. La aprobación desbloquea la siguiente unidad y otorga XP.`,
      theoryQuestions: makeExamQuestions(unit),
      practicalTasks: [first, second].map((exercise, index) => ({
        ...exercise,
        id: `py-u${unit}-exam-practica-${index + 1}`,
        title: index === 0 ? 'Resolver un caso integrado' : 'Verificar un caso nuevo',
      })),
    };
  });
  return seed;
}
