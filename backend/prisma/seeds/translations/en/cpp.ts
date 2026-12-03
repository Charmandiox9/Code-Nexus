import type { CurriculumTranslationSeed } from '../../types';

type TaskCopy = { title:string; prompt:string; hint:string };
type LessonSpec = { source:string; title:string; theory:string; ids:string[]; tasks:TaskCopy[]; context:string; comparison:string };
const task = (title:string,prompt:string,hint:string):TaskCopy => ({title,prompt,hint});
const spec = (source:string,title:string,theory:string,ids:string[],tasks:TaskCopy[],context:string,comparison:string):LessonSpec => ({source,title,theory,ids,tasks,context,comparison});

const basics = [
  task('Declare and print','Declare an integer and display its value with `std::cout`.','Use `int` for the whole-number value.'),
  task('Build a status line','Print a label followed by a variable.','Chain values with the stream insertion operator `<<`.'),
  task('Calculate a rectangle','Multiply the width and height and display the area.','Use `*` and send the result to `std::cout`.'),
  task('Print text','Store the requested text in a `std::string` and display it.','Include `<string>` and keep the text in double quotes.'),
];
const control = [
  task('Choose a branch','Display Approved when the score is at least 60; otherwise display Retry.','Check the boundary value too.'),
  task('Combine rules','Allow access only when the account is active and the level is at least 3.','Use `&&` to require both conditions.'),
  task('Select with switch','Map code 2 to Edit and any other code to Unknown.','Include a `default` branch.'),
  task('Count with while','Display 3, 2, and 1 with a `while` loop.','Decrement the counter on each iteration.'),
];
const functionTasks = [
  task('Return a calculation','Define a function that doubles an integer, then call it.','Return the result to the caller.'),
  task('Use a default argument','Give a function a default step of 2 and call it with one argument.','Place the default value in the function declaration.'),
  task('Overload by type','Overload `label` for integer and string values.','Parameter types distinguish the overloads.'),
  task('Pass a vector by reference','Append a value to a vector through a reference parameter.','Use `&` in the parameter type.'),
];
const vectorTasks = [
  task('Read an array element','Print the third element of the supplied fixed-size array.','The third element uses index 2.'),
  task('Sum an array','Add all values in the sequence and display the total.','Initialize the accumulator before the loop.'),
  task('Grow a vector','Append the requested value to a vector and display its size.','Use `push_back` to add an element.'),
  task('Find a maximum','Find and display the largest value in the supplied sequence.','Initialize the maximum from the first element.'),
];
const mapTasks = [
  task('Write a template','Create a function template that returns the larger of two values.','Use one type parameter for both values.'),
  task('Count map entries','Store two key/value pairs in a map and display its size.','Include `<map>` and use distinct keys.'),
  task('Filter a vector','Copy only even values into a result vector and display its count.','Use modulo to identify even values.'),
  task('Own a dynamic array','Allocate an integer array with `unique_ptr` and display its first value.','Use `make_unique` for array ownership.'),
];
const pointerTasks = [
  task('Read through a pointer','Display the value referenced by an initialized pointer.','Use `&` to get the address and `*` to dereference it.'),
  task('Modify through a pointer','Change a value to 20 through its pointer.','Assign to `*p`.'),
  task('Swap by reference','Swap two values through reference parameters.','A reference parameter aliases the caller’s object.'),
  task('Advance a pointer','Traverse the supplied array with a pointer and display the requested value.','Advance by one element and stay within the array.'),
];
const classTasks = [
  task('Create an object','Define a class with a field, create an instance, and display the field.','Use the class constructor to create the object.'),
  task('Initialize a member','Give a class a constructor that initializes its member, then display it.','Initialize members in the constructor initializer list.'),
  task('Reuse a base method','Derive a class and call the requested inherited behavior.','Use public inheritance for the interface in this exercise.'),
  task('Dispatch virtually','Override a virtual method and call it through the base interface.','Mark the derived method with `override`.'),
];
const sharedPtrTasks = [
  task('Share an integer','Create two `shared_ptr` owners of integer 9 and print its value and owner count.','Copy the `shared_ptr`; do not use `new` directly.'),
  task('Observe without owning','Create a `weak_ptr` from a `shared_ptr` and display whether `lock` succeeds.','Use `lock()` in a condition.'),
  task('Release shared ownership','Display how many owners remain after resetting one copy.','Call `reset()` on the copy.'),
  task('Avoid an ownership cycle','Display `observer` through a valid `weak_ptr` reference.','`weak_ptr::lock` creates temporary access to the object.'),
];
const operatorTasks = [
  task('Compare two points','Implement `operator==` so `{1,2}` equals `{1,2}`.','Compare both fields in a `const` method.'),
  task('Add two measurements','Overload `operator+` to add 6 and 8, then display the total.','Return another value containing the sum.'),
  task('Read without mutation','Define a `const` method that returns the value 12.','Add `const` after the method signature.'),
  task('Format with an operator','Overload `operator<<` to print `Measure{5}` as `M=5`.','Declare the overload outside the structure and accept `ostream&`.'),
];
const abstractTasks = [
  task('Implement an interface','Define a virtual contract and a concrete class that returns 11.','Mark the derived method with `override`.'),
  task('Use virtual dispatch','Store a derived object behind `unique_ptr<Base>` and call its method.','Declare a pure virtual function in `Base`.'),
  task('Automatic cleanup','Create an object whose destructor prints `done`.','The automatic owner destroys it when its scope ends.'),
  task('Combine implementations','Add 2 and 5 using two objects that share an interface.','Store base-class pointers in a vector.'),
];
const algorithmTasks = [
  task('Sort values','Sort 7, 2, and 5, then display the first value.','Use `std::sort` on the `begin` and `end` iterators.'),
  task('Sum with accumulate','Sum the values 3, 4, and 5.','Include `<numeric>`.'),
  task('Find an element','Check whether 6 occurs in the vector `{1, 6, 9}`.','Compare the result of `find` with `end`.'),
  task('Integrate STL algorithms','Filter even values and display their sum.','Use `copy_if` and `accumulate`.'),
];
const templateClassTasks = [
  task('Create a box','Define a `Box<T>` template and store the integer 9.','Declare `template<class T>` before the struct.'),
  task('Combine two types','Create `Pair<int, string>` with the values 2 and `ok`.','The `Pair` template must have type parameters `A` and `B`.'),
  task('Write a generic function','Write a function template that returns the larger of 4 and 8.','Compare both arguments inside the function.'),
  task('Integrate a type and method','Implement a generic class with a `value()` method that returns 6.','The method can return its `T` member.'),
];
const lambdaTasks = [
  task('Capture by value','Capture `base = 3` by value and calculate the result for `x = 4`.','Use `[base]` as the capture list.'),
  task('Capture by reference','Increment `counter` from a lambda and display its new value.','Capture it with `[&counter]`.'),
  task('Use `std::function`','Store a lambda that triples an integer and apply it to 5.','Use the signature `std::function<int(int)>`.'),
  task('Integrate with `transform`','Apply a lambda that doubles each value, then sum the results.','Combine `transform` and `accumulate`.'),
];
const moveTasks = [
  task('Move text','Move `cpp17` into another string and display the destination.','Include `<utility>` and use `std::move`.'),
  task('Move a vector','Move a vector of three integers and display its last element.','The destination vector receives the elements.'),
  task('Move constructor','Move a string and display the destination length.','`std::string` provides a move constructor.'),
  task('Use the destination owner','Move the value 21 from a `unique_ptr` and check the destination owner.','After the move, use the new owner.'),
];
const optionalTasks = [
  task('Read an optional','Use `value_or` to display 0 when there is no value.','Declare an empty `std::optional<int>`.'),
  task('Store an optional value','Create an optional containing 17 and display the value.','Initialize the optional with the integer.'),
  task('Visit alternatives','Create a variant holding the string `ok` and display the active alternative.','Use `std::visit` with a generic lambda.'),
  task('Destructure a pair','Use structured bindings to display the sum of 4 and 6.','Include `<utility>` and write `auto [a, b]`.'),
];
const exceptionTasks = [
  task('Throw and catch','Throw `runtime_error` with message `no data` and display it in `catch`.','Catch by `const std::runtime_error&`.'),
  task('Validate division','If the divisor is zero, throw `runtime_error` and print `zero divisor` in the handler.','Check the divisor before dividing.'),
  task('Keep an RAII resource','Create an object whose destructor prints `released`, then let it leave scope.','The destructor runs automatically when the block ends.'),
  task('Integrate error recovery','Throw an exception if the value is negative; for -1, catch it and display `rejected`.','Combine a condition, `throw`, and `catch`.'),
];
const fileTasks = [
  task('Write a relative file','Write `start` to `state.txt` with `ofstream` and display `Saved`.','Include `<fstream>`, check the stream, and write with `<<`.'),
  task('Read a line with ifstream','Create `data.txt` containing `one two`, read its full line with `getline`, and display it.','Use `ofstream` to prepare the file and `ifstream` to read it.'),
  task('Parse two integers','Read `12,8` from a stringstream, split the fields, and display their sum.','Read each field as text using a comma delimiter, then convert with `stoi`.'),
  task('Integrate multiple lines','Write two lines to `summary.txt`, read them with `getline`, and display their total character count.','Add `line.size()` inside a `while (getline(...))` loop.'),
];

