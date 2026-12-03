import type { Lesson } from "@/lib/backend";
import type { Locale } from "@/lib/i18n";
import { htmlCssHtmlLessons, htmlCssCssLessons } from "./lesson-localization-data/html-css";
import { typescriptLessonCopy, javaLessonCopy } from "./lesson-localization-data/typescript-java";
import { cLessonCopy, cppLessonCopy } from "./lesson-localization-data/c-cpp";
import { pythonJavascriptLessonCopy } from "./lesson-localization-data/python-javascript";
import { rustSqlLessonCopies } from "./lesson-localization-data/rust-sql";
import { expressCtfLessons } from "./lesson-localization-data/express-ctf";
import { goScientificLessonCopy } from "./lesson-localization-data/go-scientific";

type LessonCopy = { sourceTitle: string; title: string; theory: string; instructions: string };

const englishLessons: Record<string, LessonCopy[]> = {
  python: [
    { sourceTitle: "Tu primer programa", title: "Your first program", theory: "Python is known for its readable syntax. The `print()` function writes a value to the output. This first program contains one instruction in a Python file.", instructions: "Run the code and look at the text that appears. The `print()` call writes the greeting to the output." },
    { sourceTitle: "Guardar un valor en una variable", title: "Store a value in a variable", theory: "A variable is a name used to store and reuse a value. In Python, create one by assigning a value; you do not need to declare its type separately.", instructions: "Assign the text `Ada` to `nombre`. Keep the call to `print(nombre)` and check that it displays the stored name." },
    { sourceTitle: "Cambiar el valor de una variable", title: "Change a variable's value", theory: "Assign another value to a variable with `=`. Python infers the type from the value, so a variable can hold a number first and text later.", instructions: "Change `dato` to the text `Python` on the marked line. Run the program to see the new value." },
    { sourceTitle: "Hacer cálculos con números", title: "Calculate with numbers", theory: "The `+`, `-`, `*`, and `/` operators add, subtract, multiply, and divide. You can store a result in a variable and use it later.", instructions: "There are 2 practice sessions per day for 5 days. Calculate the total in `total` and display 10." },
    { sourceTitle: "Crear mensajes con texto y variables", title: "Build messages with text and variables", theory: "An f-string inserts a variable's value into text. Put `f` before the quotes and the variable name inside braces.", instructions: "Build `mensaje` with an f-string that produces `Estoy aprendiendo Python`. Display the message with `print()`." },
  ],
  javascript: [
    { sourceTitle: "Mostrar un mensaje", title: "Display a message", theory: "JavaScript can display text in the console with `console.log()`. Code runs from top to bottom, starting with the first instruction.", instructions: "Add a `console.log()` call that displays `Hola, mundo` in the console." },
    { sourceTitle: "Reconocer algunos tipos básicos", title: "Recognize basic types", theory: "JavaScript values have types. A string represents text, a number represents a quantity, and a boolean represents `true` or `false`. `typeof` can inspect some of these types.", instructions: "Run the code and compare the types of `nombre` and `edad`. The last value is already a boolean." },
    { sourceTitle: "Calcular con variables", title: "Calculate with variables", theory: "You can use variables in calculations. Use `const` when a name will not be reassigned; use `let` when its value may change.", instructions: "There are 2 sessions per day for 5 days. Complete the calculation in `total` so the console displays 10." },
    { sourceTitle: "Insertar valores en un texto", title: "Insert values into text", theory: "A template literal uses backticks and inserts expressions with `${...}`. This combines text and values without many concatenation steps.", instructions: "Complete `saludo` with a template literal that displays `Hola, Ada`. Insert the value of `nombre` in the message." },
    { sourceTitle: "Comparar valores", title: "Compare values", theory: "Comparison operators produce a boolean. For example, `edad >= 18` is `true` when the age is 18 or higher, and `false` otherwise.", instructions: "Complete the comparison so `esMayor` indicates whether `edad` is at least 18. The expected result is `true`." },
  ],
  typescript: [
    { sourceTitle: "Mostrar un valor tipado", title: "Display a typed value", theory: "TypeScript adds type information to JavaScript and checks it before the program runs. An annotation such as `: string` says that a variable stores text.", instructions: "Set the text stored in `curso` to `TypeScript`. Keep its `string` annotation and run the program." },
    { sourceTitle: "Números y valores booleanos", title: "Numbers and boolean values", theory: "TypeScript has basic types such as `number` for quantities and `boolean` for `true` or `false`. The compiler can infer a type from an assigned value.", instructions: "Run the example and look at the number of attempts and the boolean state." },
    { sourceTitle: "Escribir una anotación de tipo", title: "Write a type annotation", theory: "Write an annotation after a variable name, such as `let edad: number`. It declares what kind of value the variable should hold.", instructions: "Change the initial value of `edad` to 18. The `number` annotation already describes its type." },
    { sourceTitle: "Crear y consultar un arreglo", title: "Create and read an array", theory: "An array stores multiple values in order. Use `number[]` to describe its elements and access an item by its index, starting at 0.", instructions: "Change the index to display the first port in the list. Array indices start at 0." },
    { sourceTitle: "Describir un objeto con tipos", title: "Describe an object with types", theory: "Objects group related values. An object type describes its properties by listing each property name and type.", instructions: "Set `nivel` to 2. The object type says that `nombre` is text and `nivel` is a number." },
  ],
  java: [
    { sourceTitle: "Tu primer programa en Java", title: "Your first Java program", theory: "A simple Java program is written inside a class. The `main` method is where execution starts, and `System.out.println()` displays text followed by a new line.", instructions: "Complete the `main` method to display `Hola, mundo` in the console." },
    { sourceTitle: "Ubicar el punto de entrada", title: "Find the entry point", theory: "Execution starts in `main`, inside the class. Braces mark the class and method bodies; instructions end with a semicolon.", instructions: "Run the example. Find the class declaration, the `main` method, and the instruction that displays the message." },
    { sourceTitle: "Diferencia entre print y println", title: "The difference between print and println", theory: "`System.out.print()` displays text without a line break. `System.out.println()` adds a line break after the text.", instructions: "Complete the second instruction so both words appear on one line with a space between them." },
    { sourceTitle: "Mostrar varias líneas", title: "Display multiple lines", theory: "Each call to `println()` displays a value and then starts a new line. Multiple calls can arrange output across several lines.", instructions: "Use three `System.out.println()` calls to display `Primera línea`, `Segunda línea`, and `Tercera línea`, in that order." },
    { sourceTitle: "Escribir comentarios", title: "Write comments", theory: "Comments explain code to other people, and the compiler does not execute them. A one-line comment starts with `//`.", instructions: "Remove the `//` marker from the `println` call so it runs. Keep the comment that explains the instruction." },
  ],
  c: [
    { sourceTitle: "Tu primer programa en C", title: "Your first C program", theory: "A C program starts at the `main` function. The `printf` function writes formatted text to the output, and `#include <stdio.h>` makes it available.", instructions: "Run the program and observe the text displayed by `printf`." },
    { sourceTitle: "Usar tipos de datos básicos", title: "Use basic data types", theory: "C has types such as `int` for whole numbers, `float` for decimal numbers, and `char` for a character. A variable's type determines what it can store.", instructions: "Run the example and identify the type used for each value." },
    { sourceTitle: "Declarar e inicializar una variable", title: "Declare and initialize a variable", theory: "A declaration gives a variable a name and type. Initialization assigns its first value, as in `int score = 10;`.", instructions: "Complete the declaration and initialization on the marked line, then run the program." },
    { sourceTitle: "Formatear la salida", title: "Format output", theory: "`printf` uses format specifiers to display values. For example, `%d` displays an integer and `%f` displays a floating-point number.", instructions: "Complete the format string so the program displays the requested value." },
    { sourceTitle: "Calcular con operadores", title: "Calculate with operators", theory: "C uses arithmetic operators such as `+`, `-`, `*`, and `/`. Store the result of an expression in a variable to use it later.", instructions: "Complete the arithmetic expression and run the program to display the result." },
  ],
  cpp: [
    { sourceTitle: "Tu primer programa en C++", title: "Your first C++ program", theory: "A C++ program starts at the `main` function. Include the iostream library to use `std::cout` for displaying text.", instructions: "Run the program and observe the message displayed in the console." },
    { sourceTitle: "Usar std::cout", title: "Use std::cout", theory: "`std::cout` sends values to standard output. The `<<` operator inserts text or values into the output stream.", instructions: "Complete the output statement so it displays the requested message." },
    { sourceTitle: "Declarar una variable entera", title: "Declare an integer variable", theory: "The `int` type stores whole numbers. Declare a variable with its type and name, then assign a value with `=`.", instructions: "Set the integer variable to the requested value and display it with `std::cout`." },
    { sourceTitle: "Guardar texto con std::string", title: "Store text with std::string", theory: "`std::string` stores a sequence of characters. Include the string header, assign text to a variable, and send it to `std::cout`.", instructions: "Store the requested text in a `std::string` variable and display it." },
    { sourceTitle: "Calcular con operadores", title: "Calculate with operators", theory: "Arithmetic operators such as `+`, `-`, `*`, and `/` let you calculate with numeric values. Save an expression's result in a variable.", instructions: "Complete the expression and display the calculated result." },
  ],
  rust: [
    { sourceTitle: "Escribir y ejecutar un programa", title: "Write and run a program", theory: "A Rust program starts in the `main` function. The `println!` macro displays text and ends the line. The `!` indicates that `println` is a macro.", instructions: "Add a `println!` call inside `main` to display `Hola, mundo`." },
    { sourceTitle: "Guardar un valor en una variable", title: "Store a value in a variable", theory: "`let` creates a variable. Rust variables are immutable by default, so their values cannot be reassigned. This makes changes explicit.", instructions: "See how the name `Ada` is stored in `nombre` and then displayed with `println!`." },
    { sourceTitle: "Hacer mutable una variable", title: "Make a variable mutable", theory: "To reassign a Rust variable, declare it with `let mut`. Without `mut`, the compiler prevents its value from changing.", instructions: "Complete the line to add 1 to `intentos`. The program should display 2." },
    { sourceTitle: "Especificar el tipo de un valor", title: "Specify a value's type", theory: "Rust often infers a type from a value, but you can write it explicitly. For example, `u32` is a 32-bit unsigned integer.", instructions: "Change the initial value of `edad` to 12. The `u32` annotation says it stores an unsigned integer." },
    { sourceTitle: "Realizar operaciones aritméticas", title: "Perform arithmetic operations", theory: "Rust uses arithmetic operators such as `+`, `-`, `*`, and `/`. When both operands are integers, division drops the fractional part.", instructions: "Replace the initial value of `total` with `sesiones_por_dia * dias`. The program should display 10." },
  ],
  sql: [
    { sourceTitle: "Ejecutar una consulta sencilla", title: "Run a simple query", theory: "SQL is a language for querying and changing data in relational databases. A query can return a direct value without reading a table.", instructions: "Run `SELECT 1 AS result;` and inspect the returned column name and value." },
    { sourceTitle: "Leer datos de una tabla", title: "Read data from a table", theory: "`SELECT` chooses which columns to show, and `FROM` names the table. `ORDER BY` sorts rows; `LIMIT` caps how many are returned.", instructions: "Run the query to show the first and last names of the first two actors, ordered by `actor_id`." },
    { sourceTitle: "Escoger columnas específicas", title: "Choose specific columns", theory: "Selecting specific columns returns only the data you need. This exercise uses `SELECT`, `FROM`, `ORDER BY`, and `LIMIT`.", instructions: "Complete the query to show `title` and `release_year` from `film`, ordered by `film_id` ascending, with at most two rows." },
    { sourceTitle: "Filtrar filas con WHERE", title: "Filter rows with WHERE", theory: "`WHERE` keeps only rows that meet a condition. Here, the condition compares an actor's ID with a number.", instructions: "Complete the condition to show the `first_name` of the actor whose `actor_id` is 5." },
    { sourceTitle: "Combinar selección y filtro", title: "Combine selection and filtering", theory: "You can select multiple columns and filter rows in the same query.", instructions: "Complete the query to select the requested actor information and filter it with a `WHERE` condition." },
  ],
  html: [
    { sourceTitle: "Anatom\u00eda de un documento HTML5", title: "Anatomy of an HTML5 document", theory: "An HTML5 document is a nested tree. `<!DOCTYPE html>` enables standards mode; `<html lang>` identifies the content language; `<head>` holds metadata, while `<body>` contains visible, interactive content. Put the UTF-8 declaration near the start of `<head>`.", instructions: "Review the required structure of a valid HTML5 document and the role of each section." },
    { sourceTitle: "Jerarqu\u00eda de encabezados, p\u00e1rrafos y \u00e9nfasis sem\u00e1ntico", title: "Heading hierarchy, paragraphs, and semantic emphasis", theory: "Headings describe the page outline, paragraphs group prose, and semantic emphasis conveys meaning. Nest headings in a logical order and use emphasis elements for meaning rather than appearance alone.", instructions: "Structure the content with a logical heading hierarchy, paragraphs, and semantic emphasis." },
    { sourceTitle: "Enlaces, navegaci\u00f3n relativa y anclas", title: "Links, relative navigation, and anchors", theory: "An anchor navigates to the URL in `href`. Relative URLs point within a site, and a fragment such as `#details` targets an element with a matching `id`. Link text should describe its destination.", instructions: "Complete the relative links and fragment target so users can navigate to the requested page sections." },
    { sourceTitle: "Im\u00e1genes accesibles y figuras", title: "Accessible images and figures", theory: "Alternative text communicates an image's purpose. Use `<figure>` and `<figcaption>` when an image and its caption form one unit; use empty alternative text for decorative images.", instructions: "Add the image description and caption using the appropriate accessible HTML elements." },
    { sourceTitle: "Listas ordenadas, desordenadas y de descripci\u00f3n", title: "Ordered, unordered, and description lists", theory: "Use `<ol>` when item order matters, `<ul>` for an unordered group, and `<dl>` for terms paired with descriptions. Nest list items inside their parent list to keep the document structure valid.", instructions: "Choose and complete the list structures that match the content and keep nested items valid." },
  ],
  css: [
    { sourceTitle: "Reglas CSS, selectores b\u00e1sicos (elemento, .clase, #id) y agrupaci\u00f3n", title: "CSS rules, basic selectors (element, .class, #id), and grouping", theory: "A CSS rule pairs a selector with declarations inside braces. Type selectors target elements, class selectors are reusable, and ID selectors target a unique element. Group selectors with commas when they share declarations.", instructions: "Style the provided elements with the appropriate type, class, and ID selectors." },
    { sourceTitle: "Combinadores y selectores de atributo ( , >, +, ~, [attr=\"val\"])", title: "Combinators and attribute selectors (space, >, +, ~, [attr=\"value\"])", theory: "Combinators express relationships between elements: a space selects descendants, `>` direct children, `+` the next sibling, and `~` later siblings. Attribute selectors match elements by values or prefixes.", instructions: "Use the requested relationship and attribute selectors to target only the matching elements." },
    { sourceTitle: "Pseudoclases de estado/estructura y pseudoelementos (:hover, :focus-visible, :nth-child, ::before, ::after)", title: "State and structural pseudo-classes and pseudo-elements (:hover, :focus-visible, :nth-child, ::before, ::after)", theory: "Pseudo-classes select elements by state or position, such as `:hover`, `:focus-visible`, and `:nth-child()`. Pseudo-elements such as `::before` and `::after` style generated content without adding markup.", instructions: "Apply the requested pseudo-class and pseudo-element while preserving visible keyboard focus." },
    { sourceTitle: "Cascada, herencia, especificidad y selectores modernos (!important, inherit, :where(), :is())", title: "Cascade, inheritance, specificity, and modern selectors (!important, inherit, :where(), :is())", theory: "The cascade resolves competing declarations using origin, importance, specificity, and source order. Inherited values flow from ancestors; `:where()` adds zero specificity, while `:is()` takes the specificity of its most specific argument.", instructions: "Resolve the style conflict using inheritance, specificity, and cascade order." },
    { sourceTitle: "El modelo de caja y box-sizing: border-box (content, padding, border, margin y colapso de m\u00e1rgenes)", title: "The box model and box-sizing: border-box (content, padding, border, margin, and margin collapse)", theory: "The box model consists of content, padding, border, and margin. With `box-sizing: border-box`, the declared size includes padding and border; vertical margins may collapse between block elements.", instructions: "Set the requested dimensions and spacing, accounting for border-box sizing and margin collapse." },
  ],
  go: [
    { sourceTitle: "Anatom\u00eda de `package main`, `import \"fmt\"` y `fmt.Println` / `fmt.Printf`", title: "Anatomy of `package main`, `import \"fmt\"`, and `fmt.Println` / `fmt.Printf`", theory: "An executable Go program uses `package main`, imports needed packages, and starts in `func main()`. `fmt.Println` separates arguments with spaces and adds a newline; `fmt.Printf` uses format verbs.", instructions: "Review the required program structure and compare `fmt.Println` with `fmt.Printf`." },
    { sourceTitle: "Variables (`var`, `:=`), valores cero y constantes (`const`, `iota`)", title: "Variables (`var`, `:=`), zero values, and constants (`const`, `iota`)", theory: "Use `var` or short declaration `:=` for variables inside functions. Uninitialized variables receive their type zero value. Constants use `const`, and `iota` can generate consecutive constant values.", instructions: "Declare the requested variables and constants, then display their values." },
    { sourceTitle: "Tipos b\u00e1sicos (`int`, `float64`, `bool`, `string` UTF-8, `rune`) y conversiones expl\u00edcitas", title: "Basic types (`int`, `float64`, `bool`, UTF-8 `string`, `rune`) and explicit conversions", theory: "Go has distinct types including `int`, `float64`, `bool`, and `string`. Convert explicitly between numeric types. A `rune` represents a Unicode code point, while a string is UTF-8 encoded.", instructions: "Use the requested basic types and explicit conversion to produce the expected result." },
    { sourceTitle: "Operadores, alcance y utilidades de texto del paquete `strings`", title: "Operators, scope, and text utilities from the `strings` package", theory: "Operators combine values and comparisons produce booleans. Variables declared in a block have that block scope. The standard `strings` package provides helpers for common text transformations and checks.", instructions: "Complete the expression and use the appropriate `strings` helper to produce the requested output." },
    { sourceTitle: "Condicionales `if` con sentencia corta y `switch` moderno", title: "`if` conditionals with short statements and modern `switch`", theory: "Go `if` can include a short initialization statement whose scope is limited to the conditional. `switch` selects a matching case and does not fall through by default.", instructions: "Complete the conditional branches so each input produces the requested result." },
  ],
  "python-cientifico": [
    { sourceTitle: "Creaci\u00f3n de arreglos cient\u00edficos y tipos NumPy", title: "Creating scientific arrays and NumPy data types", theory: "NumPy arrays store typed values in a structured form. Create arrays with functions such as `np.array` and inspect `dtype` and `shape` to understand their data and dimensions.", instructions: "Create the requested NumPy array and inspect its values, shape, and data type." },
    { sourceTitle: "Indexaci\u00f3n booleana, m\u00e1scaras y `np.where`", title: "Boolean indexing, masks, and `np.where`", theory: "A boolean mask selects array elements whose corresponding condition is true. `np.where` can choose values based on a condition while keeping the operation vectorized.", instructions: "Build a boolean mask for the stated condition and use it to select or classify matching values." },
    { sourceTitle: "Broadcasting y funciones universales", title: "Broadcasting and universal functions", theory: "Broadcasting lets NumPy apply an operation to compatible array shapes without manually repeating values. Universal functions operate element by element.", instructions: "Use broadcasting and the requested NumPy function to calculate every array element." },
    { sourceTitle: "`reshape`, apilamiento y estad\u00edstica descriptiva", title: "`reshape`, stacking, and descriptive statistics", theory: "`reshape` changes array dimensions without changing its data when the element count is compatible. Stacking combines arrays along an axis, and descriptive functions summarize values.", instructions: "Reshape and combine the arrays, then calculate the requested descriptive statistic." },
    { sourceTitle: "Vectores, normas, producto punto y similitud coseno", title: "Vectors, norms, dot products, and cosine similarity", theory: "Vector norms measure magnitude, the dot product combines corresponding components, and cosine similarity compares direction. NumPy provides vectorized operations for these calculations.", instructions: "Calculate the requested vector magnitude, dot product, or cosine similarity with NumPy." },
  ],
  "express-node": [
    { sourceTitle: "Arquitectura as\u00edncrona de Node 20, process y EventEmitter", title: "Node 20 asynchronous architecture, process, and EventEmitter", theory: "Node.js runs JavaScript on an event loop and uses asynchronous APIs for I/O. The `process` object exposes runtime information; `EventEmitter` publishes and handles named events.", instructions: "Use process information and an event listener to produce the requested output." },
    { sourceTitle: "Buffers y streams en memoria con pipeline", title: "In-memory buffers and streams with pipeline", theory: "A `Buffer` represents bytes, while streams process data in chunks. `pipeline` connects streams and handles completion and errors across the flow.", instructions: "Connect the provided streams with `pipeline` and process the byte data as requested." },
    { sourceTitle: "Sistema de archivos as\u00edncrono con rutas relativas", title: "Asynchronous file system access with relative paths", theory: "Promise-based `node:fs` APIs read and write files without blocking the event loop. Resolve paths relative to a known directory and handle rejected operations explicitly.", instructions: "Use the asynchronous file API and the provided relative path to process the requested content." },
    { sourceTitle: "Servidor HTTP nativo y prueba loopback controlada", title: "Native HTTP server and controlled loopback test", theory: "Node native HTTP can create a server that sends status codes, headers, and bodies. A loopback test keeps the request local to the running process.", instructions: "Complete the local HTTP handler and verify the response through the provided loopback check." },
    { sourceTitle: "Aplicaci\u00f3n Express y m\u00e9todos HTTP con respuesta JSON", title: "Express application and HTTP methods with a JSON response", theory: "An Express application registers handlers for HTTP methods and paths. A route can send a JSON response with `res.json()`.", instructions: "Create the requested Express route and return the expected JSON response." },
  ],
  "ciberseguridad-ctf": [
    { sourceTitle: "Hacking \u00e9tico responsable, tr\u00edada CIA y anatom\u00eda de un reto CTF (`FLAG{...}`)", title: "Responsible ethical hacking, the CIA triad, and CTF challenge anatomy (`FLAG{...}`)", theory: "Ethical assessment requires explicit authorization, a defined scope, and responsible disclosure. The CIA triad describes confidentiality, integrity, and availability. A lab flag is an opaque token supplied by the exercise.", instructions: "Classify the example with the CIA triad and validate only the synthetic flag format provided by this offline lab." },
    { sourceTitle: "Reconocimiento de archivos y logs en el workspace del laboratorio", title: "File and log reconnaissance in the lab workspace", theory: "Local reconnaissance identifies artifacts and metadata. Enumerate only the assigned workspace, keep resolved paths beneath its root, and inspect logs as text without executing their contents.", instructions: "List synthetic workspace files and filter requested log events while keeping paths inside the lab root." },
    { sourceTitle: "Codificaciones esenciales: ASCII, Hex, Base64 y URL encoding", title: "Essential encodings: ASCII, hex, Base64, and URL encoding", theory: "ASCII maps characters to values; hexadecimal represents bytes, while Base64 and URL encoding provide reversible representations. Encoding does not provide confidentiality.", instructions: "Encode or decode the small provided artifact with the standard library, distinguishing representation from encryption." },
    { sourceTitle: "An\u00e1lisis HTTP controlado en laboratorio", title: "Controlled HTTP analysis in the lab", theory: "HTTP messages contain a method, path, headers, and body. This lab uses only a loopback probe to its temporary local server; it has no configurable host or external traffic.", instructions: "Inspect the represented HTTP request and response, then use the local health check to verify the result." },
    { sourceTitle: "Cifrados cl\u00e1sicos: C\u00e9sar y XOR con clave repetida", title: "Classical ciphers: Caesar and repeating-key XOR", theory: "A Caesar cipher shifts letters through a small alphabet; repeating-key XOR combines each byte with a repeated key. Both are weak educational transformations, not protection for real data.", instructions: "Reverse the provided educational transformation on the synthetic message within the local lab." },
  ],
};

