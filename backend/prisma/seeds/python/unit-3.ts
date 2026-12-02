import { LessonType, type PrismaClient } from '@prisma/client';
import type { LessonExample, LessonExerciseSeed, LessonSeed, SectionSeed } from '../types';
import { getLegacyPythonSeed } from './legacy';

type E = [string, string, string, string, string, string, string];
type X = [string, string, string, string, string];
const ex = ([id,title,prompt,hint,initialCode,expectedOutput,referenceSolution]: E): LessonExerciseSeed =>
  ({ id,title,prompt,hint,initialCode,expectedOutput,referenceSolution });
const lesson = (title: string, theory: string, examples: X[], exercises: E[]): LessonSeed => ({
  title,type:LessonType.EXERCISE_GUIDED,xpReward:100,
  content:{
    context:'Procesa colecciones y reportes de forma repetible, controlando el recorrido y sus casos límite.',
    theory,comparison:'Un bucle explícito facilita depuración paso a paso; una comprensión expresa una transformación pequeña. Comprueba los límites y las colecciones vacías.',
    instructions:exercises[0][2],initialCode:exercises[0][4],expectedOutput:exercises[0][5],
    examples:examples.map(([id,title,explanation,code,expectedOutput]):LessonExample=>({id,title,explanation,code,expectedOutput})),
    exercises:exercises.map(ex),
  },
});
const l1=lesson('Bucle for y range()','for visita los elementos de un iterable. range(inicio, fin, paso) genera enteros hasta antes de fin. Inicializa los acumuladores antes del bucle y actualízalos dentro de cada iteración. Un paso negativo permite contar hacia atrás; range nunca incluye su límite final. Usa _ cuando no necesites guardar el valor de la repetición.',[
['py-u3-l1-ejemplo-1','Acumular lecturas','Suma los elementos de una lista.','lecturas = [4, 7, 2]\ntotal = 0\nfor valor in lecturas:\n    total += valor\nprint(total)','13'],
['py-u3-l1-ejemplo-2','Repetir una acción','range limita el número de repeticiones.','for _ in range(3):\n    print("Pulso")','Pulso\nPulso\nPulso'],
],[
['py-u3-l1-ex1','Imprimir una etiqueta tres veces','Imprime Pulso OK exactamente 3 veces, una por línea, con range(3).','Usa for _ in range(3) y coloca print dentro del bloque.','# Repite el mensaje tres veces','Pulso OK\nPulso OK\nPulso OK','for _ in range(3):\n    print("Pulso OK")'],
['py-u3-l1-ex2','Contar temperaturas altas','Cuenta las temperaturas mayores que 25 en [18, 27, 31, 25].','Recorre la lista y aumenta el contador cuando temp > 25.','temperaturas = [18, 27, 31, 25]\ncalurosos = 0\n# Cuenta las temperaturas mayores que 25','2','temperaturas = [18, 27, 31, 25]\ncalurosos = 0\nfor temp in temperaturas:\n    if temp > 25:\n        calurosos += 1\nprint(calurosos)'],
['py-u3-l1-ex3','Corregir el acumulador','Suma los enteros del 1 al 5 inclusive y muestra 15.','Inicializa total antes del bucle y usa range(1, 6).','total = 0\nfor numero in range(1, 5):\n    total = numero\nprint(total)','15','total = 0\nfor numero in range(1, 6):\n    total += numero\nprint(total)'],
['py-u3-l1-ex4','Cuenta regresiva con paso negativo','Recorre 10, 8, 6, 4 y 2 omitiendo 4.','Usa continue antes del print cuando n sea 4.','for n in range(10, 1, -2):\n    # Omite 4 y muestra el resto','10\n8\n6\n2','for n in range(10, 1, -2):\n    if n == 4:\n        continue\n    print(n)'],
]);
const l2=lesson('Bucle while, break, continue y else en bucles','while repite mientras su condición sea verdadera; actualiza el estado para garantizar avance. break termina el bucle y continue salta a la siguiente vuelta. El else del bucle corre si termina sin break. Revisa cuidadosamente dónde cambian los contadores para evitar bucles infinitos. En búsquedas, for else permite distinguir entre hallar un caso y agotar el rango.',[
['py-u3-l2-ejemplo-1','Avanzar hasta el umbral','Actualiza el valor y el contador en cada vuelta.','valor = 10\npasos = 0\nwhile valor < 40:\n    valor += 10\n    pasos += 1\nprint(pasos)','3'],
['py-u3-l2-ejemplo-2','Buscar un divisor','else indica que el bucle terminó sin encontrar divisor.','n = 11\nfor d in range(2, n):\n    if n % d == 0:\n        print("compuesto")\n        break\nelse:\n    print("primo")','primo'],
],[
['py-u3-l2-ex1','Contar pasos hasta cuarenta','Empieza en 10, suma 10 hasta llegar a 40 y muestra las vueltas.','En cada vuelta actualiza valor y pasos.','valor = 10\npasos = 0\n# Repite hasta llegar a 40','3','valor = 10\npasos = 0\nwhile valor < 40:\n    valor += 10\n    pasos += 1\nprint(pasos)'],
['py-u3-l2-ex2','Sumar múltiplos sin treinta','Suma 10, 20, 40 y 50; omite 30 usando continue.','Salta 30 antes de sumar m a total.','total = 0\nfor m in range(10, 51, 10):\n    # Omite 30 y suma el resto','120','total = 0\nfor m in range(10, 51, 10):\n    if m == 30:\n        continue\n    total += m\nprint(total)'],
['py-u3-l2-ex3','Imprimir del uno al cinco sin tres','Muestra 1, 2, 4 y 5 con while y continue.','Incrementa antes de saltar el valor 3.','numero = 0\nwhile numero < 5:\n    numero += 1\n    # Omite 3 y muestra los demás','1\n2\n4\n5','numero = 0\nwhile numero < 5:\n    numero += 1\n    if numero == 3:\n        continue\n    print(numero)'],
['py-u3-l2-ex4','Detectar un primo con for else','Prueba si 29 tiene un divisor; muestra primo si no lo tiene.','Alinea else con for y usa break al hallar divisor.','candidato = 29\nfor d in range(2, candidato):\n    # Busca divisor exacto\n    pass\nelse:\n    print("primo")','primo','candidato = 29\nfor d in range(2, candidato):\n    if candidato % d == 0:\n        print("compuesto")\n        break\nelse:\n    print("primo")'],
]);
const l3=lesson('enumerate(), zip(), any() y all()','enumerate(iterable, start=1) entrega índice y elemento. zip combina iterables paralelos hasta el más corto. any detecta al menos un verdadero y all exige que todos lo sean; all([]) es True. Estos iteradores evitan índices manuales y mantienen juntos los valores relacionados. Convierte el iterador en lista si necesitas recorrerlo varias veces.',[
['py-u3-l3-ejemplo-1','Numerar tareas','enumerate produce número y elemento en una pasada.','tareas = ["Revisar PR", "Correr tests"]\nfor n, tarea in enumerate(tareas, start=1):\n    print(f"{n}. {tarea}")','1. Revisar PR\n2. Correr tests'],
['py-u3-l3-ejemplo-2','Combinar listas paralelas','zip empareja precios y cantidades para calcular el total.','precios = [10, 3]\ncantidades = [2, 5]\nprint(sum(p * c for p, c in zip(precios, cantidades)))','35'],
],[
['py-u3-l3-ex1','Numerar tareas','Imprime tareas numeradas desde 1 con formato numero. tarea.','Usa enumerate(tareas, start=1).','tareas = ["Revisar PR", "Correr tests", "Desplegar"]\n# Enumera tareas','1. Revisar PR\n2. Correr tests\n3. Desplegar','tareas = ["Revisar PR", "Correr tests", "Desplegar"]\nfor numero, tarea in enumerate(tareas, start=1):\n    print(f"{numero}. {tarea}")'],
['py-u3-l3-ex2','Calcular una compra con zip','Con precios [12, 5] y cantidades [3, 6], calcula el total.','Multiplica precio por cantidad recorriendo zip.','precios = [12, 5]\ncantidades = [3, 6]\n# Calcula el total','66','precios = [12, 5]\ncantidades = [3, 6]\nprint(sum(precio * cant for precio, cant in zip(precios, cantidades)))'],
['py-u3-l3-ex3','Validar lecturas positivas','Imprime True solo cuando lecturas no esté vacía y todos sus valores sean positivos.','Combina bool(lecturas) con all(x > 0 for x in lecturas).','lecturas = []\n# Comprueba que existan y sean positivas','False','lecturas = []\nvalido = bool(lecturas) and all(x > 0 for x in lecturas)\nprint(valido)'],
['py-u3-l3-ex4','Listar productos con stock','Numera desde 1 solo productos con stock mayor que cero.','Usa enumerate(zip(...), start=1) y filtra cantidad > 0.','productos = ["Té", "Café", "Pan"]\nstock = [4, 0, 2]\n# Muestra productos disponibles','1. Té\n3. Pan','productos = ["Té", "Café", "Pan"]\nstock = [4, 0, 2]\nfor indice, (producto, cantidad) in enumerate(zip(productos, stock), start=1):\n    if cantidad > 0:\n        print(f"{indice}. {producto}")'],
]);
const l4=lesson('Comprensiones de listas, conjuntos y diccionarios','Las comprensiones transforman colecciones en una expresión. La cláusula if filtra; la comprensión de conjunto elimina duplicados y la de diccionario calcula valores por clave. Prefiere un bucle explícito cuando la expresión se vuelve difícil de leer.',[
['py-u3-l4-ejemplo-1','Limpiar etiquetas','Filtra vacíos y normaliza texto.','entradas = [" Sol ", "", "MAR"]\nlimpias = [e.strip().lower() for e in entradas if e.strip()]\nprint(limpias)',"['sol', 'mar']"],
['py-u3-l4-ejemplo-2','Índice de precios','zip relaciona frutas con precios.','frutas = ["pera", "uva"]\nprecios = [3, 5]\nprint({f: p for f, p in zip(frutas, precios)})',"{'pera': 3, 'uva': 5}"],
],[
['py-u3-l4-ex1','Normalizar entradas','Quita espacios, pasa a minúsculas y descarta vacíos.','Usa strip y lower; filtra con if e.strip().','entradas = ["  sol ", "", "  LUNA", " ", "mar"]\n# Crea limpias',"['sol', 'luna', 'mar']",'entradas = ["  sol ", "", "  LUNA", " ", "mar"]\nlimpias = [e.strip().lower() for e in entradas if e.strip()]\nprint(limpias)'],
['py-u3-l4-ex2','Crear diccionario de precios','Relaciona pera, uva y kiwi con precios 3, 5 y 4.','Usa comprensión de diccionario con zip.','frutas = ["pera", "uva", "kiwi"]\nprecios = [3, 5, 4]\n# Construye el diccionario',"{'pera': 3, 'uva': 5, 'kiwi': 4}",'frutas = ["pera", "uva", "kiwi"]\nprecios = [3, 5, 4]\nprecios_por_fruta = {f: p for f, p in zip(frutas, precios)}\nprint(precios_por_fruta)'],
['py-u3-l4-ex3','Limpiar negativos y conservar únicos','Reemplaza negativos por 0 en [-3, 4, -1, 4, 2] y muestra únicos ordenados.','Crea una comprensión de conjunto con valor condicional.','datos = [-3, 4, -1, 4, 2]\n# Crea y ordena el conjunto','[0, 2, 4]','datos = [-3, 4, -1, 4, 2]\nunicos = {n if n > 0 else 0 for n in datos}\nprint(sorted(unicos))'],
['py-u3-l4-ex4','Crear vistas de registros','Imprime la lista de aprobados y los nombres únicos en mayúsculas, ordenados.','Usa una comprensión de lista y otra de conjunto. Ordena el conjunto antes de imprimir.','registros = [("Ana", 85), ("Luis", 55), ("Eva", 92), ("Ana", 90)]\n# Crea aprobados y nombres',"[('Ana', 85), ('Eva', 92), ('Ana', 90)]\n['ANA', 'EVA', 'LUIS']",'registros = [("Ana", 85), ("Luis", 55), ("Eva", 92), ("Ana", 90)]\naprobados = [(nombre, nota) for nombre, nota in registros if nota >= 70]\nnombres = {nombre.upper() for nombre, _ in registros}\nprint(aprobados)\nprint(sorted(nombres))'],
]);

export async function getUnit3(prisma: PrismaClient): Promise<SectionSeed> {
  const section = (await getLegacyPythonSeed(prisma)).sections[2];
  const previousLessons = section.lessons;
  section.concept = { slug:'bucles-e-iteracion',previousSlugs:[section.concept.slug],title:'Bucles, iteración y comprensiones',description:'Recorre datos, controla la repetición y transforma colecciones con iteradores y comprensiones.',orderIndex:3 };
  section.lessons = [l1,l2,l3,l4].map((current,index)=>({...current,previousTitle:previousLessons[index]?.title,previousTitles:previousLessons[index]?.previousTitle?[previousLessons[index].previousTitle]:[]}));
  return section;
}