const lessons: LessonSpec[] = [
  spec('Tu primer programa en C++17 y `std::cout`','Your first C++17 program and `std::cout`','A C++ program starts in `main`. Include `<iostream>` to use `std::cout` for standard output. The insertion operator `<<` sends text or values to the stream.', ['tu-primer-programa-en-c--practica-1','tu-primer-programa-en-c--practica-2','tu-primer-programa-en-c--practica-3','tu-primer-programa-en-c--practica-4'], basics, 'This lesson introduces the program entry point and standard output in C++17.', 'Use `std::cout` with `<<` to write values; the stream adds no line break unless you insert one.'),
  spec('Variables, `auto`, `const` y `constexpr`','Variables, `auto`, `const`, and `constexpr`','A variable has a type and a name; initialization gives it its first value. `auto` asks the compiler to infer the type from the initializer. `const` prevents modification through that name, while `constexpr` marks values that can be evaluated at compile time.', ['declarar-una-variable-entera-practica-1','declarar-una-variable-entera-practica-2','declarar-una-variable-entera-practica-3','declarar-una-variable-entera-practica-4'], basics, 'This lesson declares values and distinguishes inferred, constant, and compile-time values.', 'Use `const` for a value that must not be changed and `constexpr` when a compile-time constant is required.'),
  spec('`std::string` y operaciones con texto','`std::string` and text operations','`std::string` stores a managed sequence of characters. Include `<string>` to use it, combine text with `+`, and send the result to `std::cout`. Unlike a C-style character array, a string manages its own storage and length.', ['guardar-texto-con-std-string-practica-1','guardar-texto-con-std-string-practica-2','guardar-texto-con-std-string-practica-3','guardar-texto-con-std-string-practica-4'], basics, 'This lesson stores, combines, and displays text with the standard string type.', 'A `std::string` tracks its length; a C-style string relies on a null terminator.'),
  spec('Operadores, división entera vs punto flotante y `static_cast`','Operators, integer versus floating-point division, and `static_cast`','Arithmetic operators calculate results from numeric operands. Dividing two integers discards the fractional part. Convert an operand with `static_cast<double>` before division when a floating-point result is needed.', ['calcular-con-operadores-practica-1','calcular-con-operadores-practica-2','calcular-con-operadores-practica-3','calcular-con-operadores-practica-4'], basics, 'This lesson uses arithmetic operators and explicit conversions to control numeric results.', 'Casting the result after integer division is too late; convert an operand before the division.'),
  spec('Condicionales `if` con inicializador, `switch` y operador ternario','`if` conditionals with an initializer, `switch`, and the ternary operator','An `if` statement runs a branch when its condition is true; an initializer can declare a value whose scope is limited to that conditional. `switch` selects a matching case and does not fall through by default. The ternary operator `condition ? a : b` chooses one of two expressions.', ['sentencias-if-else-practica-1','sentencias-if-else-practica-2','sentencias-if-else-practica-3','sentencias-if-else-practica-4'], control, 'This lesson selects behavior using conditions, `switch`, and a conditional expression.', 'Prefer `if` for general conditions; `switch` is useful for discrete values, and the ternary operator is an expression.'),
  spec('Bucles clásicos y `range-based for`','Classic loops and `range-based for`','C++ provides `for`, `while`, and `do-while` loops for repetition. A range-based `for` visits each element without an explicit index. Use a reference when the loop should modify an element and a `const` reference when it should only read it.', ['bucles-for-practica-1','bucles-for-practica-2','bucles-for-practica-3','bucles-for-practica-4'], control, 'This lesson repeats instructions and traverses ranges using appropriate loop forms.', 'A range-based loop avoids manual index handling; classic `for` is useful when the index or step is part of the task.'),
  spec('Funciones, sobrecarga, valores por defecto y paso por referencia','Functions, overloading, default arguments, and pass-by-reference','Functions organize reusable work behind a signature. Overloads share a name but use different parameter lists. Default arguments provide omitted trailing values. A reference parameter such as `int&` aliases the caller’s object, so updates affect the original.', ['definir-y-llamar-una-funci-n-practica-1','definir-y-llamar-una-funci-n-practica-2','definir-y-llamar-una-funci-n-practica-3','definir-y-llamar-una-funci-n-practica-4'], functionTasks, 'This lesson combines function signatures with overloads, default parameters, and references.', 'Parameter types distinguish overloads; reference parameters alias caller data, while value parameters are copies.'),
  spec('`std::vector` y `std::array`','`std::vector` and `std::array`','`std::array<T, N>` stores a fixed number of elements known at compile time. `std::vector<T>` manages a sequence that can grow or shrink. Both provide indexed access and iterators; use `size()` to get the number of elements and keep indices in range.', ['agregar-elementos-a-un-std-vector-practica-1','agregar-elementos-a-un-std-vector-practica-2','agregar-elementos-a-un-std-vector-practica-3','agregar-elementos-a-un-std-vector-practica-4'], vectorTasks, 'This lesson selects between fixed-size arrays and dynamic vectors and operates on their elements.', '`std::array` has a fixed extent; `std::vector` owns a resizable sequence.'),
  spec('Diccionarios y conjuntos: `std::map`, `std::unordered_map` y `std::set`','Dictionaries and sets: `std::map`, `std::unordered_map`, and `std::set`','`std::map` stores unique keys in sorted order. `std::unordered_map` stores unique keys in a hash table without sorted iteration order, and `std::set` stores unique sorted values. Choose based on whether you need key-value lookup, uniqueness, or ordered traversal.', ['mapas-y-diccionarios-practica-1','mapas-y-diccionarios-practica-2','mapas-y-diccionarios-practica-3','mapas-y-diccionarios-practica-4'], mapTasks, 'This lesson stores and retrieves values with associative containers.', 'A `map` keeps keys ordered; an `unordered_map` favors hash lookup and makes no sorted-order guarantee.'),
  spec('Algoritmos esenciales de `<algorithm>` y `<numeric>`','Essential algorithms from `<algorithm>` and `<numeric>`','Standard algorithms operate on iterator ranges, usually `[begin, end)`. `std::sort` orders a range, `std::find` returns a matching iterator or `end()`, and `std::accumulate` combines values into a result. Include the header that declares each algorithm.', ['cpp-u3-new-1-Algoritm','cpp-u3-new-2-Algoritm','cpp-u3-new-3-Algoritm','cpp-u3-new-4-Algoritm'], algorithmTasks, 'This lesson uses standard algorithms to sort, search, filter, and summarize collections.', 'The end iterator is excluded from an algorithm range and represents “not found” for `find`.'),
  spec('Transformación declarativa en STL (`std::transform`, `std::copy_if` y erase-remove)','Declarative STL transformations with `std::transform`, `std::copy_if`, and erase-remove','`std::transform` applies an operation to each input element; `std::copy_if` copies values accepted by a predicate. The erase-remove idiom combines `std::remove_if` with a container’s `erase` function to remove matching values from a sequence container.', ['filtrar-valores-pares-en-un-vector-practica-1','filtrar-valores-pares-en-un-vector-practica-2','filtrar-valores-pares-en-un-vector-practica-3','filtrar-valores-pares-en-un-vector-practica-4'], mapTasks, 'This lesson expresses collection changes with standard-library algorithms and predicates.', 'The remove algorithms rearrange a range but do not erase elements from a container; finish the erase-remove idiom with `erase`.'),
  spec('Punteros crudos vs referencias en C++ moderno','Raw pointers versus references in modern C++','A reference is an alias that must be initialized and cannot be reseated. A raw pointer stores an address, may be null, and does not manage the object’s lifetime. Dereference a pointer only when it points to a live object; prefer references when nullability and reseating are unnecessary.', ['declarar-e-inicializar-un-puntero-practica-1','declarar-e-inicializar-un-puntero-practica-2','declarar-e-inicializar-un-puntero-practica-3','declarar-e-inicializar-un-puntero-practica-4'], pointerTasks, 'This lesson compares aliases and non-owning addresses in modern C++.', 'A reference cannot be null or reseated; a raw pointer can be null but does not own its target.'),
  spec('El principio RAII y destructores deterministas','The RAII principle and deterministic destructors','RAII ties a resource’s lifetime to an object. The object acquires or initializes its resource during construction and releases it in its destructor as the object leaves scope, including during exception unwinding. This gives cleanup a deterministic lifetime.', ['liberar-memoria-din-mica-con-delete-practica-1','liberar-memoria-din-mica-con-delete-practica-2','liberar-memoria-din-mica-con-delete-practica-3','liberar-memoria-din-mica-con-delete-practica-4'], pointerTasks, 'This lesson associates cleanup with object scope instead of manual release paths.', 'RAII releases resources at scope exit; manual cleanup can be skipped on early returns or exceptions.'),
  spec('Propiedad única con `std::unique_ptr`','Unique ownership with `std::unique_ptr`','`std::unique_ptr` expresses exclusive ownership of a dynamically allocated object. It cannot be copied, but ownership can be transferred by moving it. Prefer `std::make_unique` to construct the object, and use the owner to access its target.', ['reservar-un-arreglo-con-unique-ptr-practica-1','reservar-un-arreglo-con-unique-ptr-practica-2','reservar-un-arreglo-con-unique-ptr-practica-3','reservar-un-arreglo-con-unique-ptr-practica-4'], mapTasks, 'This lesson owns dynamic objects with a single movable smart pointer.', '`unique_ptr` owns its object; a raw pointer obtained with `get()` is non-owning.'),
  spec('Propiedad compartida con `std::shared_ptr` y `std::weak_ptr`','Shared ownership with `std::shared_ptr` and `std::weak_ptr`','`std::shared_ptr` shares an object’s lifetime through a reference count. `std::weak_ptr` observes without extending that lifetime and can prevent ownership cycles. Call `lock()` to obtain temporary shared access, then check whether the result is empty.', ['cpp-u4-new-1-Propieda','cpp-u4-new-2-Propieda','cpp-u4-new-3-Propieda','cpp-u4-new-4-Propieda'], sharedPtrTasks, 'This lesson distinguishes shared owners from non-owning observers.', '`shared_ptr` extends lifetime; `weak_ptr` does not, so always check the result of `lock()`.'),
  spec('Clases, encapsulación y listas de inicialización de miembros','Classes, encapsulation, and member initializer lists','A class groups data and behavior, while `private` and `public` control access. A constructor initializes a new object. Its member initializer list initializes fields before the constructor body and is required for reference and const members and members without a default constructor.', ['inicializar-objetos-con-un-constructor-practica-1','inicializar-objetos-con-un-constructor-practica-2','inicializar-objetos-con-un-constructor-practica-3','inicializar-objetos-con-un-constructor-practica-4'], classTasks, 'This lesson defines class state and initializes it through constructors.', 'The initializer list constructs members directly; assigning in the body happens after their initialization.'),
  spec('Sobrecarga de operadores y métodos `const`','Operator overloading and `const` methods','Operator overloading gives a user-defined type meaning for operators such as `==`, `+`, and `<<`. A `const` member function promises not to modify the object’s observable state and can be called on const objects. Keep overloaded behavior consistent with the type’s meaning.', ['cpp-u5-new-1-Sobrecar','cpp-u5-new-2-Sobrecar','cpp-u5-new-3-Sobrecar','cpp-u5-new-4-Sobrecar'], operatorTasks, 'This lesson defines natural operations and read-only behavior for user-defined types.', 'A const member function can inspect an object without changing it; mark it `const` after its parameter list.'),
  spec('Herencia, `virtual` y `override`','Inheritance, `virtual`, and `override`','Inheritance lets a derived class specialize a base class. Virtual functions dispatch according to the dynamic object type when called through a base pointer or reference. Mark an overriding method `override` so the compiler verifies that its signature matches a virtual base method.', ['habilitar-polimorfismo-con-virtual-practica-1','habilitar-polimorfismo-con-virtual-practica-2','habilitar-polimorfismo-con-virtual-practica-3','habilitar-polimorfismo-con-virtual-practica-4'], classTasks, 'This lesson extends base behavior and invokes derived implementations through virtual dispatch.', 'Overloading is resolved from a function signature; overriding replaces a virtual base implementation for a derived type.'),
  spec('Clases abstractas (`= 0`) e interfaces polimórficas con `std::unique_ptr<Base>`','Abstract classes (`= 0`) and polymorphic interfaces with `std::unique_ptr<Base>`','A pure virtual function declared with `= 0` makes a class abstract and requires concrete derived types to implement it. A virtual destructor enables correct destruction through a base pointer. `std::unique_ptr<Base>` can exclusively own derived objects behind a common interface.', ['cpp-u5-new-1-Clases a','cpp-u5-new-2-Clases a','cpp-u5-new-3-Clases a','cpp-u5-new-4-Clases a'], abstractTasks, 'This lesson defines a polymorphic contract and owns concrete implementations through a base pointer.', 'A virtual destructor is necessary for correct polymorphic destruction through a base pointer.'),
  spec('Plantillas de función (`template <typename T>`)','Function templates (`template <typename T>`)','A function template describes a family of functions parameterized by types or values. The compiler instantiates a concrete function when it can infer or is given the template arguments. Every operation used by the template must be valid for the supplied type.', ['plantillas-templates--practica-1','plantillas-templates--practica-2','plantillas-templates--practica-3','plantillas-templates--practica-4'], mapTasks, 'This lesson generalizes function behavior across compatible types.', 'The compiler checks the template body for each instantiated type; a template is not dynamically typed.'),
  spec('Plantillas de clase y múltiples parámetros de tipo','Class templates and multiple type parameters','A class template defines a reusable type parameterized by one or more types. Separate parameters can represent different member types, such as a key and a value. Supply the template arguments when declaring an instance unless deduction applies.', ['cpp-u6-new-1-Plantill','cpp-u6-new-2-Plantill','cpp-u6-new-3-Plantill','cpp-u6-new-4-Plantill'], templateClassTasks, 'This lesson models generic objects with one or more type parameters.', 'Template arguments determine the concrete member types at compile time.'),
  spec('Expresiones lambda, capturas y `std::function`','Lambda expressions, captures, and `std::function`','A lambda creates an unnamed callable object. Its capture list controls whether surrounding values are copied or accessed by reference. `std::function<Signature>` can store callable objects with a compatible signature, with possible type-erasure overhead.', ['cpp-u6-new-1-Expresio','cpp-u6-new-2-Expresio','cpp-u6-new-3-Expresio','cpp-u6-new-4-Expresio'], lambdaTasks, 'This lesson defines local behavior and passes it to algorithms or callable wrappers.', 'A value capture stores a copy; a reference capture accesses the original variable.'),
  spec('Semántica de movimiento y `std::move`','Move semantics and `std::move`','Move operations can transfer a resource instead of copying its contents. `std::move` itself does not move an object; it casts an expression so a move constructor or assignment can be selected. A moved-from object remains valid, but its value is generally unspecified.', ['cpp-u7-new-1-Semántic','cpp-u7-new-2-Semántic','cpp-u7-new-3-Semántic','cpp-u7-new-4-Semántic'], moveTasks, 'This lesson transfers resource-owning values efficiently between objects.', 'The cast from `std::move` enables a move operation; the destination constructor or assignment performs the transfer.'),
  spec('`std::optional`, `std::variant`, `std::visit` y Structured Bindings','`std::optional`, `std::variant`, `std::visit`, and structured bindings','`std::optional<T>` represents a value that may be absent. `std::variant` stores one value from a closed set of types, and `std::visit` invokes a visitor for the active alternative. Structured bindings unpack tuple-like values such as pairs into named variables.', ['cpp-u7-new-1-`std::op','cpp-u7-new-2-`std::op','cpp-u7-new-3-`std::op','cpp-u7-new-4-`std::op'], optionalTasks, 'This lesson represents optional values and type alternatives without sentinel values.', 'An optional represents presence or absence; a variant represents one active alternative from a fixed set.'),
  spec('Manejo de excepciones, `std::runtime_error` y seguridad básica con RAII','Exception handling, `std::runtime_error`, and basic RAII safety','Exceptions separate error handling from the normal return path. Throw `std::runtime_error` when an operation cannot proceed and catch it by const reference when the caller can recover. RAII objects release resources during stack unwinding.', ['cpp-u7-new-1-Manejo d','cpp-u7-new-2-Manejo d','cpp-u7-new-3-Manejo d','cpp-u7-new-4-Manejo d'], exceptionTasks, 'This lesson reports runtime failures and relies on scoped objects for cleanup.', 'RAII cleanup still runs while an exception unwinds the stack.'),
  spec('Lectura y escritura de archivos con `<fstream>` y parseo con `<sstream>','File input and output with `<fstream>` and parsing with `<sstream>`','`std::ofstream` writes files and `std::ifstream` reads them; their destructors close streams automatically. `std::getline` reads a full line, while `std::stringstream` splits or converts text in memory. Use relative paths in the isolated workspace and check that each stream opened successfully.', ['cpp-u7-new-1-Lectura ','cpp-u7-new-2-Lectura ','cpp-u7-new-3-Lectura ','cpp-u7-new-4-Lectura '], fileTasks, 'This lesson persists text in local files and parses delimited fields in memory.', 'File streams manage their resource lifetime with RAII; string streams parse text without opening a file.'),
];