const englishConcepts: Record<string, { title: string; description: string }[]> = {
  html: [
    { title: "HTML5 fundamentals", description: "Master HTML5 document anatomy, heading hierarchy, semantic emphasis, safe links, and accessible images with figures." },
    { title: "Semantic structure and lists", description: "Use ordered, unordered, and description lists, valid nesting, semantic page regions, and specialized text semantics." },
    { title: "Accessible data tables", description: "Build semantic tables with captions, headers, sections, scopes, merged cells, header associations, and accessible scrolling." },
    { title: "Modern forms and native validation", description: "Build accessible HTML5 forms with associated labels, typed inputs, selection controls, fieldsets, declarative validation, and help text." },
    { title: "Multimedia and secure embedding", description: "Use native audio and video with captions, responsive images, lazy loading, secure frames, and semantic inline SVG." },
    { title: "Web accessibility and technical SEO", description: "Support keyboard navigation and ARIA, add essential SEO metadata, and provide structured data with JSON-LD." },
    { title: "Modern HTML, native interaction, and architecture", description: "Use native disclosures and dialogs, reusable fragments and data attributes, and optimize document performance." },
  ],
  css: [
    { title: "Fundamentals and the cascade", description: "Master CSS rules, basic and attribute selectors, combinators, pseudo-classes, pseudo-elements, inheritance, and specificity." },
    { title: "Box model, units, and flow", description: "Work with the box model, border-box sizing, margin collapse, relative units, fluid type, display, and overflow." },
    { title: "Color, typography, and visual themes", description: "Use modern color models, accessible contrast, web typography, custom properties, and synchronized light and dark themes." },
    { title: "One-dimensional layout with Flexbox", description: "Align and distribute items with Flexbox axes, gaps, wrapping, sizing controls, and production layout patterns." },
    { title: "Two-dimensional layout with CSS Grid", description: "Build two-dimensional layouts with flexible tracks, named areas, automatic responsive grids, alignment, and subgrid." },
    { title: "Positioning, responsive design, and motion", description: "Use positioning and stacking, mobile-first media and container queries, transitions, keyframes, and reduced-motion preferences." },
    { title: "Modern CSS architecture without frameworks", description: "Use cascade layers, relational selectors, accessible touch targets, focus states, logical properties, and a small CSS design system." },
  ],
  go: [
    { title: "Getting started with Go", description: "Move from Go fundamentals toward idiomatic, deterministic Go programs." },
    { title: "Control flow and functions", description: "Make decisions, iterate, and organize code with Go conditionals, loops, functions, and closures." },
    { title: "Collections and efficient data handling", description: "Work efficiently with arrays, slices, maps, Unicode strings, and the standard library." },
    { title: "Structs, pointers, and methods", description: "Model data with structs, use pointers safely, define methods, and organize packages." },
    { title: "Interfaces and idiomatic error handling", description: "Compose behavior with interfaces and handle errors as values using Go's standard patterns." },
    { title: "Generics and practical standard library", description: "Use generic constraints, file APIs, JSON serialization, and regular expressions." },
    { title: "Concurrency, synchronization, and Go testing", description: "Coordinate goroutines with channels, contexts, synchronization primitives, and deterministic checks." },
  ],
  "python-cientifico": [
    { title: "NumPy and vectorized scientific computing", description: "Create homogeneous arrays, filter measurements, apply vectorized operations, and summarize signals by axis." },
    { title: "Numerical linear algebra", description: "Measure vector magnitudes, transform matrices, and solve linear systems with stable numerical tools." },
    { title: "Tabular analysis with Pandas", description: "Build scientific tables, filter and clean data, aggregate groups, and combine measurements." },
    { title: "Scientific visualization with Matplotlib", description: "Create reproducible figures with Figure and Axes, clear charts, multiple panels, and safe PNG export." },
    { title: "Probability, simulation, and statistics", description: "Run reproducible simulations and describe distributions, associations, and uncertainty with SciPy." },
    { title: "Numerical methods with SciPy", description: "Interpolate measurements, fit models, find roots, optimize functions, and integrate dynamic systems." },
    { title: "Reproducible scientific workflow", description: "Read and write controlled files, analyze time series, and present reproducible conclusions with a model and figure." },
  ],
  "express-node": [
    { title: "Node.js backend fundamentals", description: "Understand the event loop, streams, files, and native HTTP." },
    { title: "Getting started with Express", description: "Build REST routes with parameters, status codes, and JSON responses." },
    { title: "Middleware and error handling", description: "Compose middleware, carry request context, and centralize error handling." },
    { title: "Modular REST architecture", description: "Organize routers and application layers, validate input, and paginate deterministically." },
    { title: "Persistence and data handling", description: "Build CRUD repositories, write JSON atomically, and use parameterized queries." },
    { title: "Security and authentication in Express", description: "Apply defensive limits, password hashing, signed tokens, roles, and rate limiting." },
    { title: "Testing, observability, and an API project", description: "Test integrations, correlate logs, and build a small REST API." },
  ],
  "ciberseguridad-ctf": [
    { title: "Responsible ethical hacking, the CIA triad, and CTF challenge anatomy (`FLAG{...}`)", description: "Learn authorization and scope, the confidentiality, integrity, and availability triad, and synthetic flag validation." },
    { title: "Classical ciphers, hashing, and randomness", description: "Study educational ciphers, hashes, HMAC, and secure token generation with local synthetic data." },
    { title: "SQL injection in in-memory SQLite", description: "Recognize unsafe SQL concatenation and practice parameterized queries in a local in-memory database." },
    { title: "Path traversal confined to the workspace", description: "Understand path traversal and related access-control risks within a bounded lab workspace." },
    { title: "JWT anatomy and algorithm validation in a local simulator", description: "Inspect token structure and validate signatures, algorithms, and claims in an offline simulator." },
    { title: "Finding secrets in fictional configurations", description: "Review fictional configuration and logs, detect exposed secrets, and apply defensive handling." },
    { title: "CTF mission 1: web chain, SQL injection, and JWT in a simulated app", description: "Apply lab concepts in a simulated application and connect findings with defensive remediations." },
  ],
  python: [
    { title: "Python fundamentals", description: "Display text, store values, calculate, and build simple messages." },
    { title: "Conditions and decisions", description: "Compare values and choose which instructions to run with `if`, `elif`, and `else`." },
    { title: "Loops and iteration", description: "Repeat instructions with `for` and `while`, and control each iteration with `break` and `continue`." },
    { title: "Functions", description: "Organize reusable code with functions, parameters, return values, and local scope." },
    { title: "Data collections", description: "Group items in lists, tuples, and sets, and represent related data with dictionaries." },
    { title: "Classes and objects", description: "Model related data and behavior with classes, instances, methods, and inheritance." },
    { title: "Advanced Python and design", description: "Process data on demand, manage resources, and validate input." },
  ],
  javascript: [
    { title: "Getting started with JavaScript", description: "Display information, store values, and use basic data to solve small problems." },
    { title: "Conditions and loops", description: "Choose which code to run and repeat instructions with conditionals, `switch`, and loops." },
    { title: "Functions and scope", description: "Define functions, accept parameters, return results, and understand lexical scope." },
    { title: "Arrays and collections", description: "Iterate over, transform, filter, and summarize collections with array methods." },
    { title: "Objects and properties", description: "Group related data and behavior with objects, methods, destructuring, and spread syntax." },
    { title: "Scope, this, and prototypes", description: "Understand execution contexts, closures, function declarations, and the prototype chain." },
    { title: "Asynchronous JavaScript", description: "Use the event loop, promises, and `async/await` to coordinate tasks that finish later." },
  ],
  typescript: [
    { title: "Getting started with TypeScript", description: "Display information, recognize basic types, and describe data with annotations." },
    { title: "Functions and unions", description: "Type parameters and return values, and combine types to model flexible inputs." },
    { title: "Interfaces, classes, and objects", description: "Define object shapes, extend contracts, and encapsulate state with classes." },
    { title: "Generics and utility types", description: "Write functions, interfaces, and classes that preserve type information across values." },
    { title: "Enums, literals, and type narrowing", description: "Model limited options and narrow types to work with safer values." },
    { title: "Promises and asynchrony", description: "Type promises and coordinate operations with `async`, `await`, and `Promise.all`." },
    { title: "Modules and advanced types", description: "Organize code and transform types with utilities, optional access, and `keyof`." },
  ],
  java: [
    { title: "Java fundamentals", description: "Understand the main class, the `main` method, and ways to display information." },
    { title: "Variables and data types", description: "Store numbers, text, and boolean values; combine variables with constants and operations." },
    { title: "Conditions and decisions", description: "Choose which instructions to run with `if`, `else`, `switch`, and boolean operators." },
    { title: "Loops and iteration", description: "Repeat tasks with `for`, `while`, and `do-while`, and control loops with `break` and `continue`." },
    { title: "Arrays", description: "Group values of the same type, access them by index, and iterate over them." },
    { title: "Classes and objects", description: "Define classes, create instances, initialize fields, and organize behavior in methods." },
    { title: "Methods", description: "Break work into reusable methods that accept parameters and return results." },
  ],
  c: [
    { title: "C fundamentals", description: "Compile a first program, declare variables, display values, and perform calculations." },
    { title: "Conditions and loops", description: "Control flow with `if`, `switch`, `while`, `for`, `break`, and `continue`." },
    { title: "Pointers and addresses", description: "Get addresses, read and change values through pointers, and pass addresses to functions." },
    { title: "Arrays and strings", description: "Store and iterate over sequences, and work with null-terminated C strings." },
    { title: "Functions", description: "Declare functions, return results, pass arguments, and use pointers to change caller data." },
    { title: "Structures", description: "Define custom data types that group related values and provide access to their fields." },
    { title: "Dynamic memory", description: "Allocate, initialize, resize, and free dynamic memory with `malloc`, `calloc`, `realloc`, and `free`." },
  ],
  cpp: [
    { title: "C++ fundamentals", description: "Display text, declare values, work with strings, and perform basic operations." },
    { title: "Conditions and loops", description: "Make decisions and repeat instructions with conditionals and loops." },
    { title: "Arrays and collections", description: "Iterate over sequences and choose between fixed-size arrays and dynamic vectors." },
    { title: "Functions", description: "Define reusable functions, pass arguments, return values, and practice overloading." },
    { title: "Pointers and references", description: "Get addresses, access values, and change data through references and pointers." },
    { title: "Classes and polymorphism", description: "Model types with classes, constructors, encapsulation, inheritance, and virtual methods." },
    { title: "Templates and the standard library", description: "Organize data with structures and containers, and reuse algorithms with templates." },
  ],
  rust: [
    { title: "Getting started with Rust", description: "Write your first program, use variables, and perform simple calculations." },
    { title: "Ownership and borrowing", description: "Understand how Rust moves values and how references can share or change them." },
    { title: "Structs and traits", description: "Group data in structs, define methods, and share behavior with traits." },
    { title: "Enums and pattern matching", description: "Represent alternatives with enums and handle each case exhaustively with `match`." },
    { title: "Recoverable errors", description: "Represent failures with `Result` and `Option`, and propagate errors without unexpected stops." },
    { title: "Concurrency with the standard library", description: "Run tasks simultaneously with threads, channels, and safe shared-state types." },
    { title: "Abstractions and advanced Rust", description: "Build safe abstractions with iterators, generics, lifetimes, and tests." },
  ],
  sql: [
    { title: "SQL query fundamentals", description: "Read data, choose columns, and filter rows in a relational database." },
    { title: "Ordering and pagination", description: "Define stable ordering, remove duplicates, and limit results with `LIMIT` and `OFFSET`." },
    { title: "Text, patterns, and NULL values", description: "Search text, use string functions, and filter missing values, sets, and ranges." },
    { title: "Relationships between tables", description: "Combine related rows with `INNER JOIN` and `LEFT JOIN` across multiple tables." },
    { title: "Aggregate functions", description: "Calculate over row groups to find totals, averages, and extremes." },
    { title: "Grouping and filtering summaries", description: "Summarize rows with `GROUP BY` and filter resulting groups with `HAVING`." },
    { title: "Subqueries and analytical SQL", description: "Combine subqueries, CTEs, and window functions to rank rows and compute running totals." },
  ],
};

