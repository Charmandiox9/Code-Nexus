import { LessonType, type PrismaClient } from '@prisma/client';
import type { LessonExample, LessonExerciseSeed, LessonSeed, SectionSeed } from '../types';
import { getLegacyPythonSeed } from './legacy';

type E=[string,string,string,string,string,string,string];
type X=[string,string,string,string,string];
const ex=([id,title,prompt,hint,initialCode,expectedOutput,referenceSolution]:E):LessonExerciseSeed=>({id,title,prompt,hint,initialCode,expectedOutput,referenceSolution});
const lesson=(title:string,theory:string,examples:X[],exercises:E[]):LessonSeed=>({
 title,type:LessonType.EXERCISE_GUIDED,xpReward:100,
 content:{context:'Las colecciones permiten consultar pertenencia, agrupar eventos y administrar colas de trabajo de forma clara.',
 theory,comparison:'Un set representa pertenencia sin duplicados y no conserva orden; dict mantiene pares clave-valor. Counter y defaultdict expresan conteos y agrupaciones, mientras deque ofrece operaciones eficientes en ambos extremos.',
 instructions:exercises[0][2],initialCode:exercises[0][4],expectedOutput:exercises[0][5],
 examples:examples.map(([id,title,explanation,code,expectedOutput]):LessonExample=>({id,title,explanation,code,expectedOutput})),
 exercises:exercises.map(ex),
 }
});
const sets=lesson('Conjuntos (set) y operaciones algebraicas','set almacena elementos únicos y permite pertenencia rápida. &, |, - y ^ representan intersección, unión, diferencia y diferencia simétrica. Los conjuntos no tienen orden; ordena los resultados cuando necesites salida determinista. Usa tuplas para representar coordenadas inmutables dentro de un set.',[
['py-u5-l2-ejemplo-1','Intersección y unión','Las operaciones algebraicas comparan categorías sin duplicados.','backend = {"python", "sql", "api"}\ndatos = {"python", "sql", "estadistica"}\nprint(sorted(backend & datos))\nprint(sorted(backend | datos))',"['python', 'sql']\n['api', 'estadistica', 'python', 'sql']"],
['py-u5-l2-ejemplo-2','Eliminar duplicados en orden','dict.fromkeys elimina duplicados sin perder orden de entrada.','eventos = ["login", "ver", "ver", "editar"]\nprint(list(dict.fromkeys(eventos)))',"['login', 'ver', 'editar']"],
],[
['py-u5-l2-ex1','Comparar conjuntos de tecnologías','Calcula y muestra la lista ordenada de tecnologías compartidas y la unión de ambos equipos.','Usa &, | y sorted para hacer determinista la salida.','backend = {"python", "sql", "api"}\ndatos = {"python", "sql", "estadistica"}\n# Muestra intersección y unión',"['python', 'sql']\n['api', 'estadistica', 'python', 'sql']",'backend = {"python", "sql", "api"}\ndatos = {"python", "sql", "estadistica"}\nprint(sorted(backend & datos))\nprint(sorted(backend | datos))'],
['py-u5-l2-ex2','Verificar inclusión de categorías','Convierte lista_a y lista_b en conjuntos e imprime si {"pan", "cafe"} está incluido en a.','Convierte cada lista con set() y comprueba el subconjunto con <=.','lista_a = ["pan", "leche", "cafe"]\nlista_b = ["leche", "te"]\na = set(lista_a)\nb = set(lista_b)\n# Comprueba subconjunto y elementos compartidos',"True\n['leche']",'lista_a = ["pan", "leche", "cafe"]\nlista_b = ["leche", "te"]\na = set(lista_a)\nb = set(lista_b)\nprint({"pan", "cafe"} <= a)\nprint(sorted(a & b))'],
['py-u5-l2-ex3','Guardar coordenadas en un conjunto','Corrige el código para guardar [1, 2] y [3, 4] como coordenadas únicas y muestra la cantidad.','Inicializa con set() y convierte cada lista en tuple antes de add().','coordenadas = {}\n# Agrega las coordenadas [1, 2] y [3, 4]','2','coordenadas = set()\ncoordenadas.add(tuple([1, 2]))\ncoordenadas.add(tuple([3, 4]))\nprint(len(coordenadas))'],
['py-u5-l2-ex4','Eliminar duplicados conservando orden','Obtén la lista de eventos únicos conservando su orden original y muestra cuántos duplicados quitaste.','Usa list(dict.fromkeys(eventos)) y resta las longitudes.','eventos = ["login", "ver", "ver", "editar", "login", "salir"]\n# Conserva orden y cuenta repetidos',"['login', 'ver', 'editar', 'salir']\n2",'eventos = ["login", "ver", "ver", "editar", "login", "salir"]\nunicos = list(dict.fromkeys(eventos))\neliminados = len(eventos) - len(unicos)\nprint(unicos)\nprint(eliminados)'],
]);
const collections=lesson('Biblioteca collections (Counter, defaultdict, deque)','Counter cuenta ocurrencias y ofrece most_common. defaultdict crea un valor inicial al consultar una clave ausente, por ejemplo list para agrupar o int para contar. deque permite añadir y retirar elementos por ambos extremos; popleft implementa una cola FIFO y maxlen conserva solo los elementos recientes.',[
['py-u5-l4-ejemplo-1','Contar eventos con Counter','Counter cuenta cada valor y lista los más frecuentes.','from collections import Counter\nvotos = ["python", "js", "python", "rust", "python", "js"]\nprint(Counter(votos).most_common(2))',"[('python', 3), ('js', 2)]"],
['py-u5-l4-ejemplo-2','Agrupar palabras por longitud','defaultdict(list) crea la lista al encontrar cada longitud.','from collections import defaultdict\ngrupos = defaultdict(list)\nfor palabra in ["sol", "casa", "mar"]:\n    grupos[len(palabra)].append(palabra)\nprint(dict(grupos))',"{3: ['sol', 'mar'], 4: ['casa']}"],
],[
['py-u5-l4-ex1','Contar votos con Counter','Cuenta los votos y muestra el más frecuente, el total de votos y el conteo de la clave go.','Usa Counter(votos), most_common(1) y consulta una clave ausente.','from collections import Counter\nvotos = ["python", "js", "python", "rust", "python", "js"]\n# Cuenta votos y consulta go',"('python', 3)\n6\n0",'from collections import Counter\nvotos = ["python", "js", "python", "rust", "python", "js"]\nconteo = Counter(votos)\nprint(conteo.most_common(1)[0])\nprint(sum(conteo.values()))\nprint(conteo["go"])'],
['py-u5-l4-ex2','Agrupar palabras por longitud','Agrupa palabras por su longitud con defaultdict(list) y muestra el grupo de longitud 3.','Añade cada palabra con grupos[len(p)].append(p).','from collections import defaultdict\npalabras = ["sol", "casa", "mar", "luna", "luz"]\ngrupos = defaultdict(list)\n# Agrupa por longitud',"['sol', 'mar', 'luz']",'from collections import defaultdict\npalabras = ["sol", "casa", "mar", "luna", "luz"]\ngrupos = defaultdict(list)\nfor p in palabras:\n    grupos[len(p)].append(p)\nprint(grupos[3])'],
['py-u5-l4-ex3','Procesar una cola FIFO','Encola alfa, beta y gamma; retira el primer elemento con popleft y muestra el elemento y los restantes.','Crea deque con los elementos y no uses pop(0).','from collections import deque\ncola = deque(["alfa", "beta", "gamma"])\n# Retira el primer elemento',"alfa\n['beta', 'gamma']",'from collections import deque\ncola = deque(["alfa", "beta", "gamma"])\nprimero = cola.popleft()\nprint(primero)\nprint(list(cola))'],
['py-u5-l4-ex4','Resumir los eventos recientes','Conserva los últimos tres eventos en deque(maxlen=3) y muestra el evento más frecuente.','Crea deque(flujo, maxlen=3) y consulta Counter(...).most_common(1).','from collections import deque, Counter\nflujo = ["OK", "WARN", "ERR", "WARN", "ERR", "ERR"]\n# Cuenta solo los últimos tres',"('ERR', 2)",'from collections import deque, Counter\nflujo = ["OK", "WARN", "ERR", "WARN", "ERR", "ERR"]\nultimos = deque(flujo, maxlen=3)\nprint(Counter(ultimos).most_common(1)[0])'],
]);
export async function getUnit5(prisma:PrismaClient):Promise<SectionSeed>{
 const section=(await getLegacyPythonSeed(prisma)).sections[4];
 const old=section.lessons;
 section.concept={slug:'estructuras-de-datos',previousSlugs:[section.concept.slug],title:'Estructuras de datos, collections y numpy',description:'Elige estructuras adecuadas y procesa vectores y matrices con NumPy.',orderIndex:5};
 section.lessons=[old[0],sets,old[2],collections,old[4]].map((current,index)=>index===1||index===3?{...current,previousTitle:old[index]?.title,previousTitles:old[index]?.previousTitle?[old[index].previousTitle]:[]}:current);
 return section;
}