const unitInfo: Record<string,{title:string;description:string}> = {
  'fundamentos-cpp':{title:'Modern C++17 from the ground up',description:'Use output, values, text, operators, and conversions in C++17 programs.'},
  'flujo-y-funciones-cpp':{title:'Control flow, functions, and references',description:'Make decisions, repeat work, and compose functions with arguments and references.'},
  'stl-contenedores-y-algoritmos':{title:'STL containers and algorithms',description:'Choose ordered or dynamic containers and transform data with standard algorithms.'},
  'memoria-y-raii-cpp':{title:'Modern memory management and RAII',description:'Compare non-owning pointers with references and manage resources with RAII and smart pointers.'},
  'poo-en-cpp':{title:'Object-oriented programming in C++',description:'Design encapsulated types, define operators, and use polymorphic contracts with virtual destructors.'},
  'plantillas-y-lambdas-cpp':{title:'Generic and functional programming',description:'Generalize algorithms and types, and express local behavior with lambdas and captures.'},
  'cpp17-avanzado':{title:'Advanced C++17 and robust code',description:'Use move semantics, optional and variant types, exceptions, and safe persistence with RAII.'},
};
const unitLessons: Record<string,LessonSpec[]> = {
  'fundamentos-cpp':lessons.slice(0,4), 'flujo-y-funciones-cpp':lessons.slice(4,7),
  'stl-contenedores-y-algoritmos':lessons.slice(7,11), 'memoria-y-raii-cpp':lessons.slice(11,15),
  'poo-en-cpp':lessons.slice(15,19), 'plantillas-y-lambdas-cpp':lessons.slice(19,22), 'cpp17-avanzado':lessons.slice(22,26),
};