export function localizeLesson(locale: Locale, language: string, lesson: Lesson, backendLocalized = false): Lesson {
  if (locale !== "en" || backendLocalized) return lesson;
  const extraLessonCopies: Record<string, LessonCopy[]> = {
    html: htmlCssHtmlLessons,
    css: htmlCssCssLessons,
    typescript: typescriptLessonCopy,
    java: javaLessonCopy,
    c: cLessonCopy,
    cpp: cppLessonCopy,
    python: pythonJavascriptLessonCopy.python,
    javascript: pythonJavascriptLessonCopy.javascript,
    rust: rustSqlLessonCopies.rust,
    sql: rustSqlLessonCopies.sql,
    "express-node": expressCtfLessons["express-node"],
    "ciberseguridad-ctf": expressCtfLessons["ciberseguridad-ctf"],
    go: goScientificLessonCopy.go,
    "python-cientifico": goScientificLessonCopy["python-cientifico"],
  };
  const copy = englishLessons[language]?.find((entry) => entry.sourceTitle === lesson.title)
    ?? extraLessonCopies[language]?.find((entry) => entry.sourceTitle === lesson.title);
  if (!copy) return lesson;
  return {
    ...lesson,
    title: copy.title,
    content: !lesson.content
      ? lesson.content
      : { ...lesson.content, theory: copy.theory, instructions: copy.instructions },
  };
}

export function localizeFirstConcept<T extends { title: string; description: string; orderIndex: number }>(locale: Locale, language: string, concept: T, backendLocalized = false): T {
  const copy = locale === "en" && !backendLocalized ? englishConcepts[language]?.[concept.orderIndex - 1] : undefined;
  return copy ? { ...concept, ...copy } : concept;
}
