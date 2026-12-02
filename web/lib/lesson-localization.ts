import type { Lesson } from "@/lib/backend";
import type { Locale } from "@/lib/i18n";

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
};

const englishConcepts: Record<string, { title: string; description: string }[]> = {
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

export function localizeLesson(locale: Locale, language: string, lesson: Lesson): Lesson {
  if (locale !== "en") return lesson;
  const copy = englishLessons[language]?.find((entry) => entry.sourceTitle === lesson.title);
  if (!copy) return lesson;
  return {
    ...lesson,
    title: copy.title,
    content: lesson.content?.exercises?.length || !lesson.content
      ? lesson.content
      : { ...lesson.content, theory: copy.theory, instructions: copy.instructions },
  };
}

export function localizeFirstConcept<T extends { title: string; description: string; orderIndex: number }>(locale: Locale, language: string, concept: T): T {
  const copy = locale === "en" ? englishConcepts[language]?.[concept.orderIndex - 1] : undefined;
  return copy ? { ...concept, ...copy } : concept;
}