const questions: Record<string,Array<{prompt:string;options:string[];explanation:string}>> = {
  'fundamentos-cpp':[
    {prompt:'Which function is the entry point of a C++ program?',options:['`main`','`start`','`run`','`cout`'],explanation:'The runtime starts the program by calling `main`.'},
    {prompt:'Which operator sends data to `std::cout`?',options:['`<<`','`>>`','`::`','`->`'],explanation:'The insertion operator sends a value to an output stream.'},
    {prompt:'Which keyword declares a value that cannot be reassigned?',options:['`const`','`mutable`','`auto`','`static`'],explanation:'`const` prevents modification through that name.'},
    {prompt:'What does `std::string` store?',options:['Dynamic text','Only one character','A function address','An open file'],explanation:'`std::string` manages a character sequence.'},
    {prompt:'What does `static_cast<double>(a)` do before division?',options:['Converts to floating point','Rounds down','Allocates dynamic memory','Reverses the operands'],explanation:'The conversion makes the division use floating-point arithmetic.'},
  ],
  'flujo-y-funciones-cpp':[
    {prompt:'Which keyword ends a `switch` case without continuing to the next label?',options:['`break`','`continue`','`const`','`default`'],explanation:'`break` exits the current switch.'},
    {prompt:'Which loop checks its condition before entering the body?',options:['`while`','`do-while`','`switch`','Always `if constexpr`'],explanation:'A `while` loop checks its condition before each iteration.'},
    {prompt:'What does a `T&` parameter allow a function to do?',options:['Modify the original object','Always copy the object','Store a null address','Change the argument type'],explanation:'A reference parameter aliases the object passed by the caller.'},
    {prompt:'What distinguishes valid overloads?',options:['Their parameter lists','Only the return type','The file name','The function body'],explanation:'The parameter list distinguishes overloads; return type alone is not enough.'},
    {prompt:'When is a default argument used?',options:['When the caller omits the argument','Only from `main`','When the function is virtual','When a lambda is captured'],explanation:'The default value supplies an omitted trailing argument.'},
  ],
  'stl-contenedores-y-algoritmos':[
    {prompt:'Which container can change its size dynamically?',options:['`std::vector`','`std::array`','`std::pair`','`std::tuple`'],explanation:'A vector manages a sequence whose size can change.'},
    {prompt:'What does `std::map` maintain?',options:['Ordered keys','Always duplicate keys','Only boolean values','Guaranteed random order'],explanation:'A map orders keys according to its comparator.'},
    {prompt:'What does `std::find` return when it does not find a value?',options:['The `end` iterator','The first element','A null pointer','The vector size'],explanation:'Iterator ranges represent an absent match with `end`.'},
    {prompt:'Which algorithm combines values into a result?',options:['`std::accumulate`','`std::transform`','`std::sort`','`std::copy_if`'],explanation:'`accumulate` folds the elements of a range into an accumulator.'},
    {prompt:'What does erase-remove do?',options:['Removes elements matching a predicate','Sorts the sequence','Converts a vector to an array','Copies a file'],explanation:'The remove algorithm followed by `erase` removes matching elements from a container.'},
  ],
  'memoria-y-raii-cpp':[
    {prompt:'What does a non-owning raw pointer represent?',options:['An indirect reference to an object','Automatic ownership in every case','An ordered container','An exception'],explanation:'A raw pointer stores an address but does not manage the target lifetime.'},
    {prompt:'When does an automatic object’s destructor run?',options:['When its scope ends','Only after `delete`','At compile time','Never for local objects'],explanation:'Automatic objects are destroyed when leaving their scope.'},
    {prompt:'What does `unique_ptr` guarantee?',options:['Exclusive ownership','Shared ownership','Free copying','Ordered access'],explanation:'A `unique_ptr` cannot be copied, so there is one owner.'},
    {prompt:'What does `weak_ptr` hold?',options:['A non-owning observation','A deep copy','The object by value','An exception'],explanation:'A weak pointer does not increase shared ownership.'},
    {prompt:'What does `make_unique` provide?',options:['Safe construction of a `unique_ptr`','Release of a raw pointer','Object sorting','An ownerless `weak_ptr`'],explanation:'`make_unique` constructs the object and its owner without a manual `new` expression.'},
  ],
  'poo-en-cpp':[
    {prompt:'Which access section restricts access to a member?',options:['`private`','`public`','`include`','`using`'],explanation:'A private member is not accessible from unrelated outside code.'},
    {prompt:'What selects a virtual implementation at runtime?',options:['Dynamic dispatch','Static overloading only','Implicit conversion','An alias template'],explanation:'Virtual calls resolve according to the dynamic object type.'},
    {prompt:'What marks a pure virtual function?',options:['`= 0`','`const`','`override`','`final`'],explanation:'Assigning `= 0` declares a pure virtual function.'},
    {prompt:'Why is a polymorphic base destructor usually virtual?',options:['To destroy derived objects correctly through the base','To duplicate the instance','To skip construction','To make the class a template'],explanation:'A virtual destructor enables correct dynamic destruction through a base pointer.'},
    {prompt:'What does `operator==` express?',options:['A comparison defined for the type','Object construction','File access','Multiple inheritance'],explanation:'An overload defines comparison semantics for the user-defined type.'},
  ],
  'plantillas-y-lambdas-cpp':[
    {prompt:'What does `template<typename T>` declare?',options:['A type parameter','A global variable','A file stream','A catch block'],explanation:'The type parameter lets a function or class be generic.'},
    {prompt:'What does `[x]` capture in a lambda?',options:['`x` by value','`x` by reference','Every variable','No variable'],explanation:'A value capture stores a copy of `x` in the lambda object.'},
    {prompt:'What can `std::function<int(int)>` store?',options:['A callable compatible with that signature','Only integers','A vector','An exclusive pointer'],explanation:'`std::function` wraps callable objects matching the declared signature.'},
    {prompt:'What can a class template contain?',options:['One or more type parameters','Only a virtual method','Only static members','Only one file'],explanation:'Class templates may accept multiple type parameters.'},
    {prompt:'Which algorithm works with a predicate lambda?',options:['`std::copy_if`','`std::cout`','`std::unique_ptr`','`std::getline`'],explanation:'`copy_if` copies values for which the predicate returns true.'},
  ],
  'cpp17-avanzado':[
    {prompt:'What does `std::move` do by itself?',options:['Casts to an rvalue to enable moving','Immediately moves all bytes','Destroys the object','Duplicates the resource'],explanation:'`std::move` is a cast; the destination operation performs the move.'},
    {prompt:'What does `std::optional<T>` represent?',options:['A `T` value that may be absent','A list of values','An open file','A required exception'],explanation:'`optional` explicitly models presence or absence.'},
    {prompt:'What does `std::visit` provide?',options:['Dispatch for the active `variant` alternative','File line reading','Shared ownership','Sorting'],explanation:'`visit` calls the visitor according to the active alternative.'},
    {prompt:'What kind of failure does `runtime_error` represent?',options:['A runtime error','A compiler syntax error','Normal program exit','A lossless conversion'],explanation:'`runtime_error` represents an error detected while a program runs.'},
    {prompt:'What closes an `ifstream` when it leaves scope?',options:['Its RAII destructor','`std::visit`','`std::move`','The compiler before execution'],explanation:'The stream destructor releases its associated resource.'},
    {prompt:'What does `std::getline(ifstream, line)` read?',options:['A complete line','Always one byte','An integer from stdin','The whole file as a number'],explanation:'`getline` reads characters through the line delimiter.'},
    {prompt:'What is `stringstream` used for?',options:['Parsing string data as a stream','Writing directly to the filesystem','Managing shared memory','Throwing errors'],explanation:'A string stream reads tokens from in-memory text.'},
  ],
};
const questionIdPrefix: Record<string,string> = {
  'fundamentos-cpp':'cpp-u1-concept-', 'flujo-y-funciones-cpp':'cpp-u2-concept-',
  'stl-contenedores-y-algoritmos':'cpp-u3-concept-', 'memoria-y-raii-cpp':'cpp-u4-concept-',
  'poo-en-cpp':'cpp-u5-concept-', 'plantillas-y-lambdas-cpp':'cpp-u6-concept-', 'cpp17-avanzado':'cpp-u7-concept-',
};
const examPracticalIds: Record<string,string[]> = {
  'fundamentos-cpp':['cpp-u1-exam-1','cpp-u1-exam-2'], 'flujo-y-funciones-cpp':['cpp-u2-exam-1','cpp-u2-exam-2'],
  'stl-contenedores-y-algoritmos':['cpp-u3-exam-1','cpp-u3-exam-2'], 'memoria-y-raii-cpp':['cpp-u4-exam-1','cpp-u4-exam-2'],
  'poo-en-cpp':['cpp-u5-exam-1','cpp-u5-exam-2'], 'plantillas-y-lambdas-cpp':['cpp-u6-exam-1','cpp-u6-exam-2'],
  'cpp17-avanzado':['cpp-u7-exam-1','cpp-u7-exam-2','cpp-u7-exam-3'],
};

