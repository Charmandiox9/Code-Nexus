# Curso de TypeScript — Especificación Curricular Completa

## 1. Ficha del curso y visión pedagógica

- **Lenguaje**: TypeScript (`slug`: `typescript`, versión objetivo `5.x` / currículo `7.0`)
- **Perfil de entrada**: Desarrolladores principiantes o con nociones básicas de JavaScript que desean escribir software predecible, legible y verificado antes de ejecutarse.
- **Arquitectura curricular**: 7 unidades progresivas, 30 lecciones interactivas, 60 ejemplos ejecutables, 120 ejercicios prácticos escalonados (4 por lección) y 7 exámenes de unidad únicos (teoría + práctica integradora, `1745` XP totales).
- **Entorno de compilación y ejecución**: `tsc --strict --target ES2022 --module commonjs --moduleDetection force --noEmitOnError` seguido de ejecución determinista en Node.js 20 dentro de un `TemporaryDirectory` aislado (`worker.py`), sin dependencias npm externas ni entrada interactiva (`stdin`). **Nota de infraestructura (`U6-L04`)**: compilar `node:fs` bajo `tsc --strict` en el sandbox requerirá instalar `@types/node` en el contenedor de `worker.py` durante la fase de implementación, ya que hoy el contenedor no garantiza `@types/node` disponible.
- **Visión pedagógica**: Enseñar TypeScript como un **sistema de diseño de contratos** y no como una carga sintáctica sobre JavaScript. El estudiante avanza desde anotaciones básicas e inferencia hasta narrowing seguro, encapsulación orientada a objetos, genéricos reutilizables, modelado de estados imposibles mediante uniones discriminadas, asincronía validada ante entradas `unknown` y programación a nivel de tipos.
- **Alcance estricto de evaluación**: Los exámenes de unidad validan el dominio práctico y conceptual de los contenidos estudiados, otorgan XP y desbloquean la unidad siguiente. La plataforma funciona exclusivamente como entorno guiado de aprendizaje y práctica.

---

## 2. Mapa de progresión, desbloqueo y migración

### 2.1 Reglas de progresión y desbloqueo

1. **Acceso inicial abierto**: La lección `U1-L01` está desbloqueada desde el inicio, incluido el modo invitado (ejecución en sandbox sin persistencia de cuenta).
2. **Desbloqueo secuencial de lecciones**: Dentro de cada unidad, la lección `U<N>-L<M>` se desbloquea al completar con éxito los 4 ejercicios prácticos de `U<N>-L<M-1>`.
3. **Evaluación y paso de unidad**: Al finalizar todas las lecciones de la Unidad `N`, se habilita `Examen de la Unidad N` (`/aprender/typescript/examen/<slug>`). Aprobarlo (`passingScore >= 70`) otorga XP y desbloquea `U<N+1>-L01`.
4. **Continuidad histórica**: Los estudiantes con progreso previo conservan sus filas de `Lesson` y `Concept` reconciliadas mediante `slug`, `previousTitle` y `previousTitles`, evitando pérdida de avance o duplicación de UUIDs.

### 2.2 Tabla de migración de unidades (`Concept.slug`)

En `backend/prisma/seed.ts`, la clave única de cada unidad se construye como `typescript-${concept.slug}`. Para migrar los slugs heredados sin crear unidades duplicadas ni archivar el progreso previo de las unidades ya completadas, se debe reconciliar la relación `anterior -> nuevo` antes o durante el `upsert` de conceptos:

| Unidad | Slug legado (`typescript.ts`) | Slug nuevo propuesto | Título nuevo de unidad | Lecciones | Examen |
| --- | --- | --- | --- | --- | --- |
| Unidad 1 | `initiation` | `fundamentos-ts` | Fundamentos del sistema de tipos | 5 (`U1-L01`..`U1-L05`) | `Examen de la Unidad 1` |
| Unidad 2 | `tactical-functions` | `funciones-y-narrowing` | Funciones, uniones y narrowing | 5 (`U2-L01`..`U2-L05`) | `Examen de la Unidad 2` |
| Unidad 3 | `structural-integrity` | `interfaces-y-clases-ts` | Interfaces, contratos y POO tipada | 5 (`U3-L01`..`U3-L05`) | `Examen de la Unidad 3` |
| Unidad 4 | `quantum-generics` | `genericos-ts` | Genéricos y restricciones de tipos | 4 (`U4-L01`..`U4-L04`) | `Examen de la Unidad 4` |
| Unidad 5 | `advanced-threats` | `modelado-seguro-ts` | Modelado de dominio seguro | 3 (`U5-L01`..`U5-L03`) | `Examen de la Unidad 5` |
| Unidad 6 | `async-ops` | `asincronia-tipada-ts` | Asincronía y contratos externos | 4 (`U6-L01`..`U6-L04`) | `Examen de la Unidad 6` |
| Unidad 7 | `system-architecture` | `tipos-avanzados-ts` | Programación a nivel de tipos | 4 (`U7-L01`..`U7-L04`) | `Examen de la Unidad 7` |

### 2.3 Tabla de reconciliación de lecciones (`previousTitle` / `previousTitles`)

Dado que `findExistingLesson` asigna cada fila existente a una sola lección activa (y archiva suavemente las sobrantes con `isArchived: true` preservando su historial), cada lección nueva toma como referencia principal la lección heredada más representativa e incluye sus variantes previas en `previousTitles`:

| Código | Título nuevo | `previousTitle` principal | `previousTitles` completo (reconciliación segura) | Legadas absorbidas/archivadas tras migrar |
| --- | --- | --- | --- | --- |
| `U1-L01` | Tipado explícito, inferencia y primer chequeo estricto | `Mostrar un valor tipado` | `["Mostrar un valor tipado", "Bienvenido a la Red"]` | `Números y valores booleanos` (`Tipos Básicos: Cadenas de Neón y Enteros de Datos`), `Escribir una anotación de tipo` (`Anotaciones: Etiquetando los Constructos`) |
| `U1-L02` | Arreglos tipados, tuplas de longitud fija y propiedades `readonly` | `Crear y consultar un arreglo` | `["Crear y consultar un arreglo", "Bancos de Memoria: Arreglos", "Crear un alias para una tupla", "Patrones de Diseño: Alias de Tipos (Type Aliases)"]` | `Sumar elementos de un arreglo tipado` (`Defiende el Nodo`) |
| `U1-L03` | `any` vs `unknown` vs `never` | `Comprobar un valor unknown` | `["Comprobar un valor unknown", "El Vacío: Unknown y Never"]` | — |
| `U1-L04` | Tipos literales, `enum` vs uniones literales y `as const` | `Restringir valores con tipos literales` | `["Restringir valores con tipos literales", "Orientación de Precisión: Tipos Literales"]` | `Representar estados con un enum` (`Códigos de Estado: Enums`) |
| `U1-L05` | El operador `satisfies` y preservación de inferencia exacta | `—` (lección nueva) | `[]` | — |
| `U2-L01` | Funciones tipadas: opcionales, por defecto, `void` y sobrecargas simples | `Tipar parámetros y valores de retorno` | `["Tipar parámetros y valores de retorno", "Flujos de E/S: Parámetros y Retornos"]` | `Aceptar un parámetro opcional` (`Sistemas de Seguridad (Failsafes): Parámetros Opcionales`), `Tipar una función flecha` (`Punteros Láser: Funciones Flecha (Arrow Functions)`) |
| `U2-L02` | Uniones (`\|`), intersecciones (`&`) y alias `type` | `Representar opciones con tipos de unión` | `["Representar opciones con tipos de unión", "Módulos Híbridos: Tipos de Unión"]` | `Declarar y usar un tipo de unión` (`Anular Seguridad`) |
| `U2-L03` | Type narrowing integrado (`typeof`, `in`, `instanceof`, igualdad y truthiness) | `Comprobar una unión con typeof` | `["Comprobar una unión con typeof", "Escáneres de Seguridad: Protectores de Tipos (Type Guards)"]` | `Convertir una unión a número` (`Calibrar el Motor`), `Acceder a propiedades opcionales` (`Enrutamiento de Emergencia (Failsafe): Encadenamiento Opcional (Optional Chaining)`) |
| `U2-L04` | Predicados de tipo (`val is Tipo`) y funciones asertivas (`asserts val is Tipo`) | `—` (lección nueva) | `[]` | — |
| `U2-L05` | Tipado estricto de `RegExp` (`groups`) y `Date` en UTC | `—` (lección nueva) | `[]` | — |
| `U3-L01` | Interfaces, propiedades opcionales/`readonly`, extensión y `type` vs `interface` | `Describir un objeto con una interfaz` | `["Describir un objeto con una interfaz", "Planos: Interfaces"]` | `Extender una interfaz` (`Mejoras Modulares: Extensión (Extending)`), `Describir un objeto con tipos` (`Arregla el Protocolo`), `Proteger una propiedad con readonly` (`Libros de Registro Inmutables: Solo Lectura (Readonly)`) |
| `U3-L02` | Firmas de índice, `Record<K, V>` e interfaces para funciones y callbacks | `—` (lección nueva) | `[]` | — |
| `U3-L03` | Clases en TypeScript: modificadores de acceso, `readonly` y constructor abreviado | `Encapsular datos en una clase` | `["Encapsular datos en una clase", "Generadores de Escudos: Clases"]` | `Modelar una clase con una propiedad privada` (`Diseña el Ciber-Dron`) |
| `U3-L04` | Clases abstractas, `implements` múltiple y polimorfismo verificado | `—` (lección nueva) | `[]` | — |
| `U3-L05` | Módulos (`import type` / `.d.ts`), `declare`, `namespace` y *declaration merging* | `—` (lección nueva) | `[]` | — |
| `U4-L01` | Funciones genéricas `<T>` e inferencia automática de tipo | `Conservar el tipo con una función genérica` | `["Conservar el tipo con una función genérica", "Núcleo Polimórfico: Intro a Genéricos"]` | `Obtener un elemento con una función genérica` (`Descifra el Arreglo Multidimensional`) |
| `U4-L02` | Interfaces y clases genéricas con parámetros por defecto | `Describir un contenedor genérico` | `["Describir un contenedor genérico", "Rutinas Adaptables: Interfaces Genéricas"]` | `Crear una clase genérica` (`Contenedores Universales: Clases Genéricas`) |
| `U4-L03` | Restricciones con `extends` y contratos estructurales | `Restringir un tipo genérico con extends` | `["Restringir un tipo genérico con extends", "Límites Seguros: Restricciones Genéricas"]` | — |
| `U4-L04` | Operador `keyof` y acceso indexado seguro `<T, K extends keyof T>` | `Obtener claves con keyof` | `["Obtener claves con keyof", "Examen Final: El Operador Keyof"]` | — |
| `U5-L01` | Uniones discriminadas para estados excluyentes sin estados imposibles | `—` (lección nueva) | `[]` | — |
| `U5-L02` | Verificación exhaustiva con `never` y `assertNever` | `—` (lección nueva) | `[]` | — |
| `U5-L03` | Manejo funcional de errores con el patrón `Result<T, E>` | `—` (lección nueva) | `[]` | — |
| `U6-L01` | `Promise<T>`, `async`/`await` estricto y `Awaited<T>` | `Anotar el valor de una promesa` | `["Anotar el valor de una promesa", "Commits del Futuro: Promesas"]` | `Usar async y await` (`Sincronizando la Realidad: Async/Await`), `Tipar el resultado de una función async` (`Extracción de Datos: Peticiones (Fetches) Tipadas`), `Crear una función asíncrona tipada` (`Hackea el Mainframe`), `Obtener el tipo resuelto con Awaited` (`Extrayendo el Núcleo: Awaited`) |
| `U6-L02` | Tipado de errores en `catch (err: unknown)` y validación de datos externos | `—` (lección nueva) | `[]` | — |
| `U6-L03` | Composición concurrente tipada (`Promise.all` y `Promise.allSettled`) | `Coordinar tareas con Promise.all` | `["Coordinar tareas con Promise.all", "Hackeo en Paralelo: Promise.all"]` | `Combinar genéricos y funciones asíncronas` (`Inicialización del Omni-Sistema`) |
| `U6-L04` | Sistema de archivos tipado con `node:fs` y `fs/promises` | `—` (lección nueva) | `[]` | — |
| `U7-L01` | Utility Types esenciales (`Partial`, `Required`, `Readonly`, `Pick`, `Omit`, `NonNullable`, `ReturnType`, `Parameters`) | `Actualizar datos con un tipo de utilidad` | `["Actualizar datos con un tipo de utilidad", "Mutadores de Datos: Tipos de Utilidad"]` | `Crear un perfil parcial con Partial` (`Quiz de la Red Neuronal`) |
| `U7-L02` | Mapped Types y modificadores (`[K in keyof T]`, `+readonly`, `-?`, `as`) | `Transformar propiedades con un tipo mapeado` | `["Transformar propiedades con un tipo mapeado", "Transformación de Datos: Tipos Mapeados (Mapped Types)"]` | — |
| `U7-L03` | Conditional Types, extracción con `infer` y Template Literal Types | `—` (lección nueva) | `[]` | `Organizar valores y módulos` (`Enlace (Uplinking): Módulos`) |
| `U7-L04` | Validación composicional de esquemas en runtime con inferencia estática | `—` (lección nueva) | `[]` | — |

---

## 3. Desarrollo por unidades (Unidades 1 a 7)

### Unidad 1: Fundamentos del sistema de tipos (`fundamentos-ts`)

#### Lección U1-L01: Tipado explícito, inferencia y primer chequeo estricto

- **Código**: `U1-L01`
- **Título**: Tipado explícito, inferencia y primer chequeo estricto
- **previousTitles**: `["Mostrar un valor tipado", "Bienvenido a la Red"]`
- **Duración estimada**: `12 min`
- **xpReward**: `20`
- **Prerequisito**: Ninguno (lección abierta en modo invitado)

##### Objetivo pedagógico
Comprender cómo TypeScript verifica los tipos en tiempo de compilación antes de generar JavaScript, distinguiendo entre anotaciones explícitas (`: string`, `: number`, `: boolean`) e inferencia automática.

##### Contexto práctico
En aplicaciones reales de frontend y backend, un error frecuente es sumar un texto recibido de un formulario con un número o invertir el estado de una bandera lógica sin notarlo hasta que falla en producción. El compilador `tsc` detecta estas inconsistencias antes de que el código llegue a ejecutarse.

##### Teoría detallada
TypeScript es un superconjunto tipado de JavaScript que ejecuta un **chequeo estático** antes de emitir código ejecutable. Cuando compilas un archivo `.ts`, el compilador (`tsc`) analiza cada variable, expresión y operación para comprobar que sus tipos sean compatibles; después elimina todas las anotaciones de tipo (porque no existen en tiempo de ejecución en JavaScript) y entrega código JavaScript limpio para Node.js o el navegador.

Dispones de dos mecanismos complementarios para establecer el tipo de un dato:
1. **Anotación explícita**: colocas dos puntos y el tipo después del identificador, por ejemplo `const curso: string = "TypeScript";`, `let intentos: number = 3;` o `let activo: boolean = true;`. Es útil cuando declaras una variable sin valor inicial (`let mensaje: string;`) o cuando quieres dejar documentado un contrato exacto.
2. **Inferencia de tipos**: cuando declaras e inicializas al mismo tiempo (`const puerto = 3000;`), TypeScript deduce el tipo a partir del valor asignado (`number` si usas `let`, o incluso el literal más específico si usas `const`).

Paso a paso mental al leer una línea en TypeScript:
1. Identifica si la variable tiene anotación explícita (`: tipo`) o inferida del valor inicial.
2. Verifica que las operaciones aplicadas correspondan al tipo (`+` numérico suma; `+` con `string` concatena; `.toUpperCase()` solo existe en `string`).
3. Recuerda que bajo el modo `--strict`, usar una variable antes de asignarla o mezclar tipos incompatibles detiene la compilación con `--noEmitOnError`.

##### Comparación y errores comunes
- **Anotar todo vs confiar en la inferencia**: En variables locales con valor inicial claro (`const total = 10`), la inferencia reduce ruido visual sin perder seguridad. Reserva las anotaciones explícitas para variables sin inicialización inmediata o contratos públicos.
- **Error típico — Concatenación accidental**: En JavaScript `"10" + 5` produce `"105"` sin avisar. Si declaras `const total: number = "10" + 5;`, TypeScript bloquea el error inmediatamente porque `"10" + 5` produce `string`, no `number`.
- **Error típico — Confundir `String` con `string`**: Usa siempre los tipos primitivos en minúsculas (`string`, `number`, `boolean`) y no los objetos envolventes (`String`, `Number`, `Boolean`).

##### Visualización interactiva (`ConceptVisualizer`)
1. **Paso 1 — Escritura del código fuente `.ts`**: El desarrollador escribe `const precio: number = 15; const titulo = "Guía";`.
2. **Paso 2 — Análisis del verificador de tipos (`tsc --strict`)**: `precio` queda fijado como `number` por anotación explícita; `titulo` se infiere como texto a partir de `"Guía"`.
3. **Paso 3 — Detección temprana de fallos**: Si se intenta `precio = "gratis"`, `tsc` detiene la emisión (`--noEmitOnError`) antes de ejecutar Node.js.
4. **Paso 4 — Emisión a JavaScript y ejecución**: Una vez válido, `tsc` borra `: number` y genera JavaScript puro que Node 20 ejecuta de forma determinista.

##### Ejemplos ejecutables (`RunnableExample`)

**Ejemplo 1: Anotaciones explícitas frente a inferencia**
```ts
const plataforma: string = "CodeNexus";
let leccionesCompletadas = 1; // inferido como number
const sesionActiva: boolean = true;

leccionesCompletadas = leccionesCompletadas + 2;
console.log(`${plataforma} | lecciones: ${leccionesCompletadas} | activa: ${sesionActiva}`);
```
- `expectedOutput`:
```text
CodeNexus | lecciones: 3 | activa: true
```

**Ejemplo 2: Variable declarada con tipo antes de asignarse**
```ts
let etiquetaEstado: string;
const codigo = 200;

if (codigo === 200) {
  etiquetaEstado = "OK";
} else {
  etiquetaEstado = "ERROR";
}

console.log(codigo, etiquetaEstado);
```
- `expectedOutput`:
```text
200 OK
```

##### Ejercicios prácticos

**Ejercicio 1 (`ts-u1-l1-ex1`)**
- **Título**: Anotación explícita de cadena
- **Dificultad**: Nivel 1/4 — Calentamiento guiado
- **Habilidad evaluada**: Declarar una constante con anotación explícita `: string` e imprimirla.
- **Enunciado**: Completa la constante `lenguaje` con el texto `"TypeScript"` respetando su anotación `: string` para mostrar el saludo esperado en consola.
- **initialCode**:
```ts
const lenguaje: string = ____;
console.log("Aprendiendo " + lenguaje);
```
- **expectedOutput**:
```text
Aprendiendo TypeScript
```
- **Validación**:
  - `mustContain`: `[": string", "const lenguaje"]`
  - `mustNotContain`: `[": any"]`
  - `hiddenValidation`: Se reemplaza el valor de prueba verificando que `lenguaje` acepte únicamente cadenas y conserve la concatenación esperada.
- **Pista**: Una cadena en TypeScript se escribe entre comillas dobles o simples, por ejemplo `"TypeScript"`.

**Ejercicio 2 (`ts-u1-l1-ex2`)**
- **Título**: Inferencia numérica y booleana en cálculo diario
- **Dificultad**: Nivel 2/4 — Aplicación directa
- **Habilidad evaluada**: Combinar inferencia de tipos para `number` y `boolean` en operaciones aritméticas y lógicas.
- **Enunciado**: Calcula el total de puntos multiplicando `ejercicios` por `puntosPorEjercicio` y determina si `metaCumplida` es `true` cuando el total es mayor o igual a `40`. Imprime ambos valores separados por espacio.
- **initialCode**:
```ts
const ejercicios = 4;
const puntosPorEjercicio = 15;
const totalPuntos: number = ____;
const metaCumplida: boolean = ____;

console.log(totalPuntos, metaCumplida);
```
- **expectedOutput**:
```text
60 true
```
- **Validación**:
  - `mustContain`: `[": number", ": boolean"]`
  - `mustNotContain`: `["60", "true"]`
  - `hiddenValidation`: `hiddenHarness` evalúa la expresión con valores distintos (`ejercicios = 2`, `puntosPorEjercicio = 15`) esperando `30 false`.
- **Pista**: Usa `ejercicios * puntosPorEjercicio` para `totalPuntos` y la comparación `totalPuntos >= 40` para `metaCumplida`.

**Ejercicio 3 (`ts-u1-l1-ex3`)**
- **Título**: Corregir mezcla de texto y número en tiempo de compilación
- **Dificultad**: Nivel 3/4 — Variación, caso límite o depuración
- **Habilidad evaluada**: Identificar y reparar un error de compilación causado por intentar sumar un `string` en una variable anotada como `number`.
- **Enunciado**: El siguiente fragmento falla al compilar porque `bono` fue declarado como texto. Corrige el tipo y valor de `bono` (o conviértelo numéricamente) para que `puntajeFinal` sea un `number` válido igual a `125` y se imprima junto a `esValido`.
- **initialCode**:
```ts
const base: number = 100;
const bono: string = "25";
const puntajeFinal: number = base + bono;
const esValido: boolean = puntajeFinal > 100;

console.log(puntajeFinal, esValido);
```
- **expectedOutput**:
```text
125 true
```
- **Validación**:
  - `mustContain`: ["const puntajeFinal: number", "const esValido: boolean"]
  - `mustNotContain`: ["as any"]
  - `hiddenValidation`: Verifica que la salida numérica sea `125` sin concatenar `"10025"`.
- **Pista**: Si cambias `bono` a `number = 25` (o usas `Number(bono)`), el operador `+` realizará una suma aritmética en lugar de concatenar cadenas.

**Ejercicio 4 (`ts-u1-l1-ex4`)**
- **Título**: Resumen tipado de sesión de estudio
- **Dificultad**: Nivel 4/4 — Mini-integrador accesible
- **Habilidad evaluada**: Declarar variables explícitas e inferidas con inicialización condicional garantizada bajo `--strict`.
- **Enunciado**: Completa el bloque para calcular `minutosTotales` (`sesiones * minutosPorSesion`), asignar a `nivel` el texto `"Constante"` si `minutosTotales >= 45` o `"Inicial"` en caso contrario, e imprimir exactamente el resumen formateado.
- **initialCode**:
```ts
const estudiante: string = "Lucía";
const sesiones = 3;
const minutosPorSesion = 20;
const minutosTotales: number = ____;
let nivel: string;

if (____) {
  nivel = "Constante";
} else {
  nivel = "Inicial";
}

console.log(`${estudiante}: ${minutosTotales} min (${nivel})`);
```
- **expectedOutput**:
```text
Lucía: 60 min (Constante)
```
- **Validación**:
  - `mustContain`: ["let nivel: string", "minutosTotales: number"]
  - `mustNotContain`: [": any"]
  - `hiddenValidation`: Con `sesiones = 1` y `minutosPorSesion = 20`, el bloque debe imprimir `Lucía: 20 min (Inicial)`.
- **Pista**: Asegúrate de cubrir ambas ramas del `if`/`else` para que TypeScript confirme que `nivel` siempre tiene valor antes del `console.log`.

---

#### Lección U1-L02: Arreglos tipados, tuplas de longitud fija y propiedades `readonly`

- **Código**: `U1-L02`
- **Título**: Arreglos tipados, tuplas de longitud fija y propiedades `readonly`
- **previousTitles**: `["Crear y consultar un arreglo", "Bancos de Memoria: Arreglos", "Crear un alias para una tupla", "Patrones de Diseño: Alias de Tipos (Type Aliases)"]`
- **Duración estimada**: `14 min`
- **xpReward**: `25`
- **Prerequisito**: `U1-L01` completada

##### Objetivo pedagógico
Diferenciar colecciones homogéneas de longitud variable (`T[]`), tuplas de longitud y posición fija (`[A, B]`) y contratos de solo lectura (`readonly T[]` y `readonly [A, B]`) para evitar mutaciones accidentales.

##### Contexto práctico
Un listado de precios requiere aceptar cualquier cantidad de números del mismo tipo, mientras que una coordenada geográfica o un par `[clave, valor]` tiene exactamente dos posiciones con tipos distintos. Proteger ambos con `readonly` evita que una función auxiliar altere por error los datos originales de un componente o reporte.

##### Teoría detallada
En TypeScript existen dos formas equivalentes de anotar un arreglo homogéneo: `number[]` o `Array<number>`. Ambas describen una lista de longitud variable donde cada elemento comparte el mismo tipo. Al recorrerlos con `.map()`, `.filter()` o `.reduce()`, el compilador conoce automáticamente el tipo del elemento en cada iteración sin necesidad de anotarlo a mano.

Cuando la **cantidad exacta** y el **orden de los tipos** importan, se utiliza una **tupla**, escrita entre corchetes: `type Coordenada = [number, number];` o `type EntradaRegistro = [string, number];`. En una tupla, la posición `0` y la posición `1` conservan tipos independientes.

Para impedir mutaciones accidentales (como `.push()`, `.pop()` o reasignación por índice `lista[0] = ...`), se antepone el modificador `readonly`:
- `const puertos: readonly number[] = [80, 443];` impide llamar a `puertos.push(8080)` en compilación.
- `const punto: readonly [number, number] = [10, 20];` impide cambiar `punto[0] = 99`.
- En objetos inline, también puedes marcar propiedades individuales con `readonly`: `{ readonly id: string; nombre: string }`.

##### Comparación y errores comunes
- **Arreglo vs Tupla**: `(string | number)[]` permite cualquier longitud y cualquier orden (`[1, "a", 2]`). En cambio, `[string, number]` exige exactamente dos elementos: primero texto y después número.
- **Error típico — `const` no hace inmutable el arreglo**: Declarar `const nums: number[] = [1, 2];` impide reasignar `nums = []`, pero permite `nums.push(3)`. Solo `readonly number[]` bloquea la mutación de su contenido en compilación.
- **Error típico — Índice fuera de rango**: En un arreglo normal `T[]`, TypeScript asume por defecto que leer `arr[0]` devuelve `T`; recuerda comprobar `arr.length > 0` antes de acceder cuando la lista pueda estar vacía.

##### Visualización interactiva (`ConceptVisualizer`)
1. **Paso 1 — Arreglo homogéneo `number[]`**: Todos los casilleros aceptan `number`; se puede consultar su longitud `.length` y reducir sus elementos.
2. **Paso 2 — Tupla `[string, number]`**: Casillero `0` fijado como `string` (`"CPU"`), casillero `1` fijado como `number` (`85`). Invertir el orden falla al compilar.
3. **Paso 3 — Barrera `readonly`**: Al agregar `readonly` delante del arreglo o tupla, métodos mutadores como `.push()` o `.splice()` desaparecen de los métodos permitidos por `tsc`.
4. **Paso 4 — Lectura segura**: Los métodos que no mutan el original (`.map()`, `.filter()`, lectura por índice) siguen funcionando y devuelven arreglos nuevos.

##### Ejemplos ejecutables (`RunnableExample`)

**Ejemplo 1: Arreglos tipados y transformación sin mutar**
```ts
const precios: readonly number[] = [120, 80, 50];
const conImpuesto: number[] = precios.map((p) => p * 1.1);
const total: number = conImpuesto.reduce((acc, n) => acc + n, 0);

console.log("Original:", precios.join(","));
console.log("Total con impuesto:", total);
```
- `expectedOutput`:
```text
Original: 120,80,50
Total con impuesto: 275
```

**Ejemplo 2: Tupla fija y propiedad `readonly` en objeto**
```ts
type Coordenada = readonly [number, number];
const origen: Coordenada = [19, -99];
const sensor: { readonly id: string; ubicacion: Coordenada } = {
  id: "S-01",
  ubicacion: origen,
};

console.log(`${sensor.id} -> (${sensor.ubicacion[0]}, ${sensor.ubicacion[1]})`);
```
- `expectedOutput`:
```text
S-01 -> (19, -99)
```

##### Ejercicios prácticos

**Ejercicio 1 (`ts-u1-l2-ex1`)**
- **Título**: Consultar el primer y último puerto de un arreglo tipado
- **Dificultad**: Nivel 1/4 — Calentamiento guiado
- **Habilidad evaluada**: Anotar un arreglo `number[]` y acceder correctamente a sus índices iniciales y finales.
- **Enunciado**: Declara `puertos` como arreglo de números (`number[]`) con `[80, 443, 8080]` y muestra el primer puerto y el último separados por ` -> `.
- **initialCode**:
```ts
const puertos: ____ = [80, 443, 8080];
const primero = puertos[____];
const ultimo = puertos[____];

console.log(`${primero} -> ${ultimo}`);
```
- **expectedOutput**:
```text
80 -> 8080
```
- **Validación**:
  - `mustContain`: ["number[]", "puertos[0]"]
  - `mustNotContain`: ["any[]"]
  - `hiddenValidation`: Evalúa con `[3000, 5432]` esperando `3000 -> 5432` usando `puertos.length - 1`.
- **Pista**: El primer índice siempre es `0` y el último se obtiene con `puertos.length - 1`.

**Ejercicio 2 (`ts-u1-l2-ex2`)**
- **Título**: Modelar un registro de usuario con tupla fija
- **Dificultad**: Nivel 2/4 — Aplicación directa
- **Habilidad evaluada**: Definir y desestructurar una tupla `[string, number, boolean]` respetando la posición de cada tipo.
- **Enunciado**: Define la tupla `RegistroUsuario` para guardar `[nombre, nivel, activo]`, asigna `["Ada", 4, true]` a `registro` y desestructúrala para imprimir la línea esperada.
- **initialCode**:
```ts
type RegistroUsuario = [____, ____, ____];
const registro: RegistroUsuario = ["Ada", 4, true];
const [nombre, nivel, activo] = registro;

console.log(`${nombre} | Nivel ${nivel} | Activo: ${activo}`);
```
- **expectedOutput**:
```text
Ada | Nivel 4 | Activo: true
```
- **Validación**:
  - `mustContain`: ["type RegistroUsuario", "[string, number, boolean]"]
  - `mustNotContain`: ["any"]
  - `hiddenValidation`: Comprueba que `registro` rechace un cuarto elemento o tipos intercambiados.
- **Pista**: Coloca los tres tipos en el mismo orden que los valores de ejemplo: `string`, `number`, `boolean`.

**Ejercicio 3 (`ts-u1-l2-ex3`)**
- **Título**: Eliminar mutación accidental usando `readonly`
- **Dificultad**: Nivel 3/4 — Variación, caso límite o depuración
- **Habilidad evaluada**: Reemplazar una mutación insegura sobre un parámetro `readonly string[]` por una operación inmutable que retorne un nuevo arreglo.
- **Enunciado**: La función `agregarEtiqueta` recibe `etiquetas: readonly string[]`, por lo que `etiquetas.push(nueva)` produce error de compilación. Corrige el cuerpo para devolver un nuevo arreglo sin mutar el parámetro original.
- **initialCode**:
```ts
function agregarEtiqueta(etiquetas: readonly string[], nueva: string): string[] {
  etiquetas.push(nueva);
  return etiquetas;
}

const base: readonly string[] = ["ts", "strict"];
const ampliado = agregarEtiqueta(base, "tipos");
console.log("Base:", base.join(","));
console.log("Ampliado:", ampliado.join(","));
```
- **expectedOutput**:
```text
Base: ts,strict
Ampliado: ts,strict,tipos
```
- **Validación**:
  - `mustContain`: ["readonly string[]", "[...etiquetas, nueva]"]
  - `mustNotContain`: [".push("]
  - `hiddenValidation`: Evalúa con `base = []` y `nueva = "core"` verificando que `base` siga vacía y el retorno sea `["core"]`.
- **Pista**: Usa el operador spread `[...etiquetas, nueva]` para construir un nuevo arreglo con los elementos anteriores más `nueva`.

**Ejercicio 4 (`ts-u1-l2-ex4`)**
- **Título**: Resumen de inventario con arreglo de tuplas `readonly`
- **Dificultad**: Nivel 4/4 — Mini-integrador accesible
- **Habilidad evaluada**: Combinar `readonly`, tuplas `[string, number]` y recorrido con `.reduce()` totalmente tipado.
- **Enunciado**: Recorre la lista `carrito` (compuesta por tuplas `readonly [string, number]` de `[producto, cantidad]`) para sumar el total de unidades e imprimir los nombres unidos por ` + ` junto al total.
- **initialCode**:
```ts
type LineaCarrito = readonly [string, number];
const carrito: readonly LineaCarrito[] = [
  ["Teclado", 2],
  ["Ratón", 1],
  ["Cable", 3],
];

const nombres: string = carrito.map(([nombre]) => ____).join(" + ");
const totalUnidades: number = carrito.reduce((acc, [, cantidad]) => ____, 0);

console.log(`${nombres} = ${totalUnidades} uds`);
```
- **expectedOutput**:
```text
Teclado + Ratón + Cable = 6 uds
```
- **Validación**:
  - `mustContain`: ["readonly [string, number]", "carrito.map", "carrito.reduce"]
  - `mustNotContain`: [": any"]
  - `hiddenValidation`: Con un carrito vacío `[]`, debe devolver ` = 0 uds` sin fallar.
- **Pista**: En `map`, devuelve `nombre`; en `reduce`, devuelve `acc + cantidad`.

---

#### Lección U1-L03: `any` vs `unknown` vs `never`

- **Código**: `U1-L03`
- **Título**: `any` vs `unknown` vs `never`
- **previousTitles**: `["Comprobar un valor unknown", "El Vacío: Unknown y Never"]`
- **Duración estimada**: `14 min`
- **xpReward**: `30`
- **Prerequisito**: `U1-L02` completada

##### Objetivo pedagógico
Distinguir por qué `any` desactiva la verificación de tipos, cómo `unknown` obliga a validar antes de operar y qué representa el tipo vacío `never` en funciones que no retornan normalmente.

##### Contexto práctico
Al leer datos de `JSON.parse()`, eventos del navegador o respuestas de APIs externas, no conoces la forma exacta del valor al compilar. Usar `any` oculta errores silenciosos hasta que el programa explota en tiempo de ejecución; `unknown`, en cambio, permite recibir cualquier valor exigiendo una comprobación previa antes de usarlo.

##### Teoría detallada
TypeScript incluye tres tipos especiales en los extremos de su jerarquía:
1. **`any` (desactiva el chequeo)**: acepta cualquier valor y permite llamar cualquier método o propiedad sobre él sin que el compilador proteste. En modo `--strict`, debemos evitarlo porque propaga inseguridad a todo el código que toca ese dato.
2. **`unknown` (el tipo superior seguro)**: al igual que `any`, acepta cualquier valor (`string`, `number`, objetos, `null`), pero **prohíbe** usarlo directamente (por ejemplo, no puedes hacer `valor.toUpperCase()` ni `valor + 1`) hasta que demuestres qué tipo tiene mediante una comprobación en ejecución como `typeof valor === "string"`.
3. **`never` (el tipo vacío o imposible)**: representa un valor que nunca puede existir. Aparece como tipo de retorno de funciones que siempre lanzan un error (`throw new Error(...)`) o entran en un bucle infinito, y también cuando se descartan todas las ramas válidas de una unión.

Paso a paso para manipular un dato `unknown`:
1. Recibe el dato anotado como `unknown`.
2. Evalúa su tipo real con `typeof`, `Array.isArray` o comprobaciones de nulidad.
3. Solo dentro de la rama validada, accede a métodos específicos de ese tipo.

##### Comparación y errores comunes
- **`any` vs `unknown`**: `const a: any = 42; a.toUpperCase();` compila y falla al ejecutarse con `TypeError`. En cambio, `const b: unknown = 42; b.toUpperCase();` falla al compilar y te obliga a proteger la llamada.
- **Error típico — Usar `as string` en lugar de validar `unknown`**: Escribir `(dato as string).toUpperCase()` engaña al compilador pero no valida en ejecución; si `dato` resulta ser `100`, fallará en Node.js. Usa siempre guardas reales (`typeof dato === "string"`).
- **`void` vs `never`**: Una función `void` termina su ejecución sin devolver un valor útil (`return` implícito o `undefined`); una función `never` **jamás** llega al final de su bloque normalmente.

##### Visualización interactiva (`ConceptVisualizer`)
1. **Paso 1 — Zona `any` (sin barrera)**: Cualquier propiedad pasa sin revisión; los errores se descubren tarde en tiempo de ejecución.
2. **Paso 2 — Zona `unknown` (aduana obligatoria)**: El valor entra sin restricciones, pero `tsc` bloquea métodos propios de `string` o `number` hasta pasar una inspección.
3. **Paso 3 — Inspección `typeof`**: Dentro del bloque `if (typeof x === "string")`, el tipo se reduce de `unknown` a `string` y habilita `.trim()` o `.toUpperCase()`.
4. **Paso 4 — Zona `never` (salida sin retorno)**: Cuando una función lanza una excepción (`throw`), el flujo normal se interrumpe y su tipo de retorno es `never`.

##### Ejemplos ejecutables (`RunnableExample`)

**Ejemplo 1: Inspección segura de `unknown` antes de operar**
```ts
function formatearEntrada(dato: unknown): string {
  if (typeof dato === "string") {
    return dato.trim().toUpperCase();
  }
  if (typeof dato === "number") {
    return dato.toFixed(2);
  }
  return "TIPO_NO_SOPORTADO";
}

console.log(formatearEntrada("  hola  "));
console.log(formatearEntrada(7.5));
console.log(formatearEntrada(false));
```
- `expectedOutput`:
```text
HOLA
7.50
TIPO_NO_SOPORTADO
```

**Ejemplo 2: Función auxiliar que nunca retorna (`never`)**
```ts
function fallar(motivo: string): never {
  throw new Error("Fallo crítico: " + motivo);
}

function leerPuerto(valor: unknown): number {
  if (typeof valor === "number" && valor > 0) {
    return valor;
  }
  return fallar("puerto inválido");
}

console.log("Puerto válido:", leerPuerto(8080));
```
- `expectedOutput`:
```text
Puerto válido: 8080
```

##### Ejercicios prácticos

**Ejercicio 1 (`ts-u1-l3-ex1`)**
- **Título**: Validar un `unknown` antes de convertir a mayúsculas
- **Dificultad**: Nivel 1/4 — Calentamiento guiado
- **Habilidad evaluada**: Comprobar un parámetro `unknown` con `typeof` antes de llamar métodos de `string`.
- **Enunciado**: Completa la función `normalizarTexto` para que devuelva el texto en mayúsculas si `entrada` es `string`, o `"sin texto"` en cualquier otro caso.
- **initialCode**:
```ts
function normalizarTexto(entrada: unknown): string {
  if (____) {
    return entrada.toUpperCase();
  }
  return "sin texto";
}

console.log(normalizarTexto("nexus"));
console.log(normalizarTexto(404));
```
- **expectedOutput**:
```text
NEXUS
sin texto
```
- **Validación**:
  - `mustContain`: ["entrada: unknown", "typeof entrada === \"string\""]
  - `mustNotContain`: [": any", "as string"]
  - `hiddenValidation`: Evalúa con `null`, `true` y `"ts"` esperando `"sin texto"`, `"sin texto"` y `"TS"`.
- **Pista**: Escribe `typeof entrada === "string"` dentro del `if`.

**Ejercicio 2 (`ts-u1-l3-ex2`)**
- **Título**: Sumar valores seguros desde una lista `unknown[]`
- **Dificultad**: Nivel 2/4 — Aplicación directa
- **Habilidad evaluada**: Filtrar y operar únicamente elementos numéricos válidos dentro de un arreglo `unknown[]`.
- **Enunciado**: Implementa `sumarSoloNumeros` recorriendo un arreglo de `unknown` para sumar únicamente los valores de tipo `number` que no sean `NaN`.
- **initialCode**:
```ts
function sumarSoloNumeros(items: readonly unknown[]): number {
  let total = 0;
  for (const item of items) {
    if (____) {
      total += item;
    }
  }
  return total;
}

console.log(sumarSoloNumeros([10, "20", true, 5, NaN, 15]));
```
- **expectedOutput**:
```text
30
```
- **Validación**:
  - `mustContain`: ["unknown[]", "typeof item === \"number\"", "Number.isNaN"]
  - `mustNotContain`: [": any"]
  - `hiddenValidation`: Con `["a", null, undefined]`, debe retornar `0`.
- **Pista**: Comprueba `typeof item === "number" && !Number.isNaN(item)`.

**Ejercicio 3 (`ts-u1-l3-ex3`)**
- **Título**: Reemplazar un `any` peligroso por `unknown` + `Array.isArray`
- **Dificultad**: Nivel 3/4 — Variación, caso límite o depuración
- **Habilidad evaluada**: Sustituir una firma insegura con `any` por `unknown` manejando el caso límite cuando el dato no es un arreglo.
- **Enunciado**: La función `contarElementos` usa `any` y falla en tiempo de ejecución si recibe un número o `null`. Cambia el tipo del parámetro a `unknown`, comprueba si es un arreglo con `Array.isArray` y devuelve `0` cuando no lo sea.
- **initialCode**:
```ts
function contarElementos(carga: any): number {
  return carga.length;
}

console.log(contarElementos(["a", "b", "c"]));
console.log(contarElementos(null));
```
- **expectedOutput**:
```text
3
0
```
- **Validación**:
  - `mustContain`: ["carga: unknown", "Array.isArray(carga)"]
  - `mustNotContain`: [": any"]
  - `hiddenValidation`: Evalúa con `"hola"` (no es arreglo, debe devolver `0`, no `4`) y con `[1, 2]` (debe devolver `2`).
- **Pista**: `Array.isArray(carga)` devuelve `true` únicamente para arreglos reales, excluyendo `null` y `string`.

**Ejercicio 4 (`ts-u1-l3-ex4`)**
- **Título**: Validador estricto con retorno `never` ante fallo
- **Dificultad**: Nivel 4/4 — Mini-integrador accesible
- **Habilidad evaluada**: Integrar `unknown`, validación segura y una función auxiliar con tipo de retorno `never` capturada en bloque seguro.
- **Enunciado**: Completa `lanzarInvalido` con tipo de retorno `never` y úsala en `extraerMensaje` cuando `dato` no sea un texto no vacío. La llamada de prueba valida un caso correcto y captura el error del segundo caso para imprimir su mensaje.
- **initialCode**:
```ts
function lanzarInvalido(detalle: string): ____ {
  throw new Error(detalle);
}

function extraerMensaje(dato: unknown): string {
  if (typeof dato === "string" && dato.trim().length > 0) {
    return dato.trim();
  }
  return lanzarInvalido("Se esperaba texto no vacío");
}

console.log(extraerMensaje("  Listo  "));
try {
  extraerMensaje(123);
} catch (err) {
  if (err instanceof Error) console.log("Error:", err.message);
}
```
- **expectedOutput**:
```text
Listo
Error: Se esperaba texto no vacío
```
- **Validación**:
  - `mustContain`: [": never", "throw new Error"]
  - `mustNotContain`: [": any"]
  - `hiddenValidation`: Evalúa `extraerMensaje("   ")` confirmando que también dispara el error `Se esperaba texto no vacío`.
- **Pista**: Anota `lanzarInvalido(detalle: string): never` para indicar al compilador que esa ruta siempre interrumpe la ejecución.

---

#### Lección U1-L04: Tipos literales, `enum` vs uniones literales y `as const`

- **Código**: `U1-L04`
- **Título**: Tipos literales, `enum` vs uniones literales y `as const`
- **previousTitles**: `["Restringir valores con tipos literales", "Orientación de Precisión: Tipos Literales"]`
- **Duración estimada**: `14 min`
- **xpReward**: `30`
- **Prerequisito**: `U1-L03` completada

##### Objetivo pedagógico
Restringir valores a conjuntos cerrados usando tipos literales, elegir con criterio entre `enum` y uniones literales, y aplicar `as const` para obtener inmutabilidad profunda y tipos literales inferidos sin código extra en JavaScript.

##### Contexto práctico
Los estados de un pedido (`"pendiente" | "pagado" | "enviado"`), los roles de acceso o las opciones de configuración de un entorno no deberían aceptar cualquier `string` arbitrario. Modelarlos con precisión elimina errores tipográficos y genera cero sobrecarga en tiempo de ejecución cuando se usan uniones literales y `as const`.

##### Teoría detallada
Un **tipo literal** no representa cualquier texto o número, sino un valor exacto: `type Direccion = "Norte" | "Sur" | "Este" | "Oeste";` o `type PuertoSeguro = 443 | 8443;`. Si intentas asignar `"norte"` en minúscula, el compilador rechaza el código de inmediato.

TypeScript ofrece también la palabra clave `enum` (`enum Estado { Activo = "ACTIVO", Pausado = "PAUSADO" }`), que genera un objeto real en JavaScript en tiempo de ejecución. Sin embargo, en el ecosistema moderno de TypeScript suelen preferirse las **uniones literales** junto con objetos marcados con `as const`:
- `const ESTADOS = { ACTIVO: "ACTIVO", PAUSADO: "PAUSADO" } as const;`
- La aserción `as const` aplica **inmutabilidad profunda** en compilación (`readonly` en todas las propiedades y tuplas) e infiere cada valor como su tipo literal exacto en vez de ampliarlo a `string` o `number`.
- Puedes extraer la unión de valores desde el objeto con `type Estado = (typeof ESTADOS)[keyof typeof ESTADOS];`.

##### Comparación y errores comunes
- **`enum` vs unión literal**: Un `enum` numérico (`enum Rol { Admin, Invitado }`) asigna `0`, `1` automáticamente y acepta cualquier número en ciertas asignaciones en versiones anteriores de TS, además de generar código JavaScript adicional. Una unión literal (`"admin" | "invitado"`) desaparece por completo al compilar y resulta más directa con JSON.
- **Error típico — Ampliación de tipo (*type widening*)**: Si escribes `const cfg = { metodo: "GET" };`, TypeScript infiere `{ metodo: string }`, no `{ metodo: "GET" }`. Al pasar `cfg.metodo` a una función que espera `"GET" | "POST"`, fallará salvo que uses `as const`.
- **Error típico — Modificar un objeto `as const`**: Todas sus propiedades y arreglos internos quedan como `readonly`; intentar reasignar una propiedad producirá error de compilación.

##### Visualización interactiva (`ConceptVisualizer`)
1. **Paso 1 — Sin `as const`**: `{ rol: "admin", puertos: [80, 443] }` se infiere de forma amplia como `{ rol: string; puertos: number[] }`.
2. **Paso 2 — Con `as const`**: El mismo objeto se congela a nivel de tipos como `{ readonly rol: "admin"; readonly puertos: readonly [80, 443] }`.
3. **Paso 3 — Unión literal desde objeto**: `typeof ROLES[keyof typeof ROLES]` genera automáticamente `"admin" | "editor" | "lector"` sin duplicar definiciones.
4. **Paso 4 — Compilación limpia**: Al pasar a JavaScript, la unión literal se borra por completo (`0` bytes extra) y el objeto constante permanece simple.

##### Ejemplos ejecutables (`RunnableExample`)

**Ejemplo 1: Unión literal y `enum` de cadena en acción**
```ts
type Prioridad = "baja" | "media" | "alta";

enum Canal {
  Email = "EMAIL",
  Sms = "SMS",
}

function enviarAlerta(prioridad: Prioridad, canal: Canal): string {
  return `[${canal}] prioridad=${prioridad}`;
}

console.log(enviarAlerta("alta", Canal.Email));
```
- `expectedOutput`:
```text
[EMAIL] prioridad=alta
```

**Ejemplo 2: Objeto de configuración inmutable con `as const`**
```ts
const ENTORNO = {
  modo: "produccion",
  reintentos: 3,
  regiones: ["eu", "latam"],
} as const;

type Region = (typeof ENTORNO.regiones)[number];

function elegirRegion(region: Region): string {
  return `Despliegue en ${region} (modo: ${ENTORNO.modo})`;
}

console.log(elegirRegion("latam"));
```
- `expectedOutput`:
```text
Despliegue en latam (modo: produccion)
```

##### Ejercicios prácticos

**Ejercicio 1 (`ts-u1-l4-ex1`)**
- **Título**: Restringir direcciones válidas con unión literal
- **Dificultad**: Nivel 1/4 — Calentamiento guiado
- **Habilidad evaluada**: Declarar un alias de tipo con unión literal y usarlo como parámetro de función.
- **Enunciado**: Completa el tipo literal `Comando` para que solo acepte `"iniciar"`, `"pausar"` o `"detener"`, y devuelve el texto formateado en `ejecutarComando`.
- **initialCode**:
```ts
type Comando = ____;

function ejecutarComando(cmd: Comando): string {
  return `Acción: ${cmd}`;
}

console.log(ejecutarComando("iniciar"));
```
- **expectedOutput**:
```text
Acción: iniciar
```
- **Validación**:
  - `mustContain`: ["\"iniciar\"", "\"pausar\"", "\"detener\""]
  - `mustNotContain`: ["string;"]
  - `hiddenValidation`: Evalúa `ejecutarComando("detener")` esperando `"Acción: detener"`.
- **Pista**: Separa los tres literales de cadena usando el operador `|`.

**Ejercicio 2 (`ts-u1-l4-ex2`)**
- **Título**: Comparar `enum` numérico explícito frente a etiquetas legibles
- **Dificultad**: Nivel 2/4 — Aplicación directa
- **Habilidad evaluada**: Definir un `enum` de cadenas con valores explícitos y mapearlo de forma segura.
- **Enunciado**: Crea el `enum EstadoPedido` con miembros `Pendiente = "PENDIENTE"` y `Enviado = "ENVIADO"`, e imprime el estado correspondiente usando `EstadoPedido.Enviado`.
- **initialCode**:
```ts
enum EstadoPedido {
  ____
}

function resumen(estado: EstadoPedido): string {
  return "Estado actual -> " + estado;
}

console.log(resumen(EstadoPedido.Enviado));
```
- **expectedOutput**:
```text
Estado actual -> ENVIADO
```
- **Validación**:
  - `mustContain`: ["enum EstadoPedido", "Pendiente = \"PENDIENTE\"", "Enviado = \"ENVIADO\""]
  - `mustNotContain`: [": any"]
  - `hiddenValidation`: Evalúa `resumen(EstadoPedido.Pendiente)` esperando `"Estado actual -> PENDIENTE"`.
- **Pista**: Dentro del `enum`, separa los miembros con coma: `Pendiente = "PENDIENTE", Enviado = "ENVIADO"`.

**Ejercicio 3 (`ts-u1-l4-ex3`)**
- **Título**: Corregir ampliación de tipo con `as const`
- **Dificultad**: Nivel 3/4 — Variación, caso límite o depuración
- **Habilidad evaluada**: Resolver un error de compilación provocado porque TypeScript infiere `string` en lugar de un literal dentro de un objeto de configuración.
- **Enunciado**: Al compilar este código, `config.metodo` se infiere como `string`, lo cual no es asignable al parámetro `MetodoHttp` (`"GET" | "POST"`). Aplica `as const` en `config` para preservar el literal exacto sin cambiar la firma de `enviarPeticion`.
- **initialCode**:
```ts
type MetodoHttp = "GET" | "POST";

const config = {
  metodo: "POST",
  ruta: "/api/cursos",
};

function enviarPeticion(metodo: MetodoHttp, ruta: string): string {
  return `${metodo} ${ruta}`;
}

console.log(enviarPeticion(config.metodo, config.ruta));
```
- **expectedOutput**:
```text
POST /api/cursos
```
- **Validación**:
  - `mustContain`: ["as const"]
  - `mustNotContain`: ["as MetodoHttp", "as any"]
  - `hiddenValidation`: Verifica que `config.metodo` conserve el tipo literal `"POST"` y compile limpio bajo `--strict`.
- **Pista**: Añade `as const` justo antes del punto y coma que cierra el objeto `config`.

**Ejercicio 4 (`ts-u1-l4-ex4`)**
- **Título**: Derivar una unión literal desde un catálogo `as const`
- **Dificultad**: Nivel 4/4 — Mini-integrador accesible
- **Habilidad evaluada**: Construir una fuente única de verdad con `as const` y extraer el tipo unión de sus valores con `typeof`.
- **Enunciado**: Declara `ROLES` con `as const` conteniendo `ADMIN: "admin"`, `DOCENTE: "docente"` y `ESTUDIANTE: "estudiante"`. Completa `Rol` usando `typeof ROLES[keyof typeof ROLES]` e implementa `puedeEditar` devolviendo `true` para `"admin"` o `"docente"`.
- **initialCode**:
```ts
const ROLES = {
  ADMIN: "admin",
  DOCENTE: "docente",
  ESTUDIANTE: "estudiante",
} as const;

type Rol = ____;

function puedeEditar(rol: Rol): boolean {
  return ____;
}

console.log(puedeEditar(ROLES.DOCENTE), puedeEditar(ROLES.ESTUDIANTE));
```
- **expectedOutput**:
```text
true false
```
- **Validación**:
  - `mustContain`: ["as const", "keyof typeof ROLES"]
  - `mustNotContain`: [": any"]
  - `hiddenValidation`: Evalúa `puedeEditar(ROLES.ADMIN)` esperando `true`.
- **Pista**: Usa `(typeof ROLES)[keyof typeof ROLES]` para el tipo `Rol` y compara `rol === ROLES.ADMIN || rol === ROLES.DOCENTE`.

---

#### Lección U1-L05: El operador `satisfies` y preservación de inferencia exacta

- **Código**: `U1-L05`
- **Título**: El operador `satisfies` y preservación de inferencia exacta
- **previousTitles**: `[]`
- **Duración estimada**: `14 min`
- **xpReward**: `30`
- **Prerequisito**: `U1-L04` completada

##### Objetivo pedagógico
Validar que un valor cumpla un contrato de tipo usando el operador `satisfies` sin perder la inferencia específica de cada propiedad, y combinarlo con `as const` cuando se requiera inmutabilidad profunda y tipos literales exactos.

##### Contexto práctico
Al definir diccionarios de colores, mapas de rutas o tablas de configuración que aceptan valores heterogéneos (como `string | number[]`), anotar la variable con `: Record<string, string | number[]>` obliga a verificar manualmente cada lectura aunque ya sepas qué clave guarda un texto y cuál un arreglo. El operador `satisfies` resuelve esta tensión comprobando el contrato sin borrar la forma concreta del objeto.

##### Teoría detallada
Antes de TypeScript 4.9 existía un dilema habitual al declarar objetos de configuración:
- Si anotabas el tipo explícitamente (`const paleta: Record<string, string | number[]> = ...`), `tsc` validaba la estructura, pero **ensanchaba** cada propiedad al tipo unión completo, impidiendo llamar `paleta.primario.toUpperCase()` sin un `typeof` previo.
- Si omitías la anotación (o usabas solo `as const`), conservabas el tipo exacto de cada clave, pero `tsc` **no verificaba** si escribiste mal el nombre de una propiedad o si el valor incumplía el contrato esperado.

El operador **`satisfies`** (`expresion satisfies Tipo`) evalúa dos garantías a la vez en tiempo de compilación y desaparece por completo en el JavaScript emitido:
1. **Validación estructural**: comprueba que `expresion` sea asignable a `Tipo` (detectando claves faltantes, propiedades excesivas en literales y valores incompatibles).
2. **Preservación de inferencia**: conserva el tipo más específico inferido de `expresion`, recordando exactamente qué claves contienen `string`, `number` o tuplas concretas.

Cuando además deseas que las propiedades sean de solo lectura (`readonly`) y sus valores conserven el literal exacto (por ejemplo `"https"` en lugar de `string`), combinas ambos modificadores: `as const satisfies Tipo`.

##### Comparación y errores comunes
| Estrategia | Valida contra contrato `Tipo` | Preserva tipo específico / literal | Propiedades `readonly` profundas |
| --- | --- | --- | --- |
| `const x: Tipo = ...` | Sí | No (ensancha al contrato `Tipo`) | Solo si `Tipo` declara `readonly` |
| `const x = ... as const` | No | Sí (literales exactos) | Sí |
| `const x = ... satisfies Tipo` | Sí | Sí (preserva el tipo de cada rama) | No |
| `const x = ... as const satisfies Tipo` | Sí | Sí (literales exactos) | Sí |

- **Error típico — Usar `: Tipo` y luego forzar con `as`**: Anotar `const cfg: Config` para luego escribir `(cfg.primario as string).toUpperCase()` introduce ruido y riesgo. Reemplaza `: Config` por `satisfies Config`.
- **Error típico — Olvidar `as const` antes de `satisfies`**: Con `satisfies`, un valor `{ protocolo: "https" }` sigue siendo mutable (`string`) si no añades `as const` antes de `satisfies`.
- **Error típico — Confundir `satisfies` con `as`**: `as Tipo` fuerza una aserción peligrosa aunque el valor sea incompatible; `satisfies Tipo` verifica realmente y rechaza cualquier incumplimiento en compilación.

##### Visualización interactiva (`ConceptVisualizer`)
1. **Paso 1 — Anotación `: Config`**: `const paleta: Record<"a" | "b", string | number[]> = { a: "azul", b: [1, 2] }` ensancha `paleta.a` a `string | number[]` y bloquea `.toUpperCase()`.
2. **Paso 2 — Solo `as const`**: Conserva `"azul"` y `readonly [1, 2]`, pero no detecta si olvidaste la clave `"b"` exigida por `Config`.
3. **Paso 3 — Operador `satisfies Config`**: Valida que `"a"` y `"b"` existan con tipos permitidos y preserva `paleta.a` como `string` y `paleta.b` como `number[]`.
4. **Paso 4 — `as const satisfies Config`**: Combina validación estricta contra `Config`, tipos literales exactos (`"azul"`) e inmutabilidad profunda (`readonly`).

##### Ejemplos ejecutables (`RunnableExample`)

**Ejemplo 1: Preservar tipos heterogéneos exactos con `as const satisfies`**
```ts
type EntradaPaleta = string | readonly [number, number, number];

const paleta = {
  primario: "#1d4ed8",
  secundario: [16, 185, 129],
} as const satisfies Record<"primario" | "secundario", EntradaPaleta>;

console.log(paleta.primario.toUpperCase());
console.log(`RGB(${paleta.secundario[0]}, ${paleta.secundario[1]}, ${paleta.secundario[2]})`);
```
- `expectedOutput`:
```text
#1D4ED8
RGB(16, 185, 129)
```

**Ejemplo 2: Validar contrato de red manteniendo literales para parámetros estrictos**
```ts
type Protocolo = "http" | "https";
interface ConfigRed {
  protocolo: Protocolo;
  puerto: number;
  rutas: readonly string[];
}

const red = {
  protocolo: "https",
  puerto: 8443,
  rutas: ["/salud", "/cursos"],
} as const satisfies ConfigRed;

function abrir(proto: Protocolo, puerto: 8443): string {
  return `${proto}://localhost:${puerto}`;
}

console.log(abrir(red.protocolo, red.puerto));
console.log(red.rutas.join(" | "));
```
- `expectedOutput`:
```text
https://localhost:8443
/salud | /cursos
```

##### Ejercicios prácticos

**Ejercicio 1 (`ts-u1-l5-ex1`)**
- **Título**: Validar diccionario de temas conservando el tipo de cada entrada
- **Dificultad**: Nivel 1/4 — Calentamiento guiado
- **Habilidad evaluada**: Aplicar `satisfies Record<...>` para conservar qué clave almacena `string` y cuál `number`.
- **Enunciado**: Sustituye la anotación `: Record<"claro" | "oscuro", TemaValor>` por `satisfies Record<"claro" | "oscuro", TemaValor>` en `temas` para que `temas.claro.toUpperCase()` y `temas.oscuro + 2` compilen sin error bajo `--strict`.
- **initialCode**:
```ts
type TemaValor = string | number;
const temas: Record<"claro" | "oscuro", TemaValor> = {
  claro: "#ffffff",
  oscuro: 18,
};

console.log(temas.claro.toUpperCase());
console.log(temas.oscuro + 2);
```
- **expectedOutput**:
```text
#FFFFFF
20
```
- **Validación**:
  - `mustContain`: ["satisfies Record<\"claro\" | \"oscuro\", TemaValor>"]
  - `mustNotContain`: ["temas: Record", ": any", "as string"]
  - `hiddenValidation`: Verifica que omitir la clave `"oscuro"` siga produciendo error de compilación.
- **Pista**: Elimina `: Record<"claro" | "oscuro", TemaValor>` después de `temas` y añade `satisfies Record<"claro" | "oscuro", TemaValor>` al cierre del objeto.

**Ejercicio 2 (`ts-u1-l5-ex2`)**
- **Título**: Combinar `as const satisfies` para pasar literales exactos
- **Dificultad**: Nivel 2/4 — Aplicación directa
- **Habilidad evaluada**: Usar `as const satisfies ConfigServidor` para validar un objeto y conservar literales inmutables (`"https"` y `443`).
- **Enunciado**: Completa la declaración de `cfg` usando `as const satisfies ConfigServidor` para que `describir(cfg.protocolo, cfg.puerto)` compile sin cambiar la firma estricta de `describir`.
- **initialCode**:
```ts
interface ConfigServidor {
  protocolo: "http" | "https";
  puerto: number;
}

const cfg = {
  protocolo: "https",
  puerto: 443,
} ____;

function describir(proto: "https", puerto: 443): string {
  return `${proto}:${puerto}`;
}

console.log(describir(cfg.protocolo, cfg.puerto));
```
- **expectedOutput**:
```text
https:443
```
- **Validación**:
  - `mustContain`: ["as const satisfies ConfigServidor"]
  - `mustNotContain`: ["as \"https\"", "as 443", ": any"]
  - `hiddenValidation`: Comprueba que intentar reasignar `cfg.puerto = 80` falle por `readonly`.
- **Pista**: Escribe `as const satisfies ConfigServidor` justo después de la llave de cierre `}`.

**Ejercicio 3 (`ts-u1-l5-ex3`)**
- **Título**: Corregir pérdida de inferencia en mapa de enlaces con `Record<string, ...>`
- **Dificultad**: Nivel 3/4 — Variación, caso límite o depuración
- **Habilidad evaluada**: Identificar cómo una anotación `Record<string, string | string[]>` borra los nombres de clave reales y restaurarlos con `satisfies`.
- **Enunciado**: Este fragmento falla en `--strict` porque `enlaces.inicio` y `enlaces.etiquetas` se ensanchan a `string | string[]`. Corrige la declaración de `enlaces` usando `satisfies` para validar cada valor contra `string | string[]` sin perder ni las claves exactas ni sus tipos individuales.
- **initialCode**:
```ts
const enlaces: Record<string, string | string[]> = {
  inicio: "/inicio",
  etiquetas: ["ts", "web"],
};

console.log(enlaces.inicio.toUpperCase());
console.log(enlaces.etiquetas.join(","));
```
- **expectedOutput**:
```text
/INICIO
ts,web
```
- **Validación**:
  - `mustContain`: ["satisfies Record<string, string | string[]>"]
  - `mustNotContain`: ["enlaces: Record", "as string", ": any"]
  - `hiddenValidation`: Verifica que acceder a una clave inexistente como `enlaces.otro` falle en compilación porque `satisfies` conserva el tipo literal de claves.
- **Pista**: Quita `: Record<string, string | string[]>` y colócalo después de `satisfies` al final del objeto.

**Ejercicio 4 (`ts-u1-l5-ex4`)**
- **Título**: Tabla de tarifas verificada con propiedades nullable estrechas
- **Dificultad**: Nivel 4/4 — Mini-integrador accesible
- **Habilidad evaluada**: Combinar `satisfies Record<Plan, Tarifa>` para que TypeScript infiera `string` en un plan con etiqueta y `null` en otro sin aserciones no seguras.
- **Enunciado**: Completa la declaración de `tarifas` usando `satisfies Record<"basico" | "pro" | "empresa", Tarifa>` para que `tarifas.pro.etiqueta.toUpperCase()` compile directamente sin `!` ni comprobaciones extra, mientras `tarifas.basico.etiqueta` mantiene `null`.
- **initialCode**:
```ts
interface Tarifa {
  precio: number;
  etiqueta: string | null;
}

const tarifas = {
  basico: { precio: 0, etiqueta: null },
  pro: { precio: 19, etiqueta: "Popular" },
  empresa: { precio: 49, etiqueta: "Equipos" },
} ____;

console.log(`${tarifas.pro.etiqueta.toUpperCase()}: $${tarifas.pro.precio}`);
console.log(`Basico: $${tarifas.basico.precio} (${tarifas.basico.etiqueta ?? "Sin etiqueta"})`);
```
- **expectedOutput**:
```text
POPULAR: $19
Basico: $0 (Sin etiqueta)
```
- **Validación**:
  - `mustContain`: ["satisfies Record<\"basico\" | \"pro\" | \"empresa\", Tarifa>"]
  - `mustNotContain`: ["etiqueta!.", "as string", ": any"]
  - `hiddenValidation`: Verifica que `tarifas.empresa.etiqueta.toUpperCase()` también compile sin narrowing manual y que falte error si `precio` fuera texto.
- **Pista**: Completa con `satisfies Record<"basico" | "pro" | "empresa", Tarifa>`.

---

#### Examen de la Unidad 1: Validación de Fundamentos del Sistema de Tipos

- **Título**: `Examen · Fundamentos del sistema de tipos`
- **Descripción**: Demuestra tu dominio sobre inferencia, anotaciones, tuplas, `readonly`, `unknown`, `never`, uniones literales, `as const` y `satisfies`.
- **passingScore**: `70`
- **xpReward**: `100`
- **Prerequisito**: `U1-L05` completada
- **Desbloqueo**: Al aprobar este examen se desbloquea `U2-L01`.

##### Parte 1 — Teoría (8 preguntas únicas)

1. **`ts-u1-q1`** — *Tema: Verificación estática e inferencia*
   - **Enunciado**: ¿Qué ocurre en modo `--strict --noEmitOnError` si declaras `const total: number = "10" + 5;`?
   - **Opciones**:
     - `A`: El compilador convierte `"10"` a número automáticamente antes de ejecutar.
     - `B`: Se detiene la compilación sin emitir JavaScript porque `"10" + 5` tiene tipo `string`, incompatible con `number`.
     - `C`: Solo muestra una advertencia y ejecuta Node.js devolviendo `105`.
     - `D`: El valor de `total` pasa a ser `NaN` durante el chequeo de tipos.
   - **Respuesta correcta**: `B`
   - **Explicación**: El chequeo estático detecta la incompatibilidad entre `string` y `number` y, con `--noEmitOnError`, impide generar un archivo `.js` defectuoso.

2. **`ts-u1-q2`** — *Tema: Tuplas frente a arreglos*
   - **Enunciado**: Dado el tipo `type Par = [string, number];`, ¿cuál asignación es válida en TypeScript?
   - **Opciones**:
     - `A`: `const p: Par = ["edad", 25];`
     - `B`: `const p: Par = [25, "edad"];`
     - `C`: `const p: Par = ["edad", 25, true];`
     - `D`: `const p: Par = ["edad"];`
   - **Respuesta correcta**: `A`
   - **Explicación**: Una tupla fija exige exactamente la cantidad y el orden posicional de los tipos declarados.

3. **`ts-u1-q3`** — *Tema: Inmutabilidad en compilación (`readonly`)*
   - **Enunciado**: ¿Qué ventaja aporta declarar `const lista: readonly string[] = ["a", "b"];` frente a `const lista: string[] = ["a", "b"];`?
   - **Opciones**:
     - `A`: Congela el arreglo con `Object.freeze` automáticamente en tiempo de ejecución.
     - `B`: Permite modificar elementos por índice, pero prohíbe leer `.length`.
     - `C`: Impide en compilación invocar métodos mutadores como `.push()` o reasignar `lista[0]`.
     - `D`: Convierte el arreglo en una tupla de exactamente dos elementos.
   - **Respuesta correcta**: `C`
   - **Explicación**: `const` solo protege la referencia de la variable; `readonly` protege el contenido del arreglo durante la compilación.

4. **`ts-u1-q4`** — *Tema: `any`, `unknown` y `never`*
   - **Enunciado**: Recibes un dato `entrada: unknown` y necesitas llamar `.trim()`. ¿Qué exige el compilador antes de permitir esa llamada?
   - **Opciones**:
     - `A`: Nada, porque `unknown` permite todos los métodos igual que `any`.
     - `B`: Anotar la función con retorno `: never`.
     - `C`: Comprobar primero que es una cadena en ejecución, por ejemplo con `typeof entrada === "string"`.
     - `D`: Cambiar `const` por `let`.
   - **Respuesta correcta**: `C`
   - **Explicación**: `unknown` es seguro porque prohíbe operaciones específicas mientras no estreches su tipo mediante una comprobación válida.

5. **`ts-u1-q5`** — *Tema: Significado de `never`*
   - **Enunciado**: ¿En cuál de estos casos el tipo de retorno correcto de una función es `never`?
   - **Opciones**:
     - `A`: Una función que imprime un mensaje con `console.log` y termina sin `return`.
     - `B`: Una función que devuelve `null` cuando falta un dato.
     - `C`: Una función asíncrona que espera una promesa vacía.
     - `D`: Una función que siempre lanza una excepción mediante `throw new Error(...)` y nunca termina normalmente.
   - **Respuesta correcta**: `D`
   - **Explicación**: Una función `void` sí retorna al invocador sin valor útil, mientras que `never` indica que el flujo jamás llega a un retorno normal.

6. **`ts-u1-q6`** — *Tema: Efecto de `as const`*
   - **Enunciado**: ¿Qué tipo infiere TypeScript para `CFG` en el siguiente fragmento?
   - **codeSnippet**:
```ts
const CFG = { puerto: 3000, modo: "local" } as const;
```
   - **Opciones**:
     - `A`: `{ puerto: number; modo: string }`
     - `B`: `{ readonly puerto: 3000; readonly modo: "local" }`
     - `C`: `{ puerto: any; modo: any }`
     - `D`: `[3000, "local"]`
   - **Respuesta correcta**: `B`
   - **Explicación**: `as const` evita la ampliación de tipos e impone `readonly` sobre todas las propiedades anidadas.

7. **`ts-u1-q7`** — *Tema: Operador `satisfies`*
   - **Enunciado**: ¿Cuál es la principal ventaja de `const mapa = { a: "hola", b: 10 } satisfies Record<string, string | number>` frente a `const mapa: Record<string, string | number> = ...`?
   - **Opciones**:
     - `A`: Convierte automáticamente el objeto en `readonly` profundo.
     - `B`: Desactiva la verificación de tipos dentro del objeto.
     - `C`: Genera código de validación en tiempo de ejecución dentro de Node.js.
     - `D`: Valida el contrato contra `Record` conservando el tipo concreto de cada propiedad (`mapa.a` sigue siendo `string` y `mapa.b` sigue siendo `number`).
   - **Respuesta correcta**: `D`
   - **Explicación**: `satisfies` verifica la asignabilidad contra el tipo destino sin ensanchar los tipos específicos inferidos de cada clave.

8. **`ts-u1-q8`** — *Tema: Combinación `as const satisfies`*
   - **Enunciado**: ¿Qué garantiza la expresión `const cfg = { env: "prod" } as const satisfies { env: "dev" | "prod" };`?
   - **Opciones**:
     - `A`: Valida que `env` pertenezca a `"dev" | "prod"`, congela la propiedad como `readonly` y conserva el tipo literal exacto `"prod"`.
     - `B`: Amplía `cfg.env` a `string` para permitir reasignaciones posteriores.
     - `C`: Permite añadir propiedades no declaradas en el tipo contrato.
     - `D`: Emite un `enum` en JavaScript.
   - **Respuesta correcta**: `A`
   - **Explicación**: `as const` aplica inmutabilidad y literales exactos, mientras `satisfies` garantiza que la estructura cumpla el contrato indicado.

##### Parte 2 — Práctica integradora (4 retos únicos)

**Reto 1 (`ts-u1-p1`)**
- **Título**: Analizador de métricas mixtas desde `unknown[]`
- **Enunciado**: Implementa `resumirMetricas` que reciba un arreglo `readonly unknown[]`, sume todos los números finitos (`typeof x === "number" && Number.isFinite(x)`), cuente cuántos textos no vacíos contiene y devuelva la tupla fija `readonly [number, number]` con `[sumaNumerica, cantidadTextos]`.
- **initialCode**:
```ts
function resumirMetricas(entradas: readonly unknown[]): readonly [number, number] {
  // Completa la suma de números finitos y el conteo de cadenas no vacías
  return [0, 0];
}

const [suma, textos] = resumirMetricas([10, "cpu", "", 5.5, null, "ram", NaN]);
console.log(`suma=${suma} textos=${textos}`);
```
- **expectedOutput**:
```text
suma=15.5 textos=2
```
- **Validación**:
  - `mustContain`: ["readonly unknown[]", "readonly [number, number]", "Number.isFinite"]
  - `mustNotContain`: [": any"]
  - `hiddenValidation`: Prueba con `[]` esperando `suma=0 textos=0` y con `[Infinity, "  ", 4]` esperando `suma=4 textos=0` si se recorta con `.trim()`.
- **Pista**: Recorre `entradas` con `for...of`, usa `typeof` para separar `number` y `string`, y verifica `item.trim().length > 0` para contar textos útiles.

**Reto 2 (`ts-u1-p2`)**
- **Título**: Despachador de rutas inmutable con `as const` y unión literal
- **Enunciado**: Define `RUTAS` con `as const` mapeando `INICIO: "/"` y `PERFIL: "/perfil"`, deriva el tipo `RutaValida` a partir de sus valores y completa `navegar` para devolver `"Ir a <ruta>"`.
- **initialCode**:
```ts
const RUTAS = {
  INICIO: "/",
  PERFIL: "/perfil",
} as const;

type RutaValida = ____;

function navegar(ruta: RutaValida): string {
  return ____;
}

console.log(navegar(RUTAS.INICIO));
console.log(navegar(RUTAS.PERFIL));
```
- **expectedOutput**:
```text
Ir a /
Ir a /perfil
```
- **Validación**:
  - `mustContain`: ["as const", "typeof RUTAS"]
  - `mustNotContain`: [": string", ": any"]
  - `hiddenValidation`: Verifica en compilación que `navegar("/otra")` sea rechazado por el sistema de tipos.
- **Pista**: Usa `(typeof RUTAS)[keyof typeof RUTAS]` para `RutaValida`.

**Reto 3 (`ts-u1-p3`)**
- **Título**: Conversor seguro de tupla de configuración
- **Enunciado**: Crea la función `formatearServidor` que reciba una tupla `readonly [string, number, boolean]` con `[host, puerto, tls]`, valide que `puerto > 0` (llamando a una función `abortar(msg): never` si no cumple) y devuelva `"https://host:puerto"` si `tls` es `true` o `"http://host:puerto"` si es `false`.
- **initialCode**:
```ts
type ConfigServidor = readonly [string, number, boolean];

function abortar(mensaje: string): never {
  throw new Error(mensaje);
}

function formatearServidor(cfg: ConfigServidor): string {
  // Completa desestructurando cfg, validando puerto > 0 y construyendo la URL
  return "";
}

console.log(formatearServidor(["api.local", 443, true]));
console.log(formatearServidor(["localhost", 3000, false]));
```
- **expectedOutput**:
```text
https://api.local:443
http://localhost:3000
```
- **Validación**:
  - `mustContain`: ["readonly [string, number, boolean]", ": never"]
  - `mustNotContain`: [": any"]
  - `hiddenValidation`: Prueba `["bad.host", 0, true]` dentro de `try/catch` esperando que lance error.
- **Pista**: Desestructura `const [host, puerto, tls] = cfg;` y comprueba `if (puerto <= 0) abortar("Puerto inválido");`.

**Reto 4 (`ts-u1-p4`)**
- **Título**: Registro inmutable de atajos con `as const satisfies`
- **Enunciado**: Define `atajos` usando `as const satisfies Record<Accion, readonly string[]>` para mapear `"guardar"` -> `["Ctrl", "S"]`, `"buscar"` -> `["Ctrl", "K"]` y `"cerrar"` -> `["Esc"]`. Completa `formatoAtajo` para devolver `"<accion>=<teclas>"` y verifica que `atajos.cerrar[0]` conserve el tipo literal `"Esc"`.
- **initialCode**:
```ts
type Accion = "guardar" | "buscar" | "cerrar";

const atajos = {
  guardar: ["Ctrl", "S"],
  buscar: ["Ctrl", "K"],
  cerrar: ["Esc"],
} ____;

function formatoAtajo(accion: Accion): string {
  return ____;
}

console.log(formatoAtajo("guardar"));
console.log(atajos.cerrar[0]);
```
- **expectedOutput**:
```text
guardar=Ctrl+S
Esc
```
- **Validación**:
  - `mustContain`: ["as const satisfies Record<Accion, readonly string[]>"]
  - `mustNotContain`: [": any", "as string"]
  - `hiddenValidation`: Verifica que `const tecla: "Esc" = atajos.cerrar[0]` compile y que `atajos.guardar.push("X")` falle por `readonly`.
- **Pista**: Añade `as const satisfies Record<Accion, readonly string[]>` al objeto `atajos` y devuelve `` `${accion}=${atajos[accion].join("+")}` ``.

---

### Unidad 2: Funciones, uniones y narrowing (`funciones-y-narrowing`)

#### Lección U2-L01: Funciones tipadas: opcionales, por defecto, `void` y sobrecargas simples

- **Código**: `U2-L01`
- **Título**: Funciones tipadas: opcionales, por defecto, `void` y sobrecargas simples
- **previousTitles**: `["Tipar parámetros y valores de retorno", "Flujos de E/S: Parámetros y Retornos"]`
- **Duración estimada**: `15 min`
- **xpReward**: `25`
- **Prerequisito**: `Examen de la Unidad 1` aprobado

##### Objetivo pedagógico
Diseñar firmas de función claras con parámetros opcionales, valores por defecto, tipos de función flecha, retorno `void` cuando no hay valor devuelto y sobrecargas simples para vincular entradas y salidas distintas.

##### Contexto práctico
Las funciones son los bloques básicos de cualquier biblioteca o API. Cuando una función acepta argumentos opcionales o devuelve tipos distintos según el formato de entrada (por ejemplo, un solo ID vs un arreglo de IDs), una buena firma evita condicionales innecesarios en quien la invoca y mejora el autocompletado.

##### Teoría detallada
En TypeScript, cada parámetro debe declarar su tipo bajo `--strict` (`function saludar(nombre: string): string`). Si un argumento puede omitirse al llamar, se marca con `?` (`prefijo?: string`), lo que internamente añade `| undefined` a su tipo. Como alternativa más ergonómica, un **parámetro por defecto** (`repeticiones: number = 1`) vuelve opcional el argumento para quien llama y garantiza al compilador que dentro de la función siempre habrá un `number` definido.

Cuando una función únicamente produce un efecto secundario (como imprimir en consola o escribir en un arreglo) y no retorna ningún dato útil, se anota su retorno como `: void`.

Por último, cuando el tipo de retorno depende directamente del tipo de entrada, puedes declarar **sobrecargas de función** (*function overloads*):
1. Escribes una o más **firmas de sobrecarga** públicas sin cuerpo (`function duplicar(x: string): string;` y `function duplicar(x: number): number;`).
2. Inmediatamente debajo escribes la **firma de implementación** compatible con todas ellas (`function duplicar(x: string | number): string | number { ... }`). Quien llama solo ve las firmas públicas, no la de implementación.

##### Comparación y errores comunes
- **Opcional (`?`) vs valor por defecto (`=`)**: Un parámetro opcional obliga a comprobar `param === undefined` dentro del cuerpo; un parámetro con valor por defecto elimina esa comprobación porque TypeScript sustituye `undefined` por el valor predeterminado.
- **Error típico — Opcional antes que obligatorio**: No puedes escribir `function f(a?: number, b: string)` porque al pasar un solo argumento habría ambigüedad. Los parámetros opcionales siempre van al final (salvo que uses valores por defecto explícitos pasando `undefined`).
- **Error típico — Invocar la firma de implementación en sobrecargas**: La última firma de una función sobrecargada es solo para el cuerpo interno; si las sobrecargas aceptan `string` o `number` por separado, llamar con una variable `string | number` fallará a menos que agregues una sobrecarga adicional o uses uniones.

##### Visualización interactiva (`ConceptVisualizer`)
1. **Paso 1 — Parámetro con `?`**: `saludar(nombre, titulo?)` admite `saludar("Ada")` y `saludar("Ada", "Dra.")`; dentro del cuerpo, `titulo` es `string | undefined`.
2. **Paso 2 — Valor por defecto**: `saludar(nombre, titulo = "Usuario")` sigue aceptando 1 o 2 argumentos, pero dentro del cuerpo `titulo` siempre es `string`.
3. **Paso 3 — Retorno `void`**: `registrar(msg): void` indica al consumidor que no debe guardar ni encadenar su resultado.
4. **Paso 4 — Sobrecarga simple**: Al llamar `formatear(5)`, `tsc` selecciona la firma `number => string`; al llamar `formatear([5, 6])`, selecciona `number[] => string[]`.

##### Ejemplos ejecutables (`RunnableExample`)

**Ejemplo 1: Parámetro opcional, valor por defecto y `void`**
```ts
function crearEtiqueta(texto: string, prefijo?: string, mayus: boolean = false): string {
  const base = prefijo !== undefined ? `${prefijo}: ${texto}` : texto;
  return mayus ? base.toUpperCase() : base;
}

function imprimirLinea(mensaje: string): void {
  console.log("> " + mensaje);
}

imprimirLinea(crearEtiqueta("servidor listo"));
imprimirLinea(crearEtiqueta("alerta", "SYS", true));
```
- `expectedOutput`:
```text
> servidor listo
> SYS: ALERTA
```

**Ejemplo 2: Sobrecarga simple para entrada unitaria o múltiple**
```ts
function repetir(valor: string): string;
function repetir(valor: number): number;
function repetir(valor: string | number): string | number {
  if (typeof valor === "string") {
    return valor + valor;
  }
  return valor * 2;
}

const texto: string = repetir("TS");
const doble: number = repetir(21);
console.log(texto, doble);
```
- `expectedOutput`:
```text
TSTS 42
```

##### Ejercicios prácticos

**Ejercicio 1 (`ts-u2-l1-ex1`)**
- **Título**: Función flecha con parámetro por defecto
- **Dificultad**: Nivel 1/4 — Calentamiento guiado
- **Habilidad evaluada**: Tipar una función flecha con parámetro por defecto numérico y retorno explícito.
- **Enunciado**: Completa la función flecha `aplicarDescuento` para que acepte `precio: number` y `porcentaje: number = 10`, devolviendo el precio rebajado.
- **initialCode**:
```ts
const aplicarDescuento = (precio: number, porcentaje: number = ____): number => {
  return ____;
};

console.log(aplicarDescuento(200));
console.log(aplicarDescuento(200, 25));
```
- **expectedOutput**:
```text
180
150
```
- **Validación**:
  - `mustContain`: ["porcentaje: number = 10", "): number =>"]
  - `mustNotContain`: [": any"]
  - `hiddenValidation`: Evalúa `aplicarDescuento(100, 0)` esperando `100`.
- **Pista**: El precio rebajado se calcula con `precio - (precio * porcentaje) / 100`.

**Ejercicio 2 (`ts-u2-l1-ex2`)**
- **Título**: Parámetro opcional explícito y retorno `void`
- **Dificultad**: Nivel 2/4 — Aplicación directa
- **Habilidad evaluada**: Manejar un parámetro opcional (`string | undefined`) y declarar una función de efecto secundario `: void`.
- **Enunciado**: Implementa `registrarEvento` con retorno `void` para imprimir `"[origen] mensaje"` si se pasa `origen`, o `"[sistema] mensaje"` si se omite.
- **initialCode**:
```ts
function registrarEvento(mensaje: string, origen?: string): ____ {
  const etiqueta = ____;
  console.log(`[${etiqueta}] ${mensaje}`);
}

registrarEvento("Inicio completado");
registrarEvento("Usuario conectado", "auth");
```
- **expectedOutput**:
```text
[sistema] Inicio completado
[auth] Usuario conectado
```
- **Validación**:
  - `mustContain`: ["origen?: string", "): void"]
  - `mustNotContain`: [": any"]
  - `hiddenValidation`: Prueba `registrarEvento("Ping", "")` verificando qué ocurre si se usa `?? "sistema"` frente a `|| "sistema"`; se espera que `undefined` use `"sistema"`.
- **Pista**: Usa `origen ?? "sistema"` para usar `"sistema"` únicamente cuando `origen` sea `undefined` (o `null`).

**Ejercicio 3 (`ts-u2-l1-ex3`)**
- **Título**: Corregir el orden de parámetros opcionales en una firma
- **Dificultad**: Nivel 3/4 — Variación, caso límite o depuración
- **Habilidad evaluada**: Reparar una firma que falla en compilación porque coloca un parámetro obligatorio después de uno opcional.
- **Enunciado**: El código falla porque `texto` (obligatorio) aparece después de `limite?: number` (opcional). Reordena los parámetros de `recortar` (y actualiza sus llamadas) para que `limite` sea opcional al final con respaldo `10`.
- **initialCode**:
```ts
function recortar(limite?: number, texto: string): string {
  const max = limite ?? 10;
  return texto.length > max ? texto.slice(0, max) + "..." : texto;
}

console.log(recortar(undefined, "TypeScript"));
console.log(recortar(4, "TypeScript"));
```
- **expectedOutput**:
```text
TypeScript
Type...
```
- **Validación**:
  - `mustContain`: ["function recortar(texto: string, limite?: number): string"]
  - `mustNotContain`: [": any"]
  - `hiddenValidation`: Verifica la llamada `recortar("Hola")` sin segundo argumento esperando `"Hola"`.
- **Pista**: Coloca `texto: string` primero y `limite?: number` después, y ajusta las dos llamadas finales a `recortar("TypeScript")` y `recortar("TypeScript", 4)`.

**Ejercicio 4 (`ts-u2-l1-ex4`)**
- **Título**: Sobrecarga simple para convertir uno o varios precios
- **Dificultad**: Nivel 4/4 — Mini-integrador accesible
- **Habilidad evaluada**: Declarar dos firmas de sobrecarga limpias y una implementación común segura bajo `--strict`.
- **Enunciado**: Completa las sobrecargas de `aCentavos` para que aceptar un `number` devuelva `number`, y aceptar `readonly number[]` devuelva `number[]`.
- **initialCode**:
```ts
function aCentavos(monto: number): number;
function aCentavos(monto: readonly number[]): number[];
function aCentavos(monto: ____): ____ {
  if (typeof monto === "number") {
    return ____;
  }
  return ____;
}

const uno: number = aCentavos(12.5);
const varios: number[] = aCentavos([1, 2.25]);
console.log(uno, varios.join(","));
```
- **expectedOutput**:
```text
1250 100,225
```
- **Validación**:
  - `mustContain`: ["number | readonly number[]", "Math.round"]
  - `mustNotContain`: [": any"]
  - `hiddenValidation`: Evalúa `aCentavos(0.1 + 0.2)` redondeando con `Math.round(valor * 100)` para obtener `30` exacto sin imprecisiones flotantes.
- **Pista**: Usa `Math.round(monto * 100)` en el caso individual y `monto.map((m) => Math.round(m * 100))` en el arreglo.

---

#### Lección U2-L02: Uniones (`|`), intersecciones (`&`) y alias `type`

- **Código**: `U2-L02`
- **Título**: Uniones (`|`), intersecciones (`&`) y alias `type`
- **previousTitles**: `["Representar opciones con tipos de unión", "Módulos Híbridos: Tipos de Unión"]`
- **Duración estimada**: `14 min`
- **xpReward**: `25`
- **Prerequisito**: `U2-L01` completada

##### Objetivo pedagógico
Componer contratos de datos flexibles con uniones (`|`), combinar estructuras complementarias con intersecciones (`&`) y encapsular definiciones reutilizables mediante alias `type`.

##### Contexto práctico
Un identificador puede llegar como número o texto, mientras que un modelo de auditoría suele combinar los datos de una entidad con marcas temporales (`creadoEn`, `actualizadoEn`). Los operadores `|` y `&` permiten modelar ambas relaciones sin copiar y pegar propiedades.

##### Teoría detallada
Un **alias de tipo** (`type Nombre = ...;`) crea un nombre legible para cualquier tipo: primitivos, tuplas, uniones o formas de objeto. Su verdadero poder aparece al combinar tipos existentes mediante dos operadores algebraicos:
1. **Unión (`A | B`)**: significa "puede ser de tipo `A` **o** de tipo `B`". Úsala para modelar alternativas mutuamente excluyentes o valores que aceptan más de una forma (`type Id = string | number;`). Mientras no estreches el tipo, solo puedes acceder a propiedades que existan en **todos** los miembros de la unión.
2. **Intersección (`A & B`)**: significa "debe cumplir las propiedades de `A` **y** las propiedades de `B` al mismo tiempo". Es ideal para mezclar contratos transversales (por ejemplo, `type UsuarioConMeta = Usuario & MarcasTiempo;`).

Ten cuidado al intersectar dos tipos primitivos incompatibles (como `string & number`): ningún valor puede ser texto y número a la vez, por lo que TypeScript reduce esa intersección a `never`.

##### Comparación y errores comunes
- **Unión (`|`) vs Intersección (`&`) en objetos**: Si `A = { x: number }` y `B = { y: string }`, un valor de tipo `A | B` garantiza tener `x` o `y` (quizá no ambos); un valor de tipo `A & B` obliga a tener **ambas** propiedades (`{ x: 1, y: "ok" }`).
- **Error típico — Acceder a una propiedad exclusiva de un miembro de la unión**: En `type Entrada = string | number[]`, llamar `entrada.toUpperCase()` sin comprobar falla porque `number[]` no tiene ese método; en cambio `entrada.length` sí compila porque existe en ambos tipos.
- **Error típico — Conflicto de propiedad en intersección**: Si `A` define `{ id: string }` y `B` define `{ id: number }`, `A & B` exige que `id` sea `string & number` (`never`), haciendo imposible construir el objeto.

##### Visualización interactiva (`ConceptVisualizer`)
1. **Paso 1 — Unión (`|`) como compuerta OR**: La variable `codigo: string | number` acepta `"A1"` o `101`, pero solo expone métodos comunes como `.toString()`.
2. **Paso 2 — Intersección (`&`) como fusión de planos**: `{ nombre: string } & { activo: boolean }` exige un objeto con las dos llaves juntas.
3. **Paso 3 — Alias compuestos**: `type Entidad = Identificable & Auditada` reutiliza contratos pequeños en modelos más grandes sin duplicación.
4. **Paso 4 — Intersección imposible**: Al combinar `string & boolean`, `tsc` deduce `never` para avisar que ningún valor podrá cumplir ambas condiciones.

##### Ejemplos ejecutables (`RunnableExample`)

**Ejemplo 1: Alias de unión y operación común segura**
```ts
type IdRecurso = string | number;

function formarClave(prefijo: string, id: IdRecurso): string {
  return `${prefijo}:${String(id).toUpperCase()}`;
}

console.log(formarClave("usr", 42));
console.log(formarClave("usr", "ab-9"));
```
- `expectedOutput`:
```text
usr:42
usr:AB-9
```

**Ejemplo 2: Composición de entidades con intersección `&`**
```ts
type ConId = { readonly id: string };
type ConFecha = { creadoEn: string };
type Nota = ConId & ConFecha & { titulo: string };

const nota: Nota = {
  id: "N-01",
  creadoEn: "2026-01-15",
  titulo: "Repasar intersecciones",
};

console.log(`[${nota.id}] ${nota.titulo} (${nota.creadoEn})`);
```
- `expectedOutput`:
```text
[N-01] Repasar intersecciones (2026-01-15)
```

##### Ejercicios prácticos

**Ejercicio 1 (`ts-u2-l2-ex1`)**
- **Título**: Alias de tipo para unión de identificador
- **Dificultad**: Nivel 1/4 — Calentamiento guiado
- **Habilidad evaluada**: Crear un alias `type` con una unión de dos tipos y aplicarlo a una función.
- **Enunciado**: Declara el alias `CodigoAcceso` como `string | number` e implementa `mostrarAcceso` devolviendo `"Acceso #" + codigo`.
- **initialCode**:
```ts
type CodigoAcceso = ____;

function mostrarAcceso(codigo: CodigoAcceso): string {
  return ____;
}

console.log(mostrarAcceso(105));
console.log(mostrarAcceso("VIP-7"));
```
- **expectedOutput**:
```text
Acceso #105
Acceso #VIP-7
```
- **Validación**:
  - `mustContain`: ["type CodigoAcceso = string | number"]
  - `mustNotContain`: [": any"]
  - `hiddenValidation`: Evalúa `mostrarAcceso(0)` esperando `"Acceso #0"`.
- **Pista**: Usa el operador `|` en `type CodigoAcceso = string | number;`.

**Ejercicio 2 (`ts-u2-l2-ex2`)**
- **Título**: Combinar contratos con intersección `&`
- **Dificultad**: Nivel 2/4 — Aplicación directa
- **Habilidad evaluada**: Componer un nuevo tipo de objeto mediante `&` uniendo dos alias previos.
- **Enunciado**: Define `ProductoAuditado` como la intersección de `Producto` y `Auditoria`, crea la constante `item` con `{ nombre: "Monitor", precio: 300, creadoPor: "admin" }` e imprime el resumen.
- **initialCode**:
```ts
type Producto = { nombre: string; precio: number };
type Auditoria = { creadoPor: string };
type ProductoAuditado = ____;

const item: ProductoAuditado = {
  nombre: "Monitor",
  precio: 300,
  creadoPor: "admin",
};

console.log(`${item.nombre} ($${item.precio}) por ${item.creadoPor}`);
```
- **expectedOutput**:
```text
Monitor ($300) por admin
```
- **Validación**:
  - `mustContain`: ["Producto & Auditoria"]
  - `mustNotContain`: [": any"]
  - `hiddenValidation`: Verifica que omitir cualquiera de las 3 propiedades sea rechazado por `tsc`.
- **Pista**: Escribe `type ProductoAuditado = Producto & Auditoria;`.

**Ejercicio 3 (`ts-u2-l2-ex3`)**
- **Título**: Corregir error al usar intersección donde correspondía unión
- **Dificultad**: Nivel 3/4 — Variación, caso límite o depuración
- **Habilidad evaluada**: Distinguir cuándo una intersección produce `never` o exige propiedades imposibles, corrigiéndola por una unión `|`.
- **Enunciado**: El tipo `ValorEntrada` usa `&` entre `string` y `number`, lo que lo convierte en `never` e impide pasar argumentos a `leerLongitud`. Cambia `ValorEntrada` a `string | number[]` (ambos tienen `.length`) para que el programa compile y muestre la longitud de cada entrada.
- **initialCode**:
```ts
type ValorEntrada = string & number;

function leerLongitud(valor: ValorEntrada): number {
  return valor.length;
}

console.log(leerLongitud("TypeScript"));
console.log(leerLongitud([10, 20, 30]));
```
- **expectedOutput**:
```text
10
3
```
- **Validación**:
  - `mustContain`: ["string | number[]"]
  - `mustNotContain`: ["string & number", ": any"]
  - `hiddenValidation`: Evalúa `leerLongitud([])` y `leerLongitud("")` esperando `0` en ambos casos.
- **Pista**: Reemplaza `string & number` por `string | number[]` para aceptar cadenas o arreglos numéricos.

**Ejercicio 4 (`ts-u2-l2-ex4`)**
- **Título**: Perfil configurable uniendo entidad base, metadatos y tema opcional
- **Dificultad**: Nivel 4/4 — Mini-integrador accesible
- **Habilidad evaluada**: Combinar alias de unión literal, intersección de objetos y respaldo con `??`.
- **Enunciado**: Crea `PerfilCompleto` uniendo `UsuarioBase & Preferencias`, donde `Preferencias` tiene `tema: "claro" | "oscuro"` y `notificaciones?: boolean`. Completa `formatearPerfil` para mostrar el resumen usando `true` por defecto si falta `notificaciones`.
- **initialCode**:
```ts
type Tema = "claro" | "oscuro";
type UsuarioBase = { id: number; alias: string };
type Preferencias = { tema: Tema; notificaciones?: boolean };
type PerfilCompleto = ____;

function formatearPerfil(p: PerfilCompleto): string {
  const notif = p.notificaciones ?? true;
  return `#${p.id} ${p.alias} | tema=${p.tema} | notif=${notif}`;
}

console.log(formatearPerfil({ id: 7, alias: "Nadia", tema: "oscuro" }));
console.log(formatearPerfil({ id: 8, alias: "Leo", tema: "claro", notificaciones: false }));
```
- **expectedOutput**:
```text
#7 Nadia | tema=oscuro | notif=true
#8 Leo | tema=claro | notif=false
```
- **Validación**:
  - `mustContain`: ["UsuarioBase & Preferencias", "p.notificaciones ?? true"]
  - `mustNotContain`: [": any"]
  - `hiddenValidation`: Comprueba que `tema: "azul"` falle en compilación y `notificaciones: false` se respete como `false`.
- **Pista**: `PerfilCompleto` se define como `UsuarioBase & Preferencias`.

---

#### Lección U2-L03: Type narrowing integrado (`typeof`, `in`, `instanceof`, igualdad y truthiness)

- **Código**: `U2-L03`
- **Título**: Type narrowing integrado (`typeof`, `in`, `instanceof`, igualdad y truthiness)
- **previousTitles**: `["Comprobar una unión con typeof", "Escáneres de Seguridad: Protectores de Tipos (Type Guards)"]`
- **Duración estimada**: `15 min`
- **xpReward**: `30`
- **Prerequisito**: `U2-L02` completada

##### Objetivo pedagógico
Aplicar las guardas nativas de JavaScript (`typeof`, `in`, `instanceof`, igualdad estricta y comprobación de truthiness) para que TypeScript reduzca automáticamente un tipo amplio o unión a un tipo específico en cada rama.

##### Contexto práctico
Las uniones modelan flexibilidad en las entradas, pero al procesarlas necesitas ejecutar lógica concreta según el caso recibido: formatear una fecha si es `Date`, extraer un campo si pertenece a un objeto o mostrar un respaldo si un campo opcional llegó como `null` o `undefined`.

##### Teoría detallada
El **narrowing** (estrechamiento de tipos) es el análisis de flujo de control mediante el cual TypeScript deduce un tipo más específico dentro de un `if`, `else`, operador ternario o tras un `return` temprano:

1. **`typeof`**: distingue primitivos (`"string"`, `"number"`, `"boolean"`, `"undefined"`, `"function"`). Recuerda que en JavaScript `typeof null === "object"`, por lo que para descartar `null` conviene combinar `val !== null && typeof val === "object"`.
2. **Truthiness y nulidad (`if (val)`, `val !== undefined`, `val != null`)**: descarta `null` y `undefined`. Ojo: `if (val)` también descarta `0`, `""` y `false`, así que para números u opcionales donde `0` o `""` son válidos, usa `val !== undefined` o `val !== null`.
3. **Operador `in` (`"propiedad" in objeto`)**: distingue entre dos tipos de objeto dentro de una unión verificando si cierta propiedad existe en tiempo de ejecución.
4. **`instanceof` (`val instanceof Error`, `val instanceof Date`)**: estrecha instancias creadas a partir de clases o constructores nativos.
5. **Igualdad (`===`, `!==`, `switch`)**: si comparas dos variables de tipo unión o comparas contra un literal (`estado === "ok"`), TypeScript reduce ambas ramas al subconjunto compatible.

##### Comparación y errores comunes
- **`if (x)` vs `if (x !== undefined)`**: Si `x` es `number | undefined` y recibe `0`, `if (x)` entra al `else` por ser `0` falsy. Usa `x !== undefined` (o `x ?? valorDefecto`) para no perder el cero ni la cadena vacía.
- **Error típico — `typeof x === "object"` sin descartar `null`**: Si `x` es `{ a: number } | null`, comprobar solo `typeof x === "object"` deja `x` como `{ a: number } | null`. Añade `x !== null` primero.
- **Error típico — Olvidar `return` temprano**: Si haces `if (!usuario) console.log("sin usuario");` sin `return`, después del `if` `usuario` seguirá pudiendo ser `undefined`.

##### Visualización interactiva (`ConceptVisualizer`)
1. **Paso 1 — Entrada amplia**: `entrada: string | number | Date | null` llega con 4 posibilidades al inicio de la función.
2. **Paso 2 — Descarte de `null`**: `if (entrada === null) return ...;` elimina `null` para el resto de la función (`string | number | Date`).
3. **Paso 3 — `instanceof Date` y `typeof`**: Cada rama reduce la unión a un único tipo concreto (`Date`, luego `number`, y por descarte final `string`).
4. **Paso 4 — Operador `in` en objetos**: `"radio" in figura` separa `{ radio: number }` de `{ lado: number }` habilitando `figura.radio` sin aserciones manuales.

##### Ejemplos ejecutables (`RunnableExample`)

**Ejemplo 1: Narrowing combinado con nulidad, `instanceof` y `typeof`**
```ts
function formatearValor(valor: string | number | Date | null): string {
  if (valor === null) {
    return "vacío";
  }
  if (valor instanceof Date) {
    return `fecha:${valor.getUTCFullYear()}`;
  }
  if (typeof valor === "number") {
    return `num:${valor.toFixed(1)}`;
  }
  return `txt:${valor.toUpperCase()}`;
}

console.log(formatearValor(null));
console.log(formatearValor(new Date("2026-05-01T00:00:00Z")));
console.log(formatearValor(7));
console.log(formatearValor("ok"));
```
- `expectedOutput`:
```text
vacío
fecha:2026
num:7.0
txt:OK
```

**Ejemplo 2: Operador `in` para distinguir estructuras de objeto**
```ts
type Circulo = { radio: number };
type Rectangulo = { ancho: number; alto: number };

function calcularArea(figura: Circulo | Rectangulo): number {
  if ("radio" in figura) {
    return Math.round(Math.PI * figura.radio * figura.radio);
  }
  return figura.ancho * figura.alto;
}

console.log(calcularArea({ radio: 2 }));
console.log(calcularArea({ ancho: 4, alto: 5 }));
```
- `expectedOutput`:
```text
13
20
```

##### Ejercicios prácticos

**Ejercicio 1 (`ts-u2-l3-ex1`)**
- **Título**: Procesar unión `string | number` con `typeof`
- **Dificultad**: Nivel 1/4 — Calentamiento guiado
- **Habilidad evaluada**: Estrechar una unión simple usando `typeof` para aplicar operaciones específicas de cada tipo.
- **Enunciado**: Completa `duplicarSeguro` para que devuelva `valor * 2` si es número, o `valor + "-" + valor` si es texto.
- **initialCode**:
```ts
function duplicarSeguro(valor: string | number): string | number {
  if (____) {
    return valor * 2;
  }
  return valor + "-" + valor;
}

console.log(duplicarSeguro(15));
console.log(duplicarSeguro("ts"));
```
- **expectedOutput**:
```text
30
ts-ts
```
- **Validación**:
  - `mustContain`: ["typeof valor === \"number\""]
  - `mustNotContain`: [": any", "as number"]
  - `hiddenValidation`: Evalúa `duplicarSeguro(0)` esperando `0` y `duplicarSeguro("a")` esperando `"a-a"`.
- **Pista**: Comprueba `typeof valor === "number"` en el condicional.

**Ejercicio 2 (`ts-u2-l3-ex2`)**
- **Título**: Distinguir tipos de contacto con operador `in`
- **Dificultad**: Nivel 2/4 — Aplicación directa
- **Habilidad evaluada**: Usar `"prop" in objeto` para discriminar dos formas de objeto en una unión.
- **Enunciado**: Implementa `obtenerDestino` para devolver `"Correo: " + contacto.email` cuando tenga la propiedad `email`, o `"Tel: " + contacto.telefono` en caso contrario.
- **initialCode**:
```ts
type ContactoEmail = { email: string };
type ContactoTel = { telefono: string };

function obtenerDestino(contacto: ContactoEmail | ContactoTel): string {
  if (____) {
    return `Correo: ${contacto.email}`;
  }
  return `Tel: ${contacto.telefono}`;
}

console.log(obtenerDestino({ email: "ada@nexus.dev" }));
console.log(obtenerDestino({ telefono: "+34-600-111" }));
```
- **expectedOutput**:
```text
Correo: ada@nexus.dev
Tel: +34-600-111
```
- **Validación**:
  - `mustContain`: ["\"email\" in contacto"]
  - `mustNotContain`: [": any", "as ContactoEmail"]
  - `hiddenValidation`: Verifica que la segunda rama acceda a `contacto.telefono` sin error bajo `--strict`.
- **Pista**: Escribe `"email" in contacto` en el `if`.

**Ejercicio 3 (`ts-u2-l3-ex3`)**
- **Título**: Corregir bug de truthiness que descarta el valor `0`
- **Dificultad**: Nivel 3/4 — Variación, caso límite o depuración
- **Habilidad evaluada**: Diferenciar comprobación por truthiness (`if (x)`) frente a nulidad explícita (`x !== undefined && x !== null`).
- **Enunciado**: La función `mostrarNivel` usa `if (nivel)` y muestra `"sin nivel"` cuando el usuario tiene nivel `0` (principiante). Corrige la condición para que `0` sea aceptado como válido y solo `undefined` o `null` devuelvan `"sin nivel"`.
- **initialCode**:
```ts
function mostrarNivel(nivel: number | null | undefined): string {
  if (nivel) {
    return `Nivel ${nivel}`;
  }
  return "sin nivel";
}

console.log(mostrarNivel(0));
console.log(mostrarNivel(undefined));
console.log(mostrarNivel(5));
```
- **expectedOutput**:
```text
Nivel 0
sin nivel
Nivel 5
```
- **Validación**:
  - `mustContain`: ["nivel !== undefined", "nivel !== null"]
  - `mustNotContain`: ["if (nivel)"]
  - `hiddenValidation`: Evalúa `mostrarNivel(null)` esperando `"sin nivel"` y `mostrarNivel(0)` esperando `"Nivel 0"`.
- **Pista**: Cambia `if (nivel)` por `if (nivel !== undefined && nivel !== null)` (o `if (nivel != null)`).

**Ejercicio 4 (`ts-u2-l3-ex4`)**
- **Título**: Inspector de incidencias con `instanceof` e igualdad
- **Dificultad**: Nivel 4/4 — Mini-integrador accesible
- **Habilidad evaluada**: Combinar `instanceof Error`, comparación por igualdad con un literal y `typeof` en una misma función.
- **Enunciado**: Completa `describirIncidencia` para manejar un `Error` (`"ERROR:" + e.message`), una tupla `["WARN", string]` (`"AVISO:" + entrada[1]`) o un texto plano (`"INFO:" + entrada`).
- **initialCode**:
```ts
type Incidencia = Error | readonly ["WARN", string] | string;

function describirIncidencia(entrada: Incidencia): string {
  if (____) {
    return `ERROR:${entrada.message}`;
  }
  if (____) {
    return `AVISO:${entrada[1]}`;
  }
  return `INFO:${entrada}`;
}

console.log(describirIncidencia(new Error("Disco lleno")));
console.log(describirIncidencia(["WARN", "Memoria al 85%"]));
console.log(describirIncidencia("Sistema estable"));
```
- **expectedOutput**:
```text
ERROR:Disco lleno
AVISO:Memoria al 85%
INFO:Sistema estable
```
- **Validación**:
  - `mustContain`: ["entrada instanceof Error", "Array.isArray(entrada)"]
  - `mustNotContain`: [": any"]
  - `hiddenValidation`: Prueba con `new Error("Timeout")` y `"OK"` verificando el prefijo exacto.
- **Pista**: Comprueba primero `entrada instanceof Error` y después `Array.isArray(entrada)` (o `typeof entrada !== "string"`).

---

#### Lección U2-L04: Predicados de tipo (`val is Tipo`) y funciones asertivas (`asserts val is Tipo`)

- **Código**: `U2-L04`
- **Título**: Predicados de tipo (`val is Tipo`) y funciones asertivas (`asserts val is Tipo`)
- **previousTitles**: `[]`
- **Duración estimada**: `15 min`
- **xpReward**: `35`
- **Prerequisito**: `U2-L03` completada

##### Objetivo pedagógico
Encapsular validaciones complejas y reutilizables en funciones personalizadas usando predicados de tipo (`val is Tipo`) y funciones asertivas (`asserts val is Tipo`) que informen al compilador del estrechamiento resultante.

##### Contexto práctico
Validar si un objeto `unknown` tiene la estructura `{ id: string; activo: boolean }` requiere comprobar que no sea `null`, que sea `"object"` y que cada propiedad tenga el tipo esperado. Repetir ese `if` por todo el proyecto ensucia el código; un predicado de tipo reutilizable resuelve la validación en un único lugar con plena seguridad en compilación.

##### Teoría detallada
Cuando extraes una comprobación a una función que devuelve `boolean` normal, TypeScript **no recuerda** dentro del código invocador lo que la función comprobó. Para comunicarle esa garantía al compilador existen dos sintaxis especiales de retorno:

1. **Predicado de tipo (`val is Tipo`)**:
   ```ts
   function esUsuario(val: unknown): val is Usuario {
     return (
       typeof val === "object" &&
       val !== null &&
       "nombre" in val &&
       typeof (val as { nombre: unknown }).nombre === "string"
     );
   }
   ```
   Cuando usas `if (esUsuario(dato))`, TypeScript estrecha `dato` a `Usuario` dentro del bloque `if` (e incluso en `.filter(esUsuario)` sobre arreglos!).

2. **Función asertiva (`asserts val is Tipo`)**:
   ```ts
   function asegurarTexto(val: unknown, campo: string): asserts val is string {
     if (typeof val !== "string") {
       throw new Error(`El campo ${campo} debe ser texto`);
     }
   }
   ```
   A diferencia del predicado (que devuelve `true`/`false`), una función `asserts` lanza una excepción si la condición falla. Si la línea siguiente se ejecuta sin lanzar error, TypeScript estrecha automáticamente el tipo de `val` para el resto del bloque actual. (Nota: debe declararse con `function`, no como expresión flecha sin anotación explícita en variable).

##### Comparación y errores comunes
- **Predicado (`val is T`) vs Aserción (`asserts val is T`)**: Usa predicados cuando quieras decidir entre dos caminos (`if`/`else` o `.filter()`); usa funciones asertivas cuando un dato inválido deba abortar el flujo con una excepción.
- **Error típico — Mentir en el cuerpo del predicado**: TypeScript confía en tu lógica booleana cuando declaras `val is T`. Si devuelves `true` sin verificar realmente los campos, el fallo aparecerá en tiempo de ejecución. Valida siempre `val !== null` y cada propiedad clave.
- **Error típico — Usar `asserts` en función flecha anónima**: Para funciones asertivas, declara funciones con `function nombre(...): asserts ...` o un tipo de firma explícito, ya que la inferencia directa sobre `const fn = ...` no soporta control-flow assertion sin anotación explícita.

##### Visualización interactiva (`ConceptVisualizer`)
1. **Paso 1 — Función booleana normal**: `if (validar(x))` deja `x` como `unknown`; el conocimiento de la validación se pierde al salir de la función.
2. **Paso 2 — Predicado `x is Producto`**: Al devolver `true`, `tsc` transforma el tipo de `x` a `Producto` dentro del `if` y en `lista.filter(esProducto)`.
3. **Paso 3 — Función `asserts x is Producto`**: Si `x` no cumple, lanza `Error`; si la ejecución continúa tras llamarla, `x` queda estrechado a `Producto` en las líneas posteriores.
4. **Paso 4 — Composición limpia**: La lógica de validación vive en un solo punto reutilizable en todo el proyecto.

##### Ejemplos ejecutables (`RunnableExample`)

**Ejemplo 1: Predicado de tipo reutilizable y filtrado de arreglos**
```ts
type Etiqueta = { clave: string; peso: number };

function esEtiqueta(val: unknown): val is Etiqueta {
  return (
    typeof val === "object" &&
    val !== null &&
    "clave" in val &&
    "peso" in val &&
    typeof (val as { clave: unknown }).clave === "string" &&
    typeof (val as { peso: unknown }).peso === "number"
  );
}

const crudos: unknown[] = [{ clave: "ts", peso: 10 }, "ruido", null, { clave: "node", peso: 5 }];
const validas: Etiqueta[] = crudos.filter(esEtiqueta);

console.log(validas.map((e) => `${e.clave}:${e.peso}`).join(" | "));
```
- `expectedOutput`:
```text
ts:10 | node:5
```

**Ejemplo 2: Función asertiva para validar entradas críticas**
```ts
function afirmarNumeroPositivo(val: unknown, nombre: string): asserts val is number {
  if (typeof val !== "number" || Number.isNaN(val) || val <= 0) {
    throw new Error(`${nombre} inválido`);
  }
}

function calcularAreaCuadrado(lado: unknown): number {
  afirmarNumeroPositivo(lado, "lado");
  return lado * lado; // aquí lado ya es number
}

console.log(calcularAreaCuadrado(6));
try {
  calcularAreaCuadrado(-2);
} catch (err) {
  if (err instanceof Error) console.log("Capturado:", err.message);
}
```
- `expectedOutput`:
```text
36
Capturado: lado inválido
```

##### Ejercicios prácticos

**Ejercicio 1 (`ts-u2-l4-ex1`)**
- **Título**: Predicado simple para cadenas no vacías
- **Dificultad**: Nivel 1/4 — Calentamiento guiado
- **Habilidad evaluada**: Escribir un predicado de tipo `val is string` que valide tipo y longitud mínima.
- **Enunciado**: Completa el tipo de retorno y el cuerpo de `esTextoUtil` para que devuelva `true` solo si `val` es `string` y `val.trim().length > 0`.
- **initialCode**:
```ts
function esTextoUtil(val: unknown): ____ {
  return ____;
}

const muestras: unknown[] = ["", "  TypeScript ", 42, "OK"];
const textos = muestras.filter(esTextoUtil).map((t) => t.trim());
console.log(textos.join(","));
```
- **expectedOutput**:
```text
TypeScript,OK
```
- **Validación**:
  - `mustContain`: ["val is string", "typeof val === \"string\""]
  - `mustNotContain`: [": any"]
  - `hiddenValidation`: Comprueba que `muestras.filter(esTextoUtil)` devuelva `string[]` permitiendo `.map((t) => t.trim())` sin errores.
- **Pista**: Anota el retorno como `val is string` y evalúa `typeof val === "string" && val.trim().length > 0`.

**Ejercicio 2 (`ts-u2-l4-ex2`)**
- **Título**: Predicado estructural para objetos `Curso`
- **Dificultad**: Nivel 2/4 — Aplicación directa
- **Habilidad evaluada**: Validar de forma segura un objeto `unknown` verificando nulidad y tipos de sus propiedades.
- **Enunciado**: Completa el predicado `esCurso` para validar que `val` sea un objeto no nulo con `titulo: string` y `horas: number`.
- **initialCode**:
```ts
type Curso = { titulo: string; horas: number };

function esCurso(val: unknown): val is Curso {
  if (typeof val !== "object" || val === null) return false;
  const obj = val as Record<string, unknown>;
  return ____;
}

const dato: unknown = { titulo: "TS Pro", horas: 12 };
if (esCurso(dato)) {
  console.log(`${dato.titulo} (${dato.horas}h)`);
}
```
- **expectedOutput**:
```text
TS Pro (12h)
```
- **Validación**:
  - `mustContain`: ["val is Curso", "typeof obj.titulo === \"string\"", "typeof obj.horas === \"number\""]
  - `mustNotContain`: [": any"]
  - `hiddenValidation`: Evalúa con `{ titulo: "TS", horas: "12" }` y `null`, verificando que ambos devuelvan `false`.
- **Pista**: Comprueba `typeof obj.titulo === "string" && typeof obj.horas === "number"`.

**Ejercicio 3 (`ts-u2-l4-ex3`)**
- **Título**: Reparar función booleana que no estrecha el tipo en `.filter()`
- **Dificultad**: Nivel 3/4 — Variación, caso límite o depuración
- **Habilidad evaluada**: Detectar por qué `boolean` no basta para estrechar un arreglo mixto `(string | null | undefined)[]` y convertirlo en un predicado de tipo.
- **Enunciado**: Al compilar este código, `validos` conserva el tipo `(string | null | undefined)[]`, por lo que `s.toUpperCase()` falla en `--strict`. Convierte `estaDefinido` en un predicado de tipo `valor is string` para que compile limpio.
- **initialCode**:
```ts
function estaDefinido(valor: string | null | undefined): boolean {
  return valor !== null && valor !== undefined;
}

const lista: (string | null | undefined)[] = ["uno", null, "dos", undefined];
const validos = lista.filter(estaDefinido);
console.log(validos.map((s) => s.toUpperCase()).join("-"));
```
- **expectedOutput**:
```text
UNO-DOS
```
- **Validación**:
  - `mustContain`: ["valor is string"]
  - `mustNotContain`: ["as string", ": any"]
  - `hiddenValidation`: Prueba también con `[null, ""]` verificando que `""` sí pase y devuelva `""`.
- **Pista**: Sustituye `: boolean` por `: valor is string` en la firma de `estaDefinido`.

**Ejercicio 4 (`ts-u2-l4-ex4`)**
- **Título**: Función asertiva `asserts` para validar usuario recibido
- **Dificultad**: Nivel 4/4 — Mini-integrador accesible
- **Habilidad evaluada**: Combinar una función `asserts val is Usuario` con manejo controlado de errores.
- **Enunciado**: Completa `asegurarUsuario` usando `asserts val is Usuario` para lanzar `Error("Usuario inválido")` si `val` no es un objeto con `alias: string` no vacío. Luego ejecuta `saludarUsuario` con un objeto válido y un valor inválido capturado.
- **initialCode**:
```ts
type Usuario = { alias: string };

function asegurarUsuario(val: unknown): ____ {
  if (
    typeof val !== "object" ||
    val === null ||
    !("alias" in val) ||
    typeof (val as { alias: unknown }).alias !== "string" ||
    (val as { alias: string }).alias.trim().length === 0
  ) {
    throw new Error("Usuario inválido");
  }
}

function saludarUsuario(entrada: unknown): string {
  asegurarUsuario(entrada);
  return `Hola, ${entrada.alias}`;
}

console.log(saludarUsuario({ alias: "Elena" }));
try {
  saludarUsuario({ alias: "" });
} catch (err) {
  if (err instanceof Error) console.log("Error:", err.message);
}
```
- **expectedOutput**:
```text
Hola, Elena
Error: Usuario inválido
```
- **Validación**:
  - `mustContain`: ["asserts val is Usuario", "throw new Error"]
  - `mustNotContain`: [": any"]
  - `hiddenValidation`: Prueba `saludarUsuario(null)` confirmando que lanza `"Usuario inválido"`.
- **Pista**: La anotación exacta del retorno es `asserts val is Usuario`.

---

#### Lección U2-L05: Tipado estricto de `RegExp` (`groups`) y `Date` en UTC

- **Código**: `U2-L05`
- **Título**: Tipado estricto de `RegExp` (`groups`) y `Date` en UTC
- **previousTitles**: `[]`
- **Duración estimada**: `15 min`
- **xpReward**: `35`
- **Prerequisito**: `U2-L04` completada

##### Objetivo pedagógico
Extraer información estructurada de texto usando expresiones regulares con grupos nombrados (`(?<nombre>...)`) estrechando correctamente `RegExpMatchArray | null` y `match.groups`, y construir o validar fechas `Date` en UTC de forma completamente determinista.

##### Contexto práctico
Al analizar registros de servidor, correos electrónicos, versiones semánticas o fechas ISO recibidas desde una API o archivo, dos fallos silenciosos son muy frecuentes en JavaScript: acceder a `match.groups.campo` cuando no hubo coincidencia (`null`), y operar con un objeto `new Date("texto-malo")` que no lanza excepción sino que representa `Invalid Date` (`NaN`) o cambia de día según la zona horaria del servidor.

##### Teoría detallada
1. **Narrowing de `RegExp` y grupos con nombre (`groups`)**:
   Al ejecutar `patron.exec(texto)` o `texto.match(patron)`, TypeScript asigna el tipo `RegExpExecArray | null` o `RegExpMatchArray | null`.
   - Primero debes descartar `null` (`if (!match)`).
   - Cuando el patrón define grupos con nombre (`/(?<anio>\d{4})-(?<mes>\d{2})/`), la propiedad `match.groups` tiene tipo `{ [key: string]: string } | undefined`. Bajo `strictNullChecks`, debes verificar también `!match.groups` antes de leer sus claves.
   - Además, si un grupo es opcional (`(?<sufijo>-[a-z]+)?`) o si el compilador usa `noUncheckedIndexedAccess`, leer `match.groups["clave"]` puede producir `string | undefined`. Validar cada grupo esperado (`if (anio === undefined) ...` o usar `??`) mantiene el código seguro bajo cualquier perfil estricto.

2. **Validación y determinismo con `Date` en UTC**:
   En JavaScript, `new Date("2026-99-99")` **no arroja error**; devuelve una instancia de `Date` cuyo sello temporal interno es `NaN`.
   - **Cómo validar**: Comprueba `if (Number.isNaN(fecha.getTime()))` (o `Number.isFinite(fecha.getTime())`).
   - **Determinismo sin huso horario ni reloj del sistema**: Evita `new Date()` sin argumentos o `Date.now()`, y evita métodos locales (`getDate()`, `getHours()`) que varían según la zona horaria de la máquina. Construye siempre con fechas ISO terminadas en `Z` (`"2026-05-01T18:30:00Z"`) o `Date.UTC(anio, mes - 1, dia)`, y lee con métodos UTC (`getUTCFullYear()`, `getUTCMonth() + 1`, `getUTCDate()`, `toISOString()`).

##### Comparación y errores comunes
- **Métodos locales vs métodos UTC en `Date`**: `new Date("2026-05-01T00:00:00Z").getDate()` puede devolver `30` (abril) en zonas UTC-3 o `1` (mayo) en UTC+0. Con `getUTCDate()` siempre devuelve `1` en cualquier país o contenedor.
- **Error típico — Confiar en `if (fecha)` para validar un `Date`**: Un objeto `Invalid Date` sigue siendo un objeto *truthy* en JavaScript! La única forma fiable de detectar fecha inválida es `Number.isNaN(fecha.getTime())`.
- **Error típico — Desbordamiento silencioso en `Date.UTC(2026, 1, 30)`**: JavaScript normaliza el 30 de febrero al 2 de marzo sin avisar. Si validas calendario estricto, comprueba que `fecha.getUTCMonth() === mes - 1 && fecha.getUTCDate() === dia`.

##### Visualización interactiva (`ConceptVisualizer`)
1. **Paso 1 — Coincidencia `patron.exec(texto)`**: Devuelve `RegExpExecArray | null`; hasta no verificar `if (!match)`, no puedes leer propiedades.
2. **Paso 2 — Narrowing de `match.groups`**: Comprobar `if (!match || !match.groups)` garantiza que `groups` es un diccionario definido `{ [key: string]: string }`.
3. **Paso 3 — Lectura segura de claves**: Verificar `=== undefined` protege tanto grupos opcionales no capturados como modos con `noUncheckedIndexedAccess`.
4. **Paso 4 — Validación `Date` UTC**: `Number.isNaN(d.getTime())` filtra fechas inválidas y `getUTC*()` / `toISOString()` garantizan salidas reproducibles.

##### Ejemplos ejecutables (`RunnableExample`)

**Ejemplo 1: Extracción tipada de versión semántica con grupos nombrados**
```ts
const patronVersion = /^(?<mayor>\d+)\.(?<menor>\d+)\.(?<parche>\d+)$/;

function leerVersion(entrada: string): string {
  const match = patronVersion.exec(entrada);
  if (!match || !match.groups) {
    return "VERSION_INVALIDA";
  }
  const mayor = match.groups["mayor"];
  const menor = match.groups["menor"];
  const parche = match.groups["parche"];
  if (mayor === undefined || menor === undefined || parche === undefined) {
    return "VERSION_INCOMPLETA";
  }
  return `v${Number(mayor)}.${Number(menor)}.${Number(parche)}`;
}

console.log(leerVersion("2.14.0"));
console.log(leerVersion("2.14"));
```
- `expectedOutput`:
```text
v2.14.0
VERSION_INVALIDA
```

**Ejemplo 2: Validación de `Date` con `Number.isNaN` y formato determinista UTC**
```ts
function formatearFechaUtc(entrada: string): string {
  const fecha = new Date(entrada);
  if (Number.isNaN(fecha.getTime())) {
    return "FECHA_INVALIDA";
  }
  const anio = fecha.getUTCFullYear();
  const mes = String(fecha.getUTCMonth() + 1).padStart(2, "0");
  const dia = String(fecha.getUTCDate()).padStart(2, "0");
  return `${anio}-${mes}-${dia} (${fecha.toISOString()})`;
}

console.log(formatearFechaUtc("2026-05-01T18:30:00Z"));
console.log(formatearFechaUtc("no-es-fecha"));
```
- `expectedOutput`:
```text
2026-05-01 (2026-05-01T18:30:00.000Z)
FECHA_INVALIDA
```

##### Ejercicios prácticos

**Ejercicio 1 (`ts-u2-l5-ex1`)**
- **Título**: Extraer usuario y dominio de correo con `match.groups`
- **Dificultad**: Nivel 1/4 — Calentamiento guiado
- **Habilidad evaluada**: Estrechar `RegExpExecArray | null` y `match.groups` antes de acceder a los grupos nombrados.
- **Enunciado**: Completa `analizarCorreo` para ejecutar `correoRx.exec(texto)`, comprobar `!m || !m.groups` y devolver `"<usuario> en <dominio>"` o `"INVALIDO"`.
- **initialCode**:
```ts
const correoRx = /^(?<usuario>[a-z0-9._-]+)@(?<dominio>[a-z0-9.-]+\.[a-z]{2,})$/;

function analizarCorreo(texto: string): string {
  const m = correoRx.exec(texto);
  if (____) return "INVALIDO";
  const usuario = m.groups["usuario"];
  const dominio = m.groups["dominio"];
  if (usuario === undefined || dominio === undefined) return "INVALIDO";
  return `${usuario} en ${dominio}`;
}

console.log(analizarCorreo("ada@nexus.dev"));
console.log(analizarCorreo("invalido@"));
```
- **expectedOutput**:
```text
ada en nexus.dev
INVALIDO
```
- **Validación**:
  - `mustContain`: ["!m || !m.groups", "usuario === undefined"]
  - `mustNotContain`: ["m!", "groups!.", ": any"]
  - `hiddenValidation`: Evalúa `"dev.team@codenexus.io"` esperando `"dev.team en codenexus.io"`.
- **Pista**: La guarda inicial es `!m || !m.groups`.

**Ejercicio 2 (`ts-u2-l5-ex2`)**
- **Título**: Validar `Date` inválido y formatear en UTC
- **Dificultad**: Nivel 2/4 — Aplicación directa
- **Habilidad evaluada**: Detectar fechas inválidas mediante `Number.isNaN(fecha.getTime())` y extraer componentes en UTC sin depender del huso horario local.
- **Enunciado**: Completa `aFechaIsoCorta` para devolver `"FECHA_INVALIDA"` cuando `fecha` no sea válida y `"YYYY-MM-DD"` usando `getUTCFullYear()`, `getUTCMonth() + 1` y `getUTCDate()`.
- **initialCode**:
```ts
function aFechaIsoCorta(fecha: Date): string {
  if (____) {
    return "FECHA_INVALIDA";
  }
  const y = fecha.getUTCFullYear();
  const m = String(fecha.getUTCMonth() + 1).padStart(2, "0");
  const d = String(fecha.getUTCDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

console.log(aFechaIsoCorta(new Date("2026-11-09T23:50:00Z")));
console.log(aFechaIsoCorta(new Date("no-valida")));
```
- **expectedOutput**:
```text
2026-11-09
FECHA_INVALIDA
```
- **Validación**:
  - `mustContain`: ["Number.isNaN(fecha.getTime())", "getUTCFullYear"]
  - `mustNotContain`: ["getFullYear(", "getDate(", ": any"]
  - `hiddenValidation`: Evalúa `new Date("2026-01-01T01:00:00Z")` esperando `"2026-01-01"` independientemente de la zona horaria.
- **Pista**: Usa `Number.isNaN(fecha.getTime())` dentro del `if`.

**Ejercicio 3 (`ts-u2-l5-ex3`)**
- **Título**: Corregir acceso inseguro a `match.groups` y grupo opcional ausente
- **Dificultad**: Nivel 3/4 — Variación, caso límite o depuración
- **Habilidad evaluada**: Eliminar aserciones no nulas (`!`) sobre `match.groups` y manejar un grupo opcional que llega como `undefined`.
- **Enunciado**: Este código falla bajo `--strict` porque lee `m.groups.codigo` sin estrechar `m` ni `m.groups`, y además imprime `"undefined"` cuando el grupo opcional `sufijo` no coincide. Corrige la función usando guardas de nulidad y `?? "base"`.
- **initialCode**:
```ts
const ticketRx = /^(?<codigo>[A-Z]+-\d+)(?:-(?<sufijo>[a-z]+))?$/;

function leerTicket(raw: string): string {
  const m = raw.match(ticketRx);
  return `${m!.groups!.codigo}:${m!.groups!.sufijo}`;
}

console.log(leerTicket("BUG-104-critico"));
console.log(leerTicket("BUG-105"));
console.log(leerTicket("mal"));
```
- **expectedOutput**:
```text
BUG-104:critico
BUG-105:base
SIN_COINCIDENCIA
```
- **Validación**:
  - `mustContain`: ["!m || !m.groups", "?? \"base\"", "SIN_COINCIDENCIA"]
  - `mustNotContain`: ["m!", "groups!", ": any"]
  - `hiddenValidation`: Evalúa `"FEAT-9"` esperando `"FEAT-9:base"` y `""` esperando `"SIN_COINCIDENCIA"`.
- **Pista**: Comprueba `if (!m || !m.groups) return "SIN_COINCIDENCIA";`, valida `codigo !== undefined` y aplica `m.groups["sufijo"] ?? "base"`.

**Ejercicio 4 (`ts-u2-l5-ex4`)**
- **Título**: Validador de calendario estricto combinando `RegExp` con `Date.UTC`
- **Dificultad**: Nivel 4/4 — Mini-integrador accesible
- **Habilidad evaluada**: Combinar grupos nombrados de `RegExp`, construcción `Date.UTC` y verificación anti-desbordamiento de días del mes.
- **Enunciado**: Completa `normalizarFechaUtc` para capturar `anio`, `mes` y `dia` con `fechaRx`, construir `new Date(Date.UTC(y, mes - 1, d))` y rechazar fechas desbordadas (como `"2026-02-30"`) comprobando que año, mes y día UTC coincidan exactamente antes de devolver `fecha.toISOString().slice(0, 10)`.
- **initialCode**:
```ts
const fechaRx = /^(?<anio>\d{4})-(?<mes>\d{2})-(?<dia>\d{2})$/;

function normalizarFechaUtc(texto: string): string {
  const m = fechaRx.exec(texto);
  if (!m || !m.groups) return "FECHA_INVALIDA";
  const y = Number(m.groups["anio"]);
  const mes = Number(m.groups["mes"]);
  const d = Number(m.groups["dia"]);
  const fecha = new Date(Date.UTC(y, mes - 1, d));
  if (____) {
    return "FECHA_INVALIDA";
  }
  return fecha.toISOString().slice(0, 10);
}

console.log(normalizarFechaUtc("2026-02-28"));
console.log(normalizarFechaUtc("2026-02-30"));
console.log(normalizarFechaUtc("texto"));
```
- **expectedOutput**:
```text
2026-02-28
FECHA_INVALIDA
FECHA_INVALIDA
```
- **Validación**:
  - `mustContain`: ["Date.UTC(y, mes - 1, d)", "fecha.getUTCMonth() !== mes - 1", "fecha.getUTCDate() !== d"]
  - `mustNotContain`: [": any"]
  - `hiddenValidation`: Evalúa `"2024-02-29"` (bisiesto) esperando `"2024-02-29"` y `"2026-13-01"` esperando `"FECHA_INVALIDA"`.
- **Pista**: Comprueba `Number.isNaN(fecha.getTime()) || fecha.getUTCFullYear() !== y || fecha.getUTCMonth() !== mes - 1 || fecha.getUTCDate() !== d`.

---

#### Examen de la Unidad 2: Validación de Funciones, Uniones y Narrowing

- **Título**: `Examen · Funciones, uniones y narrowing`
- **Descripción**: Evalúa tu capacidad para diseñar funciones flexibles, combinar tipos con `|` y `&`, estrechar uniones, crear guardas personalizadas y tipar con rigor `RegExp` y `Date` en UTC.
- **passingScore**: `70`
- **xpReward**: `100`
- **Prerequisito**: `U2-L05` completada
- **Desbloqueo**: Al aprobar este examen se desbloquea `U3-L01`.

##### Parte 1 — Teoría (8 preguntas únicas)

1. **`ts-u2-q1`** — *Tema: Parámetros opcionales y valores por defecto*
   - **Enunciado**: Dentro del cuerpo de `function enviar(msg: string, reintentos: number = 3)`, ¿qué tipo tiene `reintentos`?
   - **Opciones**:
     - `A`: `number` (sin `undefined`), porque si se omite en la llamada toma el valor `3`.
     - `B`: `number | undefined`, obligando a comprobarlo antes de operar.
     - `C`: `3` literal únicamente.
     - `D`: `unknown` hasta que se valide con `typeof`.
   - **Respuesta correcta**: `A`
   - **Explicación**: Un parámetro con valor por defecto vuelve opcional el argumento para quien invoca, pero dentro del cuerpo garantiza que el tipo sea `number`.

2. **`ts-u2-q2`** — *Tema: Sobrecargas de función*
   - **Enunciado**: ¿Cuál es la función de la última firma (la que lleva las llaves `{ ... }`) cuando declaras sobrecargas?
   - **Opciones**:
     - `A`: Es la única firma visible para quienes importan y llaman la función.
     - `B`: Reemplaza automáticamente a todas las firmas anteriores si no coinciden.
     - `C`: Define la implementación compartida y debe ser compatible con todas las firmas públicas declaradas arriba, sin ser visible externamente.
     - `D`: Sirve para exportar la función en modo CommonJS.
   - **Respuesta correcta**: `C`
   - **Explicación**: Las llamadas externas solo pueden coincidir con las firmas de sobrecarga superiores; la firma con cuerpo sirve únicamente de implementación interna.

3. **`ts-u2-q3`** — *Tema: Uniones vs Intersecciones*
   - **Enunciado**: Si `type A = { a: number }` y `type B = { b: string }`, ¿qué propiedades debe tener un objeto asignado a `const x: A & B`?
   - **Opciones**:
     - `A`: Solo `a` o solo `b`, según se elija.
     - `B`: Ninguna, porque `A & B` equivale a `never`.
     - `C`: Únicamente las propiedades opcionales de `A`.
     - `D`: Ambas propiedades: `a: number` y `b: string` al mismo tiempo.
   - **Respuesta correcta**: `D`
   - **Explicación**: El operador `&` construye una intersección que exige satisfacer simultáneamente todos los miembros combinados.

4. **`ts-u2-q4`** — *Tema: Riesgos de truthiness en narrowing*
   - **Enunciado**: Tienes `function mostrar(descuento: number | undefined)`. ¿Por qué `if (descuento)` puede provocar un bug lógico?
   - **Opciones**:
     - `A`: Porque `typeof` no soporta `undefined`.
     - `B`: Porque `0` es falsy en JavaScript, así que un descuento válido de `0` sería tratado como ausente.
     - `C`: Porque `if (descuento)` lanza una excepción si `descuento` es `undefined`.
     - `D`: Porque `undefined` es truthy en ES2022.
   - **Respuesta correcta**: `B`
   - **Explicación**: Al evaluar truthiness, `0`, `""`, `false` y `NaN` entran por la rama falsa aunque sean valores válidos del tipo; conviene usar `descuento !== undefined`.

5. **`ts-u2-q5`** — *Tema: Predicado de tipo en `.filter()`*
   - **Enunciado**: ¿Qué logra el predicado `x is number` en `const nums = mezcla.filter((x): x is number => typeof x === "number")`?
   - **Opciones**:
     - `A`: Convierte cadenas numéricas `"10"` en números `10`.
     - `B`: Impide que el arreglo sea recorrido más de una vez.
     - `C`: Hace que TypeScript infiera `nums` como `number[]` en lugar de mantener el tipo unión original.
     - `D`: Lanza un error en tiempo de ejecución si encuentra un texto.
   - **Respuesta correcta**: `C`
   - **Explicación**: Sin predicado de tipo, `.filter()` devuelve el mismo tipo de arreglo original; con `x is number`, `tsc` estrecha el tipo resultante a `number[]`.

6. **`ts-u2-q6`** — *Tema: Funciones asertivas (`asserts`)*
   - **Enunciado**: ¿Qué diferencia a `function check(v: unknown): asserts v is string` de un predicado `v is string`?
   - **Opciones**:
     - `A`: `asserts` no devuelve un booleano para `if`; lanza un error si falla y estrecha `v` para todas las líneas posteriores del bloque actual si continúa.
     - `B`: `asserts` solo funciona con números y booleanos.
     - `C`: `asserts` no realiza comprobaciones en tiempo de ejecución.
     - `D`: `asserts` permite usar `any` implícito sin errores.
   - **Respuesta correcta**: `A`
   - **Explicación**: Las funciones asertivas comunican al analizador de flujo que si la ejecución supera la llamada sin lanzar excepción, la condición garantizada se cumple a partir de ese punto.

7. **`ts-u2-q7`** — *Tema: Narrowing de `RegExp` y `groups`*
   - **Enunciado**: Al ejecutar `const m = /(?<id>\d+)/.exec(texto);`, ¿qué debes verificar antes de leer `m.groups["id"]` bajo configuración estricta?
   - **Opciones**:
     - `A`: Solo `typeof m === "string"`, porque `exec` devuelve texto.
     - `B`: Que `m !== null`, que `m.groups !== undefined` y que el valor de `m.groups["id"]` no sea `undefined`.
     - `C`: Nada, porque `match.groups` siempre existe como objeto aunque la expresión regular falle.
     - `D`: Convertir `m` a `Date` antes de leer las propiedades.
   - **Respuesta correcta**: `B`
   - **Explicación**: `exec` devuelve `null` si no hay coincidencia, `groups` es opcional en la interfaz estándar de `RegExpExecArray` y un grupo opcional puede no capturarse.

8. **`ts-u2-q8`** — *Tema: Validación y determinismo de `Date` en UTC*
   - **Enunciado**: ¿Cuál es la forma correcta y portable de comprobar si `const d = new Date(entrada)` es inválida y extraer su año sin variar entre zonas horarias?
   - **Opciones**:
     - `A`: Evaluar `if (!d)` y llamar `d.getYear()`.
     - `B`: Envolver `new Date(entrada)` en `try/catch` y leer `d.getFullYear()`.
     - `C`: Comparar `d === null` y llamar `d.toLocaleDateString()`.
     - `D`: Comprobar `Number.isNaN(d.getTime())` y leer `d.getUTCFullYear()`.
   - **Respuesta correcta**: `D`
   - **Explicación**: `new Date` inválido no lanza excepción sino que produce `NaN` en `getTime()`, y `getUTCFullYear()` evita desplazamientos provocados por la zona horaria del sistema.

##### Parte 2 — Práctica integradora (4 retos únicos)

**Reto 1 (`ts-u2-p1`)**
- **Título**: Formateador sobrecargado con opciones por defecto
- **Enunciado**: Implementa `etiquetar` con dos sobrecargas (`string => string` y `readonly string[] => string[]`) y un segundo parámetro opcional `prefijo: string = "TAG"` que anteponga `[prefijo] ` a cada texto.
- **initialCode**:
```ts
function etiquetar(entrada: string, prefijo?: string): string;
function etiquetar(entrada: readonly string[], prefijo?: string): string[];
function etiquetar(entrada: string | readonly string[], prefijo: string = "TAG"): string | string[] {
  // Completa el formato para texto único y para arreglo
  return "";
}

const unica: string = etiquetar("ts");
const lista: string[] = etiquetar(["uno", "dos"], "MOD");
console.log(unica);
console.log(lista.join(" | "));
```
- **expectedOutput**:
```text
[TAG] ts
[MOD] uno | [MOD] dos
```
- **Validación**:
  - `mustContain`: ["prefijo: string = \"TAG\"", "typeof entrada === \"string\""]
  - `mustNotContain`: [": any"]
  - `hiddenValidation`: Evalúa `etiquetar([], "X")` esperando `[]` y `etiquetar("ok", "INFO")` esperando `"[INFO] ok"`.
- **Pista**: Usa `typeof entrada === "string"` para devolver `[${prefijo}] ${entrada}` o aplicar `.map(...)` sobre el arreglo.

**Reto 2 (`ts-u2-p2`)**
- **Título**: Calculadora de envíos con unión de objetos e intersección
- **Enunciado**: Define `Envio` como `EnvioBase & (EnvioEstandar | EnvioExpres)`, donde `EnvioBase = { pesoKg: number }`, `EnvioEstandar = { dias: number }` y `EnvioExpres = { recargoUrgencia: number }`. Implementa `costoEnvio` calculando `pesoKg * 5 + recargoUrgencia` para exprés o `pesoKg * 3 + (dias <= 2 ? 4 : 0)` para estándar.
- **initialCode**:
```ts
type EnvioBase = { pesoKg: number };
type EnvioEstandar = { dias: number };
type EnvioExpres = { recargoUrgencia: number };
type Envio = ____;

function costoEnvio(envio: Envio): number {
  if (____) {
    return envio.pesoKg * 5 + envio.recargoUrgencia;
  }
  return envio.pesoKg * 3 + (envio.dias <= 2 ? 4 : 0);
}

console.log(costoEnvio({ pesoKg: 2, recargoUrgencia: 10 }));
console.log(costoEnvio({ pesoKg: 2, dias: 2 }));
console.log(costoEnvio({ pesoKg: 2, dias: 5 }));
```
- **expectedOutput**:
```text
20
10
6
```
- **Validación**:
  - `mustContain`: ["EnvioBase & (EnvioEstandar | EnvioExpres)", "\"recargoUrgencia\" in envio"]
  - `mustNotContain`: [": any"]
  - `hiddenValidation`: Evalúa con `{ pesoKg: 0, dias: 3 }` esperando `0`.
- **Pista**: Usa paréntesis en `EnvioBase & (EnvioEstandar | EnvioExpres)` y `"recargoUrgencia" in envio` para estrechar.

**Reto 3 (`ts-u2-p3`)**
- **Título**: Limpiador de lote usando predicado y función asertiva
- **Enunciado**: Completa el predicado `esRegistroValido` (`val is { id: number; nombre: string }`) para filtrar una lista `unknown[]`, y completa `asegurarNoVacio` (`asserts lista is [unknown, ...unknown[]]`) para lanzar error si el lote resultante queda vacío.
- **initialCode**:
```ts
type Registro = { id: number; nombre: string };

function esRegistroValido(val: unknown): ____ {
  if (typeof val !== "object" || val === null) return false;
  const r = val as Record<string, unknown>;
  return typeof r.id === "number" && typeof r.nombre === "string" && r.nombre.length > 0;
}

function asegurarNoVacio(lista: readonly Registro[]): ____ {
  if (lista.length === 0) {
    throw new Error("Lote sin registros válidos");
  }
}

const lote: unknown[] = [{ id: 1, nombre: "Ana" }, { id: 2, nombre: "" }, "x", { id: 3, nombre: "Luis" }];
const validos = lote.filter(esRegistroValido);
asegurarNoVacio(validos);
console.log(validos.map((r) => `${r.id}:${r.nombre}`).join(","));
```
- **expectedOutput**:
```text
1:Ana,3:Luis
```
- **Validación**:
  - `mustContain`: ["val is Registro", "asserts lista is"]
  - `mustNotContain`: [": any"]
  - `hiddenValidation`: Con `lote = ["solo texto"]`, `asegurarNoVacio(validos)` debe lanzar `"Lote sin registros válidos"`.
- **Pista**: Para `asegurarNoVacio`, usa `asserts lista is readonly [Registro, ...Registro[]]` (o `asserts lista is [Registro, ...Registro[]]`).

**Reto 4 (`ts-u2-p4`)**
- **Título**: Analizador estricto de línea de bitácora con `RegExp` y `Date` UTC
- **Enunciado**: Completa `analizarLog` para extraer los grupos nombrados `fecha`, `nivel` y `msg` mediante `logRx.exec(linea)`, validar que ninguno sea `undefined`, construir `new Date(fechaTexto)` verificando `Number.isNaN(fecha.getTime())` y devolver `"<anioUTC>|<nivel>|<msg>"`.
- **initialCode**:
```ts
const logRx = /^\[(?<fecha>[^\]]+)\]\s+LEVEL=(?<nivel>INFO|WARN|ERROR)\s+msg=(?<msg>.+)$/;

function analizarLog(linea: string): string {
  const m = logRx.exec(linea);
  if (____) return "LOG_INVALIDO";
  const fechaTexto = m.groups["fecha"];
  const nivel = m.groups["nivel"];
  const msg = m.groups["msg"];
  if (fechaTexto === undefined || nivel === undefined || msg === undefined) {
    return "LOG_INVALIDO";
  }
  const fecha = new Date(fechaTexto);
  if (____) return "FECHA_INVALIDA";
  return `${fecha.getUTCFullYear()}|${nivel}|${msg}`;
}

console.log(analizarLog("[2026-05-01T08:15:00Z] LEVEL=WARN msg=Disco al 80%"));
console.log(analizarLog("[fecha-mala] LEVEL=INFO msg=Hola"));
```
- **expectedOutput**:
```text
2026|WARN|Disco al 80%
FECHA_INVALIDA
```
- **Validación**:
  - `mustContain`: ["!m || !m.groups", "Number.isNaN(fecha.getTime())", "getUTCFullYear"]
  - `mustNotContain`: ["m!", "groups!", ": any"]
  - `hiddenValidation`: Prueba una línea sin formato de corchetes esperando `"LOG_INVALIDO"` y una fecha `"2025-12-31T23:59:59Z"` esperando año UTC `2025`.
- **Pista**: Usa `!m || !m.groups` en la primera guarda y `Number.isNaN(fecha.getTime())` en la segunda.


---

### Unidad 3: Interfaces, contratos y POO tipada (`interfaces-y-clases-ts`)

#### Lección U3-L01: Interfaces, propiedades opcionales/`readonly`, extensión y diferencias prácticas con `type`

- **Código**: `U3-L01`
- **Título**: Interfaces, propiedades opcionales/`readonly`, extensión y `type` vs `interface`
- **previousTitles**: `["Describir un objeto con una interfaz", "Planos: Interfaces"]`
- **Duración estimada**: `14 min`
- **xpReward**: `25`
- **Prerequisito**: `Examen de la Unidad 2` aprobado

##### Objetivo pedagógico
Definir contratos estructurales de objetos mediante `interface`, proteger campos con `readonly`, modelar campos opcionales con `?`, extender jerarquías con `extends` y distinguir en la práctica cuándo preferir `interface` frente a `type`.

##### Contexto práctico
En sistemas con múltiples módulos (facturación, usuarios, inventario), los objetos comparten atributos comunes y añaden detalles propios según la vista o dominio. Las interfaces actúan como planos claros y reutilizables que TypeScript valida por forma estructural (*duck typing*), sin requerir herencia de clases.

##### Teoría detallada
Una `interface` describe la forma que debe cumplir un objeto:
```ts
interface Usuario {
  readonly id: number;
  nombre: string;
  biografia?: string;
}
```
Aquí:
- `readonly id: number` solo puede asignarse al crear el objeto; cualquier intento posterior de hacer `u.id = 99` falla al compilar.
- `biografia?: string` equivale a poder omitir la propiedad o recibir `undefined`; siempre compruébala antes de invocar métodos de cadena.
- TypeScript usa **tipado estructural**: cualquier objeto que posea al menos esas propiedades con los tipos compatibles satisface `Usuario`, sin necesidad de llevar una etiqueta explícita.

Puedes componer interfaces mayores heredando de una o varias interfaces mediante `extends`:
```ts
interface Auditoria { creadoEn: string; }
interface Documento extends Usuario, Auditoria { titulo: string; }
```
¿Cuándo elegir `interface` vs `type`?
- Usa `interface` para contratos de objetos, APIs públicas y clases (`implements`), porque soporta `extends` legible y *declaration merging* (fusión de declaraciones en archivos `.d.ts`).
- Usa `type` para uniones (`A | B`), tuplas (`[string, number]`), tipos primitivos, tipos mapeados o condicionales que `interface` no puede expresar.

##### Comparación y errores comunes
- **Propiedad opcional (`prop?: string`) vs propiedad explícitamente `undefined` (`prop: string | undefined`)**: Con `?`, la clave puede omitirse por completo (`{ id: 1, nombre: "Ana" }`). Sin `?`, estás obligado a escribir `{ id: 1, nombre: "Ana", biografia: undefined }`.
- **Error típico — Modificar una propiedad `readonly` desde una alias no `readonly`**: Si asignas un objeto `interface SoloLectura { readonly n: number }` a una variable tipada como `{ n: number }`, el segundo contrato sí permitiría mutarlo. Mantén `readonly` en toda la cadena de contratos.
- **Error típico — Extender con tipos incompatibles**: Si `A` define `{ valor: string }` y `B extends A` intenta redefinir `{ valor: number }`, `tsc` rechaza la extensión de inmediato.

##### Visualización interactiva (`ConceptVisualizer`)
1. **Paso 1 — Plano base (`interface Entidad`)**: Define `readonly id: string` como requisito mínimo.
2. **Paso 2 — Extensión (`interface Articulo extends Entidad`)**: Hereda `id` y suma `titulo: string` y `resumen?: string`.
3. **Paso 3 — Validación estructural**: Un objeto literal `{ id: "A1", titulo: "TS" }` cumple `Articulo` aunque `resumen` falte por ser opcional.
4. **Paso 4 — Barrera `readonly`**: `art.id = "A2"` es bloqueado en compilación, mientras `art.titulo = "TS 5"` sí se permite.

##### Ejemplos ejecutables (`RunnableExample`)

**Ejemplo 1: Interfaz con `readonly`, opcional y extensión múltiple**
```ts
interface Identificable {
  readonly id: number;
}

interface Etiquetable {
  etiquetas: readonly string[];
}

interface Recurso extends Identificable, Etiquetable {
  nombre: string;
  descripcion?: string;
}

const doc: Recurso = {
  id: 101,
  nombre: "Manual TS",
  etiquetas: ["guias", "tipos"],
};

console.log(`#${doc.id} ${doc.nombre} (${doc.descripcion ?? "sin descripción"})`);
```
- `expectedOutput`:
```text
#101 Manual TS (sin descripción)
```

**Ejemplo 2: Tipado estructural y diferencia práctica frente a `type`**
```ts
interface Punto2D {
  x: number;
  y: number;
}

type CoordenadaTexto = `${number},${number}`;

function imprimirPunto(p: Punto2D): void {
  const etiqueta: CoordenadaTexto = `${p.x},${p.y}`;
  console.log("Coordenada:", etiqueta);
}

const origenConExtra = { x: 3, y: 7, etiqueta: "Centro" };
imprimirPunto(origenConExtra);
```
- `expectedOutput`:
```text
Coordenada: 3,7
```

##### Ejercicios prácticos

**Ejercicio 1 (`ts-u3-l1-ex1`)**
- **Título**: Definir interfaz básica con campo opcional
- **Dificultad**: Nivel 1/4 — Calentamiento guiado
- **Habilidad evaluada**: Declarar una `interface` con propiedades obligatorias y una propiedad opcional, manejándola con `??`.
- **Enunciado**: Completa la interfaz `Libro` con `titulo: string`, `paginas: number` y `subtitulo?: string`, e imprime el resumen del libro.
- **initialCode**:
```ts
interface Libro {
  ____
}

function describirLibro(libro: Libro): string {
  const extra = libro.subtitulo ? ` - ${libro.subtitulo}` : "";
  return `${libro.titulo}${extra} (${libro.paginas} págs)`;
}

console.log(describirLibro({ titulo: "TypeScript Práctico", paginas: 220 }));
console.log(describirLibro({ titulo: "Patrones", subtitulo: "Guía breve", paginas: 140 }));
```
- **expectedOutput**:
```text
TypeScript Práctico (220 págs)
Patrones - Guía breve (140 págs)
```
- **Validación**:
  - `mustContain`: ["interface Libro", "subtitulo?: string"]
  - `mustNotContain`: [": any"]
  - `hiddenValidation`: Comprueba que `{ titulo: "X", paginas: 10 }` sea aceptado sin `subtitulo`.
- **Pista**: Declara `titulo: string;`, `paginas: number;` y `subtitulo?: string;`.

**Ejercicio 2 (`ts-u3-l1-ex2`)**
- **Título**: Heredar contratos con `extends` y proteger clave con `readonly`
- **Dificultad**: Nivel 2/4 — Aplicación directa
- **Habilidad evaluada**: Extender una interfaz base manteniendo una propiedad inmutable `readonly`.
- **Enunciado**: Haz que `CuentaAdmin` extienda `CuentaBase` añadiendo `permisos: readonly string[]` y completa `resumenCuenta`.
- **initialCode**:
```ts
interface CuentaBase {
  readonly id: string;
  correo: string;
}

interface CuentaAdmin ____ {
  permisos: readonly string[];
}

function resumenCuenta(c: CuentaAdmin): string {
  return `${c.id} (${c.correo}): ${c.permisos.join("+")}`;
}

const admin: CuentaAdmin = {
  id: "ADM-1",
  correo: "root@nexus.dev",
  permisos: ["leer", "escribir"],
};
console.log(resumenCuenta(admin));
```
- **expectedOutput**:
```text
ADM-1 (root@nexus.dev): leer+escribir
```
- **Validación**:
  - `mustContain`: ["extends CuentaBase", "readonly id: string"]
  - `mustNotContain`: [": any"]
  - `hiddenValidation`: Verifica que `admin.id = "otro"` sea rechazado por `tsc`.
- **Pista**: Escribe `interface CuentaAdmin extends CuentaBase`.

**Ejercicio 3 (`ts-u3-l1-ex3`)**
- **Título**: Corregir extensión inválida y exceso de propiedades
- **Dificultad**: Nivel 3/4 — Variación, caso límite o depuración
- **Habilidad evaluada**: Resolver un conflicto de tipos al extender una interfaz y comprender el chequeo de propiedades excesivas en objetos literales.
- **Enunciado**: `ServidorProd` intenta sobrescribir `puerto: number` como `string`, causando un error de compilación. Ajusta `ServidorProd` para conservar `puerto: number` y añadir `dominio: string`, corrigiendo el objeto literal `prod`.
- **initialCode**:
```ts
interface Servidor {
  host: string;
  puerto: number;
}

interface ServidorProd extends Servidor {
  puerto: string;
  dominio: string;
}

const prod: ServidorProd = {
  host: "10.0.0.5",
  puerto: "443",
  dominio: "app.nexus.dev",
};

console.log(`${prod.dominio} -> ${prod.host}:${prod.puerto}`);
```
- **expectedOutput**:
```text
app.nexus.dev -> 10.0.0.5:443
```
- **Validación**:
  - `mustContain`: ["interface ServidorProd extends Servidor", "puerto: 443"]
  - `mustNotContain`: ["puerto: string"]
  - `hiddenValidation`: Comprueba que `prod.puerto` sea de tipo `number` (`443`).
- **Pista**: Elimina la redeclaración `puerto: string;` dentro de `ServidorProd` y cambia `"443"` por el número `443`.

**Ejercicio 4 (`ts-u3-l1-ex4`)**
- **Título**: Combinar `interface` de entidad y `type` para unión de estado
- **Dificultad**: Nivel 4/4 — Mini-integrador accesible
- **Habilidad evaluada**: Aplicar `type` para una unión de literales e `interface` extendida para modelar una ficha de ticket completa.
- **Enunciado**: Usa `type PrioridadTicket = "baja" | "alta"` y crea `TicketCompleto` extendiendo `TicketBase` con `prioridad: PrioridadTicket` y `asignadoA?: string`. Implementa `formatearTicket` devolviendo `"Sin asignar"` si falta `asignadoA`.
- **initialCode**:
```ts
type PrioridadTicket = "baja" | "alta";

interface TicketBase {
  readonly codigo: string;
  titulo: string;
}

interface TicketCompleto ____ {
  ____
}

function formatearTicket(t: TicketCompleto): string {
  const resp = t.asignadoA ?? "Sin asignar";
  return `[${t.codigo}] ${t.titulo} (${t.prioridad}) -> ${resp}`;
}

console.log(formatearTicket({ codigo: "T-12", titulo: "Error login", prioridad: "alta" }));
console.log(formatearTicket({ codigo: "T-13", titulo: "Ajuste CSS", prioridad: "baja", asignadoA: "Sofía" }));
```
- **expectedOutput**:
```text
[T-12] Error login (alta) -> Sin asignar
[T-13] Ajuste CSS (baja) -> Sofía
```
- **Validación**:
  - `mustContain`: ["extends TicketBase", "prioridad: PrioridadTicket", "asignadoA?: string"]
  - `mustNotContain`: [": any"]
  - `hiddenValidation`: Evalúa que `asignadoA: ""` muestre `""` y no `"Sin asignar"` al usar `??`.
- **Pista**: Extiende `TicketBase` y declara `prioridad: PrioridadTicket;` y `asignadoA?: string;`.

---

#### Lección U3-L02: Firmas de índice, `Record<K, V>` e interfaces para funciones y callbacks

- **Código**: `U3-L02`
- **Título**: Firmas de índice, `Record<K, V>` e interfaces para funciones y callbacks
- **previousTitles**: `[]`
- **Duración estimada**: `15 min`
- **xpReward**: `30`
- **Prerequisito**: `U3-L01` completada

##### Objetivo pedagógico
Tipar diccionarios dinámicos con firmas de índice (`[clave: string]: V`) y el tipo utilitario `Record<K, V>`, además de describir contratos de funciones y callbacks mediante alias e interfaces invocables.

##### Contexto práctico
No todos los objetos tienen nombres de clave fijos de antemano: un diccionario de traducciones por código de idioma, un mapa de contadores por etiqueta o un registro de tarifas por plan requieren claves dinámicas. Del mismo modo, las funciones que reciben callbacks (como filtros o transformadores) necesitan firmar exactamente qué parámetros y retorno esperan.

##### Teoría detallada
Cuando necesitas un objeto que actúe como **diccionario** de claves dinámicas y valores del mismo tipo, tienes dos herramientas principales:
1. **Firma de índice (*index signature*)**:
   ```ts
   interface Contadores {
     [etiqueta: string]: number;
   }
   ```
   Indica que cualquier propiedad de tipo `string` consultada en el objeto contendrá un `number`. Si combinas propiedades fijas con una firma de índice, las propiedades fijas deben ser compatibles con el tipo del índice (por ejemplo, `readonly total?: number;` es compatible con `[clave: string]: number | undefined`).
2. **`Record<K, V>`**:
   Es más conciso y además permite restringir las claves `K` a una unión literal finita:
   ```ts
   type Plan = "gratis" | "pro";
   const precios: Record<Plan, number> = { gratis: 0, pro: 19 };
   ```
   Si olvidas incluir `"pro"` en el objeto, `tsc` avisa de inmediato.

Para tipar **funciones y callbacks**, puedes usar sintaxis de firma de tipo (`type Transformador = (texto: string) => string;`) o una **interfaz con firma de llamada** (*call signature*):
```ts
interface Formateador {
  (valor: number, moneda?: string): string;
}
```
Ambas formas permiten pasar funciones flecha o funciones declaradas como argumentos a funciones de orden superior con total inferencia en los parámetros del callback.

##### Comparación y errores comunes
- **`[k: string]: V` vs `Record<K, V>`**: Una firma de índice acepta *cualquier* clave `string` (es un mapa abierto); `Record<"es" | "en", string>` exige que estén presentes **todas** las claves de esa unión cerrada.
- **Error típico — Confiar ciegamente en una clave dinámica no existente**: Bajo el `--strict` estándar, leer `diccionario["inexistente"]` devuelve tipo `V` aunque en ejecución pueda ser `undefined`. Conviene usar `V | undefined` en la firma de índice (`[k: string]: number | undefined`) y manejar el `?? 0` para evitar errores en tiempo de ejecución.
- **Error típico — Propiedad fija incompatible con la firma de índice**: `{ [k: string]: number; nombre: string }` falla porque `"nombre"` también es una clave `string` y `string` no es asignable a `number`.

##### Visualización interactiva (`ConceptVisualizer`)
1. **Paso 1 — Mapa abierto (`[k: string]: number | undefined`)**: Acepta cualquier clave textual dinámica; al leer `mapa[clave]`, obliga a usar respaldo `?? 0`.
2. **Paso 2 — Mapa cerrado (`Record<"pendiente" | "listo", string>`)**: Exige exactamente las claves declaradas en la unión; si falta una, no compila.
3. **Paso 3 — Contrato de callback (`type Predicado = (n: number) => boolean`)**: Quien implementa la función callback recibe `n` inferido como `number` sin anotarlo de nuevo.
4. **Paso 4 — Interfaz invocable**: Permite añadir incluso metadatos a una función si hiciera falta, manteniendo la firma de llamada `(x: T) => R`.

##### Ejemplos ejecutables (`RunnableExample`)

**Ejemplo 1: Diccionario seguro con firma de índice vs `Record` cerrado**
```ts
interface Inventario {
  [sku: string]: number | undefined;
}

type Categoria = "libros" | "cursos";
const descuentos: Record<Categoria, number> = {
  libros: 10,
  cursos: 20,
};

const stock: Inventario = { "TS-01": 5 };
console.log("Stock TS-01:", stock["TS-01"] ?? 0);
console.log("Stock TS-99:", stock["TS-99"] ?? 0);
console.log("Descuento cursos:", descuentos.cursos + "%");
```
- `expectedOutput`:
```text
Stock TS-01: 5
Stock TS-99: 0
Descuento cursos: 20%
```

**Ejemplo 2: Contrato de callback tipado en función de orden superior**
```ts
interface TransformadorTexto {
  (texto: string, indice: number): string;
}

function transformarLista(items: readonly string[], fn: TransformadorTexto): string[] {
  return items.map((item, i) => fn(item, i));
}

const resultado = transformarLista(["intro", "tipos"], (txt, idx) => `${idx + 1}.${txt.toUpperCase()}`);
console.log(resultado.join(" | "));
```
- `expectedOutput`:
```text
1.INTRO | 2.TIPOS
```

##### Ejercicios prácticos

**Ejercicio 1 (`ts-u3-l2-ex1`)**
- **Título**: Catálogo completo con `Record<K, V>`
- **Dificultad**: Nivel 1/4 — Calentamiento guiado
- **Habilidad evaluada**: Usar `Record` con una unión de literales para garantizar que todas las claves estén definidas.
- **Enunciado**: Completa el tipo de `tarifas` usando `Record<Nivel, number>` e imprime la tarifa correspondiente al nivel `"avanzado"`.
- **initialCode**:
```ts
type Nivel = "basico" | "intermedio" | "avanzado";

const tarifas: ____ = {
  basico: 0,
  intermedio: 15,
  avanzado: 30,
};

console.log("Tarifa:", tarifas.avanzado);
```
- **expectedOutput**:
```text
Tarifa: 30
```
- **Validación**:
  - `mustContain`: ["Record<Nivel, number>"]
  - `mustNotContain`: [": any"]
  - `hiddenValidation`: Verifica que falte una clave al compilar si se omite en el objeto literal.
- **Pista**: El tipo es `Record<Nivel, number>`.

**Ejercicio 2 (`ts-u3-l2-ex2`)**
- **Título**: Contador de frecuencias con firma de índice segura
- **Dificultad**: Nivel 2/4 — Aplicación directa
- **Habilidad evaluada**: Definir una interfaz con firma de índice `[clave: string]: number | undefined` y acumular ocurrencias sin errores de `undefined`.
- **Enunciado**: Completa `contarPalabras` usando la interfaz `Conteo` para contar cuántas veces aparece cada palabra en la lista.
- **initialCode**:
```ts
interface Conteo {
  [palabra: string]: ____;
}

function contarPalabras(lista: readonly string[]): Conteo {
  const resultado: Conteo = {};
  for (const palabra of lista) {
    resultado[palabra] = (resultado[palabra] ?? 0) + 1;
  }
  return resultado;
}

const c = contarPalabras(["ts", "js", "ts"]);
console.log(`ts=${c["ts"] ?? 0} js=${c["js"] ?? 0}`);
```
- **expectedOutput**:
```text
ts=2 js=1
```
- **Validación**:
  - `mustContain`: ["number | undefined", "resultado[palabra] ?? 0"]
  - `mustNotContain`: [": any"]
  - `hiddenValidation`: Prueba con `[]` verificando que `c["ts"] ?? 0` devuelva `0`.
- **Pista**: Anota el valor de la firma de índice como `number | undefined`.

**Ejercicio 3 (`ts-u3-l2-ex3`)**
- **Título**: Corregir propiedad fija incompatible en firma de índice
- **Dificultad**: Nivel 3/4 — Variación, caso límite o depuración
- **Habilidad evaluada**: Resolver el error de compilación que surge cuando una propiedad nombrada contradice el tipo de la firma de índice de la misma interfaz.
- **Enunciado**: La interfaz `TablaPuntuacion` falla al compilar porque `titulo: string` no es asignable a `[jugador: string]: number`. Separa el título en otra propiedad o amplía la firma/estructura para que `nombreTabla` (texto) y `puntos` (firma de índice numérica) convivan limpiamente.
- **initialCode**:
```ts
interface TablaPuntuacion {
  titulo: string;
  [jugador: string]: number;
}

const tabla: TablaPuntuacion = {
  titulo: "Ranking",
  Ada: 100,
  Leo: 85,
};

console.log(`${tabla.titulo}: Ada=${tabla["Ada"]}, Leo=${tabla["Leo"]}`);
```
- **expectedOutput**:
```text
Ranking: Ada=100, Leo=85
```
- **Validación**:
  - `mustContain`: ["interface TablaPuntuacion"]
  - `mustNotContain`: [": any"]
  - `hiddenValidation`: Evalúa que `tabla.titulo` siga siendo `string` y las puntuaciones `number` (por ejemplo, anidando `puntajes: Record<string, number>` o ajustando `[jugador: string]: number | string` con el formato correcto, prefiriendo separar `puntajes: { [jugador: string]: number }` o `number | string` limpio).
- **Pista**: Cambia la firma de índice a `[jugador: string]: number | string;` para que `titulo: string` sea compatible, o agrupa los puntajes dentro de una propiedad `puntajes: Record<string, number>` actualizando los accesos en `console.log`.

**Ejercicio 4 (`ts-u3-l2-ex4`)**
- **Título**: Despachador de eventos con `Record` de callbacks tipados
- **Dificultad**: Nivel 4/4 — Mini-integrador accesible
- **Habilidad evaluada**: Combinar `Record<Evento, Handler>` con una interfaz de función para despachar acciones tipadas.
- **Enunciado**: Define `TipoEvento = "guardar" | "borrar"`, la interfaz de función `Manejador = (id: number) => string` y completa `manejadores: Record<TipoEvento, Manejador>` para despachar eventos con `ejecutarEvento`.
- **initialCode**:
```ts
type TipoEvento = "guardar" | "borrar";

interface Manejador {
  ____
}

const manejadores: Record<TipoEvento, Manejador> = {
  guardar: (id) => `Guardado #${id}`,
  borrar: (id) => `Borrado #${id}`,
};

function ejecutarEvento(tipo: TipoEvento, id: number): string {
  return ____;
}

console.log(ejecutarEvento("guardar", 10));
console.log(ejecutarEvento("borrar", 10));
```
- **expectedOutput**:
```text
Guardado #10
Borrado #10
```
- **Validación**:
  - `mustContain`: ["Record<TipoEvento, Manejador>", "(id: number): string"]
  - `mustNotContain`: [": any"]
  - `hiddenValidation`: Comprueba que `id` dentro de las flechas de `manejadores` se infiera como `number`.
- **Pista**: Dentro de `interface Manejador`, escribe `(id: number): string;` y en `ejecutarEvento` retorna `manejadores[tipo](id)`.

---

#### Lección U3-L03: Clases en TypeScript: modificadores (`public`, `private`, `protected`, `readonly`) y constructor abreviado

- **Código**: `U3-L03`
- **Título**: Clases en TypeScript: modificadores de acceso, `readonly` y constructor abreviado
- **previousTitles**: `["Encapsular datos en una clase", "Generadores de Escudos: Clases"]`
- **Duración estimada**: `15 min`
- **xpReward**: `30`
- **Prerequisito**: `U3-L02` completada

##### Objetivo pedagógico
Encapsular estado y comportamiento en clases usando los modificadores `public`, `private`, `protected` y `readonly`, aprovechando la sintaxis abreviada de parámetros en el `constructor` y garantizando la inicialización estricta (`strictPropertyInitialization`).

##### Contexto práctico
En objetos con invariantes de negocio (por ejemplo, el saldo de una cuenta o el contador interno de intentos de una sesión), permitir la modificación directa desde fuera rompería la consistencia del sistema. TypeScript permite ocultar los detalles internos con `private` o compartirlos solo con subclases mediante `protected` desde el compilador.

##### Teoría detallada
Bajo `--strict`, todas las propiedades de una clase deben inicializarse al declararse o dentro del `constructor` (regla `strictPropertyInitialization`). Para controlar quién puede leer o escribir cada miembro, TypeScript ofrece:
- **`public`** (por defecto): accesible desde cualquier parte del programa.
- **`private`**: accesible únicamente dentro de la propia clase. Impide lecturas o escrituras directas desde instancias externas o subclases.
- **`protected`**: accesible dentro de la propia clase y en sus subclases (`extends`), pero oculto al exterior.
- **`readonly`**: puede leerse desde donde su visibilidad lo permita, pero solo puede asignarse al declararse o dentro del `constructor`.

Además, TypeScript ofrece los **parámetros de propiedad** (*parameter properties*) en el constructor: si antepones un modificador (`private`, `public`, `protected` o `readonly`) a un parámetro del `constructor`, el compilador crea y asigna automáticamente la propiedad en `this`, eliminando código repetitivo:
```ts
class Cuenta {
  constructor(
    public readonly titular: string,
    private saldo: number = 0,
  ) {}
}
```

##### Comparación y errores comunes
- **`private` de TypeScript vs `#campo` privado de ECMAScript**: `private` es una comprobación en tiempo de compilación que desaparece en JavaScript; `#campo` es privacidad real en tiempo de ejecución en Node 20. En TypeScript estándar se usa `private` cuando quieres cero sobrecarga y compatibilidad con `constructor(private x: number)`.
- **Error típico — Propiedad sin inicializar**: Declarar `class User { nombre: string; }` sin asignarla en el `constructor` produce un error `TS2564` en modo `--strict`.
- **Error típico — Intentar acceder a `private` desde una subclase**: Si una clase hija necesita leer el atributo del padre, cambia `private` por `protected` o expón un método `protected`/`public`.

##### Visualización interactiva (`ConceptVisualizer`)
1. **Paso 1 — Declaración clásica vs abreviada**: `constructor(private saldo: number)` declara `this.saldo` y lo inicializa en una sola línea.
2. **Paso 2 — Barrera `private`**: `cuenta.saldo = 9999` fuera de la clase es bloqueado por `tsc`; solo `cuenta.depositar(100)` puede alterarlo validando reglas.
3. **Paso 3 — Puerta `protected`**: Una subclase `CuentaAhorro extends Cuenta` puede leer miembros `protected` de su padre, pero código externo sigue sin verlos.
4. **Paso 4 — Sello `readonly`**: `this.id` se fija una vez en el constructor y no puede cambiarse ni siquiera dentro de otros métodos de la propia clase.

##### Ejemplos ejecutables (`RunnableExample`)

**Ejemplo 1: Constructor abreviado con `readonly` y `private`**
```ts
class Billetera {
  constructor(
    public readonly propietario: string,
    private saldo: number = 0,
  ) {}

  public depositar(monto: number): void {
    if (monto > 0) {
      this.saldo += monto;
    }
  }

  public obtenerSaldo(): number {
    return this.saldo;
  }
}

const b = new Billetera("Clara", 50);
b.depositar(25);
console.log(`${b.propietario}: $${b.obtenerSaldo()}`);
```
- `expectedOutput`:
```text
Clara: $75
```

**Ejemplo 2: Herencia con `protected` y `super()`**
```ts
class Dispositivo {
  constructor(protected readonly serie: string) {}
}

class SensorTermico extends Dispositivo {
  constructor(serie: string, private celsius: number) {
    super(serie);
  }

  public leer(): string {
    return `${this.serie}=${this.celsius}C`;
  }
}

const s = new SensorTermico("TH-09", 24);
console.log(s.leer());
```
- `expectedOutput`:
```text
TH-09=24C
```

##### Ejercicios prácticos

**Ejercicio 1 (`ts-u3-l3-ex1`)**
- **Título**: Encapsular estado con `private` y método lector
- **Dificultad**: Nivel 1/4 — Calentamiento guiado
- **Habilidad evaluada**: Usar `constructor` abreviado con `private` y exponer lectura segura mediante método `public`.
- **Enunciado**: Completa la clase `Contador` usando parámetro de propiedad `private valor: number = 0` en el constructor e implementa `incrementar()` y `actual()`.
- **initialCode**:
```ts
class Contador {
  constructor(____) {}

  public incrementar(): void {
    this.valor += 1;
  }

  public actual(): number {
    return ____;
  }
}

const c = new Contador(10);
c.incrementar();
c.incrementar();
console.log(c.actual());
```
- **expectedOutput**:
```text
12
```
- **Validación**:
  - `mustContain`: ["private valor: number", "this.valor"]
  - `mustNotContain`: [": any"]
  - `hiddenValidation`: Evalúa `new Contador()` sin argumentos esperando `0` antes de incrementar.
- **Pista**: Escribe `private valor: number = 0` dentro del paréntesis del `constructor` y retorna `this.valor` en `actual()`.

**Ejercicio 2 (`ts-u3-l3-ex2`)**
- **Título**: Proteger identificador inmutable y acceso `protected` en subclase
- **Dificultad**: Nivel 2/4 — Aplicación directa
- **Habilidad evaluada**: Combinar `protected readonly` en una clase base con una subclase que accede al miembro heredado.
- **Enunciado**: Declara `codigo` como `protected readonly` en `ModuloBase` y completa `describir()` en `ModuloAuth` para devolver `"Módulo " + this.codigo + " (nivel " + this.nivel + ")"`.
- **initialCode**:
```ts
class ModuloBase {
  constructor(____ codigo: string) {}
}

class ModuloAuth extends ModuloBase {
  constructor(codigo: string, private nivel: number) {
    super(codigo);
  }

  public describir(): string {
    return ____;
  }
}

console.log(new ModuloAuth("SEC-1", 3).describir());
```
- **expectedOutput**:
```text
Módulo SEC-1 (nivel 3)
```
- **Validación**:
  - `mustContain`: ["protected readonly", "super(codigo)"]
  - `mustNotContain`: [": any"]
  - `hiddenValidation`: Comprueba que `codigo` no pueda leerse fuera de la jerarquía de clases ni reasignarse dentro de `ModuloAuth`.
- **Pista**: Usa `protected readonly` antes de `codigo: string` en `ModuloBase`.

**Ejercicio 3 (`ts-u3-l3-ex3`)**
- **Título**: Corregir propiedad sin inicializar bajo `strictPropertyInitialization`
- **Dificultad**: Nivel 3/4 — Variación, caso límite o depuración
- **Habilidad evaluada**: Solucionar un error de compilación `TS2564` causado por una propiedad de clase sin valor inicial garantizado ni manejo de estado válido.
- **Enunciado**: La clase `SesionUsuario` falla bajo `--strict` porque `token` no se inicializa en el constructor y `intentos` intenta reasignarse siendo `readonly`. Corrige la clase inicializando `token` en `""` (o `null`), quitando `readonly` de `intentos` y permitiendo `registrarFallo()`.
- **initialCode**:
```ts
class SesionUsuario {
  private token: string;
  private readonly intentos: number = 0;

  constructor(public readonly usuario: string) {}

  public iniciar(nuevoToken: string): void {
    this.token = nuevoToken;
  }

  public registrarFallo(): void {
    this.intentos += 1;
  }

  public estado(): string {
    return `${this.usuario} | activa=${this.token.length > 0} | fallos=${this.intentos}`;
  }
}

const s = new SesionUsuario("mateo");
s.registrarFallo();
s.iniciar("tk-99");
console.log(s.estado());
```
- **expectedOutput**:
```text
mateo | activa=true | fallos=1
```
- **Validación**:
  - `mustContain`: ["private token: string = \"\"", "private intentos: number = 0"]
  - `mustNotContain`: ["token!:", ": any"]
  - `hiddenValidation`: Verifica que sin el operador `!` (non-null assertion), la clase compile limpia y antes de llamar `iniciar()` reporte `activa=false`.
- **Pista**: Inicializa `private token: string = "";` y quita `readonly` de `intentos` porque ese campo debe incrementarse.

**Ejercicio 4 (`ts-u3-l3-ex4`)**
- **Título**: Cuenta bancaria con validación de retiro y saldo protegido
- **Dificultad**: Nivel 4/4 — Mini-integrador accesible
- **Habilidad evaluada**: Integrar constructor abreviado, propiedades `readonly` y `private`, y lógica defensiva en métodos públicos.
- **Enunciado**: Completa `CuentaBancaria` con `public readonly titular: string` y `private saldo: number`, implementando `retirar(monto)` para que solo reste si `monto > 0 && monto <= this.saldo` (devolviendo `true` si tuvo éxito o `false` si no).
- **initialCode**:
```ts
class CuentaBancaria {
  constructor(
    public readonly titular: string,
    private saldo: number,
  ) {}

  public retirar(monto: number): boolean {
    if (____) {
      ____
      return true;
    }
    return false;
  }

  public verSaldo(): number {
    return this.saldo;
  }
}

const cta = new CuentaBancaria("Inés", 100);
console.log(cta.retirar(40), cta.verSaldo());
console.log(cta.retirar(80), cta.verSaldo());
```
- **expectedOutput**:
```text
true 60
false 60
```
- **Validación**:
  - `mustContain`: ["public readonly titular", "private saldo", "monto <= this.saldo"]
  - `mustNotContain`: [": any"]
  - `hiddenValidation`: Evalúa `cta.retirar(-10)` esperando `false 60`.
- **Pista**: Comprueba `monto > 0 && monto <= this.saldo` y actualiza `this.saldo -= monto;`.

---

#### Lección U3-L04: Clases abstractas, `implements` múltiple y polimorfismo verificado

- **Código**: `U3-L04`
- **Título**: Clases abstractas, `implements` múltiple y polimorfismo verificado
- **previousTitles**: `[]`
- **Duración estimada**: `15 min`
- **xpReward**: `35`
- **Prerequisito**: `U3-L03` completada

##### Objetivo pedagógico
Modelar plantillas base no instanciables con `abstract class`, exigir múltiples contratos mediante `implements` separado por comas y trabajar de forma polimórfica sobre colecciones heterogéneas tipadas por interfaz o clase base.

##### Contexto práctico
En un sistema de pagos o notificaciones, todas las pasarelas comparten lógica común (como registrar una bitácora), pero cada una calcula comisiones o envía mensajes de forma distinta. Combinar clases abstractas con interfaces permite reutilizar el código compartido y garantizar en compilación que ninguna implementación olvide un método requerido.

##### Teoría detallada
TypeScript proporciona dos herramientas clave para el polimorfismo verificado en compilación:

1. **Contratos con `implements`**:
   Una clase puede comprometerse a cumplir una o varias interfaces separadas por coma (`class NotificadorEmail implements Enviable, Rastreable`). A diferencia de `extends` (solo una clase padre), `implements` admite **múltiples interfaces** y obliga a la clase a definir todas sus propiedades y métodos con tipos compatibles.

2. **Clases abstractas (`abstract class`)**:
   Una clase `abstract` **no puede instanciarse directamente** con `new`; sirve como plantilla base que mezcla:
   - Métodos concretos reutilizables con implementación lista.
   - Métodos o propiedades `abstract` (sin cuerpo) que toda subclase concreta **debe** implementar obligatoriamente.

El **polimorfismo** surge cuando una función recibe `readonly MedioPago[]` o `readonly Imprimible[]`: no necesita saber qué clase concreta hay dentro de cada elemento, porque `tsc` garantiza que todas cumplen el contrato común.

##### Comparación y errores comunes
- **`interface` vs `abstract class`**: Una `interface` no genera código en JavaScript y no puede contener lógica implementada; una `abstract class` sí genera una clase real en JS y puede compartir métodos concretos y estado `protected`.
- **Error típico — Instanciar una clase abstracta**: `new FormaBase()` falla en compilación porque las clases abstractas están pensadas solo para heredarse.
- **Error típico — Creer que `implements` hereda tipos de parámetros automáticamente**: Al implementar `interface Saludador { saludar(nombre: string): string }`, en la clase debes anotar explícitamente `saludar(nombre: string): string` (de lo contrario `nombre` sería `any` implícito bajo `--strict`!).

##### Visualización interactiva (`ConceptVisualizer`)
1. **Paso 1 — Plantilla `abstract class Notificacion`**: Define método concreto `enviarConLog()` que internamente invoca al método abstracto `entregar()`.
2. **Paso 2 — Subclases concretas**: `NotificacionSms` y `NotificacionPush` heredan `enviarConLog()` e implementan cada una su propia versión de `entregar()`.
3. **Paso 3 — Contrato adicional `implements Serializabe`**: `NotificacionSms` añade el método `aJson()` exigido por la segunda interfaz.
4. **Paso 4 — Bucle polimórfico**: `for (const n of cola)` llama `n.enviarConLog()` sobre la lista mixta con verificación completa de tipos.

##### Ejemplos ejecutables (`RunnableExample`)

**Ejemplo 1: Clase abstracta con método plantilla y subclases**
```ts
abstract class Figura {
  constructor(public readonly nombre: string) {}

  abstract calcularArea(): number;

  public describir(): string {
    return `${this.nombre}: area=${this.calcularArea()}`;
  }
}

class Cuadrado extends Figura {
  constructor(private lado: number) {
    super("Cuadrado");
  }
  calcularArea(): number {
    return this.lado * this.lado;
  }
}

class Rectangulo extends Figura {
  constructor(private ancho: number, private alto: number) {
    super("Rectángulo");
  }
  calcularArea(): number {
    return this.ancho * this.alto;
  }
}

const figuras: readonly Figura[] = [new Cuadrado(4), new Rectangulo(3, 5)];
for (const f of figuras) {
  console.log(f.describir());
}
```
- `expectedOutput`:
```text
Cuadrado: area=16
Rectángulo: area=15
```

**Ejemplo 2: `implements` múltiple y polimorfismo por interfaz**
```ts
interface Nombrable {
  etiqueta(): string;
}

interface Exportable {
  aTexto(): string;
}

class Tarea implements Nombrable, Exportable {
  constructor(private id: number, private titulo: string) {}

  etiqueta(): string {
    return `#${this.id}`;
  }

  aTexto(): string {
    return `${this.etiqueta()} - ${this.titulo}`;
  }
}

const t: Exportable = new Tarea(5, "Revisar PR");
console.log(t.aTexto());
```
- `expectedOutput`:
```text
#5 - Revisar PR
```

##### Ejercicios prácticos

**Ejercicio 1 (`ts-u3-l4-ex1`)**
- **Título**: Implementar múltiples interfaces en una clase
- **Dificultad**: Nivel 1/4 — Calentamiento guiado
- **Habilidad evaluada**: Usar `implements A, B` con anotación explícita de tipos bajo `--strict`.
- **Enunciado**: Haz que `Reporte` implemente `Titulable` y `Medible`, definiendo `titulo()` y `tamanoBytes()` según su propiedad `contenido`.
- **initialCode**:
```ts
interface Titulable {
  titulo(): string;
}

interface Medible {
  tamanoBytes(): number;
}

class Reporte implements ____ {
  constructor(private nombre: string, private contenido: string) {}

  titulo(): string {
    return ____;
  }

  tamanoBytes(): number {
    return ____;
  }
}

const rep = new Reporte("Ventas", "OK-2026");
console.log(`${rep.titulo()} (${rep.tamanoBytes()} bytes)`);
```
- **expectedOutput**:
```text
Ventas (7 bytes)
```
- **Validación**:
  - `mustContain`: ["implements Titulable, Medible", "this.contenido.length"]
  - `mustNotContain`: [": any"]
  - `hiddenValidation`: Verifica que la instancia sea asignable tanto a `Titulable` como a `Medible`.
- **Pista**: Separa ambas interfaces con coma después de `implements`, y retorna `this.nombre` y `this.contenido.length`.

**Ejercicio 2 (`ts-u3-l4-ex2`)**
- **Título**: Clase abstracta `CanalEnvio` con método plantilla
- **Dificultad**: Nivel 2/4 — Aplicación directa
- **Habilidad evaluada**: Definir un método `abstract` y reutilizar un método concreto en la clase padre abstracta.
- **Enunciado**: Declara `formatearCuerpo(msg: string): string` como `abstract` dentro de `CanalEnvio` y completa `CanalCorreo` para anteponer `"[EMAIL] "`.
- **initialCode**:
```ts
abstract class CanalEnvio {
  ____

  public enviar(msg: string): string {
    return `Enviando -> ${this.formatearCuerpo(msg)}`;
  }
}

class CanalCorreo extends CanalEnvio {
  formatearCuerpo(msg: string): string {
    return ____;
  }
}

const canal: CanalEnvio = new CanalCorreo();
console.log(canal.enviar("Bienvenido"));
```
- **expectedOutput**:
```text
Enviando -> [EMAIL] Bienvenido
```
- **Validación**:
  - `mustContain`: ["abstract class CanalEnvio", "abstract formatearCuerpo(msg: string): string"]
  - `mustNotContain`: [": any"]
  - `hiddenValidation`: Verifica que `canal` esté tipado como `CanalEnvio` y llame al método polimórfico `enviar()`.
- **Pista**: Escribe `abstract formatearCuerpo(msg: string): string;` dentro de `CanalEnvio` y retorna `` `[EMAIL] ${msg}` `` en `CanalCorreo`.

**Ejercicio 3 (`ts-u3-l4-ex3`)**
- **Título**: Reparar clase hija que omite miembro obligatorio e instanciación abstracta
- **Dificultad**: Nivel 3/4 — Variación, caso límite o depuración
- **Habilidad evaluada**: Corregir errores típicos al trabajar con clases abstractas (intento de `new` sobre clase abstracta y parámetro sin tipo en implementación).
- **Enunciado**: El código falla porque intenta instanciar `MotorBase` directamente y además `MotorElectrico` no anota el tipo de `potencia` en `arrancar`. Corrige la instancia usando `MotorElectrico` y anota el parámetro `potencia: number` bajo `--strict`.
- **initialCode**:
```ts
abstract class MotorBase {
  abstract arrancar(potencia: number): string;
}

class MotorElectrico extends MotorBase {
  arrancar(potencia): string {
    return `Motor eléctrico al ${potencia}%`;
  }
}

const m = new MotorBase();
console.log(m.arrancar(80));
```
- **expectedOutput**:
```text
Motor eléctrico al 80%
```
- **Validación**:
  - `mustContain`: ["arrancar(potencia: number): string", "new MotorElectrico()"]
  - `mustNotContain`: ["new MotorBase", ": any"]
  - `hiddenValidation`: Verifica que `m` sea instancia de `MotorElectrico` y compile limpio bajo `--strict` (`noImplicitAny`).
- **Pista**: Cambia `arrancar(potencia)` a `arrancar(potencia: number)` e instancia `new MotorElectrico()`.

**Ejercicio 4 (`ts-u3-l4-ex4`)**
- **Título**: Procesador polimórfico de pasarelas de pago
- **Dificultad**: Nivel 4/4 — Mini-integrador accesible
- **Habilidad evaluada**: Combinar `abstract class`, `implements` y un bucle polimórfico que totaliza resultados de distintas implementaciones.
- **Enunciado**: Crea dos subclases de `MetodoPago` (`PagoTarjeta` con `2%` de comisión y `PagoTransferencia` con comisión fija de `1`), ambas implementando `Recibo`. Completa `totalConComisiones` para sumar `p.totalCobrar(monto)` sobre el arreglo polimórfico.
- **initialCode**:
```ts
interface Recibo {
  etiqueta(): string;
}

abstract class MetodoPago implements Recibo {
  constructor(protected readonly nombre: string) {}
  abstract calcularComision(monto: number): number;
  etiqueta(): string {
    return this.nombre;
  }
  totalCobrar(monto: number): number {
    return monto + this.calcularComision(monto);
  }
}

class PagoTarjeta extends MetodoPago {
  constructor() { super("Tarjeta"); }
  calcularComision(monto: number): number {
    return ____;
  }
}

class PagoTransferencia extends MetodoPago {
  constructor() { super("Transferencia"); }
  calcularComision(_monto: number): number {
    return ____;
  }
}

function resumenCobros(metodos: readonly MetodoPago[], monto: number): string {
  return metodos.map((m) => `${m.etiqueta()}:${m.totalCobrar(monto)}`).join(" | ");
}

console.log(resumenCobros([new PagoTarjeta(), new PagoTransferencia()], 100));
```
- **expectedOutput**:
```text
Tarjeta:102 | Transferencia:101
```
- **Validación**:
  - `mustContain`: ["extends MetodoPago", "monto * 0.02"]
  - `mustNotContain`: [": any"]
  - `hiddenValidation`: Evalúa con `monto = 200` esperando `Tarjeta:204 | Transferencia:201`.
- **Pista**: En `PagoTarjeta` devuelve `monto * 0.02`; en `PagoTransferencia` devuelve `1`.

---

#### Lección U3-L05: Módulos (`import type` / `.d.ts`), `declare`, `namespace` y *declaration merging*

- **Código**: `U3-L05`
- **Título**: Módulos (`import type` / `.d.ts`), `declare`, `namespace` y *declaration merging*
- **previousTitles**: `[]`
- **Duración estimada**: `15 min`
- **xpReward**: `35`
- **Prerequisito**: `U3-L04` completada

##### Objetivo pedagógico
Distinguir importaciones de solo tipo (`import type` / `export type`), interpretar y escribir declaraciones ambientales en `.d.ts` con `declare`, aplicar *declaration merging* sobre interfaces y funciones/namespaces, y reconocer cuándo evitar `namespace` en código moderno de aplicación.

##### Contexto práctico
Al trabajar con librerías JavaScript existentes, entornos globales o proyectos ESM estrictos, necesitas declarar tipos sin emitir código en tiempo de ejecución ni provocar importaciones circulares en runtime. Saber leer archivos `.d.ts`, extender contratos mediante *declaration merging* y eliminar `import` innecesarios con `import type` es indispensable en bases de código profesionales.

##### Teoría detallada
1. **Importaciones de solo tipo (`import type` / `export type`)**:
   En módulos ES modernos (especialmente con opciones como `verbatimModuleSyntax` o `isolatedModules`), escribir `import type { Usuario } from "./modelos";` o `import { type Usuario, crearUsuario } from "./modelos";` indica al compilador que `Usuario` se usa únicamente en el nivel de tipos y **debe eliminarse al 100%** al emitir `.js`. Así evitas cargar módulos en ejecución cuando solo necesitabas una interfaz o alias.

2. **Archivos `.d.ts` y la palabra clave `declare`**:
   Un archivo de declaración (`.d.ts`) describe contratos externos ya existentes en runtime (por ejemplo, variables globales inyectadas por el entorno o una biblioteca publicada en JavaScript):
   ```ts
   // ejemplo.d.ts
   declare function formatearMoneda(monto: number): string;
   declare module "paquete-legacy" {
     export interface Config { debug: boolean }
     export function iniciar(cfg: Config): void;
   }
   ```
   En un módulo aislado (`--moduleDetection force`), también puedes ampliar el ámbito global con `declare global { var __APP_MODO__: string | undefined; }`. `declare` nunca genera código JS; únicamente informa al verificador de tipos.

3. ***Declaration merging* y `namespace`**:
   - **Fusión de interfaces**: Si declaras dos veces `interface Opciones` en el mismo ámbito, TypeScript **fusiona** ambos bloques en un único contrato. Los alias `type` **no** permiten fusión (producen error de identificador duplicado).
   - **Fusión `function` + `namespace` y bloques `namespace`**: Un `namespace` agrupa constantes o tipos bajo un objeto real en JavaScript (`namespace Util { export const V = 1; }`) y puede fusionarse con una función o con otro `namespace` homónimo para adjuntar subtipos (`construirId.Opciones`) o constantes (`construirId.PREFIJO_BASE`).

##### Comparación y errores comunes
- **`namespace` vs módulos ES (`import` / `export`)**: En código de aplicación moderno, **evita `namespace`** para organizar archivos propios; usa módulos ES estándar porque habilitan *tree-shaking*, dependencias explícitas y compatibilidad directa con bundlers y Node ESM. Reserva `namespace` para leer librerías antiguas, redactar `.d.ts` ambientales o realizar *declaration merging* puntual sobre una función o clase.
- **Error típico — Intentar fusionar dos `type`**: `type Config = { a: number }; type Config = { b: string };` falla en compilación. Si necesitas extensibilidad abierta por módulos o plugins, usa `interface`.
- **Error típico — Usar `declare` sin respaldo real en ejecución**: Si declaras `declare global { var X: string; }` y lees `X` sin que nada lo haya asignado en runtime, TypeScript compilará pero Node.js fallará o devolverá `undefined` al ejecutar.

##### Visualización interactiva (`ConceptVisualizer`)
1. **Paso 1 — `import type { Contrato }`**: El compilador valida los usos de `Contrato` y borra la sentencia completa al generar el archivo `.js`.
2. **Paso 2 — Bloque `.d.ts` / `declare global`**: Informa a `tsc` sobre firmas o variables globales existentes sin emitir lógica ejecutable.
3. **Paso 3 — Fusión de `interface`**: Dos declaraciones `interface OpcionesMotor` se combinan automáticamente en un único tipo con todas sus propiedades.
4. **Paso 4 — Fusión `function` + `namespace`**: Adjunta `Opciones` y constantes estáticas directamente bajo el nombre de la función en un único módulo ejecutable.

##### Ejemplos ejecutables (`RunnableExample`)

**Ejemplo 1: `declare global` e *interface merging* en un módulo único**
```ts
declare global {
  var __APP_MODO__: string | undefined;
}

Object.assign(globalThis, { __APP_MODO__: "produccion" });

interface OpcionesMotor {
  reintentos: number;
}

interface OpcionesMotor {
  etiqueta: string;
}

const opciones: OpcionesMotor = {
  reintentos: 3,
  etiqueta: "nucleo",
};

console.log(`${opciones.etiqueta} x${opciones.reintentos} (${globalThis.__APP_MODO__ ?? "local"})`);
```
- `expectedOutput`:
```text
nucleo x3 (produccion)
```

**Ejemplo 2: Fusión `function` + `namespace` con tipos exportados**
```ts
function construirId(codigo: number, opts?: construirId.Opciones): string {
  const prefijo = opts?.prefijo ?? construirId.PREFIJO_BASE;
  return `${prefijo}-${codigo}`;
}

namespace construirId {
  export const PREFIJO_BASE = "NX";
  export interface Opciones {
    prefijo?: string;
  }
}

console.log(construirId(42));
console.log(construirId(7, { prefijo: "TS" }));
```
- `expectedOutput`:
```text
NX-42
TS-7
```

##### Ejercicios prácticos

**Ejercicio 1 (`ts-u3-l5-ex1`)**
- **Título**: Fusionar declaraciones de una `interface` (*declaration merging*)
- **Dificultad**: Nivel 1/4 — Calentamiento guiado
- **Habilidad evaluada**: Extender una interfaz mediante una segunda declaración homónima en el mismo ámbito.
- **Enunciado**: Añade un segundo bloque `interface PerfilUsuario` que agregue `rol: "admin" | "miembro"` y `activo: boolean` para que el objeto `perfil` compile limpio sin modificar el primer bloque.
- **initialCode**:
```ts
interface PerfilUsuario {
  id: number;
  nombre: string;
}

____

const perfil: PerfilUsuario = {
  id: 1,
  nombre: "Mateo",
  rol: "admin",
  activo: true,
};

console.log(`${perfil.id}:${perfil.nombre}:${perfil.rol}:${perfil.activo}`);
```
- **expectedOutput**:
```text
1:Mateo:admin:true
```
- **Validación**:
  - `mustContain`: ["interface PerfilUsuario", "rol: \"admin\" | \"miembro\"", "activo: boolean"]
  - `mustNotContain`: ["type PerfilUsuario", ": any"]
  - `hiddenValidation`: Verifica que aparezcan dos bloques `interface PerfilUsuario` y que omitir `rol` produzca error de compilación.
- **Pista**: Declara otro bloque `interface PerfilUsuario { rol: "admin" | "miembro"; activo: boolean; }`.

**Ejercicio 2 (`ts-u3-l5-ex2`)**
- **Título**: Fusión de dos bloques `namespace` con interfaz y funciones exportadas
- **Dificultad**: Nivel 2/4 — Aplicación directa
- **Habilidad evaluada**: Exportar miembros desde un `namespace` y ampliar el mismo `namespace` en un segundo bloque.
- **Enunciado**: Completa el segundo bloque `namespace Conversor` exportando `function longitud(texto: string): number` (devolviendo `texto.trim().length`) y marca con `export` los miembros del primer bloque para que ambos puedan invocarse como `Conversor.*`.
- **initialCode**:
```ts
namespace Conversor {
  export interface Opcion {
    recortar: boolean;
  }
  export function aMayusculas(texto: string, op?: Opcion): string {
    const limpio = op?.recortar ? texto.trim() : texto;
    return limpio.toUpperCase();
  }
}

namespace Conversor {
  ____
}

console.log(Conversor.aMayusculas("  ts  ", { recortar: true }));
console.log(Conversor.longitud("  ts  "));
```
- **expectedOutput**:
```text
TS
2
```
- **Validación**:
  - `mustContain`: ["namespace Conversor", "export function longitud(texto: string): number"]
  - `mustNotContain`: [": any"]
  - `hiddenValidation`: Comprueba que `Conversor.longitud(" hola ")` devuelva `4`.
- **Pista**: Dentro del segundo `namespace Conversor`, escribe `export function longitud(texto: string): number { return texto.trim().length; }`.

**Ejercicio 3 (`ts-u3-l5-ex3`)**
- **Título**: Reparar colisión de `type` duplicado y declaración global en módulo
- **Dificultad**: Nivel 3/4 — Variación, caso límite o depuración
- **Habilidad evaluada**: Distinguir que `type` no admite *declaration merging* mientras `interface` sí, y declarar una variable global dentro de un módulo usando `declare global`.
- **Enunciado**: El código falla porque `type ConfigApp` está declarado dos veces (no se fusiona) y `declare var __ENTORNO_TS__` dentro de un módulo no amplía `globalThis`. Convierte ambos `ConfigApp` a `interface` y envuelve la declaración global en `declare global { ... }`.
- **initialCode**:
```ts
declare var __ENTORNO_TS__: string | undefined;

Object.assign(globalThis, { __ENTORNO_TS__: "sandbox" });

type ConfigApp = {
  puerto: number;
};

type ConfigApp = {
  nombre: string;
};

const app: ConfigApp = { puerto: 3000, nombre: "Portal" };
console.log(`${app.nombre}:${app.puerto}:${globalThis.__ENTORNO_TS__ ?? "local"}`);
```
- **expectedOutput**:
```text
Portal:3000:sandbox
```
- **Validación**:
  - `mustContain`: ["declare global", "interface ConfigApp"]
  - `mustNotContain`: ["type ConfigApp", ": any"]
  - `hiddenValidation`: Verifica que compile bajo `--moduleDetection force` y conserve ambas propiedades en `ConfigApp`.
- **Pista**: Usa `declare global { var __ENTORNO_TS__: string | undefined; }` y reemplaza `type ConfigApp =` por `interface ConfigApp`.

**Ejercicio 4 (`ts-u3-l5-ex4`)**
- **Título**: Fusión `function` + `namespace` para adjuntar tipos y constantes
- **Dificultad**: Nivel 4/4 — Mini-integrador accesible
- **Habilidad evaluada**: Combinar una función principal con un `namespace` homónimo que expone `export type` y `export const` accesibles desde la función.
- **Enunciado**: Completa `namespace formatearId` exportando `type Modo = "corto" | "largo"` y `const PREFIJO = "USR"` para que `formatearId` use `formatearId.Modo` en su firma y `formatearId.PREFIJO` al construir el código.
- **initialCode**:
```ts
function formatearId(valor: number, modo: formatearId.Modo = "corto"): string {
  return modo === "corto" ? `${formatearId.PREFIJO}${valor}` : `${formatearId.PREFIJO}-00${valor}`;
}

namespace formatearId {
  ____
}

console.log(formatearId(5));
console.log(formatearId(5, "largo"));
```
- **expectedOutput**:
```text
USR5
USR-005
```
- **Validación**:
  - `mustContain`: ["namespace formatearId", "export type Modo", "export const PREFIJO"]
  - `mustNotContain`: [": any"]
  - `hiddenValidation`: Evalúa `formatearId(12, "largo")` esperando `"USR-0012"` y verifica que `"medio"` sea rechazado en compilación.
- **Pista**: Exporta dentro del `namespace`: `export type Modo = "corto" | "largo"; export const PREFIJO = "USR";`.

---

#### Examen de la Unidad 3: Validación de Interfaces, Contratos y POO Tipada

- **Título**: `Examen · Interfaces, contratos y POO tipada`
- **Descripción**: Verifica tu comprensión sobre interfaces, propiedades `readonly`, firmas de índice, `Record`, modificadores en clases, clases abstractas, polimorfismo, módulos (`import type` / `.d.ts`), `namespace` y *declaration merging*.
- **passingScore**: `70`
- **xpReward**: `100`
- **Prerequisito**: `U3-L05` completada
- **Desbloqueo**: Al aprobar este examen se desbloquea `U4-L01`.

##### Parte 1 — Teoría (8 preguntas únicas)

1. **`ts-u3-q1`** — *Tema: Tipado estructural en interfaces*
   - **Enunciado**: Si `interface A { id: number }` y pasas a una función `f(x: A)` el objeto `{ id: 5, nombre: "Ana" }` guardado previamente en una constante `const obj = ...`, ¿qué ocurre?
   - **Opciones**:
     - `A`: Falla siempre porque `obj` tiene una propiedad extra `nombre`.
     - `B`: Solo compila si `obj` lleva `implements A`.
     - `C`: Compila correctamente porque TypeScript valida la estructura mínima requerida (`id: number`).
     - `D`: Elimina la propiedad `nombre` al compilar.
   - **Respuesta correcta**: `C`
   - **Explicación**: El tipado estructural acepta cualquier objeto que cumpla al menos las propiedades de `A`; el chequeo estricto de propiedades excesivas aplica únicamente sobre objetos literales directos.

2. **`ts-u3-q2`** — *Tema: `Record<K, V>` frente a firma de índice abierta*
   - **Enunciado**: ¿Qué ventaja ofrece `Record<"es" | "en", string>` frente a `{ [idioma: string]: string }`?
   - **Opciones**:
     - `A`: Permite omitir cualquiera de las claves sin error.
     - `B`: Exige en compilación que existan exactamente todas las claves de la unión `"es" | "en"`.
     - `C`: Convierte las claves en números enteros al compilar.
     - `D`: Permite asignar valores `number` o `boolean` indistintamente.
   - **Respuesta correcta**: `B`
   - **Explicación**: Cuando `K` es una unión de literales, `Record<K, V>` verifica exhaustivamente que cada clave de la unión esté definida en el objeto.

3. **`ts-u3-q3`** — *Tema: Parámetros de propiedad en `constructor`*
   - **Enunciado**: ¿Qué genera `constructor(private readonly clave: string) {}` dentro de una clase TypeScript?
   - **Opciones**:
     - `A`: Un parámetro local que se descarta al terminar el constructor.
     - `B`: Una propiedad pública y modificable llamada `clave`.
     - `C`: Una propiedad estática compartida por todas las instancias.
     - `D`: Una propiedad de instancia `clave` accesible solo dentro de la clase e inmutable tras el constructor.
   - **Respuesta correcta**: `D`
   - **Explicación**: Los modificadores en parámetros del constructor crean automáticamente la propiedad en la instancia con esa visibilidad e inmutabilidad.

4. **`ts-u3-q4`** — *Tema: `private` vs `protected`*
   - **Enunciado**: Una subclase `B extends A` necesita leer una propiedad definida en `A`, pero dicha propiedad debe permanecer oculta para el código externo. ¿Qué modificador debes usar en `A`?
   - **Opciones**:
     - `A`: `protected`
     - `B`: `private`
     - `C`: `public`
     - `D`: `abstract`
   - **Respuesta correcta**: `A`
   - **Explicación**: `protected` restringe el acceso a la propia clase y sus subclases, mientras `private` bloquea incluso a las subclases.

5. **`ts-u3-q5`** — *Tema: Clases abstractas y `implements`*
   - **Enunciado**: ¿Cuál afirmación es verdadera respecto a `abstract class` frente a `interface`?
   - **Opciones**:
     - `A`: Una clase puede hacer `extends` de múltiples clases abstractas a la vez.
     - `B`: Una `interface` puede contener métodos concretos con lógica ya implementada.
     - `C`: Una `abstract class` puede contener métodos concretos y métodos `abstract` sin cuerpo, y no puede instanciarse con `new`.
     - `D`: Una clase con `implements` hereda automáticamente el cuerpo de los métodos de la interfaz.
   - **Respuesta correcta**: `C`
   - **Explicación**: Las clases abstractas combinan implementación compartida con contratos obligatorios para sus subclases, y prohíben la instanciación directa.

6. **`ts-u3-q6`** — *Tema: `strictPropertyInitialization`*
   - **Enunciado**: ¿Por qué falla en `--strict` el siguiente fragmento?
   - **codeSnippet**:
```ts
class Perfil {
  nombre: string;
}
```
   - **Opciones**:
     - `A`: Porque `string` debe escribirse como `String`.
     - `B`: Porque `nombre` no tiene valor inicial ni se asigna en un `constructor`.
     - `C`: Porque falta el modificador `public`.
     - `D`: Porque una clase vacía no puede tener propiedades.
   - **Respuesta correcta**: `B`
   - **Explicación**: Bajo `strictPropertyInitialization`, cada campo no opcional ni `undefined` debe garantizarse inicializado al construir la instancia.

7. **`ts-u3-q7`** — *Tema: `import type` y archivos `.d.ts`*
   - **Enunciado**: ¿Qué logra escribir `import type { Usuario } from "./modelos";` frente a un `import` normal?
   - **Opciones**:
     - `A`: Garantiza que la importación exista solo en compilación y se elimine por completo del JavaScript emitido, evitando cargar el módulo en tiempo de ejecución.
     - `B`: Ejecuta el módulo `"./modelos"` en segundo plano antes de iniciar `main()`.
     - `C`: Convierte todas las propiedades de `Usuario` en `any`.
     - `D`: Impide que `Usuario` pueda usarse en anotaciones de parámetros.
   - **Respuesta correcta**: `A`
   - **Explicación**: `import type` declara una importación exclusiva del sistema de tipos que desaparece totalmente en el código JavaScript generado.

8. **`ts-u3-q8`** — *Tema: `namespace` vs módulos ES y *declaration merging**
   - **Enunciado**: ¿Cuál afirmación describe correctamente el comportamiento moderno de `namespace` y *declaration merging*?
   - **Opciones**:
     - `A`: Dos alias `type` con el mismo nombre se fusionan igual que dos `interface`.
     - `B`: Un archivo `.d.ts` genera funciones ejecutables en Node.js mediante `declare`.
     - `C`: En aplicaciones modernas conviene reemplazar todos los `import`/`export` por `namespace`.
     - `D`: Dos `interface` homónimas se fusionan en un único contrato y una `function` puede fusionarse con un `namespace`; para código de aplicación moderno se prefieren módulos ES en lugar de `namespace`.
   - **Respuesta correcta**: `D`
   - **Explicación**: Las interfaces y combinaciones función+namespace soportan fusión de declaraciones, mientras que los alias `type` no; en código nuevo se usan módulos ES y `namespace` se reserva para `.d.ts` o extensiones puntuales.

##### Parte 2 — Práctica integradora (4 retos únicos)

**Reto 1 (`ts-u3-p1`)**
- **Título**: Diccionario de traducciones con `Record` y respaldo seguro
- **Enunciado**: Define `Idioma = "es" | "en"` y `Diccionario = Record<Idioma, { [clave: string]: string | undefined }>`. Implementa `traducir(dic, idioma, clave)` para devolver la traducción encontrada o `"[clave]"` si no existe.
- **initialCode**:
```ts
type Idioma = "es" | "en";
type Diccionario = Record<Idioma, { [clave: string]: string | undefined }>;

const textos: Diccionario = {
  es: { saludo: "Hola", adios: "Hasta luego" },
  en: { saludo: "Hello" },
};

function traducir(dic: Diccionario, idioma: Idioma, clave: string): string {
  // Completa devolviendo la traducción o `[${clave}]` si falta
  return "";
}

console.log(traducir(textos, "es", "saludo"));
console.log(traducir(textos, "en", "adios"));
```
- **expectedOutput**:
```text
Hola
[adios]
```
- **Validación**:
  - `mustContain`: ["Record<Idioma", "??"]
  - `mustNotContain`: [": any"]
  - `hiddenValidation`: Prueba `traducir(textos, "en", "saludo")` esperando `"Hello"` y una clave inexistente esperando `"[clave]"`.
- **Pista**: Accede a `dic[idioma][clave] ?? \`[\${clave}]\``.

**Reto 2 (`ts-u3-p2`)**
- **Título**: Jerarquía de suscripciones con `abstract class` y `readonly`
- **Enunciado**: Completa `PlanBase` (abstracta con `public readonly nombre: string` y método abstracto `precioMensual(): number`) y las subclases `PlanPersonal` (precio fijo `10`) y `PlanEquipo` (`miembros * 8`), exponiendo en la base el método concreto `etiquetaAnual()` que devuelva `"nombre: $X/año"`.
- **initialCode**:
```ts
abstract class PlanBase {
  constructor(public readonly nombre: string) {}
  abstract precioMensual(): number;

  public etiquetaAnual(): string {
    return `${this.nombre}: $${this.precioMensual() * 12}/año`;
  }
}

class PlanPersonal extends PlanBase {
  constructor() { super("Personal"); }
  precioMensual(): number { return ____; }
}

class PlanEquipo extends PlanBase {
  constructor(private miembros: number) { super("Equipo"); }
  precioMensual(): number { return ____; }
}

const planes: readonly PlanBase[] = [new PlanPersonal(), new PlanEquipo(3)];
console.log(planes.map((p) => p.etiquetaAnual()).join(" | "));
```
- **expectedOutput**:
```text
Personal: $120/año | Equipo: $288/año
```
- **Validación**:
  - `mustContain`: ["abstract class PlanBase", "public readonly nombre"]
  - `mustNotContain`: [": any"]
  - `hiddenValidation`: Evalúa `new PlanEquipo(5).etiquetaAnual()` esperando `"Equipo: $480/año"`.
- **Pista**: En `PlanPersonal` devuelve `10`; en `PlanEquipo` devuelve `this.miembros * 8`.

**Reto 3 (`ts-u3-p3`)**
- **Título**: Bitácora con `implements`, `private` y contrato de filtro callback
- **Enunciado**: Implementa la clase `RegistroLogs` que cumpla `interface AlmacenLogs { agregar(msg: string): void; filtrar(fn: (msg: string) => boolean): string[]; }` guardando los mensajes en un arreglo `private` y filtrándolos con el callback recibido.
- **initialCode**:
```ts
type FiltroLog = (msg: string) => boolean;

interface AlmacenLogs {
  agregar(msg: string): void;
  filtrar(fn: FiltroLog): string[];
}

class RegistroLogs implements AlmacenLogs {
  private entradas: string[] = [];

  agregar(msg: string): void {
    ____
  }

  filtrar(fn: FiltroLog): string[] {
    return ____;
  }
}

const reg = new RegistroLogs();
reg.agregar("INFO: inicio");
reg.agregar("ERR: timeout");
reg.agregar("ERR: disco");
console.log(reg.filtrar((m) => m.startsWith("ERR:")).join(" | "));
```
- **expectedOutput**:
```text
ERR: timeout | ERR: disco
```
- **Validación**:
  - `mustContain`: ["implements AlmacenLogs", "private entradas: string[]"]
  - `mustNotContain`: [": any"]
  - `hiddenValidation`: Verifica que el arreglo retornado por `filtrar` permita encadenar `.map()` y no exponga `entradas` directamente.
- **Pista**: Usa `this.entradas.push(msg);` en `agregar` y `this.entradas.filter(fn);` en `filtrar`.

**Reto 4 (`ts-u3-p4`)**
- **Título**: Fusión de `interface` y `function + namespace` para configuración extensible
- **Enunciado**: Declara un segundo bloque `interface SesionConfig` que añada `renovacion: boolean`, y completa `namespace crearEtiqueta` exportando `interface Formato { separador: string; }` para que `crearEtiqueta` formatee `"<tiempoMin>m<sep><auto|manual>"`.
- **initialCode**:
```ts
interface SesionConfig {
  tiempoMin: number;
}

____

function crearEtiqueta(cfg: SesionConfig, op?: crearEtiqueta.Formato): string {
  const sep = op?.separador ?? "|";
  return `${cfg.tiempoMin}m${sep}${cfg.renovacion ? "auto" : "manual"}`;
}

namespace crearEtiqueta {
  ____
}

const sesion: SesionConfig = { tiempoMin: 30, renovacion: true };
console.log(crearEtiqueta(sesion));
console.log(crearEtiqueta(sesion, { separador: " -> " }));
```
- **expectedOutput**:
```text
30m|auto
30m -> auto
```
- **Validación**:
  - `mustContain`: ["interface SesionConfig", "renovacion: boolean", "namespace crearEtiqueta", "export interface Formato"]
  - `mustNotContain`: ["type SesionConfig", ": any"]
  - `hiddenValidation`: Evalúa `crearEtiqueta({ tiempoMin: 15, renovacion: false })` esperando `"15m|manual"`.
- **Pista**: Agrega `interface SesionConfig { renovacion: boolean; }` arriba y `export interface Formato { separador: string; }` dentro de `namespace crearEtiqueta`.

---

### Unidad 4: Genéricos y restricciones de tipos (`genericos-ts`)

#### Lección U4-L01: Funciones genéricas `<T>` e inferencia automática de tipo en invocaciones

- **Código**: `U4-L01`
- **Título**: Funciones genéricas `<T>` e inferencia automática de tipo
- **previousTitles**: `["Conservar el tipo con una función genérica", "Núcleo Polimórfico: Intro a Genéricos"]`
- **Duración estimada**: `14 min`
- **xpReward**: `30`
- **Prerequisito**: `Examen de la Unidad 3` aprobado

##### Objetivo pedagógico
Escribir funciones genéricas con uno o varios parámetros de tipo (`<T>`, `<T, U>`) que reutilicen lógica manteniendo intacta la relación entre el tipo de entrada y el tipo de salida gracias a la inferencia automática.

##### Contexto práctico
Si escribes una función `ultimoElemento` para `number[]` y otra idéntica para `string[]`, duplicas código. Si cambias el parámetro a `unknown[]`, pierdes el tipo específico del elemento devuelto. Los genéricos permiten escribir la lógica una sola vez y conservar el tipo exacto en cada llamada.

##### Teoría detallada
Un **parámetro de tipo genérico** (`<T>`) funciona como un marcador de posición para un tipo concreto que se decide en cada invocación de la función:
```ts
function primero<T>(lista: readonly T[]): T | undefined {
  return lista[0];
}
```
Cuando llamas `const n = primero([10, 20]);`, TypeScript aplica **inferencia automática de argumentos de tipo**: deduce que `T` es `number` y asigna a `n` el tipo `number | undefined`, sin que tengas que escribir `primero<number>([10, 20])`.

También puedes declarar múltiples parámetros genéricos (`function emparejar<A, B>(primero: A, segundo: B): readonly [A, B]`) para transformar o combinar datos de tipos distintos conservando cada uno en su posición exacta.

Solo necesitarás especificar `<Tipo>` de forma explícita cuando el compilador no pueda deducirlo desde los argumentos (por ejemplo, cuando pasas un arreglo vacío `primero<string>([])`).

##### Comparación y errores comunes
- **Genérico `<T>` vs `any`**: `function id(x: any): any` pierde toda la información del tipo que entró (`id("hola").toFixed()` compilaría y fallaría en ejecución). `function id<T>(x: T): T` conserva `"hola"` como `string` y bloquea `.toFixed()`.
- **Error típico — Olvidar `| undefined` al indexar arreglos vacíos**: Si `primero<T>(lista: readonly T[])` promete devolver `T`, un arreglo vacío `[]` devolvería `undefined` en ejecución rompiendo el contrato. Declara `T | undefined` salvo que la lista esté garantizada no vacía.
- **Error típico — Añadir parámetros genéricos innecesarios**: Si `T` solo aparece una vez en la firma y no relaciona el tipo de entrada con el de salida o con otro parámetro, probablemente no necesites un genérico.

##### Visualización interactiva (`ConceptVisualizer`)
1. **Paso 1 — Plantilla abierta `<T>`**: `function envolver<T>(dato: T): { valor: T }` declara el vínculo entre entrada y salida.
2. **Paso 2 — Llamada con número `envolver(42)`**: `tsc` sustituye `T` por `number` automáticamente; el resultado es `{ valor: number }`.
3. **Paso 3 — Llamada con objeto `envolver({ ok: true })`**: `tsc` sustituye `T` por `{ ok: boolean }` en esa llamada independiente.
4. **Paso 4 — Dos parámetros `<A, B>`**: `intercambiar([1, "a"])` infiere `A = number`, `B = string` y retorna `["a", 1]` como `[string, number]`.

##### Ejemplos ejecutables (`RunnableExample`)

**Ejemplo 1: Función genérica con inferencia y caso vacío seguro**
```ts
function ultimo<T>(items: readonly T[]): T | undefined {
  return items.length > 0 ? items[items.length - 1] : undefined;
}

const uNum = ultimo([10, 20, 30]);
const uTxt = ultimo(["alfa", "beta"]);
const uVacio = ultimo<number>([]);

console.log(uNum, uTxt, uVacio);
```
- `expectedOutput`:
```text
30 beta undefined
```

**Ejemplo 2: Múltiples parámetros genéricos `<T, R>` en transformador**
```ts
function mapearPrimero<T, R>(
  items: readonly T[],
  transformar: (item: T) => R,
): R | undefined {
  if (items.length === 0) return undefined;
  return transformar(items[0]);
}

const largo = mapearPrimero(["TypeScript", "JS"], (s) => s.length);
const doble = mapearPrimero([7, 8], (n) => n * 2);
console.log(largo, doble);
```
- `expectedOutput`:
```text
10 14
```

##### Ejercicios prácticos

**Ejercicio 1 (`ts-u4-l1-ex1`)**
- **Título**: Envolver un valor genérico conservando su tipo
- **Dificultad**: Nivel 1/4 — Calentamiento guiado
- **Habilidad evaluada**: Declarar una función genérica `<T>` que relacione el argumento recibido con la propiedad devuelta.
- **Enunciado**: Completa `crearPaquete` para que reciba `dato: T` y devuelva `{ dato, longitud: 1 }` conservando el tipo de `dato`.
- **initialCode**:
```ts
function crearPaquete<____>(dato: ____): { dato: ____; etiqueta: string } {
  return { dato, etiqueta: typeof dato };
}

const p1 = crearPaquete("Nexus");
const p2 = crearPaquete(99);
console.log(p1.dato.toUpperCase(), p2.dato + 1);
```
- **expectedOutput**:
```text
NEXUS 100
```
- **Validación**:
  - `mustContain`: ["crearPaquete<T>", "dato: T"]
  - `mustNotContain`: [": any"]
  - `hiddenValidation`: Comprueba que `p1.dato` permita `.toUpperCase()` y `p2.dato` permita `+ 1` sin aserciones manuales.
- **Pista**: Usa `<T>` después del nombre de la función y tipa tanto `dato` como la propiedad del retorno como `T`.

**Ejercicio 2 (`ts-u4-l1-ex2`)**
- **Título**: Intercambiar una tupla genérica de dos tipos `<A, B>`
- **Dificultad**: Nivel 2/4 — Aplicación directa
- **Habilidad evaluada**: Manejar dos parámetros genéricos independientes manteniendo el orden invertido exacto en la tupla de salida.
- **Enunciado**: Implementa `intercambiar` para recibir `par: readonly [A, B]` y devolver `readonly [B, A]` con los valores invertidos.
- **initialCode**:
```ts
function intercambiar<A, B>(par: readonly [A, B]): readonly [____, ____] {
  return ____;
}

const invertido = intercambiar([404, "No encontrado"]);
console.log(`${invertido[0].toUpperCase()} -> ${invertido[1] + 1}`);
```
- **expectedOutput**:
```text
NO ENCONTRADO -> 405
```
- **Validación**:
  - `mustContain`: ["<A, B>", "readonly [B, A]"]
  - `mustNotContain`: [": any"]
  - `hiddenValidation`: Evalúa con `[true, "ok"]` esperando `["ok", true]`.
- **Pista**: Retorna `[par[1], par[0]]` con tipo de retorno `readonly [B, A]`.

**Ejercicio 3 (`ts-u4-l1-ex3`)**
- **Título**: Corregir retorno inseguro al leer un arreglo genérico vacío
- **Dificultad**: Nivel 3/4 — Variación, caso límite o depuración
- **Habilidad evaluada**: Manejar el caso límite de arreglo vacío devolviendo `T | undefined` y respaldo opcional cuando falta el elemento.
- **Enunciado**: La función `elementoEn` declara retorno `: T`, pero cuando el índice está fuera de rango devuelve `undefined` provocando un fallo silencioso al llamar `.toUpperCase()`. Cambia el retorno a `T | undefined`, valida `indice < 0 || indice >= lista.length` y usa respaldo al imprimir.
- **initialCode**:
```ts
function elementoEn<T>(lista: readonly T[], indice: number): T {
  return lista[indice];
}

const nombres = ["Ana", "Beto"];
const encontrado = elementoEn(nombres, 5);
console.log(encontrado.toUpperCase());
```
- **expectedOutput**:
```text
NO ENCONTRADO
```
- **Validación**:
  - `mustContain`: [": T | undefined", "indice < 0 || indice >= lista.length"]
  - `mustNotContain`: [": any", "!."]
  - `hiddenValidation`: Evalúa `elementoEn(["ts", "js"], 1)` esperando `"JS"` cuando existe y `"NO ENCONTRADO"` cuando está fuera de rango.
- **Pista**: Devuelve `T | undefined`, retorna `undefined` si el índice es inválido y usa `(encontrado ?? "no encontrado").toUpperCase()`.

**Ejercicio 4 (`ts-u4-l1-ex4`)**
- **Título**: Agrupar pares con transformador genérico `<T, R>`
- **Dificultad**: Nivel 4/4 — Mini-integrador accesible
- **Habilidad evaluada**: Combinar arreglo genérico `readonly T[]` y callback tipado `(item: T) => R` para producir `R[]`.
- **Enunciado**: Implementa `aplicarATodos` sin usar `.map()` directamente (o envolviendo transformación explícita con `for...of`) para transformar cada elemento de `lista` mediante `fn` y devolver `R[]`.
- **initialCode**:
```ts
function aplicarATodos<T, R>(lista: readonly T[], fn: (item: T) => R): R[] {
  const salida: R[] = [];
  for (const el of lista) {
    ____
  }
  return salida;
}

const longitudes = aplicarATodos(["a", "bbb", "cc"], (s) => s.length);
const etiquetas = aplicarATodos([1, 2, 3], (n) => `#${n}`);
console.log(longitudes.join(","), etiquetas.join(" "));
```
- **expectedOutput**:
```text
1,3,2 #1 #2 #3
```
- **Validación**:
  - `mustContain`: ["<T, R>", "salida: R[]", "salida.push(fn(el))"]
  - `mustNotContain`: [": any"]
  - `hiddenValidation`: Con lista vacía `[]`, debe devolver `[]` conservando el tipo `R[]`.
- **Pista**: Añade cada resultado con `salida.push(fn(el));`.

---

#### Lección U4-L02: Interfaces y clases genéricas (`Box<T>`, `Repositorio<T>`, parámetros por defecto `<T = string>`)

- **Código**: `U4-L02`
- **Título**: Interfaces y clases genéricas con parámetros por defecto
- **previousTitles**: `["Describir un contenedor genérico", "Rutinas Adaptables: Interfaces Genéricas"]`
- **Duración estimada**: `15 min`
- **xpReward**: `30`
- **Prerequisito**: `U4-L01` completada

##### Objetivo pedagógico
Parametrizar interfaces, alias de respuesta y clases contenedoras con tipos genéricos y parámetros por defecto (`<T = string>`), garantizando contratos coherentes entre estado interno y métodos públicos.

##### Contexto práctico
Las respuestas paginadas de una API (`Pagina<Usuario>`, `Pagina<Producto>`) y los almacenes en memoria (`Repositorio<T>`) comparten exactamente la misma estructura envolvente y únicamente cambian el tipo del elemento transportado. Parametrizarlos con genéricos evita repetir decenas de interfaces casi idénticas.

##### Teoría detallada
Un parámetro genérico puede declararse directamente sobre una **interfaz**, un **alias de tipo** o una **clase**:
```ts
interface RespuestaApi<T = string> {
  exito: boolean;
  datos: T;
}
```
El `= string` define un **parámetro de tipo por defecto**: si escribes `RespuestaApi` sin `<...>`, `T` toma automáticamente el tipo `string`; si escribes `RespuestaApi<number[]>`, `T` pasa a ser `number[]`.

En las **clases genéricas**, el parámetro `<T>` colocado junto al nombre de la clase está disponible en todo su cuerpo (propiedades, `constructor` y métodos):
```ts
class Caja<T> {
  constructor(private contenido: T) {}
  obtener(): T { return this.contenido; }
}
```
Cuando instancias `new Caja(123)`, TypeScript infiere `Caja<number>` automáticamente a partir del argumento del constructor. Si la clase inicia vacía (como una pila o repositorio `new Pila<number>()`), debes indicar el parámetro `<number>` explícitamente al instanciar para evitar que se infiera `unknown`.

##### Comparación y errores comunes
- **Parámetro genérico en la clase vs en el método**: `class Almacen<T>` fija `T` para toda la vida de esa instancia (`Almacen<number>` solo acepta números). Si un método necesita aceptar un tipo distinto por llamada, declara un genérico propio en el método.
- **Error típico — Instanciar una clase genérica vacía sin tipo**: En `class Cola<T> { private items: T[] = []; }`, llamar `const q = new Cola()` sin argumentos hace que `T` se infiera como `unknown`, impidiendo operar los elementos después. Escribe `new Cola<string>()`.
- **Error típico — Parámetro genérico por defecto antes que uno obligatorio**: Igual que en funciones, `<T = string, U>` es inválido; los parámetros con valor por defecto van al final (`<U, T = string>`).

##### Visualización interactiva (`ConceptVisualizer`)
1. **Paso 1 — Interfaz genérica `Pagina<T>`**: `Pagina<T>` define `{ items: T[]; total: number }` como molde reutilizable.
2. **Paso 2 — Especialización**: `Pagina<Usuario>` sustituye `T` en `items` por `Usuario[]`; `Pagina<string>` lo sustituye por `string[]`.
3. **Paso 3 — Clase `Repositorio<T>`**: Su arreglo interno `private datos: T[]` y sus métodos `agregar(item: T)` y `todos(): readonly T[]` comparten el mismo `T`.
4. **Paso 4 — Valor por defecto `<T = string>`**: `Mensaje` sin argumentos de tipo equivale a `Mensaje<string>`, simplificando los casos más comunes.

##### Ejemplos ejecutables (`RunnableExample`)

**Ejemplo 1: Interfaz genérica con valor por defecto**
```ts
interface Respuesta<T = string> {
  codigo: number;
  carga: T;
}

const rTexto: Respuesta = { codigo: 200, carga: "Todo correcto" };
const rLista: Respuesta<readonly number[]> = { codigo: 200, carga: [1, 2, 3] };

console.log(rTexto.carga.toUpperCase());
console.log(rLista.carga.reduce((a, b) => a + b, 0));
```
- `expectedOutput`:
```text
TODO CORRECTO
6
```

**Ejemplo 2: Clase genérica `Pila<T>` tipada**
```ts
class Pila<T> {
  private elementos: T[] = [];

  apilar(item: T): void {
    this.elementos.push(item);
  }

  desapilar(): T | undefined {
    return this.elementos.pop();
  }
}

const pila = new Pila<string>();
pila.apilar("primero");
pila.apilar("segundo");
console.log(pila.desapilar(), "|", pila.desapilar(), "|", pila.desapilar());
```
- `expectedOutput`:
```text
segundo | primero | undefined
```

##### Ejercicios prácticos

**Ejercicio 1 (`ts-u4-l2-ex1`)**
- **Título**: Contenedor `Caja<T>` con parámetro por defecto
- **Dificultad**: Nivel 1/4 — Calentamiento guiado
- **Habilidad evaluada**: Declarar una interfaz genérica con parámetro de tipo por defecto `<T = string>`.
- **Enunciado**: Completa `interface Caja<T = string>` y crea `cajaDefecto` (sin pasar `<...>`) y `cajaNumero` (`Caja<number>`).
- **initialCode**:
```ts
interface Caja<____> {
  etiqueta: string;
  valor: T;
}

const cajaDefecto: Caja = { etiqueta: "texto", valor: "TS" };
const cajaNumero: Caja<number> = { etiqueta: "edad", valor: 25 };

console.log(cajaDefecto.valor.toLowerCase(), cajaNumero.valor * 2);
```
- **expectedOutput**:
```text
ts 50
```
- **Validación**:
  - `mustContain`: ["interface Caja<T = string>", "valor: T"]
  - `mustNotContain`: [": any"]
  - `hiddenValidation`: Verifica que `cajaDefecto` compile sin pasar argumentos genéricos explícitos.
- **Pista**: Declara `interface Caja<T = string>`.

**Ejercicio 2 (`ts-u4-l2-ex2`)**
- **Título**: Repositorio en memoria genérico `Repositorio<T>`
- **Dificultad**: Nivel 2/4 — Aplicación directa
- **Habilidad evaluada**: Implementar una clase genérica que almacene y liste elementos manteniendo su tipo exacto.
- **Enunciado**: Completa `Repositorio<T>` con `guardar(item: T)`, `cantidad(): number` y `listar(): readonly T[]`.
- **initialCode**:
```ts
class Repositorio<T> {
  private items: T[] = [];

  guardar(item: ____): void {
    this.items.push(item);
  }

  cantidad(): number {
    return ____;
  }

  listar(): readonly T[] {
    return [...this.items];
  }
}

const repo = new Repositorio<{ nombre: string }>();
repo.guardar({ nombre: "Curso A" });
repo.guardar({ nombre: "Curso B" });
console.log(repo.cantidad(), repo.listar().map((c) => c.nombre).join(","));
```
- **expectedOutput**:
```text
2 Curso A,Curso B
```
- **Validación**:
  - `mustContain`: ["class Repositorio<T>", "private items: T[] = []", "readonly T[]"]
  - `mustNotContain`: [": any"]
  - `hiddenValidation`: Prueba con `new Repositorio<number>()` verificando que `.listar()` retorne `readonly number[]`.
- **Pista**: Usa `item: T` en `guardar` y `this.items.length` en `cantidad`.

**Ejercicio 3 (`ts-u4-l2-ex3`)**
- **Título**: Corregir instancia genérica vacía inferida como `unknown`
- **Dificultad**: Nivel 3/4 — Variación, caso límite o depuración
- **Habilidad evaluada**: Detectar por qué `new Cola()` sin tipo explícito infiere `Cola<unknown>` y provoca error al operar sus elementos.
- **Enunciado**: Al llamar `new Cola()` sin argumentos de tipo, `siguiente` tiene tipo `unknown | undefined` y falla `siguiente.toUpperCase()`. Corrige la instanciación indicando `<string>` y añade una guarda segura por si estuviera vacía.
- **initialCode**:
```ts
class Cola<T> {
  private datos: T[] = [];
  encolar(item: T): void { this.datos.push(item); }
  desencolar(): T | undefined { return this.datos.shift(); }
}

const cola = new Cola();
cola.encolar("ticket-1");
const siguiente = cola.desencolar();
console.log(siguiente.toUpperCase());
```
- **expectedOutput**:
```text
TICKET-1
```
- **Validación**:
  - `mustContain`: ["new Cola<string>()"]
  - `mustNotContain`: ["as string", ": any"]
  - `hiddenValidation`: Evalúa que con una cola vacía `siguiente?.toUpperCase() ?? "VACÍA"` compile limpio bajo `strictNullChecks`.
- **Pista**: Cambia `new Cola()` por `new Cola<string>()` y usa `siguiente?.toUpperCase() ?? "VACÍA"`.

**Ejercicio 4 (`ts-u4-l2-ex4`)**
- **Título**: Paginador tipado combinando interfaz genérica y clase transformadora
- **Dificultad**: Nivel 4/4 — Mini-integrador accesible
- **Habilidad evaluada**: Conectar una interfaz genérica `Pagina<T>` con una función genérica que proyecta sus elementos a otro tipo `R`.
- **Enunciado**: Completa `mapearPagina<T, R>` para transformar cada elemento de `pagina.items` usando `fn`, conservando el mismo campo `total` en `Pagina<R>`.
- **initialCode**:
```ts
interface Pagina<T> {
  items: readonly T[];
  total: number;
}

function mapearPagina<T, R>(pagina: Pagina<T>, fn: (item: T) => R): Pagina<R> {
  return {
    items: ____,
    total: ____,
  };
}

const pagUsuarios: Pagina<{ id: number; nombre: string }> = {
  items: [{ id: 1, nombre: "Ana" }, { id: 2, nombre: "Luis" }],
  total: 10,
};

const pagNombres = mapearPagina(pagUsuarios, (u) => u.nombre);
console.log(`Mostrando ${pagNombres.items.join(",")} de ${pagNombres.total}`);
```
- **expectedOutput**:
```text
Mostrando Ana,Luis de 10
```
- **Validación**:
  - `mustContain`: ["Pagina<R>", "pagina.items.map(fn)"]
  - `mustNotContain`: [": any"]
  - `hiddenValidation`: Con `items: []` y `total: 0`, debe retornar `{ items: [], total: 0 }`.
- **Pista**: Usa `pagina.items.map(fn)` para `items` y `pagina.total` para `total`.

---

#### Lección U4-L03: Restricciones con `extends` y contratos estructurales (`<T extends { id: string }>`)

- **Código**: `U4-L03`
- **Título**: Restricciones con `extends` y contratos estructurales
- **previousTitles**: `["Restringir un tipo genérico con extends", "Límites Seguros: Restricciones Genéricas"]`
- **Duración estimada**: `14 min`
- **xpReward**: `35`
- **Prerequisito**: `U4-L02` completada

##### Objetivo pedagógico
Imponer requisitos mínimos sobre parámetros genéricos mediante `T extends Contrato` para acceder de forma segura a propiedades o métodos específicos sin perder la precisión del tipo original completo.

##### Contexto práctico
A veces una función genérica necesita leer `item.id` o `item.length` para indexar, buscar o medir elementos, pero igualmente debe devolver el objeto completo original (con todas sus demás propiedades intactas). Sin `extends`, `tsc` no permite leer `item.id` sobre un `T` completamente arbitrario.

##### Teoría detallada
Un genérico sin restricciones `<T>` puede representar literalmente cualquier tipo (incluso `number` o `null`), por lo que dentro de la función no puedes suponer que `T` tenga propiedades como `.id` o `.length`.

Para establecer un requisito mínimo se usa una **restricción genérica** (*generic constraint*):
```ts
interface ConId {
  id: string;
}

function buscarPorId<T extends ConId>(lista: readonly T[], id: string): T | undefined {
  return lista.find((item) => item.id === id);
}
```
Observa dos ventajas fundamentales frente a recibir `lista: readonly ConId[]`:
1. `T extends ConId` garantiza dentro del cuerpo que `item.id` existe y es `string`.
2. Al retornar `T | undefined`, quien llama recibe el **tipo completo original** (por ejemplo `{ id: string; titulo: string; precio: number } | undefined`), no únicamente `{ id: string }`.

Las restricciones también pueden combinar uniones (`<T extends string | number>`), clases base o formas estructurales inline (`<T extends { length: number }>`).

##### Comparación y errores comunes
- **`<T extends ConId>(x: T): T` vs `(x: ConId): ConId`**: Si la función no usa genérico y devuelve `ConId`, todas las propiedades adicionales del objeto (como `nombre` o `precio`) se pierden en el tipo de retorno. El genérico restringido conserva el subtipo exacto.
- **Error típico — Devolver un literal que no cubre `T`**: Dentro de `function clonar<T extends { id: string }>(x: T): T`, escribir `return { id: x.id }` falla porque `T` puede tener más propiedades obligatorias que `{ id: string }` no contiene!
- **Error típico — Olvidar `| undefined` con `.find()`**: `lista.find(...)` bajo `--strict` devuelve `T | undefined`, nunca `T`.

##### Visualización interactiva (`ConceptVisualizer`)
1. **Paso 1 — `<T>` sin restricción**: `x.id` da error porque `T` podría ser `number` o `boolean`.
2. **Paso 2 — `<T extends { id: string }>`**: Se exige una forma mínima; números o strings simples quedan rechazados al llamar.
3. **Paso 3 — Objeto rico `{ id: "1", precio: 50 }`**: Cumple la restricción porque tiene `id: string` y conserva `precio: number`.
4. **Paso 4 — Salida intacta**: La función devuelve `{ id: "1", precio: 50 }` completo, permitiendo leer `.precio` sin casteos.

##### Ejemplos ejecutables (`RunnableExample`)

**Ejemplo 1: Buscar por `id` conservando todas las propiedades del modelo**
```ts
interface Identificable {
  id: string;
}

function buscarPorId<T extends Identificable>(
  coleccion: readonly T[],
  id: string,
): T | undefined {
  return coleccion.find((el) => el.id === id);
}

const productos = [
  { id: "P-1", nombre: "Teclado", stock: 8 },
  { id: "P-2", nombre: "Mouse", stock: 0 },
];

const hallado = buscarPorId(productos, "P-1");
console.log(hallado ? `${hallado.nombre} (stock: ${hallado.stock})` : "No existe");
```
- `expectedOutput`:
```text
Teclado (stock: 8)
```

**Ejemplo 2: Restricción estructural con `{ length: number }`**
```ts
function masLargo<T extends { length: number }>(a: T, b: T): T {
  return a.length >= b.length ? a : b;
}

console.log(masLargo("sol", "estrella").toUpperCase());
console.log(masLargo([1, 2, 3], [9]).join("-"));
```
- `expectedOutput`:
```text
ESTRELLA
1-2-3
```

##### Ejercicios prácticos

**Ejercicio 1 (`ts-u4-l3-ex1`)**
- **Título**: Exigir contrato `{ nombre: string }` en función genérica
- **Dificultad**: Nivel 1/4 — Calentamiento guiado
- **Habilidad evaluada**: Aplicar `T extends { nombre: string }` para leer `.nombre` y conservar el tipo de entrada.
- **Enunciado**: Completa la restricción de `conMayuscula` para leer `item.nombre` y devolver el mismo objeto intacto o su nombre formateado junto a otra propiedad.
- **initialCode**:
```ts
function obtenerEtiqueta<T extends ____>(item: T): string {
  return `[${item.nombre.toUpperCase()}]`;
}

const curso = { nombre: "TypeScript", nivel: 4 };
console.log(obtenerEtiqueta(curso), curso.nivel);
```
- **expectedOutput**:
```text
[TYPESCRIPT] 4
```
- **Validación**:
  - `mustContain`: ["T extends { nombre: string }"]
  - `mustNotContain`: [": any"]
  - `hiddenValidation`: Verifica que llamar `obtenerEtiqueta({ edad: 20 })` falle en compilación.
- **Pista**: Escribe `{ nombre: string }` después de `T extends`.

**Ejercicio 2 (`ts-u4-l3-ex2`)**
- **Título**: Indexar una lista en un diccionario `Record<string, T>` por `id`
- **Dificultad**: Nivel 2/4 — Aplicación directa
- **Habilidad evaluada**: Restringir `<T extends { id: string }>` para construir un mapa indexado por `id` conservando los objetos originales.
- **Enunciado**: Completa `indexarPorId` para transformar un arreglo `readonly T[]` en un `Record<string, T>` usando `item.id` como clave.
- **initialCode**:
```ts
function indexarPorId<T extends { id: string }>(items: readonly T[]): Record<string, T> {
  const mapa: Record<string, T> = {};
  for (const item of items) {
    ____
  }
  return mapa;
}

const usuarios = [
  { id: "u1", alias: "Ada", puntos: 90 },
  { id: "u2", alias: "Lin", puntos: 75 },
];
const porId = indexarPorId(usuarios);
console.log(porId["u2"].alias, porId["u2"].puntos);
```
- **expectedOutput**:
```text
Lin 75
```
- **Validación**:
  - `mustContain`: ["<T extends { id: string }>", "mapa[item.id] = item"]
  - `mustNotContain`: [": any"]
  - `hiddenValidation`: Con lista vacía `[]`, debe devolver `{}` de tipo `Record<string, T>`.
- **Pista**: Dentro del bucle asigna `mapa[item.id] = item;`.

**Ejercicio 3 (`ts-u4-l3-ex3`)**
- **Título**: Corregir retorno inválido en función genérica restringida
- **Dificultad**: Nivel 3/4 — Variación, caso límite o depuración
- **Habilidad evaluada**: Entender por qué no puedes construir un objeto parcial y devolverlo como `T`, usando spread `{ ...item, ... }` o retornando el contrato base correcto.
- **Enunciado**: La función `activarEntidad` intenta devolver `{ id: entidad.id, activo: true }` prometiendo retorno `: T`, pero `T` podría tener más campos (como `nombre`). Corrige el retorno usando `{ ...entidad, activo: true }` para conservar todas las propiedades de `T`.
- **initialCode**:
```ts
function activarEntidad<T extends { id: string; activo: boolean }>(entidad: T): T {
  return { id: entidad.id, activo: true };
}

const tarea = activarEntidad({ id: "T1", nombre: "Compilar", activo: false });
console.log(`${tarea.id}:${tarea.nombre}:${tarea.activo}`);
```
- **expectedOutput**:
```text
T1:Compilar:true
```
- **Validación**:
  - `mustContain`: ["...entidad", "activo: true"]
  - `mustNotContain`: ["as T", ": any"]
  - `hiddenValidation`: Verifica que la función conserve `nombre` y no mute el objeto original pasado como argumento.
- **Pista**: Reemplaza `{ id: entidad.id, activo: true }` por `{ ...entidad, activo: true }`.

**Ejercicio 4 (`ts-u4-l3-ex4`)**
- **Título**: Comparador genérico de elementos con `puntuacion`
- **Dificultad**: Nivel 4/4 — Mini-integrador accesible
- **Habilidad evaluada**: Combinar restricción estructural `T extends { puntuacion: number }`, manejo de arreglo vacío (`T | undefined`) y retorno completo del mejor elemento.
- **Enunciado**: Implementa `mayorPuntuacion` para devolver el elemento con mayor `puntuacion` de `lista` (o `undefined` si está vacía), conservando todas sus propiedades originales.
- **initialCode**:
```ts
interface Puntuable {
  puntuacion: number;
}

function mayorPuntuacion<T extends Puntuable>(lista: readonly T[]): T | undefined {
  if (lista.length === 0) return undefined;
  let mejor = lista[0];
  for (const actual of lista) {
    if (____) {
      mejor = actual;
    }
  }
  return mejor;
}

const ganador = mayorPuntuacion([
  { equipo: "Alfa", puntuacion: 42 },
  { equipo: "Beta", puntuacion: 68 },
  { equipo: "Gamma", puntuacion: 55 },
]);
console.log(ganador ? `${ganador.equipo} (${ganador.puntuacion})` : "Sin participantes");
```
- **expectedOutput**:
```text
Beta (68)
```
- **Validación**:
  - `mustContain`: ["T extends Puntuable", "T | undefined", "actual.puntuacion > mejor.puntuacion"]
  - `mustNotContain`: [": any"]
  - `hiddenValidation`: Con `[]` debe imprimir `"Sin participantes"` sin errores en ejecución.
- **Pista**: Compara `actual.puntuacion > mejor.puntuacion` dentro del `if`.

---

#### Lección U4-L04: Operador `keyof`, acceso indexado seguro `<T, K extends keyof T>` y extracción de propiedades

- **Código**: `U4-L04`
- **Título**: Operador `keyof` y acceso indexado seguro `<T, K extends keyof T>`
- **previousTitles**: `["Obtener claves con keyof", "Examen Final: El Operador Keyof"]`
- **Duración estimada**: `15 min`
- **xpReward**: `35`
- **Prerequisito**: `U4-L03` completada

##### Objetivo pedagógico
Obtener dinámicamente las claves válidas de un tipo mediante `keyof T`, combinarlas con tipos de acceso indexado `T[K]` y construir funciones genéricas de lectura o extracción (`<T, K extends keyof T>`) libres de errores tipográficos.

##### Contexto práctico
Ordenar una tabla por columna, extraer un campo específico de una lista de registros (`pluck`) o leer una propiedad de configuración por su nombre son tareas comunes donde pasar una cadena libre como `"nombree"` provocaría `undefined` silencioso. Con `K extends keyof T`, el compilador verifica cada nombre de propiedad al instante.

##### Teoría detallada
El operador **`keyof`** produce una unión literal con todos los nombres de propiedades públicas de un tipo:
```ts
interface Producto {
  id: number;
  nombre: string;
  activo: boolean;
}
type ClaveProducto = keyof Producto; // "id" | "nombre" | "activo"
```
Por su parte, un **tipo de acceso indexado** (*indexed access type*) `T[K]` obtiene el tipo de la propiedad `K` dentro de `T` (por ejemplo, `Producto["id"]` es `number` y `Producto["nombre" | "activo"]` es `string | boolean`).

Al combinar ambos con restricciones genéricas surge uno de los patrones más útiles de TypeScript:
```ts
function leerPropiedad<T, K extends keyof T>(obj: T, clave: K): T[K] {
  return obj[clave];
}
```
Aquí ocurren dos cosas automáticamente:
1. `K extends keyof T` prohíbe pasar una clave que no exista en `obj`.
2. El retorno `T[K]` adopta el tipo **exacto** de esa propiedad concreta (`number` si pasas `"id"`, `string` si pasas `"nombre"`).

##### Comparación y errores comunes
- **`keyof T` vs `Object.keys(obj)`**: `keyof T` existe solo en compilación y da la unión exacta de claves del tipo. En ejecución, `Object.keys(obj)` devuelve `string[]` (porque un objeto en JavaScript puede tener propiedades extra no declaradas en el tipo).
- **Error típico — Retornar `T[keyof T]` en lugar de `T[K]`**: Si escribes `: T[keyof T]`, al pedir `"id"` obtendrías `number | string | boolean` en vez de `number`. Usa siempre `: T[K]` para preservar la precisión de esa clave puntual.
- **Error típico — Usar `keyof` sobre una variable valor en vez de un tipo**: `keyof miObjeto` falla porque `miObjeto` es un valor en JS; debes escribir `keyof typeof miObjeto`.

##### Visualización interactiva (`ConceptVisualizer`)
1. **Paso 1 — `keyof Perfil`**: De `{ nombre: string; edad: number }` extrae la unión `"nombre" | "edad"`.
2. **Paso 2 — Restricción `K extends keyof Perfil`**: Al invocar `leer(perfil, "nombre")`, `K` se fija al literal `"nombre"` (rechazando `"correo"`).
3. **Paso 3 — Resolución `T[K]`**: `Perfil["nombre"]` se resuelve a `string`; `Perfil["edad"]` se resuelve a `number`.
4. **Paso 4 — `keyof typeof`**: Cuando partes de un objeto constante `const CFG = { ... }`, `keyof typeof CFG` obtiene sus claves sin definir una interfaz aparte.

##### Ejemplos ejecutables (`RunnableExample`)

**Ejemplo 1: Lectura precisa `T[K]` con `<T, K extends keyof T>`**
```ts
interface Config {
  puerto: number;
  entorno: string;
  depurar: boolean;
}

function obtenerAjuste<T, K extends keyof T>(cfg: T, clave: K): T[K] {
  return cfg[clave];
}

const cfg: Config = { puerto: 8080, entorno: "prod", depurar: false };
const puerto: number = obtenerAjuste(cfg, "puerto");
const entorno: string = obtenerAjuste(cfg, "entorno");

console.log(`${entorno.toUpperCase()}:${puerto}`);
```
- `expectedOutput`:
```text
PROD:8080
```

**Ejemplo 2: Extractor genérico de columna (`pluck`)**
```ts
function extraerCampo<T, K extends keyof T>(lista: readonly T[], clave: K): T[K][] {
  return lista.map((item) => item[clave]);
}

const cursos = [
  { id: 1, titulo: "Intro TS" },
  { id: 2, titulo: "Genéricos" },
];

const titulos: string[] = extraerCampo(cursos, "titulo");
console.log(titulos.join(" / "));
```
- `expectedOutput`:
```text
Intro TS / Genéricos
```

##### Ejercicios prácticos

**Ejercicio 1 (`ts-u4-l4-ex1`)**
- **Título**: Restringir parámetro de clave con `keyof`
- **Dificultad**: Nivel 1/4 — Calentamiento guiado
- **Habilidad evaluada**: Usar `keyof` para validar nombres de propiedades en un tipo concreto.
- **Enunciado**: Declara `ClaveMetrica` usando `keyof` sobre `Metricas` y completa `mostrarMetrica` para devolver `"clave=valor"`.
- **initialCode**:
```ts
interface Metricas {
  visitas: number;
  errores: number;
  version: string;
}

type ClaveMetrica = ____;

function mostrarMetrica(m: Metricas, clave: ClaveMetrica): string {
  return `${clave}=${m[clave]}`;
}

const datos: Metricas = { visitas: 120, errores: 0, version: "1.4" };
console.log(mostrarMetrica(datos, "visitas"), mostrarMetrica(datos, "version"));
```
- **expectedOutput**:
```text
visitas=120 version=1.4
```
- **Validación**:
  - `mustContain`: ["keyof Metricas"]
  - `mustNotContain`: [": any"]
  - `hiddenValidation`: Verifica que pasar `"latencia"` sea rechazado al compilar.
- **Pista**: `type ClaveMetrica = keyof Metricas;`.

**Ejercicio 2 (`ts-u4-l4-ex2`)**
- **Título**: Actualizador inmutable de una propiedad `<T, K extends keyof T>`
- **Dificultad**: Nivel 2/4 — Aplicación directa
- **Habilidad evaluada**: Exigir que el nuevo valor coincida exactamente con el tipo `T[K]` de la clave elegida.
- **Enunciado**: Completa `actualizarCampo` para devolver una copia de `obj` con `clave` actualizada al nuevo `valor` de tipo `T[K]`.
- **initialCode**:
```ts
function actualizarCampo<T, K extends keyof T>(obj: T, clave: K, valor: ____): T {
  return { ...obj, [clave]: valor };
}

const usuario = { nombre: "Rosa", nivel: 1 };
const promovido = actualizarCampo(usuario, "nivel", 2);
console.log(`${usuario.nombre}:${usuario.nivel} -> ${promovido.nombre}:${promovido.nivel}`);
```
- **expectedOutput**:
```text
Rosa:1 -> Rosa:2
```
- **Validación**:
  - `mustContain`: ["K extends keyof T", "valor: T[K]"]
  - `mustNotContain`: [": any"]
  - `hiddenValidation`: Comprueba que `actualizarCampo(usuario, "nivel", "dos")` falle al compilar porque `"nivel"` espera `number`.
- **Pista**: El tipo del parámetro `valor` debe ser `T[K]`.

**Ejercicio 3 (`ts-u4-l4-ex3`)**
- **Título**: Corregir `keyof` sobre un valor usando `keyof typeof` y retorno preciso
- **Dificultad**: Nivel 3/4 — Variación, caso límite o depuración
- **Habilidad evaluada**: Distinguir entre el espacio de valores y el espacio de tipos al usar `keyof typeof` y corregir un retorno demasiado amplio.
- **Enunciado**: El código falla porque `keyof LIMITES` intenta aplicar `keyof` directamente sobre una constante en tiempo de ejecución, y `leerLimite` devuelve `number | string` en vez del tipo exacto. Usa `keyof typeof LIMITES` y tipa el retorno como `(typeof LIMITES)[K]`.
- **initialCode**:
```ts
const LIMITES = {
  maxIntentos: 3,
  etiqueta: "PROD",
} as const;

function leerLimite<K extends keyof LIMITES>(clave: K): number | string {
  return LIMITES[clave];
}

const intentos: number = leerLimite("maxIntentos");
const etiqueta: string = leerLimite("etiqueta");
console.log(`${etiqueta}:${intentos}`);
```
- **expectedOutput**:
```text
PROD:3
```
- **Validación**:
  - `mustContain`: ["keyof typeof LIMITES", "(typeof LIMITES)[K]"]
  - `mustNotContain`: ["as number", "as string", ": any"]
  - `hiddenValidation`: Verifica que `intentos` sea asignable a `number` y `etiqueta` a `string` directamente sin narrowing adicional.
- **Pista**: Cambia `keyof LIMITES` por `keyof typeof LIMITES` y el tipo de retorno por `(typeof LIMITES)[K]`.

**Ejercicio 4 (`ts-u4-l4-ex4`)**
- **Título**: Buscador por campo genérico en tabla de registros
- **Dificultad**: Nivel 4/4 — Mini-integrador accesible
- **Habilidad evaluada**: Combinar `<T, K extends keyof T>`, comparación segura con `T[K]` y retorno `T | undefined`.
- **Enunciado**: Implementa `buscarPorCampo` para localizar el primer elemento de `lista` cuya propiedad `clave` coincida estrictamente (`===`) con `objetivo`.
- **initialCode**:
```ts
function buscarPorCampo<T, K extends keyof T>(
  lista: readonly T[],
  clave: K,
  objetivo: ____,
): T | undefined {
  return ____;
}

const inventario = [
  { sku: "A1", nombre: "Monitor", precio: 250 },
  { sku: "B2", nombre: "Cable", precio: 15 },
];

const porSku = buscarPorCampo(inventario, "sku", "B2");
const porPrecio = buscarPorCampo(inventario, "precio", 250);
console.log(porSku?.nombre ?? "N/A", "|", porPrecio?.sku ?? "N/A");
```
- **expectedOutput**:
```text
Cable | A1
```
- **Validación**:
  - `mustContain`: ["K extends keyof T", "objetivo: T[K]", "lista.find"]
  - `mustNotContain`: [": any"]
  - `hiddenValidation`: Evalúa un valor no encontrado esperando `"N/A"`.
- **Pista**: Anota `objetivo: T[K]` y retorna `lista.find((item) => item[clave] === objetivo)`.

---

#### Examen de la Unidad 4: Validación de Genéricos y Restricciones de Tipos

- **Título**: `Examen · Genéricos y restricciones de tipos`
- **Descripción**: Comprueba tu dominio sobre funciones genéricas, interfaces/clases parametrizadas, restricciones estructurales con `extends`, `keyof` y tipos indexados `T[K]`.
- **passingScore**: `70`
- **xpReward**: `100`
- **Desbloqueo**: Al aprobar este examen se desbloquea `U5-L01`.

##### Parte 1 — Teoría (6 preguntas únicas)

1. **`ts-u4-q1`** — *Tema: Inferencia en funciones genéricas*
   - **Enunciado**: Dada `function envolver<T>(v: T): T[] { return [v]; }`, ¿qué tipo infiere TypeScript para `const r = envolver(false);`?
   - **Opciones**:
     - `A`: `any[]`
     - `B`: `boolean[]`
     - `C`: `unknown[]`
     - `D`: `[false]` sin permitir otros booleanos
   - **Respuesta correcta**: `B`
   - **Explicación**: Al pasar `false`, el compilador infiere `T = boolean` para la función genérica sin `as const`, por lo que el retorno es `boolean[]`.

2. **`ts-u4-q2`** — *Tema: Clases genéricas vacías*
   - **Enunciado**: Si defines `class Bolsa<T> { private items: T[] = []; meter(x: T) { this.items.push(x); } }` y escribes `const b = new Bolsa();`, ¿qué riesgo ocurre?
   - **Opciones**:
     - `A`: El constructor lanza un error en Node 20.
     - `B`: `Bolsa` se convierte automáticamente en `Bolsa<string>`.
     - `C`: Sin parámetro en el constructor ni `<Tipo>` explícito, `T` se infiere como `unknown` y pierdes el tipado específico de los elementos.
     - `D`: `items` queda como `readonly` automáticamente.
   - **Respuesta correcta**: `C`
   - **Explicación**: Cuando el constructor no recibe parámetros de tipo `T`, conviene instanciar indicando el tipo deseado: `new Bolsa<number>()`.

3. **`ts-u4-q3`** — *Tema: Parámetros genéricos por defecto*
   - **Enunciado**: ¿Cuál declaración es sintácticamente válida en TypeScript?
   - **Opciones**:
     - `A`: `interface Nodo<T = string, U>`
     - `B`: `interface Nodo<T, U = string>`
     - `C`: `interface Nodo<T: string>`
     - `D`: `interface Nodo<T? = string>`
   - **Respuesta correcta**: `B`
   - **Explicación**: Los parámetros de tipo con valor por defecto siempre deben ubicarse después de los parámetros de tipo obligatorios.

4. **`ts-u4-q4`** — *Tema: Ventaja de `<T extends Base>` frente a usar `Base` directo*
   - **Enunciado**: ¿Por qué conviene declarar `function clonarConMarca<T extends { id: number }>(x: T): T` en vez de `function clonarConMarca(x: { id: number }): { id: number }`?
   - **Opciones**:
     - `A`: Porque evita tener que retornar un objeto.
     - `B`: Porque permite pasar números primitivos como `5`.
     - `C`: Porque obliga a que `x` tenga exactamente una sola propiedad.
     - `D`: Porque valida la existencia de `id: number` y al mismo tiempo preserva todas las propiedades adicionales de `x` en el tipo de retorno.
   - **Respuesta correcta**: `D`
   - **Explicación**: La restricción impone el contrato mínimo y el genérico `T` conserva el tipo completo del argumento recibido.

5. **`ts-u4-q5`** — *Tema: Operador `keyof` y acceso indexado `T[K]`*
   - **Enunciado**: Dado el fragmento siguiente, ¿qué tipo tiene `resultado`?
   - **codeSnippet**:
```ts
interface Config { puerto: number; ssl: boolean; }
function leer<T, K extends keyof T>(obj: T, k: K): T[K] { return obj[k]; }
const resultado = leer({ puerto: 443, ssl: true }, "ssl");
```
   - **Opciones**:
     - `A`: `boolean`
     - `B`: `number | boolean`
     - `C`: `"ssl"`
     - `D`: `unknown`
   - **Respuesta correcta**: `A`
   - **Explicación**: `K` se infiere como `"ssl"` y `Config["ssl"]` se evalúa directamente como `boolean`.

6. **`ts-u4-q6`** — *Tema: `keyof` sobre valores*
   - **Enunciado**: ¿Cómo se obtiene la unión de claves de una constante `const COLORES = { rojo: "#f00", azul: "#00f" } as const;`?
   - **Opciones**:
     - `A`: `keyof COLORES`
     - `B`: `Object.keys(COLORES)` como tipo
     - `C`: `keyof typeof COLORES`
     - `D`: `typeof keyof COLORES`
   - **Respuesta correcta**: `C`
   - **Explicación**: `typeof COLORES` eleva el valor constante al espacio de tipos y `keyof` extrae la unión `"rojo" | "azul"`.

##### Parte 2 — Práctica integradora (3 retos únicos)

**Reto 1 (`ts-u4-p1`)**
- **Título**: Caché genérica con expiración por clave restringida
- **Enunciado**: Completa la clase `AlmacenClaveValor<K extends string | number, V>` con métodos `establecer(clave: K, valor: V): void` y `obtener(clave: K): V | undefined` respaldados por un `Map<K, V>`.
- **initialCode**:
```ts
class AlmacenClaveValor<K extends string | number, V> {
  private mapa = new Map<K, V>();

  establecer(clave: K, valor: V): void {
    ____
  }

  obtener(clave: K): V | undefined {
    return ____;
  }
}

const cache = new AlmacenClaveValor<"tema" | "idioma", string>();
cache.establecer("tema", "oscuro");
console.log(cache.obtener("tema") ?? "default", "|", cache.obtener("idioma") ?? "es");
```
- **expectedOutput**:
```text
oscuro | es
```
- **Validación**:
  - `mustContain`: ["K extends string | number", "new Map<K, V>()"]
  - `mustNotContain`: [": any"]
  - `hiddenValidation`: Prueba con `AlmacenClaveValor<number, { activo: boolean }>` verificando que retorne el objeto tipado o `undefined`.
- **Pista**: Usa `this.mapa.set(clave, valor);` y `this.mapa.get(clave)`.

**Reto 2 (`ts-u4-p2`)**
- **Título**: Ordenador genérico por clave numérica (`<T, K extends keyof T>`)
- **Enunciado**: Implementa `mayorPor<T>(items: readonly T[], clave: ...)` restringiendo `clave` a claves de `T` (o recibiendo un extractor `(item: T) => number` / verificando valor numérico). Para mantenerlo 100% seguro a nivel de tipos, restringe `T extends Record<K, number>` y devuelve el elemento con el valor máximo en `clave` (o `undefined` si está vacía).
- **initialCode**:
```ts
function mayorPor<K extends string, T extends Record<K, number>>(
  items: readonly T[],
  clave: K,
): T | undefined {
  if (items.length === 0) return undefined;
  let max = items[0];
  for (const actual of items) {
    if (____) {
      max = actual;
    }
  }
  return max;
}

const servidores = [
  { nombre: "srv-a", carga: 35 },
  { nombre: "srv-b", carga: 82 },
  { nombre: "srv-c", carga: 50 },
];
const saturado = mayorPor(servidores, "carga");
console.log(saturado ? `${saturado.nombre}:${saturado.carga}%` : "vacío");
```
- **expectedOutput**:
```text
srv-b:82%
```
- **Validación**:
  - `mustContain`: ["Record<K, number>", "actual[clave] > max[clave]"]
  - `mustNotContain`: [": any"]
  - `hiddenValidation`: Comprueba que `mayorPor(servidores, "nombre")` sea rechazado en compilación porque `"nombre"` es `string`, no `number`.
- **Pista**: Compara `actual[clave] > max[clave]` dentro del `if`.

**Reto 3 (`ts-u4-p3`)**
- **Título**: Proyector de resumen con `keyof` y formato por clave
- **Enunciado**: Implementa `resumirClaves<T extends object, K extends keyof T>(obj: T, claves: readonly K[]): string` para devolver una cadena con formato `"clave=valor"` separadas por `", "` únicamente para las claves indicadas.
- **initialCode**:
```ts
function resumirClaves<T extends object, K extends keyof T>(
  obj: T,
  claves: readonly K[],
): string {
  return ____;
}

const pedido = { id: 901, cliente: "Marta", total: 150, interno: "X99" };
console.log(resumirClaves(pedido, ["id", "total"]));
```
- **expectedOutput**:
```text
id=901, total=150
```
- **Validación**:
  - `mustContain`: ["K extends keyof T", "claves.map"]
  - `mustNotContain`: [": any"]
  - `hiddenValidation`: Evalúa con `claves = []` esperando `""` y verifica que incluir `"inexistente"` en `claves` falle al compilar.
- **Pista**: Usa `claves.map((k) => \`\${String(k)}=\${String(obj[k])}\`).join(", ")`.

---

### Unidad 5: Modelado de dominio seguro (`modelado-seguro-ts`)

#### Lección U5-L01: Uniones discriminadas (etiqueta discriminante `kind`/`status` para estados excluyentes sin estados imposibles)

- **Código**: `U5-L01`
- **Título**: Uniones discriminadas para estados excluyentes sin estados imposibles
- **previousTitles**: `[]`
- **Duración estimada**: `15 min`
- **xpReward**: `35`
- **Prerequisito**: `Examen de la Unidad 4` aprobado

##### Objetivo pedagógico
Diseñar modelos de dominio libres de estados imposibles reemplazando bolsas de propiedades opcionales por uniones discriminadas basadas en una etiqueta literal compartida (`kind` o `status`).

##### Contexto práctico
Un patrón frecuente pero frágil es modelar una petición o un pago como `{ cargando: boolean; datos?: T; error?: string }`. Ese contrato permite combinaciones absurdas como `cargando: true` con `error: "falló"` y `datos` presentes a la vez. Las uniones discriminadas hacen que los estados inválidos sean **irrepresentables** en compilación.

##### Teoría detallada
Una **unión discriminada** (*discriminated union*) une varios tipos de objeto que comparten una misma propiedad con un **valor literal único** por variante (llamada **discriminante**, comúnmente `kind`, `type` o `status`):
```ts
type EstadoCarga<T> =
  | { status: "cargando" }
  | { status: "exito"; datos: T }
  | { status: "error"; mensaje: string };
```
Cuando evalúas la etiqueta discriminante con `switch (estado.status)` o `if (estado.status === "exito")`, TypeScript reduce automáticamente todo el objeto a esa variante exacta:
- En `"cargando"` no existen ni `datos` ni `mensaje`.
- En `"exito"`, `estado.datos` está garantizado como `T` sin necesidad de `?.` ni `!`.
- En `"error"`, `estado.mensaje` es `string` obligatorio.

Este enfoque elimina comprobaciones defensivas duplicadas y convierte las reglas de negocio en contratos verificables por el compilador.

##### Comparación y errores comunes
- **Bolsa de opcionales vs Unión discriminada**: `{ ok: boolean; valor?: number; error?: string }` obliga a escribir `if (r.ok && r.valor !== undefined)`. En cambio, `{ ok: true; valor: number } | { ok: false; error: string }` garantiza `r.valor` automáticamente en cuanto verificas `r.ok`.
- **Error típico — Usar `string` amplio en la etiqueta discriminante**: Si una variante define `{ kind: string }` en vez de un literal como `"circulo"`, la discriminación se rompe y no estrecha el tipo.
- **Error típico — Discriminantes con nombres distintos**: Si una variante usa `tipo: "a"` y otra usa `status: "b"`, `switch` sobre una sola propiedad ya no funciona; mantén exactamente el mismo nombre de propiedad discriminante en todas las variantes.

##### Visualización interactiva (`ConceptVisualizer`)
1. **Paso 1 — Modelo frágil (bolsa de opcionales)**: `{ estado: "ok" | "error"; dato?: string; motivo?: string }` permite `{ estado: "ok", motivo: "fallo" }`.
2. **Paso 2 — Unión discriminada**: Se separa en `{ status: "ok"; dato: string } | { status: "error"; motivo: string }`.
3. **Paso 3 — Ramificación por `status`**: Al entrar a `case "ok":`, `tsc` muestra solo `dato` en el autocompletado y oculta `motivo`.
4. **Paso 4 — Estados inválidos bloqueados**: Intentar construir `{ status: "ok", motivo: "x" }` falla inmediatamente en compilación.

##### Ejemplos ejecutables (`RunnableExample`)

**Ejemplo 1: Estados de solicitud de red sin estados imposibles**
```ts
type Peticion<T> =
  | { status: "inactiva" }
  | { status: "cargando"; progreso: number }
  | { status: "lista"; datos: T }
  | { status: "fallida"; error: string };

function renderizar(estado: Peticion<string>): string {
  switch (estado.status) {
    case "inactiva":
      return "Esperando inicio";
    case "cargando":
      return `Cargando ${estado.progreso}%`;
    case "lista":
      return `Contenido: ${estado.datos}`;
    case "fallida":
      return `Error: ${estado.error}`;
  }
}

console.log(renderizar({ status: "cargando", progreso: 65 }));
console.log(renderizar({ status: "lista", datos: "Perfil cargado" }));
```
- `expectedOutput`:
```text
Cargando 65%
Contenido: Perfil cargado
```

**Ejemplo 2: Eventos de dominio con etiqueta `kind`**
```ts
type EventoCarrito =
  | { kind: "agregado"; sku: string; cantidad: number }
  | { kind: "vaciado" }
  | { kind: "cuponAplicado"; codigo: string; descuento: number };

function describirEvento(ev: EventoCarrito): string {
  if (ev.kind === "agregado") return `+${ev.cantidad}x ${ev.sku}`;
  if (ev.kind === "vaciado") return "Carrito vacío";
  return `Cupón ${ev.codigo} (-${ev.descuento}%)`;
}

console.log(describirEvento({ kind: "agregado", sku: "TS-BK", cantidad: 2 }));
console.log(describirEvento({ kind: "cuponAplicado", codigo: "NEXUS10", descuento: 10 }));
```
- `expectedOutput`:
```text
+2x TS-BK
Cupón NEXUS10 (-10%)
```

##### Ejercicios prácticos

**Ejercicio 1 (`ts-u5-l1-ex1`)**
- **Título**: Modelar figuras geométricas con discriminante `kind`
- **Dificultad**: Nivel 1/4 — Calentamiento guiado
- **Habilidad evaluada**: Definir una unión discriminada con `kind` literal y calcular resultados estrechando con `switch`.
- **Enunciado**: Completa la unión discriminada `Forma` para aceptar `{ kind: "cuadrado"; lado: number }` o `{ kind: "triangulo"; base: number; altura: number }` e implementa `area(forma)`.
- **initialCode**:
```ts
type Forma =
  | ____
  | ____;

function area(forma: Forma): number {
  switch (forma.kind) {
    case "cuadrado":
      return forma.lado * forma.lado;
    case "triangulo":
      return (forma.base * forma.altura) / 2;
  }
}

console.log(area({ kind: "cuadrado", lado: 5 }));
console.log(area({ kind: "triangulo", base: 6, altura: 4 }));
```
- **expectedOutput**:
```text
25
12
```
- **Validación**:
  - `mustContain`: ["kind: \"cuadrado\"", "kind: \"triangulo\""]
  - `mustNotContain`: [": any"]
  - `hiddenValidation`: Comprueba que `{ kind: "cuadrado", base: 2 }` sea rechazado por `tsc`.
- **Pista**: Declara `{ kind: "cuadrado"; lado: number }` y `{ kind: "triangulo"; base: number; altura: number }`.

**Ejercicio 2 (`ts-u5-l1-ex2`)**
- **Título**: Máquina de estados de envío con discriminante `status`
- **Dificultad**: Nivel 2/4 — Aplicación directa
- **Habilidad evaluada**: Representar transiciones excluyentes (`pendiente`, `enRuta`, `entregado`) con propiedades propias en cada estado.
- **Enunciado**: Completa `resumenEnvio` usando `switch (envio.status)` para mostrar cada estado con sus datos específicos.
- **initialCode**:
```ts
type EstadoEnvio =
  | { status: "pendiente" }
  | { status: "enRuta"; repartidor: string }
  | { status: "entregado"; fecha: string };

function resumenEnvio(envio: EstadoEnvio): string {
  switch (envio.status) {
    case "pendiente":
      return "Preparando paquete";
    case "enRuta":
      return ____;
    case "entregado":
      return ____;
  }
}

console.log(resumenEnvio({ status: "enRuta", repartidor: "Carlos" }));
console.log(resumenEnvio({ status: "entregado", fecha: "2026-03-10" }));
```
- **expectedOutput**:
```text
En camino con Carlos
Entregado el 2026-03-10
```
- **Validación**:
  - `mustContain`: ["switch (envio.status)", "envio.repartidor", "envio.fecha"]
  - `mustNotContain`: [": any"]
  - `hiddenValidation`: Evalúa `{ status: "pendiente" }` esperando `"Preparando paquete"`.
- **Pista**: Devuelve `` `En camino con ${envio.repartidor}` `` y `` `Entregado el ${envio.fecha}` ``.

**Ejercicio 3 (`ts-u5-l1-ex3`)**
- **Título**: Refactorizar modelo con opcionales ambiguos hacia unión discriminada
- **Dificultad**: Nivel 3/4 — Variación, caso límite o depuración
- **Habilidad evaluada**: Eliminar campos opcionales contradictorios que obligaban a usar aserciones no nulas (`!`) reemplazándolos por una unión discriminada limpia.
- **Enunciado**: El tipo `MetodoContacto` actual usa opcionales (`email?: string; sms?: string`), permitiendo objetos vacíos o con ambos campos a la vez y obligando a usar `!`. Transfórmalo en una unión discriminada con `canal: "email" | "sms"` y elimina los `!` de `enviarAviso`.
- **initialCode**:
```ts
type MetodoContacto = {
  canal: "email" | "sms";
  email?: string;
  telefono?: string;
};

function enviarAviso(contacto: MetodoContacto): string {
  if (contacto.canal === "email") {
    return `Email -> ${contacto.email!}`;
  }
  return `SMS -> ${contacto.telefono!}`;
}

console.log(enviarAviso({ canal: "email", email: "ana@nexus.dev" }));
console.log(enviarAviso({ canal: "sms", telefono: "600123456" }));
```
- **expectedOutput**:
```text
Email -> ana@nexus.dev
SMS -> 600123456
```
- **Validación**:
  - `mustContain`: ["{ canal: \"email\"; email: string }", "{ canal: \"sms\"; telefono: string }"]
  - `mustNotContain`: ["!", ": any"]
  - `hiddenValidation`: Verifica que `{ canal: "email" }` sin `email` no compile y no haya operadores `!`.
- **Pista**: Define `type MetodoContacto = { canal: "email"; email: string } | { canal: "sms"; telefono: string };` y quita los `!` de `enviarAviso`.

**Ejercicio 4 (`ts-u5-l1-ex4`)**
- **Título**: Reductor de acciones tipadas sobre estado de reproductor
- **Dificultad**: Nivel 4/4 — Mini-integrador accesible
- **Habilidad evaluada**: Combinar una unión discriminada de estado y otra unión discriminada de acciones en un reductor puro (`reducir`).
- **Enunciado**: Completa la función `reducir(estado, accion)` para pasar de `"pausado"` a `"reproduciendo"` con `{ type: "REPRODUCIR"; pista: string }`, volver a `"pausado"` con `{ type: "PAUSAR" }` o cambiar pista si ya está reproduciendo.
- **initialCode**:
```ts
type EstadoReproductor =
  | { status: "pausado" }
  | { status: "reproduciendo"; pista: string };

type AccionReproductor =
  | { type: "REPRODUCIR"; pista: string }
  | { type: "PAUSAR" };

function reducir(estado: EstadoReproductor, accion: AccionReproductor): EstadoReproductor {
  switch (accion.type) {
    case "REPRODUCIR":
      return ____;
    case "PAUSAR":
      return ____;
  }
}

let actual: EstadoReproductor = { status: "pausado" };
actual = reducir(actual, { type: "REPRODUCIR", pista: "Track 01" });
console.log(actual.status, actual.status === "reproduciendo" ? actual.pista : "-");
actual = reducir(actual, { type: "PAUSAR" });
console.log(actual.status);
```
- **expectedOutput**:
```text
reproduciendo Track 01
pausado
```
- **Validación**:
  - `mustContain`: ["switch (accion.type)", "status: \"reproduciendo\"", "status: \"pausado\""]
  - `mustNotContain`: [": any"]
  - `hiddenValidation`: Comprueba que al pausar desde `"pausado"` devuelva `{ status: "pausado" }`.
- **Pista**: En `"REPRODUCIR"` retorna `{ status: "reproduciendo", pista: accion.pista }` y en `"PAUSAR"` retorna `{ status: "pausado" }`.

---

#### Lección U5-L02: Verificación exhaustiva con `never` (`assertNever` para que el compilador avise si falta un caso)

- **Código**: `U5-L02`
- **Título**: Verificación exhaustiva con `never` y `assertNever`
- **previousTitles**: `[]`
- **Duración estimada**: `14 min`
- **xpReward**: `35`
- **Prerequisito**: `U5-L01` completada

##### Objetivo pedagógico
Garantizar en compilación que todos los `switch` o cadenas `if/else` sobre uniones discriminadas o uniones literales cubran el 100% de los casos posibles utilizando el tipo `never` y la función auxiliar `assertNever`.

##### Contexto práctico
En proyectos reales, las uniones crecen con el tiempo: hoy hay 3 métodos de pago, mañana el equipo añade un cuarto (`"cripto"` o `"puntos"`). Si un `switch` tenía una rama `default: return 0;`, el compilador jamás avisaría de los lugares olvidados. Con verificación exhaustiva basada en `never`, agregar un nuevo miembro a una unión señala de inmediato cada punto del código que necesita actualizarse.

##### Teoría detallada
Cuando analizas todas las variantes de una unión en un `switch`, en la rama `default` no debería quedar ningún tipo posible: TypeScript reduce el valor restante al tipo vacío **`never`**.

Para convertir esa propiedad en una garantía automática de compilación se define la función auxiliar:
```ts
function assertNever(valor: never, mensaje = "Caso no contemplado"): never {
  throw new Error(`${mensaje}: ${JSON.stringify(valor)}`);
}
```
Cómo funciona paso a paso:
1. Dentro del `default:` de un `switch (x.kind)`, llamas `return assertNever(x);`.
2. Si cubriste todos los casos (`"a"`, `"b"`), `x` en `default` tiene tipo `never`, que encaja con el parámetro `valor: never` -> **compila sin errores**.
3. Si alguien añade `"c"` a la unión meses después y olvida añadir `case "c":`, en `default` `x` tendrá tipo `{ kind: "c" }`, lo cual **no** es asignable a `never` -> **`tsc` detiene la compilación** señalando el archivo y la línea exacta.

Además, `assertNever` sirve como salvaguarda en tiempo de ejecución si alguna vez entra un dato mal formado desde JavaScript externo.

##### Comparación y errores comunes
- **`default: return "desconocido"` vs `default: return assertNever(x)`**: Un `default` genérico oculta silenciosamente variantes nuevas agregadas a una unión. `assertNever` convierte el olvido en un error de compilación inmediato.
- **Error típico — Escribir `const _: never = x` sin retornar ni lanzar**: Si no retornas ni lanzas en `default`, además debes anotar o asegurar que la función no devuelva `undefined` implícitamente cuando tiene tipo de retorno explícito. `return assertNever(x)` resuelve ambas cosas porque `assertNever` retorna `never` (compatible con cualquier tipo de retorno!).
- **Error típico — Usar `any` dentro de `assertNever`**: Su parámetro debe ser estrictamente `never`, nunca `unknown` ni `any`, o perdería la capacidad de fallar al faltar un caso.

##### Visualización interactiva (`ConceptVisualizer`)
1. **Paso 1 — Unión de 2 casos (`"sol" | "lluvia"`)**: El `switch` cubre ambos casos; en `default`, la variable restante se estrecha a `never`.
2. **Paso 2 — Llega un 3.er caso (`| "viento"`)**: El desarrollador añade `"viento"` al tipo `Clima`, pero no toca el `switch`.
3. **Paso 3 — Alarma en compilación**: En `default: return assertNever(clima)`, `clima` ahora vale `"viento"`, incompatible con `never`. `tsc` marca error exacto.
4. **Paso 4 — Actualización verificada**: Al agregar `case "viento":`, el `default` vuelve a recibir `never` y el proyecto compila verde.

##### Ejemplos ejecutables (`RunnableExample`)

**Ejemplo 1: `assertNever` sobre unión discriminada de notificaciones**
```ts
type Alerta =
  | { tipo: "info"; texto: string }
  | { tipo: "peligro"; codigo: number };

function assertNever(x: never): never {
  throw new Error("Variante inesperada: " + JSON.stringify(x));
}

function formatearAlerta(alerta: Alerta): string {
  switch (alerta.tipo) {
    case "info":
      return `[INFO] ${alerta.texto}`;
    case "peligro":
      return `[PELIGRO #${alerta.codigo}]`;
    default:
      return assertNever(alerta);
  }
}

console.log(formatearAlerta({ tipo: "info", texto: "Copia completada" }));
console.log(formatearAlerta({ tipo: "peligro", codigo: 503 }));
```
- `expectedOutput`:
```text
[INFO] Copia completada
[PELIGRO #503]
```

**Ejemplo 2: Chequeo exhaustivo en cadena `if/else` sin `switch`**
```ts
type Rol = "invitado" | "miembro" | "admin";

function assertNever(valor: never): never {
  throw new Error("Rol no soportado: " + String(valor));
}

function nivelPermiso(rol: Rol): number {
  if (rol === "invitado") return 1;
  if (rol === "miembro") return 2;
  if (rol === "admin") return 3;
  return assertNever(rol);
}

console.log(nivelPermiso("invitado"), nivelPermiso("admin"));
```
- `expectedOutput`:
```text
1 3
```

##### Ejercicios prácticos

**Ejercicio 1 (`ts-u5-l2-ex1`)**
- **Título**: Implementar `assertNever` y conectarlo al `default`
- **Dificultad**: Nivel 1/4 — Calentamiento guiado
- **Habilidad evaluada**: Escribir la firma `assertNever(x: never): never` y aplicarla en la rama `default` de un `switch`.
- **Enunciado**: Completa la función `assertNever` y úsala en el `default` de `colorHex` para garantizar exhaustividad sobre `ColorBasico`.
- **initialCode**:
```ts
type ColorBasico = "rojo" | "verde" | "azul";

function assertNever(valor: ____): ____ {
  throw new Error("Color no manejado: " + String(valor));
}

function colorHex(c: ColorBasico): string {
  switch (c) {
    case "rojo": return "#FF0000";
    case "verde": return "#00FF00";
    case "azul": return "#0000FF";
    default: return ____;
  }
}

console.log(colorHex("rojo"), colorHex("azul"));
```
- **expectedOutput**:
```text
#FF0000 #0000FF
```
- **Validación**:
  - `mustContain`: ["valor: never", "): never", "assertNever(c)"]
  - `mustNotContain`: [": any", ": unknown"]
  - `hiddenValidation`: Evalúa `colorHex("verde")` esperando `"#00FF00"`.
- **Pista**: Anota `valor: never` y retorno `: never`, y llama `assertNever(c)` en `default`.

**Ejercicio 2 (`ts-u5-l2-ex2`)**
- **Título**: Actualizar un `switch` exhaustivo al añadir una variante de operación
- **Dificultad**: Nivel 2/4 — Aplicación directa
- **Habilidad evaluada**: Detectar qué caso falta en una unión discriminada protegida por `assertNever` e implementarlo.
- **Enunciado**: La unión `Operacion` incluye `"sumar"`, `"restar"` y `"multiplicar"`, pero `evaluar` solo contempla dos casos, haciendo que `assertNever(op)` falle al compilar. Añade el `case "multiplicar":` que devuelva `op.a * op.b`.
- **initialCode**:
```ts
type Operacion =
  | { tipo: "sumar"; a: number; b: number }
  | { tipo: "restar"; a: number; b: number }
  | { tipo: "multiplicar"; a: number; b: number };

function assertNever(x: never): never {
  throw new Error("Operación inválida");
}

function evaluar(op: Operacion): number {
  switch (op.tipo) {
    case "sumar":
      return op.a + op.b;
    case "restar":
      return op.a - op.b;
    default:
      return assertNever(op);
  }
}

console.log(evaluar({ tipo: "sumar", a: 4, b: 6 }), evaluar({ tipo: "multiplicar", a: 4, b: 6 }));
```
- **expectedOutput**:
```text
10 24
```
- **Validación**:
  - `mustContain`: ["case \"multiplicar\":", "assertNever(op)"]
  - `mustNotContain`: ["as never", ": any"]
  - `hiddenValidation`: Evalúa `{ tipo: "restar", a: 10, b: 3 }` esperando `7`.
- **Pista**: Agrega `case "multiplicar": return op.a * op.b;` antes de `default:`.

**Ejercicio 3 (`ts-u5-l2-ex3`)**
- **Título**: Corregir `default` permisivo que ocultaba casos faltantes
- **Dificultad**: Nivel 3/4 — Variación, caso límite o depuración
- **Habilidad evaluada**: Reemplazar un `default` silencioso por `assertNever` y cubrir la variante faltante descubierta al compilar.
- **Enunciado**: `calcularTarifa` tiene un `default: return 0;` que oculta que falta el plan `"empresa"`. Cambia el `default` a `return assertNever(plan);` e implementa el caso `"empresa"` devolviendo `99`.
- **initialCode**:
```ts
type Plan = "gratis" | "pro" | "empresa";

function assertNever(x: never): never {
  throw new Error("Plan no contemplado: " + String(x));
}

function calcularTarifa(plan: Plan): number {
  switch (plan) {
    case "gratis":
      return 0;
    case "pro":
      return 19;
    default:
      return 0;
  }
}

console.log(calcularTarifa("gratis"), calcularTarifa("pro"), calcularTarifa("empresa"));
```
- **expectedOutput**:
```text
0 19 99
```
- **Validación**:
  - `mustContain`: ["case \"empresa\":", "assertNever(plan)"]
  - `mustNotContain`: ["as never"]
  - `hiddenValidation`: Verifica que la salida de `"empresa"` sea `99` y `assertNever(plan)` proteja `default`.
- **Pista**: Añade `case "empresa": return 99;` y cambia `return 0;` del `default` por `return assertNever(plan);`.

**Ejercicio 4 (`ts-u5-l2-ex4`)**
- **Título**: Despachador exhaustivo de comandos de terminal
- **Dificultad**: Nivel 4/4 — Mini-integrador accesible
- **Habilidad evaluada**: Combinar una unión discriminada de 3 comandos, un `switch` exhaustivo protegido con `assertNever` y reducción sobre una lista de comandos.
- **Enunciado**: Completa `ejecutarComandos` procesando una lista de `Comando` (`{ cmd: "agregar"; texto: string }`, `{ cmd: "mayus" }` y `{ cmd: "limpiar" }`) con verificación exhaustiva mediante `assertNever`.
- **initialCode**:
```ts
type Comando =
  | { cmd: "agregar"; texto: string }
  | { cmd: "mayus" }
  | { cmd: "limpiar" };

function assertNever(x: never): never {
  throw new Error("Comando inválido");
}

function ejecutarComandos(lista: readonly Comando[]): string {
  let buffer = "";
  for (const accion of lista) {
    switch (accion.cmd) {
      case "agregar":
        buffer += ____;
        break;
      case "mayus":
        buffer = ____;
        break;
      case "limpiar":
        buffer = ____;
        break;
      default:
        return assertNever(accion);
    }
  }
  return buffer;
}

console.log(
  ejecutarComandos([
    { cmd: "agregar", texto: "hola" },
    { cmd: "limpiar" },
    { cmd: "agregar", texto: "nexus" },
    { cmd: "mayus" },
  ]),
);
```
- **expectedOutput**:
```text
NEXUS
```
- **Validación**:
  - `mustContain`: ["assertNever(accion)", "case \"mayus\":", "case \"limpiar\":"]
  - `mustNotContain`: [": any"]
  - `hiddenValidation`: Con lista vacía `[]`, debe devolver `""`.
- **Pista**: En `"agregar"` suma `accion.texto`, en `"mayus"` usa `buffer.toUpperCase()`, y en `"limpiar"` asigna `""`.

---

#### Lección U5-L03: Manejo funcional de errores con patrón `Result<T, E>`

- **Código**: `U5-L03`
- **Título**: Manejo funcional de errores con el patrón `Result<T, E>`
- **previousTitles**: `[]`
- **Duración estimada**: `16 min`
- **xpReward**: `40`
- **Prerequisito**: `U5-L02` completada

##### Objetivo pedagógico
Modelar operaciones que pueden fallar sin lanzar excepciones no tipadas utilizando una unión discriminada genérica `Result<T, E>`, constructores auxiliares `ok`/`err` y funciones seguras de transformación o desenvoltura (`match`, `unwrapOr`).

##### Contexto práctico
En JavaScript y TypeScript, una función que hace `throw new Error(...)` no refleja en su firma de tipos que puede fallar ni qué clase de error produce. Al devolver `Result<T, E>`, el fallo esperado forma parte explícita del tipo de retorno y obliga al consumidor a manejar tanto el éxito como el error antes de acceder al valor.

##### Teoría detallada
El patrón **`Result<T, E>`** combina **genéricos** y **uniones discriminadas**:
```ts
type Result<T, E = string> =
  | { ok: true; value: T }
  | { ok: false; error: E };
```
Para construir resultados de forma limpia se crean dos funciones auxiliares genéricas:
```ts
const ok = <T>(value: T): Result<T, never> => ({ ok: true, value });
const err = <E>(error: E): Result<never, E> => ({ ok: false, error });
```
Observa el uso inteligente de `never`: `ok(42)` produce `Result<number, never>`, que es asignable a `Result<number, string>` o `Result<number, MiError>` sin necesidad de especificar `E` cada vez!

Para consumir un `Result<T, E>` sin caer en aserciones inseguras, dispones de tres mecanismos:
1. Narrowing directo: `if (res.ok) { ... res.value ... } else { ... res.error ... }`.
2. `unwrapOr(res, respaldo)`: devuelve `res.value` si `res.ok` o el valor `respaldo` si falló.
3. `match(res, { ok: ..., err: ... })`: exige manejar ambas ramas y devuelve un resultado unificado.

##### Comparación y errores comunes
- **`try/catch` vs `Result<T, E>`**: Reserva `try/catch` para fallos inesperados o APIs externas que lanzan excepciones (como `JSON.parse`). Usa `Result<T, E>` para reglas de negocio previsibles (validación, división por cero, usuario no encontrado) donde quieres que el compilador verifique que el llamador atiende el error.
- **Error típico — Devolver `{ ok: true, value: x }` con tipo inferido demasiado amplio sin `ok()`**: Si retornas un literal sin tipar la función, `ok` podría inferirse como `boolean` en vez de `true`, rompiendo la discriminación. Usar el helper `ok(x)` o anotar el retorno `Result<T, E>` evita este problema.
- **Error típico — Leer `res.value` antes de comprobar `res.ok`**: Bajo `--strict`, `res.value` ni siquiera existe en la unión hasta que entras al `if (res.ok)`.

##### Visualización interactiva (`ConceptVisualizer`)
1. **Paso 1 — Llamada que puede fallar (`dividir(10, 0)`)**: En vez de lanzar excepción invisible, retorna `{ ok: false, error: "División por cero" }`.
2. **Paso 2 — Rama `ok: true`**: `tsc` estrecha `Result<number, string>` a `{ ok: true; value: number }`.
3. **Paso 3 — Rama `ok: false`**: `tsc` estrecha el tipo a `{ ok: false; error: string }`, permitiendo leer `.error` tipado.
4. **Paso 4 — Composición con `match` / `unwrapOr`**: El llamador convierte el `Result` en un valor final o mensaje sin excepciones sin capturar.

##### Ejemplos ejecutables (`RunnableExample`)

**Ejemplo 1: Constructores `ok`/`err` y validación de dominio**
```ts
type Result<T, E = string> =
  | { ok: true; value: T }
  | { ok: false; error: E };

const ok = <T>(value: T): Result<T, never> => ({ ok: true, value });
const err = <E>(error: E): Result<never, E> => ({ ok: false, error });

function dividir(a: number, b: number): Result<number, string> {
  if (b === 0) return err("No se puede dividir entre cero");
  return ok(a / b);
}

for (const res of [dividir(20, 4), dividir(20, 0)]) {
  console.log(res.ok ? `Resultado: ${res.value}` : `Fallo: ${res.error}`);
}
```
- `expectedOutput`:
```text
Resultado: 5
Fallo: No se puede dividir entre cero
```

**Ejemplo 2: Desenvoltura segura con `match` y `unwrapOr`**
```ts
type Result<T, E> = { ok: true; value: T } | { ok: false; error: E };

function unwrapOr<T, E>(res: Result<T, E>, respaldo: T): T {
  return res.ok ? res.value : respaldo;
}

function matchResult<T, E, R>(
  res: Result<T, E>,
  handlers: { ok: (v: T) => R; err: (e: E) => R },
): R {
  return res.ok ? handlers.ok(res.value) : handlers.err(res.error);
}

const fallo: Result<number, string> = { ok: false, error: "Dato faltante" };
console.log("Con respaldo:", unwrapOr(fallo, 100));
console.log(
  matchResult(fallo, {
    ok: (v) => `OK=${v}`,
    err: (e) => `ERR=${e}`,
  }),
);
```
- `expectedOutput`:
```text
Con respaldo: 100
ERR=Dato faltante
```

##### Ejercicios prácticos

**Ejercicio 1 (`ts-u5-l3-ex1`)**
- **Título**: Constructores `ok` y `err` para parseo de edad
- **Dificultad**: Nivel 1/4 — Calentamiento guiado
- **Habilidad evaluada**: Construir valores `Result<number, string>` usando helpers `ok` y `err` y estrechar con `res.ok`.
- **Enunciado**: Completa `validarEdad` para devolver `err("Edad fuera de rango")` si `edad < 0 || edad > 120`, o `ok(edad)` en caso válido.
- **initialCode**:
```ts
type Result<T, E = string> = { ok: true; value: T } | { ok: false; error: E };
const ok = <T>(value: T): Result<T, never> => ({ ok: true, value });
const err = <E>(error: E): Result<never, E> => ({ ok: false, error });

function validarEdad(edad: number): Result<number, string> {
  if (____) {
    return err("Edad fuera de rango");
  }
  return ____;
}

for (const e of [28, -3]) {
  const r = validarEdad(e);
  console.log(r.ok ? `Edad válida: ${r.value}` : `Error: ${r.error}`);
}
```
- **expectedOutput**:
```text
Edad válida: 28
Error: Edad fuera de rango
```
- **Validación**:
  - `mustContain`: ["err(\"Edad fuera de rango\")", "ok(edad)"]
  - `mustNotContain`: [": any"]
  - `hiddenValidation`: Evalúa `validarEdad(0)` esperando `"Edad válida: 0"` y `validarEdad(150)` esperando `"Error: Edad fuera de rango"`.
- **Pista**: Comprueba `edad < 0 || edad > 120` y devuelve `ok(edad)`.

**Ejercicio 2 (`ts-u5-l3-ex2`)**
- **Título**: Implementar `unwrapOr` y `mapResult` genéricos
- **Dificultad**: Nivel 2/4 — Aplicación directa
- **Habilidad evaluada**: Escribir combinadores genéricos sobre `Result<T, E>` que transformen éxitos sin perder errores.
- **Enunciado**: Completa `mapResult` para transformar `res.value` mediante `fn` cuando `res.ok` sea `true`, o reenviar `res` intacto cuando sea `false`.
- **initialCode**:
```ts
type Result<T, E> = { ok: true; value: T } | { ok: false; error: E };

function mapResult<T, E, U>(res: Result<T, E>, fn: (valor: T) => U): Result<U, E> {
  if (____) {
    return { ok: true, value: fn(res.value) };
  }
  return ____;
}

const bueno: Result<number, string> = { ok: true, value: 15 };
const malo: Result<number, string> = { ok: false, error: "Sin saldo" };

const a = mapResult(bueno, (n) => n * 2);
const b = mapResult(malo, (n) => n * 2);
console.log(a.ok ? a.value : a.error);
console.log(b.ok ? b.value : b.error);
```
- **expectedOutput**:
```text
30
Sin saldo
```
- **Validación**:
  - `mustContain`: ["if (res.ok)", "Result<U, E>"]
  - `mustNotContain`: [": any"]
  - `hiddenValidation`: Verifica que en la rama `false` TypeScript reconozca `res` como compatible con `Result<U, E>`.
- **Pista**: Comprueba `res.ok` y en la rama falsa devuelve `res` directamente.

**Ejercicio 3 (`ts-u5-l3-ex3`)**
- **Título**: Corregir acceso inseguro a `.value` y error sin discriminante booleano
- **Dificultad**: Nivel 3/4 — Variación, caso límite o depuración
- **Habilidad evaluada**: Reparar un código que intenta leer `res.value` sin comprobar `res.ok` y maneja errores con tipo estructurado.
- **Enunciado**: La función `mostrarResultado` falla al compilar porque accede directamente a `res.value` sin verificar `res.ok`. Usa una estructura condicional (o `match`) sobre `res.ok` para imprimir el valor o el código de error.
- **initialCode**:
```ts
type ErrorNegocio = { codigo: number; detalle: string };
type Result<T, E> = { ok: true; value: T } | { ok: false; error: E };

function mostrarResultado(res: Result<string, ErrorNegocio>): string {
  return `OK: ${res.value}`;
}

console.log(mostrarResultado({ ok: true, value: "Pago aprobado" }));
console.log(mostrarResultado({ ok: false, error: { codigo: 422, detalle: "Fondos insuficientes" } }));
```
- **expectedOutput**:
```text
OK: Pago aprobado
ERR [422]: Fondos insuficientes
```
- **Validación**:
  - `mustContain`: ["res.ok", "res.error.codigo", "res.error.detalle"]
  - `mustNotContain`: ["as ", ": any"]
  - `hiddenValidation`: Comprueba que ambas ramas compilen sin aserciones de tipo bajo `--strict`.
- **Pista**: Usa `if (res.ok) return \`OK: \${res.value}\`; return \`ERR [\${res.error.codigo}]: \${res.error.detalle}\`;`.

**Ejercicio 4 (`ts-u5-l3-ex4`)**
- **Título**: Encadenar validación y transformación con `Result` y `match`
- **Dificultad**: Nivel 4/4 — Mini-integrador accesible
- **Habilidad evaluada**: Combinar `ok`/`err`, una unión discriminada de error de dominio y `matchResult` en un flujo completo de compra.
- **Enunciado**: Implementa `procesarDescuento(total, codigo)` devolviendo `err` si `total <= 0` (`"TOTAL_INVALIDO"`) o si el código no es `"TS20"` (`"CUPON_INVALIDO"`), o `ok(total * 0.8)` si ambos son válidos. Luego formatea la salida con `matchResult`.
- **initialCode**:
```ts
type ErrorCupon = "TOTAL_INVALIDO" | "CUPON_INVALIDO";
type Result<T, E> = { ok: true; value: T } | { ok: false; error: E };
const ok = <T>(value: T): Result<T, never> => ({ ok: true, value });
const err = <E>(error: E): Result<never, E> => ({ ok: false, error });

function procesarDescuento(total: number, codigo: string): Result<number, ErrorCupon> {
  if (total <= 0) return ____;
  if (codigo !== "TS20") return ____;
  return ____;
}

function matchResult<T, E, R>(
  res: Result<T, E>,
  casos: { ok: (v: T) => R; err: (e: E) => R },
): R {
  return res.ok ? casos.ok(res.value) : casos.err(res.error);
}

for (const [t, c] of [[100, "TS20"], [100, "OTRO"], [0, "TS20"]] as const) {
  const salida = matchResult(procesarDescuento(t, c), {
    ok: (v) => `Final=${v}`,
    err: (e) => `Rechazado=${e}`,
  });
  console.log(salida);
}
```
- **expectedOutput**:
```text
Final=80
Rechazado=CUPON_INVALIDO
Rechazado=TOTAL_INVALIDO
```
- **Validación**:
  - `mustContain`: ["err(\"TOTAL_INVALIDO\")", "err(\"CUPON_INVALIDO\")", "ok(total * 0.8)"]
  - `mustNotContain`: [": any"]
  - `hiddenValidation`: Evalúa `[50, "TS20"]` esperando `Final=40`.
- **Pista**: Devuelve `err("TOTAL_INVALIDO")`, `err("CUPON_INVALIDO")` y `ok(total * 0.8)`.

---

#### Examen de la Unidad 5: Validación de Modelado de Dominio Seguro

- **Título**: `Examen · Modelado de dominio seguro`
- **Descripción**: Evalúa tu dominio para diseñar uniones discriminadas sin estados imposibles, garantizar exhaustividad con `never` y manejar errores funcionales con `Result<T, E>`.
- **passingScore**: `70`
- **xpReward**: `100`
- **Desbloqueo**: Al aprobar este examen se desbloquea `U6-L01`.

##### Parte 1 — Teoría (5 preguntas únicas)

1. **`ts-u5-q1`** — *Tema: Ventaja de las uniones discriminadas*
   - **Enunciado**: ¿Qué problema resuelve reemplazar `{ cargando: boolean; error?: string; datos?: T }` por una unión discriminada con `status`?
   - **Opciones**:
     - `A`: Reduce el tamaño de los números en JavaScript.
     - `B`: Hace imposibles en compilación estados contradictorios (como tener `error` y `datos` simultáneos o ninguno).
     - `C`: Evita tener que usar `switch` o `if` para leer los datos.
     - `D`: Permite cambiar las propiedades a `any` de forma automática.
   - **Respuesta correcta**: `B`
   - **Explicación**: Cada variante de la unión discriminada declara exactamente qué propiedades existen en ese estado, haciendo irrepresentables las combinaciones inválidas.

2. **`ts-u5-q2`** — *Tema: Requisitos del discriminante*
   - **Enunciado**: ¿Por qué falla el estrechamiento en `type Evento = { tipo: string; x: number } | { tipo: "fin" }` al comprobar `if (ev.tipo === "fin")`?
   - **Opciones**:
     - `A`: Porque la primera variante usa `string` amplio en lugar de un tipo literal único, así que `"fin"` también pertenece al primer miembro.
     - `B`: Porque `tipo` no puede usarse como nombre de propiedad discriminante.
     - `C`: Porque las uniones discriminadas requieren al menos tres variantes.
     - `D`: Porque `===` no funciona con cadenas en TypeScript.
   - **Respuesta correcta**: `A`
   - **Explicación**: Para discriminar de forma unívoca, cada variante debe asignar a la propiedad discriminante un literal distinto (o tipos disjuntos).

3. **`ts-u5-q3`** — *Tema: Verificación exhaustiva con `assertNever`*
   - **Enunciado**: ¿Qué sucede en compilación cuando agregas una nueva variante `"cancelado"` a un tipo `Estado` si el `switch` correspondiente llama a `assertNever(estado)` en `default`?
   - **Opciones**:
     - `A`: Node.js ignora silenciosamente el estado `"cancelado"`.
     - `B`: `assertNever` convierte `"cancelado"` en `undefined`.
     - `C`: `tsc` emite un error de compilación en el `default` porque `"cancelado"` no es asignable a `never`.
     - `D`: El código compila y solo falla si se ejecuta con `--target ES5`.
   - **Respuesta correcta**: `C`
   - **Explicación**: Al quedar un caso sin cubrir, el tipo residual en `default` deja de ser `never`, provocando un error estático inmediato.

4. **`ts-u5-q4`** — *Tema: Tipo de `err(error)` en `Result<T, E>`*
   - **Enunciado**: ¿Por qué el constructor auxiliar `err` suele tiparse como `<E>(error: E): Result<never, E>`?
   - **Opciones**:
     - `A`: Porque `never` es asignable a cualquier tipo `T`, permitiendo que `err("fallo")` sea compatible con `Result<number, string>` o `Result<Usuario, string>`.
     - `B`: Porque `err` siempre lanza una excepción `throw`.
     - `C`: Porque `never` impide leer la propiedad `.error`.
     - `D`: Porque en TypeScript no existen genéricos con dos parámetros.
   - **Respuesta correcta**: `A`
   - **Explicación**: En una variante `{ ok: false; error: E }` no hay valor `T`; usar `never` en `T` garantiza compatibilidad automática con cualquier `Result<T, E>` esperado.

5. **`ts-u5-q5`** — *Tema: Acceso seguro al valor de `Result<T, E>`*
   - **Enunciado**: Dado el fragmento siguiente, ¿qué línea permite leer `res.value` sin errores bajo `--strict`?
   - **codeSnippet**:
```ts
type Result<T, E> = { ok: true; value: T } | { ok: false; error: E };
declare const res: Result<number, string>;
```
   - **Opciones**:
     - `A`: `console.log(res.value);`
     - `B`: `if ("error" in res === false) ...` solamente si `error` es `any`.
     - `C`: `console.log(res.ok && res.value);` o dentro de `if (res.ok) { ... res.value ... }`.
     - `D`: `delete res.error;`
   - **Respuesta correcta**: `C`
   - **Explicación**: Comprobar `res.ok` estrecha la unión discriminada a `{ ok: true; value: T }`, habilitando `res.value` con tipo `number`.

##### Parte 2 — Práctica integradora (3 retos únicos)

**Reto 1 (`ts-u5-p1`)**
- **Título**: Evaluador exhaustivo de transacciones bancarias
- **Enunciado**: Modela `Movimiento` como unión discriminada con `kind: "deposito" | "retiro" | "comision"`, implementa `assertNever` y calcula el saldo final de una lista de movimientos partiendo de `0`.
- **initialCode**:
```ts
type Movimiento =
  | { kind: "deposito"; monto: number }
  | { kind: "retiro"; monto: number }
  | { kind: "comision"; tarifa: number };

function assertNever(x: never): never {
  throw new Error("Movimiento desconocido");
}

function calcularSaldo(movimientos: readonly Movimiento[]): number {
  let saldo = 0;
  for (const m of movimientos) {
    switch (m.kind) {
      case "deposito":
        ____
        break;
      case "retiro":
        ____
        break;
      case "comision":
        ____
        break;
      default:
        return assertNever(m);
    }
  }
  return saldo;
}

console.log(
  calcularSaldo([
    { kind: "deposito", monto: 200 },
    { kind: "retiro", monto: 50 },
    { kind: "comision", tarifa: 5 },
  ]),
);
```
- **expectedOutput**:
```text
145
```
- **Validación**:
  - `mustContain`: ["assertNever(m)", "case \"comision\":"]
  - `mustNotContain`: [": any"]
  - `hiddenValidation`: Con lista vacía `[]`, debe retornar `0`.
- **Pista**: Suma `m.monto` en `"deposito"`, resta `m.monto` en `"retiro"` y resta `m.tarifa` en `"comision"`.

**Reto 2 (`ts-u5-p2`)**
- **Título**: Conversor seguro de porcentaje usando `Result<number, ErrorParseo>`
- **Enunciado**: Implementa `parsearPorcentaje(texto: string)` para devolver `err({ tipo: "NO_ES_NUMERO" })` si `Number(texto)` es `NaN` o el texto está vacío, `err({ tipo: "FUERA_DE_RANGO" })` si es `< 0` o `> 100`, y `ok(valor)` si es válido.
- **initialCode**:
```ts
type ErrorPorcentaje = { tipo: "NO_ES_NUMERO" } | { tipo: "FUERA_DE_RANGO" };
type Result<T, E> = { ok: true; value: T } | { ok: false; error: E };
const ok = <T>(value: T): Result<T, never> => ({ ok: true, value });
const err = <E>(error: E): Result<never, E> => ({ ok: false, error });

function parsearPorcentaje(texto: string): Result<number, ErrorPorcentaje> {
  if (texto.trim().length === 0) return err({ tipo: "NO_ES_NUMERO" });
  const n = Number(texto);
  if (____) return err({ tipo: "NO_ES_NUMERO" });
  if (____) return err({ tipo: "FUERA_DE_RANGO" });
  return ok(n);
}

for (const entrada of ["75", "120", "abc"]) {
  const r = parsearPorcentaje(entrada);
  console.log(r.ok ? `OK:${r.value}%` : `ERR:${r.error.tipo}`);
}
```
- **expectedOutput**:
```text
OK:75%
ERR:FUERA_DE_RANGO
ERR:NO_ES_NUMERO
```
- **Validación**:
  - `mustContain`: ["Number.isNaN(n)", "n < 0 || n > 100"]
  - `mustNotContain`: [": any"]
  - `hiddenValidation`: Evalúa `"0"` y `"100"` esperando `OK:0%` y `OK:100%`.
- **Pista**: Comprueba `!Number.isFinite(n)` (o `Number.isNaN(n)`) y `n < 0 || n > 100`.

**Reto 3 (`ts-u5-p3`)**
- **Título**: Pipeline de `Result` con `andThen` (encadenamiento seguro)
- **Enunciado**: Completa `andThen<T, E, U>(res, fn)` para ejecutar `fn(res.value)` solo cuando `res.ok` es `true`, propagando automáticamente cualquier error previo sin continuar la cadena.
- **initialCode**:
```ts
type Result<T, E> = { ok: true; value: T } | { ok: false; error: E };

function andThen<T, E, U>(
  res: Result<T, E>,
  fn: (valor: T) => Result<U, E>,
): Result<U, E> {
  return ____;
}

const leerNoVacio = (s: string): Result<string, string> =>
  s.trim().length > 0 ? { ok: true, value: s.trim() } : { ok: false, error: "Vacío" };

const medirMinimo = (s: string): Result<number, string> =>
  s.length >= 3 ? { ok: true, value: s.length } : { ok: false, error: "Muy corto" };

for (const muestra of ["  TypeScript ", "hi", "  "]) {
  const final = andThen(leerNoVacio(muestra), medirMinimo);
  console.log(final.ok ? `Largo=${final.value}` : `Fallo=${final.error}`);
}
```
- **expectedOutput**:
```text
Largo=10
Fallo=Muy corto
Fallo=Vacío
```
- **Validación**:
  - `mustContain`: ["res.ok ? fn(res.value) : res"]
  - `mustNotContain`: [": any"]
  - `hiddenValidation`: Verifica que cuando `leerNoVacio("  ")` falla, `medirMinimo` nunca se invoque.
- **Pista**: `return res.ok ? fn(res.value) : res;`.

---

### Unidad 6: Asincronía y contratos externos (`asincronia-tipada-ts`)

#### Lección U6-L01: `Promise<T>`, `async`/`await` estricto y preservación del tipo de retorno resuelto

- **Código**: `U6-L01`
- **Título**: `Promise<T>`, `async`/`await` estricto y preservación del tipo de retorno resuelto
- **previousTitles**: `["Anotar el valor de una promesa", "Commits del Futuro: Promesas"]`
- **Duración estimada**: `14 min`
- **xpReward**: `30`
- **Prerequisito**: `Examen de la Unidad 5` aprobado

##### Objetivo pedagógico
Anotar promesas explícitamente con `Promise<T>`, escribir funciones `async`/`await` conservando el tipo exacto del valor resuelto y extraer tipos desenvueltos mediante la utilidad estándar `Awaited<T>`.

##### Contexto práctico
Consultas a bases de datos, lectura de archivos y peticiones HTTP entregan sus resultados en el futuro mediante promesas. Un error habitual es olvidar `await` y operar sobre una `Promise<Usuario>` creyendo que ya es `Usuario`. TypeScript detecta ese descuido al instante si tipas tus contratos asíncronos con precisión.

##### Teoría detallada
En TypeScript, una operación asíncrona que eventualmente entrega un valor de tipo `T` tiene el tipo **`Promise<T>`**:
- `const promesaTexto: Promise<string> = Promise.resolve("listo");`
- Toda función declarada con **`async`** devuelve **siempre** una `Promise<T>`. Si la función retorna un `number`, su firma real es `Promise<number>` (y si no retorna valor, `Promise<void>`).
- Dentro de una función `async`, el operador **`await`** desempaqueta `Promise<T>` devolviendo `T` para las líneas siguientes.

Cuando necesitas referenciar en otra parte del código el tipo que queda **después** de hacer `await` (por ejemplo, a partir del retorno de una función existente), TypeScript incluye el tipo utilitario **`Awaited<T>`**:
```ts
async function obtenerPerfil() {
  return { id: 1, alias: "Ada" };
}
type PerfilResuelto = Awaited<ReturnType<typeof obtenerPerfil>>;
// PerfilResuelto es { id: number; alias: string }
```
Recuerda además coordinar la ejecución secuencial en un punto de entrada `async function main()` usando `await` para garantizar un orden determinista de salida en consola.

##### Comparación y errores comunes
- **Olvidar `await` delante de una función `async`**: Si `const u = obtenerUsuario();` omite `await`, `u` es `Promise<Usuario>` y `u.nombre` falla al compilar porque `Promise` no tiene `.nombre`.
- **Error típico — Anotar retorno de `async` como `string` en lugar de `Promise<string>`**: `async function f(): string` produce error de compilación; toda función `async` debe declarar `Promise<...>`.
- **Error típico — Devolver `Promise<Promise<T>>`**: `Promise.resolve` y `async/await` desenvuelven promesas anidadas automáticamente; `Awaited<Promise<Promise<number>>>` también se resuelve recursivamente a `number`.

##### Visualización interactiva (`ConceptVisualizer`)
1. **Paso 1 — Firma `async function cargar(): Promise<Usuario>`**: El valor viaja envuelto dentro de la cápsula `Promise<...>`.
2. **Paso 2 — Sin `await`**: Intentar leer `.nombre` sobre la cápsula falla porque el dato aún no ha llegado.
3. **Paso 3 — Con `await`**: `const usuario = await cargar()` abre la cápsula y entrega `usuario: Usuario`.
4. **Paso 4 — Utilidad `Awaited<T>`**: Extrae estáticamente el tipo interno `Usuario` de `Promise<Usuario>` sin ejecutar nada.

##### Ejemplos ejecutables (`RunnableExample`)

**Ejemplo 1: `async`/`await` estricto con ejecución determinista**
```ts
interface Sesion {
  id: number;
  usuario: string;
}

async function cargarSesion(id: number): Promise<Sesion> {
  return { id, usuario: "Elena" };
}

async function main(): Promise<void> {
  const sesion = await cargarSesion(12);
  console.log(`Sesión #${sesion.id}: ${sesion.usuario}`);
}

main();
```
- `expectedOutput`:
```text
Sesión #12: Elena
```

**Ejemplo 2: Extracción del tipo resuelto con `Awaited<T>`**
```ts
async function calcularTotal(base: number, impuesto: number): Promise<{ total: number }> {
  return { total: base + impuesto };
}

type ResultadoCalculo = Awaited<ReturnType<typeof calcularTotal>>;

async function main(): Promise<void> {
  const resumen: ResultadoCalculo = await calcularTotal(100, 21);
  console.log("Total:", resumen.total);
}

main();
```
- `expectedOutput`:
```text
Total: 121
```

##### Ejercicios prácticos

**Ejercicio 1 (`ts-u6-l1-ex1`)**
- **Título**: Anotar el retorno `Promise<T>` de una función `async`
- **Dificultad**: Nivel 1/4 — Calentamiento guiado
- **Habilidad evaluada**: Declarar el tipo de retorno `Promise<string>` en una función asíncrona y consumirla con `await`.
- **Enunciado**: Completa la firma de `saludarAsync` para que devuelva `Promise<string>` y espera su resultado dentro de `main`.
- **initialCode**:
```ts
async function saludarAsync(nombre: string): ____ {
  return `Hola, ${nombre}`;
}

async function main(): Promise<void> {
  const msg = ____ saludarAsync("Mateo");
  console.log(msg);
}

main();
```
- **expectedOutput**:
```text
Hola, Mateo
```
- **Validación**:
  - `mustContain`: ["Promise<string>", "await saludarAsync"]
  - `mustNotContain`: [": any"]
  - `hiddenValidation`: Evalúa `saludarAsync("TS")` verificando que retorne `Promise<string>` y no `string` directo.
- **Pista**: Usa `Promise<string>` como retorno y `await` antes de invocar `saludarAsync("Mateo")`.

**Ejercicio 2 (`ts-u6-l1-ex2`)**
- **Título**: Extraer el tipo resuelto con `Awaited<T>`
- **Dificultad**: Nivel 2/4 — Aplicación directa
- **Habilidad evaluada**: Utilizar `Awaited<...>` para tipar una variable que recibe el valor ya resuelto de una promesa.
- **Enunciado**: Usa `Awaited<ReturnType<typeof obtenerConfig>>` para definir el tipo `ConfigResuelta` y completa `main` esperando la promesa.
- **initialCode**:
```ts
async function obtenerConfig() {
  return { puerto: 8080, activo: true };
}

type ConfigResuelta = ____;

async function main(): Promise<void> {
  const cfg: ConfigResuelta = await obtenerConfig();
  console.log(`${cfg.puerto}:${cfg.activo}`);
}

main();
```
- **expectedOutput**:
```text
8080:true
```
- **Validación**:
  - `mustContain`: ["Awaited<ReturnType<typeof obtenerConfig>>"]
  - `mustNotContain`: [": any"]
  - `hiddenValidation`: Verifica que `ConfigResuelta` equivalga exactamente a `{ puerto: number; activo: boolean }`.
- **Pista**: Escribe `Awaited<ReturnType<typeof obtenerConfig>>`.

**Ejercicio 3 (`ts-u6-l1-ex3`)**
- **Título**: Corregir `await` omitido sobre función asíncrona
- **Dificultad**: Nivel 3/4 — Variación, caso límite o depuración
- **Habilidad evaluada**: Identificar el error de compilación provocado por olvidar `await` al consumir una `Promise<T>` y asegurar retorno `Promise<void>`.
- **Enunciado**: En `main`, falta `await` al llamar `buscarPrecio("TS")`, por lo que `precio * 2` falla al compilar al intentar multiplicar una `Promise<number>`. Corrige el tipo de retorno de `main` y añade el `await` faltante.
- **initialCode**:
```ts
async function buscarPrecio(codigo: string): Promise<number> {
  return codigo === "TS" ? 40 : 20;
}

async function main() {
  const precio = buscarPrecio("TS");
  const doble = precio * 2;
  console.log("Doble:", doble);
}

main();
```
- **expectedOutput**:
```text
Doble: 80
```
- **Validación**:
  - `mustContain`: ["await buscarPrecio", "Promise<void>"]
  - `mustNotContain`: ["as number", ": any"]
  - `hiddenValidation`: Evalúa `buscarPrecio("JS")` esperando `40` al duplicar `20`.
- **Pista**: Añade `: Promise<void>` a `main` y `await` delante de `buscarPrecio("TS")`.

**Ejercicio 4 (`ts-u6-l1-ex4`)**
- **Título**: Encadenar pasos asíncronos secuenciales con tipos distintos
- **Dificultad**: Nivel 4/4 — Mini-integrador accesible
- **Habilidad evaluada**: Conectar dos funciones `async` donde la salida resuelta de la primera alimenta la entrada tipada de la segunda.
- **Enunciado**: Implementa `buscarIdPorAlias` (`Promise<number | undefined>`) y `cargarPerfilPorId` (`Promise<{ id: number; rol: string }>`), manejando el caso cuando el alias no existe sin lanzar errores.
- **initialCode**:
```ts
async function buscarIdPorAlias(alias: string): Promise<number | undefined> {
  const tabla: Record<string, number | undefined> = { ada: 1, lin: 2 };
  return tabla[alias];
}

async function cargarPerfilPorId(id: number): Promise<{ id: number; rol: string }> {
  return { id, rol: id === 1 ? "admin" : "miembro" };
}

async function describirAcceso(alias: string): Promise<string> {
  const id = await buscarIdPorAlias(alias);
  if (____) {
    return `No encontrado: ${alias}`;
  }
  const perfil = ____;
  return `#${perfil.id} (${perfil.rol})`;
}

async function main(): Promise<void> {
  console.log(await describirAcceso("ada"));
  console.log(await describirAcceso("otro"));
}

main();
```
- **expectedOutput**:
```text
#1 (admin)
No encontrado: otro
```
- **Validación**:
  - `mustContain`: ["id === undefined", "await cargarPerfilPorId(id)"]
  - `mustNotContain`: [": any"]
  - `hiddenValidation`: Evalúa `describirAcceso("lin")` esperando `"#2 (miembro)"`.
- **Pista**: Comprueba `id === undefined` tras el primer `await` y llama `await cargarPerfilPorId(id)`.

---

#### Lección U6-L02: Tipado de errores en `catch (err: unknown)` y validación de datos externos

- **Código**: `U6-L02`
- **Título**: Tipado de errores en `catch (err: unknown)` y validación de datos externos
- **previousTitles**: `[]`
- **Duración estimada**: `16 min`
- **xpReward**: `35`
- **Prerequisito**: `U6-L01` completada

##### Objetivo pedagógico
Gestionar excepciones en bloques `try/catch` respetando `err: unknown` bajo `--strict` y validar datos externos no confiables (como payloads de `JSON.parse`) transformándolos desde `unknown` hacia entidades tipadas seguras mediante guardas.

##### Contexto práctico
Un `fetch` o `JSON.parse` puede recibir un objeto incompleto, un campo con tipo equivocado o lanzar cualquier valor en un `throw`. Si confías en que el dato ya viene con la interfaz esperada (`const u = JSON.parse(raw) as Usuario`), los fallos aparecerán tarde en producción. Validar en la frontera externa mantiene limpio el resto de tu aplicación.

##### Teoría detallada
Bajo `--strict`, TypeScript activa `useUnknownInCatchVariables`: cualquier variable capturada en `catch (err)` tiene tipo **`unknown`** (porque en JavaScript se puede lanzar `throw "error"`, `throw 42` o `throw new Error(...)`). Por eso, leer `err.message` directamente en el `catch` falla al compilar; primero debes estrechar `err` con `err instanceof Error` (o `typeof err === "string"`).

El mismo principio aplica al recibir **datos externos no confiables** (por ejemplo, al envolver `JSON.parse(texto)` en una función que devuelva `unknown` en lugar de `any`):
1. Parsea el JSON y asígnalo a `const crudo: unknown = JSON.parse(texto);`.
2. Aplica una **función guarda o validador** (`esProducto(crudo)`) que compruebe `typeof crudo === "object" && crudo !== null` y verifique cada propiedad necesaria.
3. Si pasa la guarda, ya dispones de una entidad 100% tipada y verificada en tiempo de ejecución; si no, devuelves un `Result` de error o lanzas un error controlado que tu `catch (err: unknown)` sabe procesar.

##### Comparación y errores comunes
- **`JSON.parse(raw) as Usuario` vs `unknown` + guarda**: La aserción `as Usuario` solo silencia al compilador sin comprobar nada al ejecutarse; si falta una propiedad, fallará más adelante. Validar desde `unknown` garantiza que el objeto real coincide con el contrato.
- **Error típico — Leer `err.message` directo en `catch (err)`**: Siempre comprueba `if (err instanceof Error)` antes de acceder a `.message`.
- **Error típico — No capturar errores de sintaxis de `JSON.parse`**: `JSON.parse("{mal")` lanza `SyntaxError`. Envuelve el parseo en `try/catch` para convertir esa excepción en un resultado manejable.

##### Visualización interactiva (`ConceptVisualizer`)
1. **Paso 1 — Frontera externa (`JSON.parse`)**: El texto crudo entra y se asigna inmediatamente a `unknown` (sin `any`).
2. **Paso 2 — Bloque `try/catch` (`err: unknown`)**: Si el JSON está roto, el `catch` estrecha `err instanceof Error` para extraer un mensaje seguro.
3. **Paso 3 — Aduana de tipo (guarda estructural)**: Verifica que el objeto no sea `null` y que cada campo tenga el tipo esperado (`string`, `number`).
4. **Paso 4 — Núcleo tipado**: Una vez superada la aduana, la entidad entra al sistema como `Usuario` o `Pedido` fiable.

##### Ejemplos ejecutables (`RunnableExample`)

**Ejemplo 1: Manejo seguro de `catch (err: unknown)`**
```ts
function extraerMensajeError(err: unknown): string {
  if (err instanceof Error) return err.message;
  if (typeof err === "string") return err;
  return "Error desconocido";
}

async function ejecutarOperacion(fallar: boolean): Promise<string> {
  try {
    if (fallar) {
      throw new Error("Conexión rechazada");
    }
    return "Operación exitosa";
  } catch (err: unknown) {
    return `Fallo controlado: ${extraerMensajeError(err)}`;
  }
}

async function main(): Promise<void> {
  console.log(await ejecutarOperacion(false));
  console.log(await ejecutarOperacion(true));
}

main();
```
- `expectedOutput`:
```text
Operación exitosa
Fallo controlado: Conexión rechazada
```

**Ejemplo 2: Aduana segura de `JSON.parse` con `unknown` y predicado**
```ts
interface ConfigRemota {
  timeoutMs: number;
  modo: "rapido" | "seguro";
}

function esConfigRemota(val: unknown): val is ConfigRemota {
  if (typeof val !== "object" || val === null) return false;
  const obj = val as Record<string, unknown>;
  return (
    typeof obj.timeoutMs === "number" &&
    (obj.modo === "rapido" || obj.modo === "seguro")
  );
}

function parsearConfig(json: string): ConfigRemota | null {
  try {
    const dato: unknown = JSON.parse(json);
    return esConfigRemota(dato) ? dato : null;
  } catch (_err: unknown) {
    return null;
  }
}

console.log(parsearConfig('{"timeoutMs":500,"modo":"seguro"}')?.modo ?? "inválida");
console.log(parsearConfig('{"timeoutMs":"500"}')?.modo ?? "inválida");
console.log(parsearConfig("{rotos")?.modo ?? "inválida");
```
- `expectedOutput`:
```text
seguro
inválida
inválida
```

##### Ejercicios prácticos

**Ejercicio 1 (`ts-u6-l2-ex1`)**
- **Título**: Normalizar cualquier valor lanzado en `catch (err: unknown)`
- **Dificultad**: Nivel 1/4 — Calentamiento guiado
- **Habilidad evaluada**: Estrechar una variable `err: unknown` comprobando `Error` y `string`.
- **Enunciado**: Completa `formatearError` para devolver `err.message` si es instancia de `Error`, `err` si es `string` y `"Error inesperado"` en cualquier otro caso.
- **initialCode**:
```ts
function formatearError(err: unknown): string {
  if (____) {
    return err.message;
  }
  if (____) {
    return err;
  }
  return "Error inesperado";
}

console.log(formatearError(new Error("Sin permisos")));
console.log(formatearError("Tiempo agotado"));
console.log(formatearError(500));
```
- **expectedOutput**:
```text
Sin permisos
Tiempo agotado
Error inesperado
```
- **Validación**:
  - `mustContain`: ["err instanceof Error", "typeof err === \"string\""]
  - `mustNotContain`: [": any"]
  - `hiddenValidation`: Evalúa `formatearError(null)` esperando `"Error inesperado"`.
- **Pista**: Usa `err instanceof Error` y `typeof err === "string"`.

**Ejercicio 2 (`ts-u6-l2-ex2`)**
- **Título**: Validar payload JSON externo antes de procesarlo
- **Dificultad**: Nivel 2/4 — Aplicación directa
- **Habilidad evaluada**: Aislar `JSON.parse` bajo `unknown` y validar una estructura externa con un predicado.
- **Enunciado**: Completa `esProductoExterno` para verificar `id: string`, `precio: number` (mayor o igual a `0`) y `parsearProducto` para devolver el objeto válido o `null` si falla el JSON o el esquema.
- **initialCode**:
```ts
interface ProductoExterno {
  id: string;
  precio: number;
}

function esProductoExterno(val: unknown): val is ProductoExterno {
  if (typeof val !== "object" || val === null) return false;
  const o = val as Record<string, unknown>;
  return ____;
}

function parsearProducto(json: string): ProductoExterno | null {
  try {
    const dato: unknown = JSON.parse(json);
    return ____;
  } catch (_err: unknown) {
    return null;
  }
}

console.log(parsearProducto('{"id":"A1","precio":25}')?.precio ?? "invalido");
console.log(parsearProducto('{"id":"A1","precio":-5}')?.precio ?? "invalido");
```
- **expectedOutput**:
```text
25
invalido
```
- **Validación**:
  - `mustContain`: ["dato: unknown", "esProductoExterno(dato)"]
  - `mustNotContain`: ["as ProductoExterno", ": any"]
  - `hiddenValidation`: Evalúa `'{"id":123,"precio":10}'` y `"no-json"` esperando `"invalido"` en ambos.
- **Pista**: En `esProductoExterno` verifica `typeof o.id === "string" && typeof o.precio === "number" && o.precio >= 0`.

**Ejercicio 3 (`ts-u6-l2-ex3`)**
- **Título**: Reparar acceso directo a `err.message` y aserción insegura en `async`
- **Dificultad**: Nivel 3/4 — Variación, caso límite o depuración
- **Habilidad evaluada**: Corregir errores de compilación bajo `--strict` en un bloque `try/catch` y evitar confiar en `JSON.parse` sin validar.
- **Enunciado**: El código falla al compilar porque accede a `err.message` cuando `err` es `unknown` y además acepta `JSON.parse` como `any` implícito devolviendo `undefined` en tiempo de ejecución si falta `nombre`. Corrige el `catch` y valida que `nombre` sea `string`.
- **initialCode**:
```ts
async function leerNombreDesdeJson(json: string): Promise<string> {
  try {
    const datos = JSON.parse(json);
    return datos.nombre.toUpperCase();
  } catch (err) {
    return "ERROR: " + err.message;
  }
}

async function main(): Promise<void> {
  console.log(await leerNombreDesdeJson('{"nombre":"ada"}'));
  console.log(await leerNombreDesdeJson('{"edad":30}'));
  console.log(await leerNombreDesdeJson("{invalido"));
}

main();
```
- **expectedOutput**:
```text
ADA
ERROR: Campo nombre inválido
ERROR: JSON inválido
```
- **Validación**:
  - `mustContain`: ["const datos: unknown", "err instanceof Error"]
  - `mustNotContain`: [": any"]
  - `hiddenValidation`: Verifica que cuando el JSON es sintácticamente inválido imprima `"ERROR: JSON inválido"` o el mensaje correspondiente sin lanzar excepción no capturada.
- **Pista**: Anota `const datos: unknown = JSON.parse(json);`, lanza `new Error("Campo nombre inválido")` si no cumple, y en `catch (err: unknown)` distingue `SyntaxError` (o cualquier `Error` comprobado con `instanceof`) devolviendo `"ERROR: JSON inválido"` cuando `err instanceof SyntaxError`.

**Ejercicio 4 (`ts-u6-l2-ex4`)**
- **Título**: Cliente asíncrono con respuesta externa `unknown` convertida a `Result`
- **Dificultad**: Nivel 4/4 — Mini-integrador accesible
- **Habilidad evaluada**: Integrar `async/await`, frontera `unknown`, validación estructural y retorno `Result<UsuarioApi, string>`.
- **Enunciado**: Completa `obtenerUsuarioSeguro` simulando una lectura asíncrona que puede devolver datos malformados o lanzar un error, devolviendo `{ ok: true, value }` si es válido (`id: number`, `email: string`) o `{ ok: false, error }` con un mensaje seguro.
- **initialCode**:
```ts
type UsuarioApi = { id: number; email: string };
type Result<T, E> = { ok: true; value: T } | { ok: false; error: E };

function esUsuarioApi(val: unknown): val is UsuarioApi {
  if (typeof val !== "object" || val === null) return false;
  const u = val as Record<string, unknown>;
  return typeof u.id === "number" && typeof u.email === "string";
}

async function obtenerUsuarioSeguro(
  origen: () => Promise<unknown>,
): Promise<Result<UsuarioApi, string>> {
  try {
    const crudo = await origen();
    if (!esUsuarioApi(crudo)) {
      return ____;
    }
    return ____;
  } catch (err: unknown) {
    return { ok: false, error: err instanceof Error ? err.message : "Error de red" };
  }
}

async function main(): Promise<void> {
  const r1 = await obtenerUsuarioSeguro(async () => ({ id: 7, email: "a@b.dev" }));
  const r2 = await obtenerUsuarioSeguro(async () => ({ id: "7" }));
  const r3 = await obtenerUsuarioSeguro(async () => { throw new Error("Timeout"); });
  for (const r of [r1, r2, r3]) {
    console.log(r.ok ? `OK:${r.value.email}` : `ERR:${r.error}`);
  }
}

main();
```
- **expectedOutput**:
```text
OK:a@b.dev
ERR:Esquema inválido
ERR:Timeout
```
- **Validación**:
  - `mustContain`: ["esUsuarioApi(crudo)", "err: unknown", "err instanceof Error"]
  - `mustNotContain`: [": any"]
  - `hiddenValidation`: Evalúa una función `origen` que lance `"string error"` esperando `"ERR:Error de red"`.
- **Pista**: Devuelve `{ ok: false, error: "Esquema inválido" }` y `{ ok: true, value: crudo }`.

---

#### Lección U6-L03: Composición concurrente tipada (`Promise.all` con tuplas tipadas y `Promise.allSettled` con narrowing por `status`)

- **Código**: `U6-L03`
- **Título**: Composición concurrente tipada (`Promise.all` y `Promise.allSettled`)
- **previousTitles**: `["Coordinar tareas con Promise.all", "Hackeo en Paralelo: Promise.all"]`
- **Duración estimada**: `16 min`
- **xpReward**: `40`
- **Prerequisito**: `U6-L02` completada

##### Objetivo pedagógico
Ejecutar promesas independientes en paralelo conservando los tipos posicionales en tuplas con `Promise.all` y procesar resultados mixtos (éxitos y rechazos) mediante `Promise.allSettled` con estrechamiento por `status`.

##### Contexto práctico
Esperar en serie tres peticiones independientes (`await a(); await b(); await c();`) suma sus tiempos de espera innecesariamente. Ejecutarlas en paralelo reduce la latencia total, pero requiere saber elegir entre fallar en grupo (`Promise.all`) o tolerar fallos parciales recolectando cada resultado (`Promise.allSettled`).

##### Teoría detallada
TypeScript modela con gran precisión los dos combinadores concurrentes principales de ECMAScript:

1. **`Promise.all([p1, p2])`**:
   Cuando pasas un arreglo literal heterogéneo (`[Promise<number>, Promise<string>]`), TypeScript infiere una **tupla tipada** de retorno `[number, string]`, conservando el tipo de cada posición en el mismo orden de entrada.
   - Si **todas** las promesas se cumplen, resuelve la tupla completa.
   - Si **una sola** promesa se rechaza, `Promise.all` se rechaza de inmediato con ese error.

2. **`Promise.allSettled([p1, p2])`**:
   Espera a que **todas** terminen (sin cancelar si una falla) y devuelve un arreglo de objetos tipo `PromiseSettledResult<T>`, que es una **unión discriminada** nativa de la librería estándar:
   - `{ status: "fulfilled"; value: T }` cuando tuvo éxito.
   - `{ status: "rejected"; reason: unknown }` cuando falló.
   Al recorrer el resultado con `if (res.status === "fulfilled")`, accedes a `res.value` con su tipo exacto; en la rama `"rejected"`, accedes a `res.reason` (tipado como `unknown`).

##### Comparación y errores comunes
- **`Promise.all` vs `Promise.allSettled`**: Usa `Promise.all` cuando todas las tareas son obligatorias para continuar; usa `Promise.allSettled` cuando puedes degradar con gracia (por ejemplo, cargar 3 widgets independientes y mostrar aviso solo en el que falló).
- **Error típico — Usar `Promise.all` con un arreglo mutable `Promise<string | number>[]` cuando querías tupla**: Si guardas las promesas en una variable sin `as const` (`const lista = [pNum, pStr]`), puede ampliarse a `(Promise<number> | Promise<string>)[]` en vez de tupla. Pasa el arreglo literal directo `await Promise.all([pNum, pStr])` para conservar la tupla `[number, string]`.
- **Error típico — Leer `res.value` directo en `Promise.allSettled`**: Sin comprobar `res.status === "fulfilled"`, `res.value` no existe porque la variante `"rejected"` solo tiene `reason`.

##### Visualización interactiva (`ConceptVisualizer`)
1. **Paso 1 — `Promise.all([Promise<number>, Promise<string>])`**: Lanza ambas tareas en paralelo y devuelve la tupla `[number, string]` respetando la posición original.
2. **Paso 2 — Cortocircuito en `Promise.all`**: Si una promesa falla, salta directo al `catch` sin esperar o entregar resultados parciales.
3. **Paso 3 — `Promise.allSettled`**: Espera a todas y entrega `[{ status: "fulfilled", value }, { status: "rejected", reason }]`.
4. **Paso 4 — Narrowing por `status`**: Comprobar `r.status === "fulfilled"` desbloquea `r.value`, y `else` expone `r.reason: unknown`.

##### Ejemplos ejecutables (`RunnableExample`)

**Ejemplo 1: `Promise.all` con tupla heterogénea tipada**
```ts
async function obtenerUsuario(): Promise<{ nombre: string }> {
  return { nombre: "Lucía" };
}

async function obtenerPuntos(): Promise<number> {
  return 240;
}

async function main(): Promise<void> {
  const [usuario, puntos] = await Promise.all([obtenerUsuario(), obtenerPuntos()]);
  console.log(`${usuario.nombre} tiene ${puntos} pts`);
}

main();
```
- `expectedOutput`:
```text
Lucía tiene 240 pts
```

**Ejemplo 2: `Promise.allSettled` con narrowing por `status`**
```ts
async function verificarServicio(nombre: string, ok: boolean): Promise<string> {
  if (!ok) throw new Error(`${nombre} caído`);
  return `${nombre} activo`;
}

async function main(): Promise<void> {
  const resultados = await Promise.allSettled([
    verificarServicio("Auth", true),
    verificarServicio("Pagos", false),
    verificarServicio("Cursos", true),
  ]);

  for (const r of resultados) {
    if (r.status === "fulfilled") {
      console.log("OK:", r.value);
    } else {
      const motivo = r.reason instanceof Error ? r.reason.message : "desconocido";
      console.log("ERR:", motivo);
    }
  }
}

main();
```
- `expectedOutput`:
```text
OK: Auth activo
ERR: Pagos caído
OK: Cursos activo
```

##### Ejercicios prácticos

**Ejercicio 1 (`ts-u6-l3-ex1`)**
- **Título**: Desestructurar tupla tipada devuelta por `Promise.all`
- **Dificultad**: Nivel 1/4 — Calentamiento guiado
- **Habilidad evaluada**: Combinar promesas de distintos tipos en `Promise.all` conservando la inferencia de tupla.
- **Enunciado**: Usa `Promise.all` con `[obtenerNombre(), obtenerNivel(), esActivo()]` para desestructurar `[nombre, nivel, activo]` e imprimir la ficha formateada.
- **initialCode**:
```ts
const obtenerNombre = async (): Promise<string> => "Sofía";
const obtenerNivel = async (): Promise<number> => 7;
const esActivo = async (): Promise<boolean> => true;

async function main(): Promise<void> {
  const [nombre, nivel, activo] = await ____;
  console.log(`${nombre.toUpperCase()} | Nv.${nivel} | activo=${activo}`);
}

main();
```
- **expectedOutput**:
```text
SOFÍA | Nv.7 | activo=true
```
- **Validación**:
  - `mustContain`: ["Promise.all([obtenerNombre(), obtenerNivel(), esActivo()])"]
  - `mustNotContain`: [": any"]
  - `hiddenValidation`: Verifica que `nombre` se infiera como `string`, `nivel` como `number` y `activo` como `boolean`.
- **Pista**: Escribe `Promise.all([obtenerNombre(), obtenerNivel(), esActivo()])`.

**Ejercicio 2 (`ts-u6-l3-ex2`)**
- **Título**: Recolectar éxitos y fallos con `Promise.allSettled`
- **Dificultad**: Nivel 2/4 — Aplicación directa
- **Habilidad evaluada**: Estrechar `PromiseSettledResult<number>` mediante `status === "fulfilled"` para contar éxitos y sumar valores válidos.
- **Enunciado**: Completa `resumirLote` usando `Promise.allSettled` sobre un arreglo de promesas numéricas para devolver `"exitos=X suma=Y fallos=Z"`.
- **initialCode**:
```ts
async function resumirLote(tareas: readonly Promise<number>[]): Promise<string> {
  const resultados = await Promise.allSettled(tareas);
  let exitos = 0;
  let fallos = 0;
  let suma = 0;

  for (const r of resultados) {
    if (____) {
      exitos += 1;
      suma += r.value;
    } else {
      fallos += 1;
    }
  }

  return `exitos=${exitos} suma=${suma} fallos=${fallos}`;
}

async function main(): Promise<void> {
  const salida = await resumirLote([
    Promise.resolve(10),
    Promise.reject(new Error("fallo")),
    Promise.resolve(25),
  ]);
  console.log(salida);
}

main();
```
- **expectedOutput**:
```text
exitos=2 suma=35 fallos=1
```
- **Validación**:
  - `mustContain`: ["Promise.allSettled", "r.status === \"fulfilled\""]
  - `mustNotContain`: [": any"]
  - `hiddenValidation`: Con arreglo vacío `[]`, debe retornar `"exitos=0 suma=0 fallos=0"`.
- **Pista**: La condición es `r.status === "fulfilled"`.

**Ejercicio 3 (`ts-u6-l3-ex3`)**
- **Título**: Corregir fallo total por usar `Promise.all` cuando se requiere tolerancia a fallos
- **Dificultad**: Nivel 3/4 — Variación, caso límite o depuración
- **Habilidad evaluada**: Sustituir `Promise.all` por `Promise.allSettled` cuando una tarea puede fallar pero las demás deben aprovecharse.
- **Enunciado**: La función `cargarFuentes` usa `Promise.all`, por lo que un único rechazo cancela todas las fuentes y entra al `catch` devolviendo `[]`. Cámbiala a `Promise.allSettled` para devolver los nombres de las fuentes que sí respondieron con éxito.
- **initialCode**:
```ts
async function cargarFuentes(tareas: readonly Promise<string>[]): Promise<string[]> {
  try {
    return await Promise.all(tareas);
  } catch (_err: unknown) {
    return [];
  }
}

async function main(): Promise<void> {
  const activas = await cargarFuentes([
    Promise.resolve("cache"),
    Promise.reject(new Error("db offline")),
    Promise.resolve("cdn"),
  ]);
  console.log(activas.join(","));
}

main();
```
- **expectedOutput**:
```text
cache,cdn
```
- **Validación**:
  - `mustContain`: ["Promise.allSettled", "\"fulfilled\""]
  - `mustNotContain`: ["Promise.all(", ": any"]
  - `hiddenValidation`: Si todas fallan, debe devolver `[]`.
- **Pista**: Llama `await Promise.allSettled(tareas)` y filtra/mapea los elementos con `r.status === "fulfilled"` extrayendo `r.value`.

**Ejercicio 4 (`ts-u6-l3-ex4`)**
- **Título**: Agregador genérico concurrente con reporte de errores tipado
- **Dificultad**: Nivel 4/4 — Mini-integrador accesible
- **Habilidad evaluada**: Combinar una función genérica `<T>`, `Promise.allSettled`, narrowing por `status` y extracción segura de `reason: unknown`.
- **Enunciado**: Completa `ejecutarConReporte<T>` para devolver `{ exitosos: T[]; errores: string[] }` a partir de un arreglo de funciones `() => Promise<T>`, convirtiendo cada `reason` rechazado de forma segura.
- **initialCode**:
```ts
interface ReporteLote<T> {
  exitosos: T[];
  errores: string[];
}

async function ejecutarConReporte<T>(
  operaciones: readonly (() => Promise<T>)[],
): Promise<ReporteLote<T>> {
  const resultados = await Promise.allSettled(operaciones.map((op) => op()));
  const exitosos: T[] = [];
  const errores: string[] = [];

  for (const r of resultados) {
    if (r.status === "fulfilled") {
      ____
    } else {
      ____
    }
  }

  return { exitosos, errores };
}

async function main(): Promise<void> {
  const rep = await ejecutarConReporte<number>([
    async () => 100,
    async () => { throw new Error("Sin cuota"); },
    async () => 200,
  ]);
  console.log("OK:", rep.exitosos.join(","), "| ERR:", rep.errores.join(","));
}

main();
```
- **expectedOutput**:
```text
OK: 100,200 | ERR: Sin cuota
```
- **Validación**:
  - `mustContain`: ["Promise.allSettled", "r.status === \"fulfilled\"", "r.reason instanceof Error"]
  - `mustNotContain`: [": any"]
  - `hiddenValidation`: Evalúa cuando se rechaza con una cadena literal `"timeout"` verificando que registre el motivo sin perder seguridad de tipos.
- **Pista**: En `fulfilled` haz `exitosos.push(r.value);`; en `else` usa `errores.push(r.reason instanceof Error ? r.reason.message : String(r.reason));`.

---

#### Lección U6-L04: Sistema de archivos tipado con `node:fs` y `fs/promises`

- **Código**: `U6-L04`
- **Título**: Sistema de archivos tipado con `node:fs` y `fs/promises`
- **previousTitles**: `[]`
- **Duración estimada**: `16 min`
- **xpReward**: `40`
- **Prerequisito**: `U6-L03` completada

##### Objetivo pedagógico
Leer y escribir archivos de texto, JSON y binarios en Node.js usando `node:fs` (`readFileSync`, `writeFileSync` y `fs.promises`), diferenciando las sobrecargas que devuelven `Buffer` frente a `string` y gestionando errores de E/S en `catch (err: unknown)`.

##### Contexto práctico
Scripts de configuración, generadores de reportes locales y herramientas CLI leen y persisten archivos en disco dentro de su directorio de trabajo. En el sandbox de CodeNexus (`worker.py`), cada ejecución corre dentro de un `TemporaryDirectory` aislado (`workspace`), por lo que operar con rutas relativas simples (`"registro.json"`) permite practicar E/S real de forma segura y determinista. *(Nota de infraestructura: compilar `node:fs` bajo `tsc --strict` en el contenedor de `worker.py` requiere disponer de `@types/node` en la imagen del sandbox durante la fase de implementación).*

##### Teoría detallada
1. **Importación compatible con `--module commonjs`**:
   En Node.js 20 con salida CommonJS, importa el módulo estándar mediante espacio de nombres:
   ```ts
   import * as fs from "node:fs";
   ```
   TypeScript emite `const fs = require("node:fs");` y utiliza las definiciones de `@types/node` para verificar firmas, opciones y tipos de retorno.

2. **Sobrecargas tipadas: `Buffer` vs `string`**:
   Tanto `fs.readFileSync` como `fs.promises.readFile` declaran sobrecargas según si especificas la codificación:
   - `fs.readFileSync("archivo.bin")` -> devuelve **`Buffer`** (bytes crudos, útil para `.byteLength` o datos binarios).
   - `fs.readFileSync("archivo.txt", "utf8")` -> devuelve **`string`** decodificado en UTF-8.

3. **Lectura y escritura asíncrona con `fs.promises` y manejo de `catch (err: unknown)`**:
   En flujos asíncronos, usa `await fs.promises.writeFile(ruta, contenido, "utf8")` y `await fs.promises.readFile(ruta, "utf8")` dentro de `async function main(): Promise<void>`, limpiando los archivos temporales al terminar (`unlinkSync` / `fs.promises.unlink`). Cuando un archivo no existe, Node lanza un error con propiedad `code: "ENOENT"`; bajo `useUnknownInCatchVariables`, debes estrechar `err: unknown` comprobando que sea objeto no nulo con `"code" in err` antes de comparar `code === "ENOENT"`.

##### Comparación y errores comunes
- **Rutas relativas en `workspace` vs rutas absolutas**: Usa siempre rutas relativas sencillas (`"datos.json"`, `"salida.txt"`) dentro del `TemporaryDirectory` del sandbox; evita rutas absolutas del sistema o recorridos `../`.
- **Error típico — Esperar `string` al omitir `"utf8"`**: `const txt: string = fs.readFileSync("a.txt");` falla al compilar porque sin codificación el retorno es `Buffer`. Añade `"utf8"` como segundo argumento cuando necesites texto.
- **Error típico — Leer `err.code` directo sobre `unknown`**: En `--strict`, `catch (err)` tipa `err` como `unknown`; acceder directamente a `err.code` produce error de compilación hasta que estreches con un predicado de tipo o comprobación `"code" in err`.

##### Visualización interactiva (`ConceptVisualizer`)
1. **Paso 1 — `import * as fs from "node:fs"`**: Vincula las firmas de `@types/node` en compilación y emite `require("node:fs")` en CommonJS.
2. **Paso 2 — Sobrecarga según codificación**: `readFileSync(ruta)` entrega `Buffer`; `readFileSync(ruta, "utf8")` entrega `string`.
3. **Paso 3 — Persistencia asíncrona en `workspace`**: `await fs.promises.writeFile(...)` escribe en el directorio temporal aislado antes de `await fs.promises.readFile(...)`.
4. **Paso 4 — Error `ENOENT` tipado**: El bloque `catch (err: unknown)` valida `"code" in err` sin recurrir a `any` para distinguir archivos ausentes.

##### Ejemplos ejecutables (`RunnableExample`)

**Ejemplo 1: Sobrecargas `Buffer` vs `string` con `fs.writeFileSync` y `fs.readFileSync`**
```ts
import * as fs from "node:fs";

const ruta = "nota_u6.txt";
fs.writeFileSync(ruta, "Hola FS", "utf8");

const binario: Buffer = fs.readFileSync(ruta);
const texto: string = fs.readFileSync(ruta, "utf8");

console.log(`bytes=${binario.byteLength} texto=${texto}`);
fs.unlinkSync(ruta);
```
- `expectedOutput`:
```text
bytes=7 texto=Hola FS
```

**Ejemplo 2: Lectura JSON tipada con `fs.promises` y captura de `ENOENT`**
```ts
import * as fs from "node:fs";

interface Registro {
  modulo: string;
  activo: boolean;
}

function esRegistro(val: unknown): val is Registro {
  if (typeof val !== "object" || val === null) return false;
  const r = val as Record<string, unknown>;
  return typeof r["modulo"] === "string" && typeof r["activo"] === "boolean";
}

async function main(): Promise<void> {
  const archivo = "registro_u6.json";
  await fs.promises.writeFile(archivo, JSON.stringify({ modulo: "fs", activo: true }), "utf8");
  const crudo = await fs.promises.readFile(archivo, "utf8");
  const parsed: unknown = JSON.parse(crudo);
  if (esRegistro(parsed)) {
    console.log(`OK:${parsed.modulo}:${parsed.activo}`);
  }
  await fs.promises.unlink(archivo);

  try {
    await fs.promises.readFile("ausente_u6.json", "utf8");
  } catch (err: unknown) {
    const esNoEncontrado =
      typeof err === "object" && err !== null && "code" in err && (err as { code?: unknown }).code === "ENOENT";
    console.log(esNoEncontrado ? "ENOENT_CAPTURADO" : "OTRO_ERROR");
  }
}

main();
```
- `expectedOutput`:
```text
OK:fs:true
ENOENT_CAPTURADO
```

##### Ejercicios prácticos

**Ejercicio 1 (`ts-u6-l4-ex1`)**
- **Título**: Escribir y leer un archivo de texto UTF-8 con `node:fs`
- **Dificultad**: Nivel 1/4 — Calentamiento guiado
- **Habilidad evaluada**: Importar `node:fs` y usar `writeFileSync` y `readFileSync` con codificación `"utf8"`.
- **Enunciado**: Completa la llamada a `fs.readFileSync` con la ruta relativa y la codificación `"utf8"` para recuperar el texto como `string`, imprimirlo y eliminar el archivo temporal.
- **initialCode**:
```ts
import * as fs from "node:fs";

const ruta = "saludo_ex1.txt";
fs.writeFileSync(ruta, "TypeScript en disco", "utf8");
const contenido: string = ____;
console.log(contenido);
fs.unlinkSync(ruta);
```
- **expectedOutput**:
```text
TypeScript en disco
```
- **Validación**:
  - `mustContain`: ["import * as fs from \"node:fs\"", "fs.readFileSync(ruta, \"utf8\")"]
  - `mustNotContain`: [".toString()", ": any"]
  - `hiddenValidation`: Verifica que `contenido` tenga tipo `string` directamente desde la sobrecarga `"utf8"`.
- **Pista**: Usa `fs.readFileSync(ruta, "utf8")`.

**Ejercicio 2 (`ts-u6-l4-ex2`)**
- **Título**: Comparar longitud de caracteres (`string`) frente a `Buffer` (`byteLength`)
- **Dificultad**: Nivel 2/4 — Aplicación directa
- **Habilidad evaluada**: Combinar las dos sobrecargas de `fs.readFileSync` para distinguir bytes UTF-8 de caracteres de texto.
- **Enunciado**: Lee `"bytes_ex2.txt"` primero sin codificación para obtener un `Buffer` y luego con `"utf8"` para obtener `string`, e imprime `"caracteres=4 bytes=5"` para la palabra `"Café"`.
- **initialCode**:
```ts
import * as fs from "node:fs";

const archivo = "bytes_ex2.txt";
fs.writeFileSync(archivo, "Café", "utf8");
const buf: Buffer = ____;
const txt: string = ____;
console.log(`caracteres=${txt.length} bytes=${buf.byteLength}`);
fs.unlinkSync(archivo);
```
- **expectedOutput**:
```text
caracteres=4 bytes=5
```
- **Validación**:
  - `mustContain`: ["fs.readFileSync(archivo)", "fs.readFileSync(archivo, \"utf8\")", "buf.byteLength"]
  - `mustNotContain`: [": any"]
  - `hiddenValidation`: Comprueba que `buf` tenga tipo `Buffer` y `txt` tenga tipo `string`.
- **Pista**: Para `buf` llama `fs.readFileSync(archivo)` sin segundo argumento; para `txt` pasa `"utf8"`.

**Ejercicio 3 (`ts-u6-l4-ex3`)**
- **Título**: Depurar lectura de `err.code` en `catch (err: unknown)` sobre `fs.promises`
- **Dificultad**: Nivel 3/4 — Variación, caso límite o depuración
- **Habilidad evaluada**: Crear un predicado de tipo seguro para inspeccionar `code` en errores de `node:fs` sin usar `any`.
- **Enunciado**: El bloque `catch (err: unknown)` falla en `--strict` porque lee `err.code` directamente sobre `unknown`. Implementa el predicado `esErrorErrno(err: unknown): err is { code: string }` y úsalo para devolver `"ARCHIVO_NO_ENCONTRADO"` ante `ENOENT`.
- **initialCode**:
```ts
import * as fs from "node:fs";

function esErrorErrno(err: unknown): err is { code: string } {
  return ____;
}

async function leerSeguro(ruta: string): Promise<string> {
  try {
    return await fs.promises.readFile(ruta, "utf8");
  } catch (err: unknown) {
    if (esErrorErrno(err) && err.code === "ENOENT") {
      return "ARCHIVO_NO_ENCONTRADO";
    }
    return "ERROR_LECTURA";
  }
}

async function main(): Promise<void> {
  console.log(await leerSeguro("inexistente_ex3.txt"));
}

main();
```
- **expectedOutput**:
```text
ARCHIVO_NO_ENCONTRADO
```
- **Validación**:
  - `mustContain`: ["typeof err === \"object\"", "err !== null", "\"code\" in err"]
  - `mustNotContain`: [": any", "err as any"]
  - `hiddenValidation`: Verifica que `esErrorErrno(null)` y `esErrorErrno("ENOENT")` devuelvan `false`.
- **Pista**: Comprueba `typeof err === "object" && err !== null && "code" in err && typeof (err as { code: unknown }).code === "string"`.

**Ejercicio 4 (`ts-u6-l4-ex4`)**
- **Título**: Persistencia y validación JSON asíncrona con `fs.promises`
- **Dificultad**: Nivel 4/4 — Mini-integrador accesible
- **Habilidad evaluada**: Integrar `fs.promises.writeFile`, `fs.promises.readFile`, `JSON.parse` como `unknown` y un predicado de tipo `esConfigLocal`.
- **Enunciado**: Completa `guardarYLeerConfig` para escribir `cfg` serializado en `ruta`, leerlo como `"utf8"`, parsearlo como `unknown`, validarlo con `esConfigLocal` y eliminar el archivo temporal antes de retornar el objeto tipado.
- **initialCode**:
```ts
import * as fs from "node:fs";

interface ConfigLocal {
  tema: string;
  puerto: number;
}

function esConfigLocal(val: unknown): val is ConfigLocal {
  if (typeof val !== "object" || val === null) return false;
  const o = val as Record<string, unknown>;
  return typeof o["tema"] === "string" && typeof o["puerto"] === "number";
}

async function guardarYLeerConfig(ruta: string, cfg: ConfigLocal): Promise<ConfigLocal> {
  await fs.promises.writeFile(ruta, JSON.stringify(cfg), "utf8");
  const raw = await ____;
  const parsed: unknown = JSON.parse(raw);
  if (____) {
    throw new Error("Configuración inválida");
  }
  await fs.promises.unlink(ruta);
  return parsed;
}

async function main(): Promise<void> {
  const res = await guardarYLeerConfig("cfg_ex4.json", { tema: "oscuro", puerto: 4000 });
  console.log(`${res.tema}:${res.puerto}`);
}

main();
```
- **expectedOutput**:
```text
oscuro:4000
```
- **Validación**:
  - `mustContain`: ["fs.promises.readFile(ruta, \"utf8\")", "!esConfigLocal(parsed)", "fs.promises.unlink"]
  - `mustNotContain`: ["as ConfigLocal", ": any"]
  - `hiddenValidation`: Comprueba que si el JSON leído tuviera `puerto: "4000"`, `guardarYLeerConfig` lance `"Configuración inválida"`.
- **Pista**: Usa `fs.promises.readFile(ruta, "utf8")` y la condición `!esConfigLocal(parsed)`.

---

#### Examen de la Unidad 6: Validación de Asincronía y Contratos Externos

- **Título**: `Examen · Asincronía y contratos externos`
- **Descripción**: Demuestra tu dominio sobre `Promise<T>`, `async/await`, `Awaited<T>`, manejo seguro de `catch (err: unknown)`, validación de datos externos, concurrencia con `Promise.all` / `Promise.allSettled` y E/S tipada con `node:fs`.
- **passingScore**: `70`
- **xpReward**: `100`
- **Prerequisito**: `U6-L04` completada
- **Desbloqueo**: Al aprobar este examen se desbloquea `U7-L01`.

##### Parte 1 — Teoría (7 preguntas únicas)

1. **`ts-u6-q1`** — *Tema: Retorno de funciones `async`*
   - **Enunciado**: Si declaras `async function obtener(): Promise<number> { return 7; }`, ¿qué tipo tiene `const x = obtener();` sin `await`?
   - **Opciones**:
     - `A`: `number`
     - `B`: `number | undefined`
     - `C`: `Promise<number>`
     - `D`: `Awaited<number>`
   - **Respuesta correcta**: `C`
   - **Explicación**: Sin `await`, invocar una función `async` entrega directamente la promesa `Promise<number>`.

2. **`ts-u6-q2`** — *Tema: Utilidad `Awaited<T>`*
   - **Enunciado**: ¿Qué tipo produce `type R = Awaited<Promise<Promise<string>>>;`?
   - **Opciones**:
     - `A`: `Promise<string>`
     - `B`: `string`
     - `C`: `unknown`
     - `D`: `never`
   - **Respuesta correcta**: `B`
   - **Explicación**: `Awaited<T>` desenvuelve recursivamente todas las capas de `Promise` hasta obtener el tipo resuelto final (`string`).

3. **`ts-u6-q3`** — *Tema: `catch (err: unknown)` en `--strict`*
   - **Enunciado**: ¿Por qué TypeScript asigna por defecto el tipo `unknown` (en vez de `Error`) a la variable `err` de un bloque `catch (err)`?
   - **Opciones**:
     - `A`: Porque JavaScript permite lanzar cualquier valor con `throw` (cadenas, números, `null`), no solo instancias de `Error`.
     - `B`: Porque la clase `Error` no existe en ES2022.
     - `C`: Porque `catch` convierte todos los errores a JSON automáticamente.
     - `D`: Para impedir que se use `try/catch` en funciones `async`.
   - **Respuesta correcta**: `A`
   - **Explicación**: Al no poder garantizarse que todo valor lanzado herede de `Error`, `unknown` obliga a comprobar `err instanceof Error` antes de leer `.message`.

4. **`ts-u6-q4`** — *Tema: Validación de fronteras externas*
   - **Enunciado**: ¿Cuál es la práctica más segura al consumir un texto JSON externo que debe cumplir la interfaz `Pedido`?
   - **Opciones**:
     - `A`: Hacer `JSON.parse(texto) as Pedido` sin comprobaciones adicionales.
     - `B`: Tipar la variable como `any` para evitar errores de compilación.
     - `C`: Desactivar `strictNullChecks` en el archivo de red.
     - `D`: Recibir el resultado de `JSON.parse(texto)` como `unknown` y validarlo con una guarda de tipo en ejecución antes de tratarlo como `Pedido`.
   - **Respuesta correcta**: `D`
   - **Explicación**: Las aserciones `as` no verifican datos en tiempo de ejecución; solo una guarda sobre `unknown` protege la frontera externa.

5. **`ts-u6-q5`** — *Tema: `Promise.all` vs `Promise.allSettled`*
   - **Enunciado**: ¿Qué propiedad distingue a `Promise.allSettled` de `Promise.all`?
   - **Opciones**:
     - `A`: `Promise.allSettled` ejecuta las promesas una por una de forma síncrona.
     - `B`: `Promise.allSettled` siempre espera a que todas finalicen y devuelve objetos con `status: "fulfilled" | "rejected"` en lugar de fallar ante el primer rechazo.
     - `C`: `Promise.allSettled` descarta las promesas que fallan sin informarlas.
     - `D`: `Promise.allSettled` solo acepta promesas del mismo tipo primitivo.
   - **Respuesta correcta**: `B`
   - **Explicación**: `Promise.allSettled` nunca se rechaza por fallos individuales y entrega una unión discriminada por `status` para cada promesa.

6. **`ts-u6-q6`** — *Tema: Sobrecargas de `fs.readFileSync` (`Buffer` vs `string`)*
   - **Enunciado**: ¿Qué tipo devuelve `fs.readFileSync("datos.bin")` cuando omites el segundo parámetro de codificación?
   - **Opciones**:
     - `A`: `string`
     - `B`: `unknown`
     - `C`: `Buffer`
     - `D`: `Promise<string>`
   - **Respuesta correcta**: `C`
   - **Explicación**: Sin especificar codificación como `"utf8"`, las funciones de lectura de `node:fs` devuelven los bytes crudos en un `Buffer`.

7. **`ts-u6-q7`** — *Tema: Uso seguro de `fs.promises` y errores `ENOENT`*
   - **Enunciado**: Al usar `await fs.promises.readFile("no-existe.txt", "utf8")` dentro de `try/catch`, ¿cómo debes inspeccionar el código de error bajo `--strict`?
   - **Opciones**:
     - `A`: Leyendo `err.code` directamente porque `catch` infiere `NodeJS.ErrnoException`.
     - `B`: Usando `err as any` para saltar la verificación.
     - `C`: Desactivando `useUnknownInCatchVariables` en el archivo.
     - `D`: Tratando `err` como `unknown` y verificando que sea objeto no nulo con la propiedad `"code"` antes de comparar `"ENOENT"`.
   - **Respuesta correcta**: `D`
   - **Explicación**: Bajo `useUnknownInCatchVariables`, `err` es `unknown` y debe estrecharse de forma segura antes de consultar propiedades como `code`.

##### Parte 2 — Práctica integradora (4 retos únicos)

**Reto 1 (`ts-u6-p1`)**
- **Título**: Cargador paralelo heterogéneo con `Promise.all` y `Awaited`
- **Enunciado**: Completa `cargarPanel` para esperar en paralelo `obtenerTitulo()` (`Promise<string>`) y `obtenerMetricas()` (`Promise<{ activos: number }>`) usando `Promise.all`, y anota `PanelData` usando `Awaited<ReturnType<typeof cargarPanel>>`.
- **initialCode**:
```ts
const obtenerTitulo = async (): Promise<string> => "Panel Central";
const obtenerMetricas = async (): Promise<{ activos: number }> => ({ activos: 14 });

async function cargarPanel() {
  const [titulo, metricas] = await ____;
  return { titulo, activos: metricas.activos };
}

type PanelData = ____;

async function main(): Promise<void> {
  const panel: PanelData = await cargarPanel();
  console.log(`${panel.titulo}: ${panel.activos} activos`);
}

main();
```
- **expectedOutput**:
```text
Panel Central: 14 activos
```
- **Validación**:
  - `mustContain`: ["Promise.all([obtenerTitulo(), obtenerMetricas()])", "Awaited<ReturnType<typeof cargarPanel>>"]
  - `mustNotContain`: [": any"]
  - `hiddenValidation`: Comprueba que `PanelData` tenga las propiedades `titulo: string` y `activos: number`.
- **Pista**: Pasa `[obtenerTitulo(), obtenerMetricas()]` a `Promise.all` y usa `Awaited<ReturnType<typeof cargarPanel>>`.

**Reto 2 (`ts-u6-p2`)**
- **Título**: Decodificador seguro de mensaje externo con `unknown` y `catch`
- **Enunciado**: Implementa `decodificarEvento(json: string)` para parsear JSON como `unknown`, validar con `esEvento` que tenga `id: number` y `tipo: "login" | "logout"`, y retornar `"OK:<id>:<tipo>"` o `"ERR:<motivo>"` capturando excepciones de JSON malformado.
- **initialCode**:
```ts
interface Evento {
  id: number;
  tipo: "login" | "logout";
}

function esEvento(val: unknown): val is Evento {
  if (typeof val !== "object" || val === null) return false;
  const e = val as Record<string, unknown>;
  return ____;
}

async function decodificarEvento(json: string): Promise<string> {
  try {
    const dato: unknown = JSON.parse(json);
    if (!esEvento(dato)) {
      return "ERR:Contrato inválido";
    }
    return `OK:${dato.id}:${dato.tipo}`;
  } catch (err: unknown) {
    return `ERR:${err instanceof Error ? "JSON inválido" : "Desconocido"}`;
  }
}

async function main(): Promise<void> {
  console.log(await decodificarEvento('{"id":4,"tipo":"login"}'));
  console.log(await decodificarEvento('{"id":4,"tipo":"otro"}'));
  console.log(await decodificarEvento("{mal"));
}

main();
```
- **expectedOutput**:
```text
OK:4:login
ERR:Contrato inválido
ERR:JSON inválido
```
- **Validación**:
  - `mustContain`: ["typeof e.id === \"number\"", "e.tipo === \"login\" || e.tipo === \"logout\"", "err: unknown"]
  - `mustNotContain`: [": any"]
  - `hiddenValidation`: Evalúa `'{"id":9,"tipo":"logout"}'` esperando `"OK:9:logout"`.
- **Pista**: Valida `typeof e.id === "number" && (e.tipo === "login" || e.tipo === "logout")`.

**Reto 3 (`ts-u6-p3`)**
- **Título**: Verificador concurrente tolerante a fallos con `Promise.allSettled`
- **Enunciado**: Completa `auditarNodos` recibiendo un arreglo de `[nombre, promesa]` para ejecutar `Promise.allSettled` sobre sus promesas y devolver una línea por nodo: `"<nombre>:OK(<valor>)"` si se cumplió o `"<nombre>:FALLO(<motivo>)"` si se rechazó.
- **initialCode**:
```ts
type TareaNodo = readonly [string, Promise<number>];

async function auditarNodos(nodos: readonly TareaNodo[]): Promise<string[]> {
  const respuestas = await Promise.allSettled(nodos.map(([, p]) => p));
  return respuestas.map((res, i) => {
    const nombre = nodos[i][0];
    if (____) {
      return `${nombre}:OK(${res.value})`;
    }
    const motivo = ____;
    return `${nombre}:FALLO(${motivo})`;
  });
}

async function main(): Promise<void> {
  const informe = await auditarNodos([
    ["N1", Promise.resolve(12)],
    ["N2", Promise.reject(new Error("sin respuesta"))],
  ]);
  console.log(informe.join(" | "));
}

main();
```
- **expectedOutput**:
```text
N1:OK(12) | N2:FALLO(sin respuesta)
```
- **Validación**:
  - `mustContain`: ["res.status === \"fulfilled\"", "res.reason instanceof Error"]
  - `mustNotContain`: [": any"]
  - `hiddenValidation`: Si se rechaza con cadena `"offline"`, `motivo` debe resolverse limpiamente sin lanzar error.
- **Pista**: Usa `res.status === "fulfilled"` y `res.reason instanceof Error ? res.reason.message : String(res.reason)`.

**Reto 4 (`ts-u6-p4`)**
- **Título**: Escritor y lector resiliente de bitácoras con `node:fs` (`fs.promises`)
- **Enunciado**: Completa `escribirYContarLineas` para persistir `lineas.join("\n")` en `ruta` con `fs.promises.writeFile`, leer el archivo con `"utf8"`, eliminarlo con `fs.promises.unlink` y devolver la cantidad de líneas; completa también `leerOpcional` devolviendo `"SIN_DATOS"` cuando `err` tenga `code === "ENOENT"`.
- **initialCode**:
```ts
import * as fs from "node:fs";

async function escribirYContarLineas(ruta: string, lineas: readonly string[]): Promise<number> {
  await fs.promises.writeFile(ruta, lineas.join("\n"), "utf8");
  const contenido = await ____;
  await fs.promises.unlink(ruta);
  return contenido.length === 0 ? 0 : contenido.split("\n").length;
}

async function leerOpcional(ruta: string): Promise<string> {
  try {
    return await fs.promises.readFile(ruta, "utf8");
  } catch (err: unknown) {
    const code = ____;
    return code === "ENOENT" ? "SIN_DATOS" : "ERROR";
  }
}

async function main(): Promise<void> {
  const total = await escribirYContarLineas("bitacora_p4.log", ["INFO:a", "WARN:b", "OK:c"]);
  const faltante = await leerOpcional("no_existe_p4.log");
  console.log(`lineas=${total} estado=${faltante}`);
}

main();
```
- **expectedOutput**:
```text
lineas=3 estado=SIN_DATOS
```
- **Validación**:
  - `mustContain`: ["fs.promises.readFile(ruta, \"utf8\")", "err: unknown", "\"code\" in err"]
  - `mustNotContain`: [": any"]
  - `hiddenValidation`: Prueba `escribirYContarLineas("vacio.log", [])` esperando `0` y comprueba que el archivo temporal quede eliminado.
- **Pista**: Usa `fs.promises.readFile(ruta, "utf8")` y `typeof err === "object" && err !== null && "code" in err ? (err as { code?: unknown }).code : undefined`.

---

### Unidad 7: Programación a nivel de tipos (`tipos-avanzados-ts`)

#### Lección U7-L01: Utility Types esenciales (`Partial`, `Required`, `Readonly`, `Pick`, `Omit`, `NonNullable`, `ReturnType`, `Parameters`)

- **Código**: `U7-L01`
- **Título**: Utility Types esenciales (`Partial`, `Required`, `Readonly`, `Pick`, `Omit`, `NonNullable`, `ReturnType`, `Parameters`)
- **previousTitles**: `["Actualizar datos con un tipo de utilidad", "Mutadores de Datos: Tipos de Utilidad"]`
- **Duración estimada**: `16 min`
- **xpReward**: `35`
- **Prerequisito**: `Examen de la Unidad 6` aprobado

##### Objetivo pedagógico
Derivar nuevos contratos sin duplicar interfaces utilizando los tipos utilitarios estándar de TypeScript para transformar opcionalidad, inmutabilidad, subconjuntos de propiedades, nulidad y firmas de funciones.

##### Contexto práctico
En un CRUD completo, la entidad `Usuario` almacenada en base de datos, el formulario de creación (sin `id`), la actualización parcial (`PATCH`) y la vista pública (sin `passwordHash`) comparten los mismos campos base. Escribir cuatro interfaces manuales genera desincronización; los Utility Types mantienen una única fuente de verdad.

##### Teoría detallada
TypeScript incluye transformadores de tipos integrados que operan exclusivamente en compilación:

1. **Modificadores de propiedades**:
   - `Partial<T>`: convierte todas las propiedades de `T` en opcionales (`?`). Ideal para actualizaciones parciales.
   - `Required<T>`: vuelve obligatorias todas las propiedades de `T` (quita `?`).
   - `Readonly<T>`: marca todas las propiedades de nivel superior de `T` como `readonly`.

2. **Selección y exclusión de campos**:
   - `Pick<T, K>`: conserva únicamente las claves `K` de `T` (`Pick<Usuario, "id" | "nombre">`).
   - `Omit<T, K>`: elimina las claves `K` de `T` (`Omit<Usuario, "passwordHash">`).

3. **Uniones y firmas de funciones**:
   - `NonNullable<T>`: elimina `null` y `undefined` de una unión `T`.
   - `ReturnType<typeof fn>`: extrae el tipo que devuelve la función `fn`.
   - `Parameters<typeof fn>`: extrae los tipos de los parámetros de `fn` como una tupla.

##### Comparación y errores comunes
- **`Pick<T, K>` vs `Omit<T, K>`**: Usa `Pick` cuando necesites pocos campos concretos de un modelo grande (y quieras evitar exponer campos nuevos agregados después); usa `Omit` cuando necesites casi todo el modelo salvo 1 o 2 campos (como omitir `id` al crear un registro).
- **Error típico — Aplicar `ReturnType<fn>` sobre el valor en vez de `typeof fn`**: `ReturnType` espera un *tipo* de función, por lo que debes pasar `ReturnType<typeof miFuncion>`.
- **Error típico — Creer que `Readonly<T>` es recursivo**: `Readonly<T>` protege únicamente el primer nivel del objeto; las propiedades de objetos anidados siguen siendo mutables salvo que uses un tipo mapeado recursivo.

##### Visualización interactiva (`ConceptVisualizer`)
1. **Paso 1 — Modelo fuente `Usuario`**: `{ id: number; nombre: string; correo?: string; clave: string }`.
2. **Paso 2 — `Omit<Usuario, "id" | "clave">`**: Crea automáticamente el payload de alta `{ nombre: string; correo?: string }`.
3. **Paso 3 — `Partial<Pick<Usuario, "nombre" | "correo">>`**: Genera el contrato de edición parcial donde ambos campos son opcionales.
4. **Paso 4 — `Parameters<typeof crear>` y `ReturnType<typeof crear>`**: Extraen la tupla de entrada y el retorno directamente desde una función existente sin repetir tipos.

##### Ejemplos ejecutables (`RunnableExample`)

**Ejemplo 1: `Omit`, `Partial` y `Readonly` sobre una entidad única**
```ts
interface Articulo {
  id: number;
  titulo: string;
  precio: number;
  activo: boolean;
}

type NuevoArticulo = Omit<Articulo, "id">;
type CambioArticulo = Partial<Pick<Articulo, "titulo" | "precio">>;

function crearArticulo(id: number, entrada: NuevoArticulo): Readonly<Articulo> {
  return { id, ...entrada };
}

function aplicarCambio(art: Readonly<Articulo>, cambio: CambioArticulo): Readonly<Articulo> {
  return { ...art, ...cambio };
}

const base = crearArticulo(1, { titulo: "Guía TS", precio: 20, activo: true });
const editado = aplicarCambio(base, { precio: 25 });
console.log(`#${editado.id} ${editado.titulo}: $${editado.precio}`);
```
- `expectedOutput`:
```text
#1 Guía TS: $25
```

**Ejemplo 2: `NonNullable`, `Parameters` y `ReturnType`**
```ts
function construirEtiqueta(nombre: string, copias: number): string {
  return `${nombre} x${copias}`;
}

type ArgsEtiqueta = Parameters<typeof construirEtiqueta>;
type SalidaEtiqueta = ReturnType<typeof construirEtiqueta>;
type TextoSeguro = NonNullable<string | null | undefined>;

const args: ArgsEtiqueta = ["Manual", 3];
const texto: TextoSeguro = args[0];
const salida: SalidaEtiqueta = construirEtiqueta(texto, args[1]);
console.log(salida);
```
- `expectedOutput`:
```text
Manual x3
```

##### Ejercicios prácticos

**Ejercicio 1 (`ts-u7-l1-ex1`)**
- **Título**: Vista pública y alta con `Omit` y `Pick`
- **Dificultad**: Nivel 1/4 — Calentamiento guiado
- **Habilidad evaluada**: Derivar subtipos seguros de una interfaz base usando `Pick` y `Omit`.
- **Enunciado**: A partir de `Cuenta`, define `ResumenPublico` conservando solo `id` y `alias` con `Pick`, y `NuevaCuenta` excluyendo `id` con `Omit`.
- **initialCode**:
```ts
interface Cuenta {
  id: number;
  alias: string;
  hashClave: string;
}

type ResumenPublico = ____;
type NuevaCuenta = ____;

const alta: NuevaCuenta = { alias: "nora", hashClave: "abc" };
const vista: ResumenPublico = { id: 10, alias: alta.alias };
console.log(`#${vista.id} @${vista.alias}`);
```
- **expectedOutput**:
```text
#10 @nora
```
- **Validación**:
  - `mustContain`: ["Pick<Cuenta, \"id\" | \"alias\">", "Omit<Cuenta, \"id\">"]
  - `mustNotContain`: [": any"]
  - `hiddenValidation`: Verifica que `ResumenPublico` no acepte `hashClave` en un objeto literal.
- **Pista**: Usa `Pick<Cuenta, "id" | "alias">` y `Omit<Cuenta, "id">`.

**Ejercicio 2 (`ts-u7-l1-ex2`)**
- **Título**: Configuración completa con `Required` y actualización con `Partial`
- **Dificultad**: Nivel 2/4 — Aplicación directa
- **Habilidad evaluada**: Combinar `Required<T>` y `Partial<T>` para completar valores por defecto antes de usar la configuración.
- **Enunciado**: Completa `normalizarOpciones` para combinar `porDefecto: Required<Opciones>` con `entrada: Partial<Opciones>` devolviendo un objeto `Required<Opciones>` sin campos `undefined`.
- **initialCode**:
```ts
interface Opciones {
  idioma?: string;
  reintentos?: number;
}

function normalizarOpciones(entrada: ____): ____ {
  const porDefecto: Required<Opciones> = { idioma: "es", reintentos: 3 };
  return { ...porDefecto, ...entrada };
}

const cfg = normalizarOpciones({ reintentos: 5 });
console.log(`${cfg.idioma}:${cfg.reintentos}`);
```
- **expectedOutput**:
```text
es:5
```
- **Validación**:
  - `mustContain`: ["Partial<Opciones>", "Required<Opciones>"]
  - `mustNotContain`: [": any"]
  - `hiddenValidation`: Evalúa `normalizarOpciones({})` esperando `"es:3"`.
- **Pista**: El parámetro es `Partial<Opciones>` y el retorno es `Required<Opciones>`.

**Ejercicio 3 (`ts-u7-l1-ex3`)**
- **Título**: Corregir `ReturnType` y `Parameters` sobre función en lugar de `typeof`
- **Dificultad**: Nivel 3/4 — Variación, caso límite o depuración
- **Habilidad evaluada**: Resolver el error de usar un identificador de valor directamente en `ReturnType`/`Parameters` aplicando `typeof` y limpiar nulidad con `NonNullable`.
- **Enunciado**: El código falla porque pasa `sumarRango` sin `typeof` a `Parameters` y `ReturnType`, además `valor` puede ser `null`. Corrige los tipos utilitarios con `typeof` y usa `NonNullable` en `ValorValido`.
- **initialCode**:
```ts
function sumarRango(inicio: number, fin: number): number {
  return inicio + fin;
}

type Entradas = Parameters<sumarRango>;
type Salida = ReturnType<sumarRango>;
type ValorValido = NonNullable<number | null | undefined>;

const par: Entradas = [4, 6];
const seguro: ValorValido = par[0];
const res: Salida = sumarRango(seguro, par[1]);
console.log(res);
```
- **expectedOutput**:
```text
10
```
- **Validación**:
  - `mustContain`: ["Parameters<typeof sumarRango>", "ReturnType<typeof sumarRango>", "NonNullable<"]
  - `mustNotContain`: [": any"]
  - `hiddenValidation`: Verifica que `ValorValido` no acepte `null` ni `undefined`.
- **Pista**: Añade `typeof` antes de `sumarRango` dentro de `Parameters<...>` y `ReturnType<...>`.

**Ejercicio 4 (`ts-u7-l1-ex4`)**
- **Título**: Envoltorio tipado reutilizando firma externa con `Parameters` y `ReturnType`
- **Dificultad**: Nivel 4/4 — Mini-integrador accesible
- **Habilidad evaluada**: Construir un decorador de registro genérico o especializado que herede exactamente los parámetros y retorno de una función existente sin duplicar su firma.
- **Enunciado**: Completa `ejecutarConLog` para aceptar los argumentos exactos de `calcularDescuento` mediante `Parameters<typeof calcularDescuento>` y devolver `Readonly<{ args: ...; resultado: ReturnType<typeof calcularDescuento> }>`.
- **initialCode**:
```ts
function calcularDescuento(precio: number, tasa: number): number {
  return precio - precio * tasa;
}

type ArgsCalculo = ____;
type ResultadoCalculo = ____;

function ejecutarConLog(...args: ArgsCalculo): Readonly<{ total: ResultadoCalculo }> {
  const total = calcularDescuento(...args);
  return { total };
}

console.log(ejecutarConLog(200, 0.15).total);
```
- **expectedOutput**:
```text
170
```
- **Validación**:
  - `mustContain`: ["Parameters<typeof calcularDescuento>", "ReturnType<typeof calcularDescuento>", "Readonly<"]
  - `mustNotContain`: [": any"]
  - `hiddenValidation`: Comprueba que pasar un argumento `string` a `ejecutarConLog` sea rechazado en compilación.
- **Pista**: Usa `Parameters<typeof calcularDescuento>` y `ReturnType<typeof calcularDescuento>`.

---

#### Lección U7-L02: Mapped Types y modificadores (`[K in keyof T]`, `+readonly`, `-?`, reasignación con `as`)

- **Código**: `U7-L02`
- **Título**: Mapped Types y modificadores (`[K in keyof T]`, `+readonly`, `-?`, `as`)
- **previousTitles**: `["Transformar propiedades con un tipo mapeado", "Transformación de Datos: Tipos Mapeados (Mapped Types)"]`
- **Duración estimada**: `16 min`
- **xpReward**: `40`
- **Prerequisito**: `U7-L01` completada

##### Objetivo pedagógico
Construir tipos transformadores propios recorriendo las claves de un tipo existente (`[K in keyof T]`), añadiendo o quitando modificadores (`+readonly`, `-readonly`, `+?`, `-?`) y renombrando o filtrando claves con la cláusula `as`.

##### Contexto práctico
Los Utility Types estándar (`Partial`, `Required`, `Readonly`) son en realidad Mapped Types de una línea. Cuando necesitas algo propio —como convertir todas las propiedades de un formulario en señales reactivas `{ valor: T[K]; error: string | null }`, volver editable un contrato inmutable o generar getters `getNombre`— los Mapped Types te dan control total.

##### Teoría detallada
Un **tipo mapeado** (*mapped type*) itera sobre una unión de claves `K` para producir un nuevo tipo de objeto:
```ts
type Banderas<T> = {
  [K in keyof T]: boolean;
};
```
Puedes controlar los modificadores de cada propiedad anteponiendo `+` (añadir, implícito si se omite) o `-` (quitar):
- `{ +readonly [K in keyof T]: T[K] }` equivale a `Readonly<T>`.
- `{ -readonly [K in keyof T]: T[K] }` elimina `readonly` volviendo mutables las propiedades.
- `{ [K in keyof T]-?: T[K] }` elimina `?` volviendo obligatorias todas las propiedades (así se implementa `Required<T>`).

Además, desde TypeScript 4.1 puedes **reasignar o filtrar claves** usando `as` dentro de los corchetes:
```ts
type ConPrefijoMeta<T> = {
  [K in keyof T as `meta_${string & K}`]: T[K];
};
```
Y si la expresión después de `as` evalúa a `never` (por ejemplo usando un tipo condicional), esa propiedad se **excluye** del tipo resultante!

##### Comparación y errores comunes
- **`Record<K, V>` vs Mapped Type `[K in keyof T]`**: `Record<K, V>` asigna el *mismo* tipo `V` a todas las claves `K`; un Mapped Type puede consultar `T[K]` para conservar o transformar el tipo original distinto de cada propiedad.
- **Error típico — Usar `` `${K}` `` sin restringir `string & K`**: Porque `keyof T` puede incluir `symbol` (`string | number | symbol`), dentro de un template literal debes intersectar `string & K` (o `Exclude<keyof T, symbol>`) para evitar error de compilación.
- **Error típico — Olvidar el `-` en `-?` o `-readonly`**: Escribir `readonly` o `?` suma el modificador; únicamente `-readonly` y `-?` lo eliminan.

##### Visualización interactiva (`ConceptVisualizer`)
1. **Paso 1 — Entrada `Usuario`**: `{ readonly id: number; nombre?: string }`.
2. **Paso 2 — Bucle a nivel de tipos `[K in keyof Usuario]`**: Recorre `K = "id"` y `K = "nombre"`.
3. **Paso 3 — Modificadores `-readonly` y `-?`**: Elimina la marca inmutable de `id` y la opcionalidad de `nombre`, produciendo `{ id: number; nombre: string }`.
4. **Paso 4 — Reasignación con `as`**: `as \`campo_\${string & K}\`` renombra las llaves a `campo_id` y `campo_nombre` conservando `number` y `string`.

##### Ejemplos ejecutables (`RunnableExample`)

**Ejemplo 1: Estado de validación por campo y `Mutable<T>`**
```ts
type CamposEstado<T> = {
  [K in keyof T]-?: { valor: T[K]; valido: boolean };
};

type Mutable<T> = {
  -readonly [K in keyof T]: T[K];
};

interface Formulario {
  readonly id: number;
  correo?: string;
}

const estado: CamposEstado<Formulario> = {
  id: { valor: 1, valido: true },
  correo: { valor: "ada@nexus.dev", valido: true },
};

const editable: Mutable<Formulario> = { id: 1 };
editable.id = 2;
console.log(estado.correo.valor, editable.id);
```
- `expectedOutput`:
```text
ada@nexus.dev 2
```

**Ejemplo 2: Reasignación de claves con `as` y `Capitalize`**
```ts
type Getters<T> = {
  [K in keyof T as `get${Capitalize<string & K>}`]: () => T[K];
};

interface Config {
  puerto: number;
  host: string;
}

const lectores: Getters<Config> = {
  getPuerto: () => 3000,
  getHost: () => "localhost",
};

console.log(`${lectores.getHost()}:${lectores.getPuerto()}`);
```
- `expectedOutput`:
```text
localhost:3000
```

##### Ejercicios prácticos

**Ejercicio 1 (`ts-u7-l2-ex1`)**
- **Título**: Construir tipo mapeado de permisos booleanos
- **Dificultad**: Nivel 1/4 — Calentamiento guiado
- **Habilidad evaluada**: Recorrer `keyof T` en un tipo mapeado reemplazando el tipo de cada propiedad por `boolean`.
- **Enunciado**: Completa el tipo mapeado `Permisos<T>` para transformar todas las claves de `T` en propiedades `boolean`, y crea `permisosUsuario`.
- **initialCode**:
```ts
type Permisos<T> = {
  ____
};

interface Modulo {
  perfil: string;
  reportes: number;
}

const permisosUsuario: Permisos<Modulo> = {
  perfil: true,
  reportes: false,
};

console.log(permisosUsuario.perfil, permisosUsuario.reportes);
```
- **expectedOutput**:
```text
true false
```
- **Validación**:
  - `mustContain`: ["[K in keyof T]: boolean"]
  - `mustNotContain`: [": any"]
  - `hiddenValidation`: Verifica que omitir `reportes` o asignar un `string` falle en compilación.
- **Pista**: Escribe `[K in keyof T]: boolean;`.

**Ejercicio 2 (`ts-u7-l2-ex2`)**
- **Título**: Eliminar modificadores `readonly` y `?` con `-readonly` y `-?`
- **Dificultad**: Nivel 2/4 — Aplicación directa
- **Habilidad evaluada**: Quitar restricciones de solo lectura y opcionalidad mediante modificadores negativos en un tipo mapeado.
- **Enunciado**: Completa `BorradorEditable<T>` quitando tanto `readonly` como `?` de todas las propiedades de `T` para poder mutar y exigir todos los campos de `PerfilBloqueado`.
- **initialCode**:
```ts
type BorradorEditable<T> = {
  ____ [K in keyof T]____: T[K];
};

interface PerfilBloqueado {
  readonly id: number;
  alias?: string;
}

const borrador: BorradorEditable<PerfilBloqueado> = { id: 1, alias: "temp" };
borrador.id = 2;
borrador.alias = "final";
console.log(borrador.id, borrador.alias);
```
- **expectedOutput**:
```text
2 final
```
- **Validación**:
  - `mustContain`: ["-readonly [K in keyof T]-?: T[K]"]
  - `mustNotContain`: [": any"]
  - `hiddenValidation`: Comprueba que `{ id: 1 }` sin `alias` sea rechazado por `BorradorEditable<PerfilBloqueado>`.
- **Pista**: Antepón `-readonly` antes de `[K in keyof T]` y agrega `-?` justo después del corchete de cierre.

**Ejercicio 3 (`ts-u7-l2-ex3`)**
- **Título**: Corregir error de `symbol` al renombrar claves con `as`
- **Dificultad**: Nivel 3/4 — Variación, caso límite o depuración
- **Habilidad evaluada**: Resolver el error de compilación cuando `K` de `keyof T` incluye `symbol` dentro de un template literal en `as`.
- **Enunciado**: El tipo mapeado `Prefijado<T>` falla porque `K` (`string | number | symbol`) no puede interpolarse directamente en `` `app_${K}` ``. Filtra `K` usando `string & K` en la cláusula `as` para que compile limpio bajo `--strict`.
- **initialCode**:
```ts
type Prefijado<T> = {
  [K in keyof T as `app_${K}`]: T[K];
};

interface Datos {
  version: string;
  puerto: number;
}

const cfg: Prefijado<Datos> = {
  app_version: "2.0",
  app_puerto: 8080,
};

console.log(`${cfg.app_version}:${cfg.app_puerto}`);
```
- **expectedOutput**:
```text
2.0:8080
```
- **Validación**:
  - `mustContain`: ["string & K"]
  - `mustNotContain`: [": any"]
  - `hiddenValidation`: Verifica que el tipo resultante tenga únicamente claves `app_version` y `app_puerto`.
- **Pista**: Cambia `` `app_${K}` `` por `` `app_${string & K}` ``.

**Ejercicio 4 (`ts-u7-l2-ex4`)**
- **Título**: Generador de setters tipados con `as` y `Capitalize`
- **Dificultad**: Nivel 4/4 — Mini-integrador accesible
- **Habilidad evaluada**: Combinar mapeo sobre `keyof T`, reasignación de claves con `Capitalize<string & K>` y firmas de función tipadas por `T[K]`.
- **Enunciado**: Completa `Setters<T>` para transformar cada propiedad `K` de `T` en un método `set<ClaveCapitalizada>: (valor: T[K]) => void` y úsalo para actualizar un objeto `estado`.
- **initialCode**:
```ts
type Setters<T> = {
  [K in keyof T as `set${Capitalize<string & K>}`]: ____;
};

interface EstadoApp {
  tema: "claro" | "oscuro";
  fuentePx: number;
}

const actual: EstadoApp = { tema: "claro", fuentePx: 14 };
const acciones: Setters<EstadoApp> = {
  setTema: (valor) => { actual.tema = valor; },
  setFuentePx: (valor) => { actual.fuentePx = valor; },
};

acciones.setTema("oscuro");
acciones.setFuentePx(16);
console.log(`${actual.tema} (${actual.fuentePx}px)`);
```
- **expectedOutput**:
```text
oscuro (16px)
```
- **Validación**:
  - `mustContain`: ["Capitalize<string & K>", "(valor: T[K]) => void"]
  - `mustNotContain`: [": any"]
  - `hiddenValidation`: Verifica que `acciones.setTema("azul")` sea rechazado por `tsc`.
- **Pista**: El tipo de cada propiedad mapeada es `(valor: T[K]) => void`.

---

#### Lección U7-L03: Conditional Types (`T extends U ? X : Y`), extracción con `infer` y Template Literal Types

- **Código**: `U7-L03`
- **Título**: Conditional Types, extracción con `infer` y Template Literal Types
- **previousTitles**: `[]`
- **Duración estimada**: `17 min`
- **xpReward**: `45`
- **Prerequisito**: `U7-L02` completada

##### Objetivo pedagógico
Escribir lógica condicional a nivel de tipos (`T extends U ? X : Y`), capturar subtipos internos mediante `infer` y componer nombres de eventos o rutas tipados con Template Literal Types y utilidades de cadena (`Capitalize`, `Uppercase`).

##### Contexto práctico
Frameworks de enrutamiento, sistemas de eventos (`onClick`, `onChange`) y librerías de validación generan contratos automáticamente a partir de nombres de propiedades o firmas de funciones. Comprender los tipos condicionales, `infer` y los literales de plantilla permite leer y diseñar APIs sumamente expresivas con autocompletado exacto.

##### Teoría detallada
1. **Conditional Types (`T extends U ? X : Y`)**:
   Funcionan como un operador ternario en el sistema de tipos: si `T` es asignable a `U`, el resultado es `X`; de lo contrario, es `Y`. Cuando `T` es un parámetro genérico puro que recibe una unión (`"a" | 1`), el tipo condicional se **distribuye** sobre cada miembro de la unión por separado (`Exclude` y `Extract` funcionan así).

2. **Extracción con `infer`**:
   Dentro de la condición `extends`, la palabra clave `infer R` declara una variable de tipo temporal para capturar una parte interna de la estructura evaluada:
   ```ts
   type ElementoDe<T> = T extends readonly (infer E)[] ? E : T;
   // ElementoDe<string[]> -> string
   // ElementoDe<number> -> number
   ```

3. **Template Literal Types**:
   Usan comillas invertidas igual que las cadenas de plantilla en JavaScript, pero operando sobre tipos literales:
   ```ts
   type NombreEvento<K extends string> = `on${Capitalize<K>}`;
   type Eventos = NombreEvento<"click" | "enviar">; // "onClick" | "onEnviar"
   ```
   TypeScript incluye también `Uppercase<S>`, `Lowercase<S>` y `Uncapitalize<S>`, y permite combinar Template Literal Types con `infer` para descomponer cadenas tipadas.

##### Comparación y errores comunes
- **Tipo condicional distributivo vs no distributivo**: `type SoloTexto<T> = T extends string ? T : never;` aplicado a `string | number` produce `string` porque distribuye cada miembro. Si quieres evitar la distribución (por ejemplo al comparar la unión completa), envuelve ambos lados en tuplas `[T] extends [U]`.
- **Error típico — Usar `infer` fuera de la cláusula `extends`**: `infer R` solo es válido dentro de la condición `extends ...` de un tipo condicional, nunca en la rama verdadera ni en una interfaz normal.
- **Error típico — Explosión combinatoria de Template Literal Types**: Evita cruzar más de dos o tres uniones muy grandes en un template literal para mantener la compilación veloz.

##### Visualización interactiva (`ConceptVisualizer`)
1. **Paso 1 — Evaluación condicional `T extends Promise<infer U> ? U : T`**: Pregunta al tipo `T` si coincide con el molde `Promise<...>`.
2. **Paso 2 — Captura con `infer U`**: Si `T` es `Promise<number>`, `U` captura `number` y lo devuelve en la rama verdadera.
3. **Paso 3 — Ramificación negativa**: Si `T` es `boolean`, no cumple el molde y devuelve el propio `boolean`.
4. **Paso 4 — Plantilla literal `\`on\${Capitalize<K>}\``**: Distribuye sobre `"abrir" | "cerrar"` produciendo `"onAbrir" | "onCerrar"`.

##### Ejemplos ejecutables (`RunnableExample`)

**Ejemplo 1: Desempaquetar arreglos y promesas con `infer`**
```ts
type Desempaquetar<T> =
  T extends readonly (infer Item)[]
    ? Item
    : T extends Promise<infer Res>
      ? Res
      : T;

const a: Desempaquetar<number[]> = 42;
const b: Desempaquetar<Promise<string>> = "Resuelto";
const c: Desempaquetar<boolean> = true;

console.log(a, b, c);
```
- `expectedOutput`:
```text
42 Resuelto true
```

**Ejemplo 2: Template Literal Types para eventos tipados**
```ts
type Accion = "guardar" | "eliminar";
type NombreHandler<K extends string> = `on${Capitalize<K>}`;
type Eventos = Record<NombreHandler<Accion>, (id: number) => string>;

const handlers: Eventos = {
  onGuardar: (id) => `Guardando #${id}`,
  onEliminar: (id) => `Eliminando #${id}`,
};

console.log(handlers.onGuardar(5), "|", handlers.onEliminar(5));
```
- `expectedOutput`:
```text
Guardando #5 | Eliminando #5
```

##### Ejercicios prácticos

**Ejercicio 1 (`ts-u7-l3-ex1`)**
- **Título**: Extraer el tipo de retorno de una función con `infer`
- **Dificultad**: Nivel 1/4 — Calentamiento guiado
- **Habilidad evaluada**: Escribir un tipo condicional con `infer` que capture el tipo de salida de una función.
- **Enunciado**: Implementa tu propio tipo `MiRetorno<T>` usando `T extends (...args: never[]) => infer R ? R : never` (o `any[]` en args para aceptar funciones con parámetros) y aplícalo a `crearResumen`.
- **initialCode**:
```ts
type MiRetorno<T> = ____;

function crearResumen(id: number, ok: boolean): string {
  return `#${id}:${ok}`;
}

const valor: MiRetorno<typeof crearResumen> = crearResumen(3, true);
console.log(valor);
```
- **expectedOutput**:
```text
#3:true
```
- **Validación**:
  - `mustContain`: ["infer R", "extends (...args:"]
  - `mustNotContain`: ["ReturnType<"]
  - `hiddenValidation`: Verifica que `MiRetorno<() => number>` evalúe a `number` y `MiRetorno<string>` evalúe a `never`.
- **Pista**: Escribe `T extends (...args: any[]) => infer R ? R : never` (nota: en la firma de un tipo condicional genérico `(...args: any[]) => infer R` es el patrón estándar para aceptar funciones de cualquier aridad).

**Ejercicio 2 (`ts-u7-l3-ex2`)**
- **Título**: Generar nombres de rutas y eventos con Template Literal Types
- **Dificultad**: Nivel 2/4 — Aplicación directa
- **Habilidad evaluada**: Combinar uniones literales, interpolación de tipos y `Capitalize<T>`.
- **Enunciado**: Define `Metodo = "get" | "post"` y `Entidad = "usuario" | "curso"`, crea `Endpoint = \`\${Uppercase<Metodo>} /\${Entidad}\`` y `Handler = \`on\${Capitalize<Entidad>}\``, e imprime ambos valores.
- **initialCode**:
```ts
type Metodo = "get" | "post";
type Entidad = "usuario" | "curso";

type Endpoint = ____;
type Handler = ____;

const ruta: Endpoint = "GET /curso";
const evento: Handler = "onUsuario";
console.log(ruta, "|", evento);
```
- **expectedOutput**:
```text
GET /curso | onUsuario
```
- **Validación**:
  - `mustContain`: ["Uppercase<Metodo>", "Capitalize<Entidad>"]
  - `mustNotContain`: [": string", ": any"]
  - `hiddenValidation`: Comprueba que `"get /curso"` en minúscula sea rechazado por `Endpoint`.
- **Pista**: Usa `` `${Uppercase<Metodo>} /${Entidad}` `` y `` `on${Capitalize<Entidad>}` ``.

**Ejercicio 3 (`ts-u7-l3-ex3`)**
- **Título**: Corregir tipo condicional que no filtraba correctamente una unión
- **Dificultad**: Nivel 3/4 — Variación, caso límite o depuración
- **Habilidad evaluada**: Entender la distributividad de los Conditional Types frente a tuplas `[T] extends [U]`.
- **Enunciado**: El tipo `EsSoloNumero<T>` envuelve `[T] extends [number]` impidiendo distribuirse sobre `number | string`, por lo que `SoloNumeros<number | string>` devuelve `never` en lugar de `number`. Quita los corchetes envolventes en `SoloNumeros<T>` para activar la distribución y extraer únicamente los miembros numéricos.
- **initialCode**:
```ts
type SoloNumeros<T> = [T] extends [number] ? T : never;

type Mixta = number | string | boolean;
const valido: SoloNumeros<Mixta> = 42;
console.log(valido * 2);
```
- **expectedOutput**:
```text
84
```
- **Validación**:
  - `mustContain`: ["T extends number ? T : never"]
  - `mustNotContain`: ["[T] extends [number]", ": any"]
  - `hiddenValidation`: Verifica que `SoloNumeros<number | string>` equivalga a `number` y rechace `"texto"`.
- **Pista**: Cambia `[T] extends [number]` por `T extends number`.

**Ejercicio 4 (`ts-u7-l3-ex4`)**
- **Título**: Extractor con `infer` sobre Template Literal Types para rutas
- **Dificultad**: Nivel 4/4 — Mini-integrador accesible
- **Habilidad evaluada**: Combinar `Conditional Types`, `infer` y `Template Literal Types` para extraer el dominio de una ruta y generar un mapa de handlers con `Capitalize`.
- **Enunciado**: Completa `ExtraerRecurso<Ruta>` para extraer `"usuarios"` de `"/api/usuarios"` usando `infer`, y úsalo para construir la clave `"onUsuarios"` en un objeto tipado.
- **initialCode**:
```ts
type ExtraerRecurso<Ruta extends string> =
  Ruta extends ____ ? Recurso : never;

type EventoDeRuta<Ruta extends string> = `on${Capitalize<____>}`;

type Clave = EventoDeRuta<"/api/usuarios">;

const manejadores: Record<Clave, () => string> = {
  onUsuarios: () => "Lista de usuarios cargada",
};

console.log(manejadores.onUsuarios());
```
- **expectedOutput**:
```text
Lista de usuarios cargada
```
- **Validación**:
  - `mustContain`: ["`/api/${infer Recurso}`", "Capitalize<ExtraerRecurso<Ruta>>"]
  - `mustNotContain`: [": any"]
  - `hiddenValidation`: Evalúa que `ExtraerRecurso<"/otro/x">` produzca `never`.
- **Pista**: Usa `` `/api/${infer Recurso}` `` para extraer el sufijo y `ExtraerRecurso<Ruta>` dentro de `Capitalize<...>`.

---

#### Lección U7-L04: Validación composicional de esquemas en runtime con inferencia estática

- **Código**: `U7-L04`
- **Título**: Validación composicional de esquemas en runtime con inferencia estática
- **previousTitles**: `[]`
- **Duración estimada**: `18 min`
- **xpReward**: `50`
- **Prerequisito**: `U7-L03` completada

##### Objetivo pedagógico
Construir un mini-validador de esquemas composicional sin dependencias externas (estilo Zod) que valide entradas `unknown` en tiempo de ejecución y derive automáticamente su tipo estático mediante genéricos, Mapped Types y `infer`.

##### Contexto práctico
En el mundo real, mantener sincronizada una `interface Usuario` y una función `esUsuario(v: unknown)` escrita a mano provoca duplicación y errores cuando cambia algún campo. Librerías como Zod resuelven esto definiendo una única fuente de verdad: declaras un esquema ejecutable (`obj({ nombre: str(), nivel: num() })`) y extraes el tipo estático directamente con `Infer<typeof Esquema>`.

##### Teoría detallada
Un motor de esquemas tipados de cero dependencias une los pilares de las unidades anteriores (genéricos de la Unidad 4, fronteras `unknown` de la Unidad 6, Mapped Types e `infer` de la Unidad 7) en cuatro piezas compactas:

1. **Contrato base `Validator<T>`**:
   ```ts
   type Validator<T> = (v: unknown) => T;
   ```
   Recibe un valor `unknown` en tiempo de ejecución; si cumple la regla lo devuelve estrechado como `T`, y si falla lanza `new Error(...)`.

2. **Extracción de tipo con `infer`**:
   ```ts
   type Infer<V> = V extends Validator<infer T> ? T : never;
   ```
   Permite deducir el tipo estático a partir de cualquier validador (`Infer<ReturnType<typeof str>>` -> `string`).

3. **Validadores primitivos y combinadores**:
   - `str()`, `num()` y `bool()` devuelven `Validator<string>`, `Validator<number>` y `Validator<boolean>`.
   - `optional(v)` devuelve `Validator<T | undefined>` y `arr(v)` devuelve `Validator<T[]>`.

4. **Combinador de objetos `obj` mediante Mapped Types**:
   ```ts
   function obj<S extends Record<string, Validator<unknown>>>(
     esquema: S,
   ): Validator<{ [K in keyof S]: Infer<S[K]> }>
   ```
   En tiempo de ejecución comprueba que `v` sea un objeto plano (`typeof v === "object" && v !== null && !Array.isArray(v)`), ejecuta `esquema[clave](entrada[clave])` para cada clave y construye un objeto limpio; en compilación, `{ [K in keyof S]: Infer<S[K]> }` sintetiza el tipo exacto de cada propiedad.

##### Comparación y errores comunes
- **Esquema composicional vs `interface` + guarda manual**: Con `interface` + guarda separada, si agregas una propiedad a la interfaz y olvidas actualizar el `if` de validación, el error solo aparece en producción. Con `obj({ ... })` + `Infer`, el tipo estático y la validación en runtime nacen de la misma definición.
- **Error típico — Olvidar `!Array.isArray(v)` al validar objetos**: En JavaScript `typeof [] === "object"`. Si no rechazas arreglos explícitamente en `obj()`, pasar `[]` a un esquema con todas las propiedades opcionales pasaría como si fuera un objeto vacío.
- **Error típico — Aceptar `NaN` o `Infinity` en `num()`**: `typeof NaN === "number"` es `true`. Valida siempre `typeof v === "number" && Number.isFinite(v)` para rechazar números no finitos.

##### Visualización interactiva (`ConceptVisualizer`)
1. **Paso 1 — Validadores atómicos (`str()`, `num()`, `bool()`)**: Cada fábrica produce una función `(v: unknown) => T` que verifica en runtime y fija `T` en compilación.
2. **Paso 2 — Composición con `obj({ ... })`**: Recibe un diccionario de validadores `S` y aplica el Mapped Type `{ [K in keyof S]: Infer<S[K]> }`.
3. **Paso 3 — Inferencia estática con `Infer<typeof Esquema>`**: `V extends Validator<infer T> ? T : never` deduce el tipo objeto completo sin escribir una `interface` aparte.
4. **Paso 4 — Frontera `JSON.parse`**: Al invocar `Esquema(JSON.parse(texto))`, los datos válidos salen tipados y cualquier campo corrupto lanza un `Error` claro al instante.

##### Ejemplos ejecutables (`RunnableExample`)

**Ejemplo 1: Mini-validador base (`str`, `num`, `bool`, `obj` e `Infer`)**
```ts
type Validator<T> = (v: unknown) => T;
type Infer<V> = V extends Validator<infer T> ? T : never;

const str = (): Validator<string> => (v) => {
  if (typeof v !== "string") throw new Error("Se esperaba string");
  return v;
};

const num = (): Validator<number> => (v) => {
  if (typeof v !== "number" || !Number.isFinite(v)) throw new Error("Se esperaba number");
  return v;
};

const bool = (): Validator<boolean> => (v) => {
  if (typeof v !== "boolean") throw new Error("Se esperaba boolean");
  return v;
};

function obj<S extends Record<string, Validator<unknown>>>(
  esquema: S,
): Validator<{ [K in keyof S]: Infer<S[K]> }> {
  return (v) => {
    if (typeof v !== "object" || v === null || Array.isArray(v)) {
      throw new Error("Se esperaba objeto");
    }
    const entrada = v as Record<string, unknown>;
    const salida: Record<string, unknown> = {};
    for (const clave of Object.keys(esquema)) {
      salida[clave] = esquema[clave](entrada[clave]);
    }
    return salida as { [K in keyof S]: Infer<S[K]> };
  };
}

const UsuarioSchema = obj({ nombre: str(), nivel: num(), activo: bool() });
type Usuario = Infer<typeof UsuarioSchema>;

const u: Usuario = UsuarioSchema({ nombre: "Lucía", nivel: 5, activo: true });
console.log(`${u.nombre}|${u.nivel}|${u.activo}`);
```
- `expectedOutput`:
```text
Lucía|5|true
```

**Ejemplo 2: Combinadores `optional` y `arr` validando `JSON.parse`**
```ts
type Validator<T> = (v: unknown) => T;
type Infer<V> = V extends Validator<infer T> ? T : never;

const str = (): Validator<string> => (v) => {
  if (typeof v !== "string") throw new Error("Se esperaba string");
  return v;
};

const num = (): Validator<number> => (v) => {
  if (typeof v !== "number" || !Number.isFinite(v)) throw new Error("Se esperaba number");
  return v;
};

const optional = <T>(inner: Validator<T>): Validator<T | undefined> => (v) =>
  v === undefined ? undefined : inner(v);

const arr = <T>(item: Validator<T>): Validator<T[]> => (v) => {
  if (!Array.isArray(v)) throw new Error("Se esperaba arreglo");
  return v.map((el) => item(el));
};

function obj<S extends Record<string, Validator<unknown>>>(
  esquema: S,
): Validator<{ [K in keyof S]: Infer<S[K]> }> {
  return (v) => {
    if (typeof v !== "object" || v === null || Array.isArray(v)) {
      throw new Error("Se esperaba objeto");
    }
    const entrada = v as Record<string, unknown>;
    const salida: Record<string, unknown> = {};
    for (const clave of Object.keys(esquema)) {
      salida[clave] = esquema[clave](entrada[clave]);
    }
    return salida as { [K in keyof S]: Infer<S[K]> };
  };
}

const PedidoSchema = obj({ id: num(), etiquetas: arr(str()), nota: optional(str()) });
const crudo: unknown = JSON.parse('{"id":10,"etiquetas":["urgente","ts"]}');
const pedido = PedidoSchema(crudo);
console.log(`#${pedido.id} [${pedido.etiquetas.join(",")}] nota=${pedido.nota ?? "ninguna"}`);

try {
  PedidoSchema({ id: "mal", etiquetas: [] });
} catch (err: unknown) {
  if (err instanceof Error) console.log("ERR:", err.message);
}
```
- `expectedOutput`:
```text
#10 [urgente,ts] nota=ninguna
ERR: Se esperaba number
```

##### Ejercicios prácticos

**Ejercicio 1 (`ts-u7-l4-ex1`)**
- **Título**: Definir `Infer<V>` y validadores primitivos `str()` y `num()`
- **Dificultad**: Nivel 1/4 — Calentamiento guiado
- **Habilidad evaluada**: Usar `infer` para extraer el tipo `T` de `Validator<T>` e implementar validadores de cadena y número finito.
- **Enunciado**: Completa `type Infer<V>` y los validadores `str()` y `num()` (asegurando `Number.isFinite(v)`) para que `Nombre` se infiera como `string` y `Edad` como `number`.
- **initialCode**:
```ts
type Validator<T> = (v: unknown) => T;
type Infer<V> = ____;

const str = (): Validator<string> => (v) => {
  if (____) throw new Error("Se esperaba string");
  return v;
};

const num = (): Validator<number> => (v) => {
  if (____) throw new Error("Se esperaba number");
  return v;
};

const validarNombre = str();
const validarEdad = num();
type Nombre = Infer<typeof validarNombre>;
type Edad = Infer<typeof validarEdad>;

const n: Nombre = validarNombre("Clara");
const e: Edad = validarEdad(28);
console.log(`${n}:${e}`);
```
- **expectedOutput**:
```text
Clara:28
```
- **Validación**:
  - `mustContain`: ["Validator<infer T> ? T : never", "typeof v !== \"string\"", "Number.isFinite(v)"]
  - `mustNotContain`: [": any"]
  - `hiddenValidation`: Evalúa `num()(NaN)` esperando que lance `"Se esperaba number"` y verifica que `Nombre` sea exactamente `string`.
- **Pista**: `Infer<V>` es `V extends Validator<infer T> ? T : never`; en `num()` niega `typeof v !== "number" || !Number.isFinite(v)`.

**Ejercicio 2 (`ts-u7-l4-ex2`)**
- **Título**: Combinador genérico `optional<T>` sobre cualquier `Validator<T>`
- **Dificultad**: Nivel 2/4 — Aplicación directa
- **Habilidad evaluada**: Componer un validador de orden superior que preserva `T | undefined` al recibir `undefined`.
- **Enunciado**: Implementa `optional<T>(validador: Validator<T>): Validator<T | undefined>` devolviendo `undefined` cuando `v === undefined`, o delegando en `validador(v)` en caso contrario.
- **initialCode**:
```ts
type Validator<T> = (v: unknown) => T;

const str = (): Validator<string> => (v) => {
  if (typeof v !== "string") throw new Error("Se esperaba string");
  return v;
};

function optional<T>(validador: Validator<T>): Validator<T | undefined> {
  return ____;
}

const notaVal = optional(str());
console.log(notaVal("Lista"), "|", notaVal(undefined) ?? "vacia");
try {
  notaVal(123);
} catch (err: unknown) {
  if (err instanceof Error) console.log("ERR:", err.message);
}
```
- **expectedOutput**:
```text
Lista | vacia
ERR: Se esperaba string
```
- **Validación**:
  - `mustContain`: ["v === undefined ? undefined : validador(v)"]
  - `mustNotContain`: [": any"]
  - `hiddenValidation`: Comprueba que `optional(str())(null)` siga lanzando `"Se esperaba string"` (solo `undefined` se omite).
- **Pista**: Devuelve `(v) => (v === undefined ? undefined : validador(v))`.

**Ejercicio 3 (`ts-u7-l4-ex3`)**
- **Título**: Depurar combinador `obj` que aceptaba arreglos y perdía tipos de propiedad
- **Dificultad**: Nivel 3/4 — Variación, caso límite o depuración
- **Habilidad evaluada**: Corregir el chequeo de objeto plano (`!Array.isArray(v)`) y el tipo de retorno mapeado `{ [K in keyof S]: Infer<S[K]> }` en `obj()`.
- **Enunciado**: El combinador `obj` actual retorna `Validator<Record<string, unknown>>` (borrando el tipo concreto de `clave`) y además deja pasar arreglos como `["ts"]`. Corrige la firma de retorno usando `{ [K in keyof S]: Infer<S[K]> }` y añade `!Array.isArray(v)` en la validación.
- **initialCode**:
```ts
type Validator<T> = (v: unknown) => T;
type Infer<V> = V extends Validator<infer T> ? T : never;

const str = (): Validator<string> => (v) => {
  if (typeof v !== "string") throw new Error("Se esperaba string");
  return v;
};

function obj<S extends Record<string, Validator<unknown>>>(
  esquema: S,
): Validator<Record<string, unknown>> {
  return (v) => {
    if (typeof v !== "object" || v === null) {
      throw new Error("Objeto inválido");
    }
    const entrada = v as Record<string, unknown>;
    const salida: Record<string, unknown> = {};
    for (const k of Object.keys(esquema)) {
      salida[k] = esquema[k](entrada[k]);
    }
    return salida;
  };
}

const Etiqueta = obj({ clave: str() });
console.log(Etiqueta({ clave: "ts" }).clave);
try {
  Etiqueta(["ts"]);
} catch (err: unknown) {
  if (err instanceof Error) console.log("ERR:", err.message);
}
```
- **expectedOutput**:
```text
ts
ERR: Objeto inválido
```
- **Validación**:
  - `mustContain`: ["{ [K in keyof S]: Infer<S[K]> }", "!Array.isArray(v)"]
  - `mustNotContain`: ["Validator<Record<string, unknown>>", ": any"]
  - `hiddenValidation`: Verifica que `Etiqueta({ clave: "ts" }).clave` se infiera como `string` (permitiendo `.toUpperCase()` sin estrechamiento).
- **Pista**: Cambia el tipo de retorno a `Validator<{ [K in keyof S]: Infer<S[K]> }>`, agrega `|| Array.isArray(v)` al `if` y retorna `salida as { [K in keyof S]: Infer<S[K]> }`.

**Ejercicio 4 (`ts-u7-l4-ex4`)**
- **Título**: Combinador `arr<T>` y esquema compuesto para validar `JSON.parse`
- **Dificultad**: Nivel 4/4 — Mini-integrador accesible
- **Habilidad evaluada**: Integrar `arr<T>`, `obj()`, `Infer<typeof ...>` y `JSON.parse` para validar estructuras anidadas con inferencia completa.
- **Enunciado**: Completa `arr<T>` para validar que la entrada sea un arreglo (`Array.isArray(v)`) y transformar cada elemento con `item(el)`, define `CursoSchema` con `codigo: str()`, `creditos: num()` y `etiquetas: arr(str())`, y deriva `type Curso = Infer<typeof CursoSchema>`.
- **initialCode**:
```ts
type Validator<T> = (v: unknown) => T;
type Infer<V> = V extends Validator<infer T> ? T : never;

const str = (): Validator<string> => (v) => {
  if (typeof v !== "string") throw new Error("Se esperaba string");
  return v;
};
const num = (): Validator<number> => (v) => {
  if (typeof v !== "number" || !Number.isFinite(v)) throw new Error("Se esperaba number");
  return v;
};
const arr = <T>(item: Validator<T>): Validator<T[]> => (v) => {
  ____
};
function obj<S extends Record<string, Validator<unknown>>>(
  esquema: S,
): Validator<{ [K in keyof S]: Infer<S[K]> }> {
  return (v) => {
    if (typeof v !== "object" || v === null || Array.isArray(v)) throw new Error("Objeto inválido");
    const entrada = v as Record<string, unknown>;
    const salida: Record<string, unknown> = {};
    for (const k of Object.keys(esquema)) {
      salida[k] = esquema[k](entrada[k]);
    }
    return salida as { [K in keyof S]: Infer<S[K]> };
  };
}

const CursoSchema = obj({
  codigo: ____,
  creditos: ____,
  etiquetas: ____,
});
type Curso = ____;

const curso: Curso = CursoSchema(JSON.parse('{"codigo":"TS101","creditos":4,"etiquetas":["tipos","strict"]}'));
console.log(`${curso.codigo}(${curso.creditos}):${curso.etiquetas.join("/")}`);
```
- **expectedOutput**:
```text
TS101(4):tipos/strict
```
- **Validación**:
  - `mustContain`: ["Array.isArray(v)", "v.map((el) => item(el))", "Infer<typeof CursoSchema>"]
  - `mustNotContain`: [": any"]
  - `hiddenValidation`: Evalúa con `etiquetas: ["ok", 99]` verificando que lance `"Se esperaba string"`.
- **Pista**: Dentro de `arr`, comprueba `if (!Array.isArray(v)) throw new Error("Se esperaba arreglo"); return v.map((el) => item(el));`, y usa `Infer<typeof CursoSchema>` para `Curso`.

---

#### Examen de la Unidad 7: Validación de Programación a Nivel de Tipos

- **Título**: `Examen · Programación a nivel de tipos`
- **Descripción**: Evalúa tu dominio integral de Utility Types, Mapped Types con modificadores y cláusula `as`, Conditional Types con `infer`, Template Literal Types y validación composicional de esquemas en runtime con inferencia estática.
- **passingScore**: `70`
- **xpReward**: `150`
- **Prerequisito**: `U7-L04` completada
- **Desbloqueo**: Completa el 100% del currículo de TypeScript y consolida la maestría del curso.

##### Parte 1 — Teoría (8 preguntas únicas)

1. **`ts-u7-q1`** — *Tema: `Pick` y `Omit`*
   - **Enunciado**: Tienes `interface Libro { id: number; titulo: string; isbn: string; stock: number }`. Si mañana añades una propiedad confidencial `costoInterno: number` a `Libro`, ¿cuál utilidad garantiza automáticamente que una vista pública siga exponiendo solo `id` y `titulo`?
   - **Opciones**:
     - `A`: `Omit<Libro, "isbn" | "stock">`
     - `B`: `Pick<Libro, "id" | "titulo">`
     - `C`: `Partial<Libro>`
     - `D`: `Required<Libro>`
   - **Respuesta correcta**: `B`
   - **Explicación**: `Pick` selecciona una lista blanca explícita de propiedades (`id` y `titulo`); `Omit` dejaría entrar automáticamente cualquier propiedad nueva agregada en el futuro.

2. **`ts-u7-q2`** — *Tema: `Parameters<typeof fn>`*
   - **Enunciado**: ¿Qué tipo produce `Parameters<typeof f>` para `function f(a: string, b: number): boolean { return true; }`?
   - **Opciones**:
     - `A`: `[a: string, b: number]` (tupla de los tipos de parámetros)
     - `B`: `string | number`
     - `C`: `boolean`
     - `D`: `{ a: string; b: number }`
   - **Respuesta correcta**: `A`
   - **Explicación**: `Parameters` extrae la lista ordenada de tipos de los parámetros de una función como una tupla.

3. **`ts-u7-q3`** — *Tema: Modificadores negativos en Mapped Types*
   - **Enunciado**: ¿Qué logra la sintaxis `{ -readonly [K in keyof T]-?: T[K] }`?
   - **Opciones**:
     - `A`: Vuelve todas las propiedades de `T` inmutables y opcionales.
     - `B`: Elimina todas las propiedades opcionales del tipo `T`.
     - `C`: Quita `readonly` y quita `?`, dejando todas las propiedades mutables y obligatorias.
     - `D`: Convierte el tipo en `never`.
   - **Respuesta correcta**: `C`
   - **Explicación**: El prefijo `-` remueve el modificador indicado: `-readonly` permite reasignación y `-?` exige presencia obligatoria.

4. **`ts-u7-q4`** — *Tema: Filtrado de claves con `as` en Mapped Types*
   - **Enunciado**: Dentro de `[K in keyof T as NuevaClave]`, ¿qué ocurre cuando la expresión `NuevaClave` evalúa a `never` para una clave concreta?
   - **Opciones**:
     - `A`: Esa propiedad se conserva con tipo `never`.
     - `B`: Todo el tipo mapeado falla al compilar.
     - `C`: La clave se renombra literalmente a `"never"`.
     - `D`: Esa propiedad se omite y queda filtrada del tipo resultante.
   - **Respuesta correcta**: `D`
   - **Explicación**: Evaluar a `never` en la cláusula `as` es el idioma estándar en TypeScript para filtrar propiedades en un tipo mapeado.

5. **`ts-u7-q5`** — *Tema: Extracción con `infer`*
   - **Enunciado**: Dado el tipo condicional siguiente, ¿qué tipo resulta para `X`?
   - **codeSnippet**:
```ts
type Desenvolver<T> = T extends { datos: infer D } ? D : never;
type X = Desenvolver<{ ok: true; datos: readonly number[] }>;
```
   - **Opciones**:
     - `A`: `readonly number[]`
     - `B`: `{ ok: true; datos: readonly number[] }`
     - `C`: `never`
     - `D`: `number`
   - **Respuesta correcta**: `A`
   - **Explicación**: El patrón coincide con `{ datos: infer D }`, por lo que `D` captura exactamente `readonly number[]`.

6. **`ts-u7-q6`** — *Tema: Template Literal Types*
   - **Enunciado**: ¿Qué unión exacta genera `type Evento = \`on\${Capitalize<"abrir" | "cerrar">}\`;`?
   - **Opciones**:
     - `A`: `"onabrir" | "oncerrar"`
     - `B`: `"onAbrir" | "onCerrar"`
     - `C`: `"ONABRIR" | "ONCERRAR"`
     - `D`: `string`
   - **Respuesta correcta**: `B`
   - **Explicación**: Los Template Literal Types se distribuyen sobre la unión y `Capitalize` convierte en mayúscula únicamente la primera letra de cada miembro.

7. **`ts-u7-q7`** — *Tema: Inferencia estática desde validadores de runtime*
   - **Enunciado**: Dado `type Validator<T> = (v: unknown) => T;`, ¿cómo se extrae el tipo `T` a partir de un esquema `const E = obj({ id: num(), ok: bool() })`?
   - **Opciones**:
     - `A`: `keyof typeof E`
     - `B`: `Partial<typeof E>`
     - `C`: `type Infer<V> = V extends Validator<infer T> ? T : never;` aplicado como `Infer<typeof E>`.
     - `D`: `Record<string, typeof E>`
   - **Respuesta correcta**: `C`
   - **Explicación**: Un tipo condicional con `infer T` captura el tipo de retorno de la función validadora, produciendo `{ id: number; ok: boolean }` sin duplicar interfaces.

8. **`ts-u7-q8`** — *Tema: Seguridad en runtime dentro de combinadores de esquemas*
   - **Enunciado**: Al implementar los validadores `num()` y `obj(esquema)` sin dependencias externas, ¿qué dos casos engañosos de JavaScript debes bloquear explícitamente?
   - **Opciones**:
     - `A`: Que `true` sea considerado objeto y `""` sea considerado número.
     - `B`: Que `JSON.parse` devuelva una `Promise` en lugar de un valor síncrono.
     - `C`: Que `typeof undefined` sea `"object"`.
     - `D`: Que `typeof NaN === "number"` (requiere `Number.isFinite`) y `typeof [] === "object"` (requiere `!Array.isArray(v)` además de `v !== null`).
   - **Respuesta correcta**: `D`
   - **Explicación**: En JavaScript `NaN` e `Infinity` tienen `typeof === "number"`, y tanto `null` como los arreglos tienen `typeof === "object"`, por lo que deben filtrarse explícitamente en runtime.

##### Parte 2 — Práctica integradora (4 retos únicos)

**Reto 1 (`ts-u7-p1`)**
- **Título**: Filtro de propiedades por tipo usando Mapped Types + `as` + Conditional Types
- **Enunciado**: Implementa el tipo mapeado `SoloStrings<T>` que conserve únicamente las propiedades cuyo valor es asignable a `string` (filtrando el resto con `as T[K] extends string ? K : never`) y úsalo en `extraerTextos`.
- **initialCode**:
```ts
type SoloStrings<T> = {
  [K in keyof T as ____]: T[K];
};

interface Ficha {
  id: number;
  nombre: string;
  activo: boolean;
  pais: string;
}

const textos: SoloStrings<Ficha> = {
  nombre: "Valeria",
  pais: "Chile",
};

console.log(`${textos.nombre} (${textos.pais})`);
```
- **expectedOutput**:
```text
Valeria (Chile)
```
- **Validación**:
  - `mustContain`: ["T[K] extends string ? K : never"]
  - `mustNotContain`: [": any"]
  - `hiddenValidation`: Verifica que `SoloStrings<Ficha>` rechace incluir `id` o `activo`.
- **Pista**: Usa `T[K] extends string ? K : never` después de `as`.

**Reto 2 (`ts-u7-p2`)**
- **Título**: Desenvolver cualquier promesa o función con `infer`
- **Enunciado**: Define `ResultadoFinal<T>` para extraer el tipo interno si `T` es `Promise<infer V>` o una función `(...args: any[]) => infer R` (o `T` mismo en cualquier otro caso), y verifica su uso con tres constantes tipadas.
- **initialCode**:
```ts
type ResultadoFinal<T> = ____;

const a: ResultadoFinal<Promise<number>> = 42;
const b: ResultadoFinal<() => string> = "Listo";
const c: ResultadoFinal<boolean> = false;

console.log(a, b, c);
```
- **expectedOutput**:
```text
42 Listo false
```
- **Validación**:
  - `mustContain`: ["Promise<infer V>", "=> infer R"]
  - `mustNotContain`: [": any ="]
  - `hiddenValidation`: Comprueba que `ResultadoFinal<() => { ok: true }>` evalúe a `{ ok: true }`.
- **Pista**: Verifica los dos niveles condicionales encadenados con `infer V` e `infer R`.

**Reto 3 (`ts-u7-p3`)**
- **Título**: Constructor de comandos tipados con Template Literal Types y `Omit`/`Readonly`
- **Enunciado**: Combina `Prefijo = "user" | "task"`, `Accion = "create" | "delete"`, crea `Comando = \`\${Prefijo}:\${Accion}\`` y define `RegistroComando = Readonly<Omit<{ cmd: Comando; fecha: string; secreto: string }, "secreto">>`. Implementa `registrar` para imprimir el comando formateado.
- **initialCode**:
```ts
type Prefijo = "user" | "task";
type Accion = "create" | "delete";
type Comando = ____;

interface EventoBruto {
  cmd: Comando;
  fecha: string;
  secreto: string;
}

type RegistroComando = ____;

function registrar(ev: RegistroComando): string {
  return `[${ev.fecha}] ${ev.cmd}`;
}

console.log(registrar({ cmd: "task:create", fecha: "2026-04-01" }));
```
- **expectedOutput**:
```text
[2026-04-01] task:create
```
- **Validación**:
  - `mustContain`: ["`${Prefijo}:${Accion}`", "Readonly<Omit<EventoBruto, \"secreto\">>"]
  - `mustNotContain`: [": any"]
  - `hiddenValidation`: Verifica que `"task:update"` falle al compilar y que `ev.cmd = "user:delete"` dentro de `registrar` sea rechazado por `Readonly`.
- **Pista**: `Comando` es `` `${Prefijo}:${Accion}` `` y `RegistroComando` es `Readonly<Omit<EventoBruto, "secreto">>`.

**Reto 4 (`ts-u7-p4`)**
- **Título**: Combinadores `literal` y `union2` para esquemas de rol con `Infer`
- **Enunciado**: Implementa `literal` (que acepte un literal exacto `L extends string | number` usando parámetro `const L`) y `union2` (que intente el primer validador y, si lanza error, delegue en el segundo) para validar `CuentaSchema` y derivar `type Cuenta = Infer<typeof CuentaSchema>`.
- **initialCode**:
```ts
type Validator<T> = (v: unknown) => T;
type Infer<V> = V extends Validator<infer T> ? T : never;

const literal = <const L extends string | number>(esperado: L): Validator<L> => (v) => {
  ____
};

const union2 = <A, B>(a: Validator<A>, b: Validator<B>): Validator<A | B> => (v) => {
  ____
};

const str = (): Validator<string> => (v) => {
  if (typeof v !== "string") throw new Error("Se esperaba string");
  return v;
};

function obj<S extends Record<string, Validator<unknown>>>(
  esquema: S,
): Validator<{ [K in keyof S]: Infer<S[K]> }> {
  return (v) => {
    if (typeof v !== "object" || v === null || Array.isArray(v)) throw new Error("Objeto inválido");
    const entrada = v as Record<string, unknown>;
    const salida: Record<string, unknown> = {};
    for (const k of Object.keys(esquema)) {
      salida[k] = esquema[k](entrada[k]);
    }
    return salida as { [K in keyof S]: Infer<S[K]> };
  };
}

const RolVal = union2(literal("admin"), literal("editor"));
const CuentaSchema = obj({ nombre: str(), rol: RolVal });
type Cuenta = Infer<typeof CuentaSchema>;

const c: Cuenta = CuentaSchema({ nombre: "Nora", rol: "editor" });
console.log(`${c.nombre}:${c.rol}`);
```
- **expectedOutput**:
```text
Nora:editor
```
- **Validación**:
  - `mustContain`: ["v !== esperado", "try {", "catch {", "Infer<typeof CuentaSchema>"]
  - `mustNotContain`: [": any"]
  - `hiddenValidation`: Evalúa `CuentaSchema({ nombre: "Nora", rol: "invitado" })` esperando excepción y verifica que `c.rol` tenga tipo `"admin" | "editor"`.
- **Pista**: En `literal`, verifica `if (v !== esperado) throw new Error(...); return v as L;`; en `union2`, usa `try { return a(v); } catch { return b(v); }`.

---

## 4. Checklist de compatibilidad sandbox y validación

### 4.1 Perfil exacto del compilador y entorno de ejecución

Todo el código incluido en ejemplos ejecutables (`RunnableExample`), código inicial (`initialCode`), soluciones de referencia y retos de exámenes debe cumplir sin excepciones:

- **Compilador**: `tsc --strict --target ES2022 --module commonjs --moduleDetection force --noEmitOnError`
- **Runtime**: Node.js 20 (ejecución aislada dentro de un `TemporaryDirectory` en `worker.py`, sin acceso a red, sin paquetes npm externos y sin lectura interactiva desde `stdin`).
- **Aislamiento de módulo**: `--moduleDetection force` trata cada archivo ejecutado como un módulo independiente, evitando colisiones globales entre ejercicios o lecciones.
- **Requisito de infraestructura para `U6-L04` (`node:fs`)**: La compilación estricta de `import * as fs from "node:fs"` bajo `tsc --strict` exige disponer de `@types/node` en el contenedor de `worker.py` (actualmente `worker.py` no garantiza `@types/node` preinstalado; debe añadirse a la imagen del sandbox durante la fase de implementación). Todo ejercicio de `U6-L04` opera únicamente con rutas relativas dentro del `TemporaryDirectory` aislado y limpia sus archivos temporales al finalizar.

### 4.2 Reglas estrictas verificadas en cada unidad

1. **Cero `any` implícitos ni explícitos (`noImplicitAny`)**: Todos los parámetros de función llevan tipo explícito o se infieren de contexto tipado (`map`, `filter`, `Record`, validadores `Validator<T>`).
2. **Nulidad explícita (`strictNullChecks`)**: Los accesos a elementos posiblemente ausentes (`.find()`, `match.groups` en `RegExp`, lectura de diccionarios `[k: string]: V | undefined`, parámetros opcionales `?`) devuelven `| undefined` o se protegen con `??` / guardas antes de usarse.
3. **Excepciones tipadas (`useUnknownInCatchVariables`)**: Todo bloque `catch (err)` trata `err` como `unknown` y lo estrecha con `err instanceof Error` o guardas de propiedad (`"code" in err` para errores de `node:fs`) antes de leer `.message` o `.code`.
4. **Inicialización de propiedades (`strictPropertyInitialization`)**: Las clases inicializan cada campo en su declaración o en el `constructor` (o mediante parámetros de propiedad).
5. **Determinismo en asincronía (Unidad 6)**: Todos los ejemplos y ejercicios con `async/await`, `Promise.all`, `Promise.allSettled` y `fs.promises` coordinan su salida mediante `async function main(): Promise<void>` invocada al final, evitando carreras en `stdout`.
6. **Sin dependencias de APIs externas ni `Date.now()` variable**: Cuando se usa `Date` (por ejemplo en `U2-L03` y `U2-L05`), se construye con fechas ISO UTC fijas (`new Date("2026-05-01T00:00:00Z")` o `Date.UTC(...)`), se valida con `Number.isNaN(fecha.getTime())` y se formatea con métodos UTC para garantizar salidas idénticas en cualquier zona horaria.
7. **Integridad de validación en seed**:
   - Las `30` lecciones distribuidas en `7` unidades cuentan con `2` `RunnableExample` ejecutables cada una (`60` ejemplos) y `4` ejercicios únicos (`ts-u<N>-l<M>-ex1`..`ex4`, total `120` ejercicios) con progresión `1/4` -> `4/4`.
   - Cada una de las `7` unidades cierra con un examen único (`5` a `8` preguntas teóricas con respuestas equilibradas entre `A`, `B`, `C` y `D`, más `3` o `4` retos prácticos integradores) sumando `1745` XP totales entre lecciones (`995` XP) y exámenes (`750` XP).
   - Todas las lecciones nuevas (`U1-L05`, `U2-L05`, `U3-L05`, `U6-L04`, `U7-L04`) registran `previousTitles: []` para preservar una reconciliación limpia sin colisiones en `backend/prisma/seed.ts`.
   - Cero menciones a acreditaciones externas; los exámenes únicamente validan dominio, otorgan XP y desbloquean la unidad siguiente.