const examTasks: Record<string,TaskCopy> = {
  'cpp-u1-exam-1':task('Solve an integrated case','Multiply the width and height, then label the result.','Use integer operands for an integer area.'),
  'cpp-u1-exam-2':task('Apply a variation','Use `std::string` to store and print a name.','Include the string header.'),
  'cpp-u2-exam-1':task('Solve an integrated case','Map code 2 to Edit and other values to Unknown.','Include a `default` case.'),
  'cpp-u2-exam-2':task('Apply a variation','Print 3, 2, and 1 with a `while` loop.','Decrement the counter.'),
  'cpp-u3-exam-1':task('Solve an integrated case','Append 9 to a vector and print its new size.','Use `push_back` and `size`.'),
  'cpp-u3-exam-2':task('Apply a variation','Allocate an integer array with `unique_ptr` and print its first value.','Use `make_unique` for array ownership.'),
  'cpp-u4-exam-1':task('Solve an integrated case','Write a function that swaps two integers through references.','Use a temporary variable.'),
  'cpp-u4-exam-2':task('Apply a variation','Read the second array value using pointer arithmetic.','Adding one advances by one element.'),
  'cpp-u5-exam-1':task('Solve an integrated case','Derive a class and call its inherited method.','Declare public inheritance.'),
  'cpp-u5-exam-2':task('Apply a variation','Overload `operator<<` to print `Medida{5}` as `M=5`.','Declare the overload outside the structure and accept an `ostream&`.'),
  'cpp-u6-exam-1':task('Solve an integrated case','Copy only even values into a result vector and print the count.','Use modulo to identify even values.'),
  'cpp-u6-exam-2':task('Apply a variation','Implement a generic class with a `value()` method that returns 6.','The method can return its `T` member.'),
  'cpp-u7-exam-1':task('Solve an integrated case','Move a string and display its length in the destination.','`std::string` has a move constructor.'),
  'cpp-u7-exam-2':task('Apply a variation','Use structured bindings to display the sum of 4 and 6.','Include `<utility>` and write `auto [a, b]`.'),
  'cpp-u7-exam-3':task('Persist and analyze a file','Write two lines to `resumen.txt`, read them with `getline`, and display the total character count.','Accumulate `line.size()` inside a `while (getline(...))` loop.'),
};

function itemCopies(item:LessonSpec) {
  const isCustom = item.ids[0].startsWith('cpp-u');
  const exampleIds = isCustom
    ? [item.ids[0].replace(/^cpp-u(\d)-new-1-(.*)$/, 'cpp-u$1-$2-example-1'), item.ids[0].replace(/^cpp-u(\d)-new-1-(.*)$/, 'cpp-u$1-$2-example-2')]
    : ['ejemplo-1','ejemplo-2'];
  const examplesByLesson: Record<string,Array<{id:string;title:string;explanation:string}>> = {
    'cpp-u3-new-1-Algoritm':[
      {id:'cpp-u3-Algoritm-example-1',title:'Sort and sum',explanation:'`sort` orders the range and `accumulate` traverses it.'},
      {id:'cpp-u3-Algoritm-example-2',title:'Search for a value',explanation:'`find` returns an iterator to the element, or `end` when it is absent.'},
    ],
    'cpp-u4-new-1-Propieda':[
      {id:'cpp-u4-Propieda-example-1',title:'Count owners',explanation:'Two `shared_ptr` objects share the same object.'},
      {id:'cpp-u4-Propieda-example-2',title:'Observe with a `weak_ptr`',explanation:'`lock` returns a temporary `shared_ptr` if the object is still alive.'},
    ],
    'cpp-u5-new-1-Sobrecar':[
      {id:'cpp-u5-Sobrecar-example-1',title:'Compare values',explanation:'`operator==` compares two instances by their state.'},
      {id:'cpp-u5-Sobrecar-example-2',title:'Add measurements',explanation:'A member operator can return a new object without modifying its operands.'},
    ],
    'cpp-u5-new-1-Clases a':[
      {id:'cpp-u5-Clases a-example-1',title:'Implement a contract',explanation:'A derived class implements the abstract operation.'},
      {id:'cpp-u5-Clases a-example-2',title:'Polymorphism with `unique_ptr`',explanation:'The shared interface lets code work uniformly with different implementations.'},
    ],
    'cpp-u6-new-1-Plantill':[
      {id:'cpp-u6-Plantill-example-1',title:'Generic pair',explanation:'The template stores two values of different types.'},
      {id:'cpp-u6-Plantill-example-2',title:'Generic container',explanation:'A type parameter determines the type of the stored element.'},
    ],
    'cpp-u6-new-1-Expresio':[
      {id:'cpp-u6-Expresio-example-1',title:'Filter with a lambda',explanation:'`copy_if` accepts a condition expressed as a lambda.'},
      {id:'cpp-u6-Expresio-example-2',title:'Store a callable',explanation:'`std::function` stores a compatible lambda.'},
    ],
    'cpp-u7-new-1-Semántic':[
      {id:'cpp-u7-Semántic-example-1',title:'Move a string',explanation:'The destination string receives the source contents.'},
      {id:'cpp-u7-Semántic-example-2',title:'Transfer a vector',explanation:'Moving the vector avoids copying its elements one by one.'},
    ],
    'cpp-u7-new-1-`std::op':[
      {id:'cpp-u7-`std::op-example-1',title:'Optional value',explanation:'`value_or` returns a fallback when the optional is empty.'},
      {id:'cpp-u7-`std::op-example-2',title:'Visit a variant',explanation:'`std::visit` selects an operation for the active alternative.'},
    ],
    'cpp-u7-new-1-Manejo d':[
      {id:'cpp-u7-Manejo d-example-1',title:'Catch an error',explanation:'The `catch` block handles a `runtime_error` exception.'},
      {id:'cpp-u7-Manejo d-example-2',title:'Clean up at scope exit',explanation:'The RAII destructor runs even when an exception is thrown.'},
    ],
    'cpp-u7-new-1-Lectura ':[
      {id:'cpp-u7-Lectura -example-1',title:'Write and read a line',explanation:'The stream closes when its block ends, and the file is reopened for reading.'},
      {id:'cpp-u7-Lectura -example-2',title:'Split fields with `stringstream`',explanation:'`getline` can split fields by a delimiter without interactive input.'},
    ],
  };
  const examples = Object.fromEntries((examplesByLesson[item.ids[0]] ?? item.tasks.slice(0,2).map((exercise,index) => ({id:exampleIds[index],title:exercise.title,explanation:exercise.prompt}))).map((example) => [example.id,{title:example.title,explanation:example.explanation}]));
  const exercises = Object.fromEntries(item.ids.map((id,index) => [id,item.tasks[index]]));
  return {examples,exercises};
}

const examTitles: Record<string,string> = {
  'fundamentos-cpp':'Unit 1 exam: Modern C++17 from the ground up', 'flujo-y-funciones-cpp':'Unit 2 exam: Control flow, functions, and references',
  'stl-contenedores-y-algoritmos':'Unit 3 exam: STL containers and algorithms', 'memoria-y-raii-cpp':'Unit 4 exam: Modern memory management and RAII',
  'poo-en-cpp':'Unit 5 exam: Object-oriented programming in C++', 'plantillas-y-lambdas-cpp':'Unit 6 exam: Generic and functional programming',
  'cpp17-avanzado':'Unit 7 exam: Advanced C++17 and robust code',
};

export const englishTranslation: CurriculumTranslationSeed = {
  language:{name:'C++'},
  sections:Object.fromEntries(Object.entries(unitInfo).map(([slug,unit],unitIndex) => {
    const unitCopy = unitLessons[slug];
    const lessonCopies = Object.fromEntries(unitCopy.map((lesson) => {
      const {examples,exercises} = itemCopies(lesson);
      return [lesson.source,{title:lesson.title,content:{
        theory:lesson.theory, context:lesson.context, comparison:lesson.comparison,
        instructions:lesson.tasks[0].prompt, examples, exercises,
      }}];
    }));
    const unitNumber = unitIndex + 1;
    const examQuestions = Object.fromEntries(questions[slug].map((question,index) => {
      const [correct, ...wrong] = question.options;
      wrong.splice((index * 3 + unitNumber) % 4, 0, correct);
      return [`${questionIdPrefix[slug]}${index+1}`,{...question,options:wrong}];
    }));
    const practicalTasks = Object.fromEntries(examPracticalIds[slug].map((id) => [id,examTasks[id]]));
    return [slug,{title:unit.title,description:unit.description,lessons:lessonCopies,exam:{
      title:examTitles[slug],
      description:'Apply the unit’s concepts in theory and executable practice. Passing awards XP and unlocks the next unit.',
      theoryQuestions:examQuestions, practicalTasks,
    }}];
  })),
};
