import { PrismaClient, LessonType } from '@prisma/client';
import { LanguageSeed, SeederFunction } from './types';

export const getRustSeed: SeederFunction = async (prisma) => {
  const seed: LanguageSeed = {
  "slug": "rust",
  "name": "Rust",
  "version": "1.77",
  "sections": [
    {
      "concept": {
        "slug": "basics",
        "title": "Primeros pasos con Rust",
        "description": "Escribe tu primer programa, usa variables y realiza cálculos sencillos.",
        "orderIndex": 1
      },
      "lessons": [
        {
          "title": "Escribir y ejecutar un programa",
          "previousTitle": "Nodo BASICS-1: Asimilación",
          "type": LessonType.INTRO,
          "xpReward": 10,
          "content": {
            "theory": "Un programa Rust comienza en la función `main`. La macro `println!` muestra texto y termina la línea. El signo `!` indica que `println` es una macro.",
            "instructions": "Añade una llamada a `println!` dentro de `main` para mostrar `Hola, mundo`.",
            "initialCode": "fn main() {\n    // TODO: Muestra Hola, mundo\n}",
            "expectedOutput": "Hola, mundo"
          }
        },
        {
          "title": "Guardar un valor en una variable",
          "previousTitle": "Nodo BASICS-2: Asimilación",
          "type": LessonType.DEMO,
          "xpReward": 15,
          "content": {
            "theory": "`let` crea una variable. Por defecto, las variables de Rust son inmutables: el valor no se puede reasignar. Esto ayuda a que los cambios sean explícitos.",
            "instructions": "Observa cómo se guarda el nombre `Ada` en `nombre` y luego se muestra con `println!`.",
            "initialCode": "fn main() {\n    let nombre = \"Ada\";\n    println!(\"{}\", nombre);\n}",
            "expectedOutput": "Ada"
          }
        },
        {
          "title": "Hacer mutable una variable",
          "previousTitle": "Nodo BASICS-3: Asimilación",
          "type": LessonType.EXERCISE_GUIDED,
          "xpReward": 20,
          "content": {
            "theory": "Para poder reasignar una variable en Rust, declárala con `let mut`. Sin `mut`, el compilador impide cambiar su valor.",
            "instructions": "Completa la línea para sumar 1 a `intentos`. El programa debe mostrar 2.",
            "initialCode": "fn main() {\n    let mut intentos = 1;\n    // TODO: suma 1 a intentos\n    println!(\"{}\", intentos);\n}",
            "expectedOutput": "2"
          }
        },
        {
          "title": "Especificar el tipo de un valor",
          "previousTitle": "Nodo BASICS-4: Asimilación",
          "type": LessonType.EXERCISE_FREE,
          "xpReward": 25,
          "content": {
            "theory": "Rust suele inferir el tipo a partir del valor, pero también puedes escribirlo explícitamente. Por ejemplo, `u32` representa un entero sin signo de 32 bits.",
            "instructions": "Cambia el valor inicial de `edad` a 12. La anotación `u32` declara que la variable guarda un entero sin signo.",
            "initialCode": "fn main() {\n    let edad: u32 = 0; // TODO: cambia el valor a 12\n    println!(\"{}\", edad);\n}",
            "expectedOutput": "12"
          }
        },
        {
          "title": "Realizar operaciones aritméticas",
          "previousTitle": "Nodo BASICS-5: Asimilación",
          "type": LessonType.EXERCISE_GUIDED,
          "xpReward": 30,
          "content": {
            "theory": "Rust usa operadores aritméticos como `+`, `-`, `*` y `/`. Si ambos operandos son enteros, la división descarta la parte decimal.",
            "instructions": "Reemplaza el valor inicial de `total` por `sesiones_por_dia * dias`. El programa debe mostrar 10.",
            "initialCode": "fn main() {\n    let sesiones_por_dia = 2;\n    let dias = 5;\n    let total = 0; // TODO: calcula sesiones_por_dia * dias\n    println!(\"{}\", total);\n}",
            "expectedOutput": "10"
          }
        },
        {
          "title": "Aplicar fundamentos en un programa",
          "previousTitle": "MISIÓN 1: Brecha del Centinela",
          "type": LessonType.EXERCISE_FREE,
          "xpReward": 50,
          "content": {
            "theory": "Una práctica integradora combina `main`, variables y salida para resolver una tarea pequeña.",
            "instructions": "Calcula cuántos libros se leen en 4 semanas si lees 3 por semana y muestra el total.",
            "initialCode": "fn main() {\n    let libros_por_semana = 3;\n    let semanas = 4;\n    // Calcula y muestra el total\n}\n",
            "expectedOutput": "12"
          }
        }
      ]
    },
    {
      "concept": {
        "slug": "ownership",
        "title": "Ownership y préstamos",
        "description": "Comprende cómo Rust mueve valores y permite compartirlos o modificarlos mediante referencias.",
        "orderIndex": 2
      },
      "lessons": [
        {
          "title": "Crear una cadena en el heap",
          "previousTitle": "Nodo OWNERSHIP-6: Asimilación",
          "type": LessonType.INTRO,
          "xpReward": 10,
          "content": {
            "theory": "`String` guarda texto de tamaño variable y posee su memoria. A diferencia de `&str`, puede crecer durante la ejecución.",
            "instructions": "Crea una `String` con el texto `Rust` y muestra su longitud en bytes.",
            "initialCode": "fn main() {\n    let lenguaje = String::from(\"Rust\");\n    println!(\"{}\", lenguaje.len());\n}\n",
            "expectedOutput": "4"
          }
        },
        {
          "title": "Transferir ownership al pasar un valor",
          "previousTitle": "Nodo OWNERSHIP-7: Asimilación",
          "type": LessonType.DEMO,
          "xpReward": 15,
          "content": {
            "theory": "Cuando asignas una `String` a otra variable, Rust mueve su ownership. El valor anterior ya no se puede usar.",
            "instructions": "Pasa `mensaje` a `mostrar` y muestra el texto desde la función. No uses la variable después del move.",
            "initialCode": "fn mostrar(texto: String) {\n    println!(\"{}\", texto);\n}\n\nfn main() {\n    let mensaje = String::from(\"Hola\");\n    mostrar(mensaje);\n}\n",
            "expectedOutput": "Hola"
          }
        },
        {
          "title": "Compartir una referencia inmutable",
          "previousTitle": "Nodo OWNERSHIP-8: Asimilación",
          "type": LessonType.EXERCISE_GUIDED,
          "xpReward": 20,
          "content": {
            "theory": "Una referencia `&T` permite leer un valor sin tomar ownership. Puedes crear varias referencias inmutables al mismo tiempo.",
            "instructions": "Completa la referencia para que `contar` reciba el texto prestado y muestre su longitud.",
            "initialCode": "fn contar(texto: &String) {\n    println!(\"{}\", texto.len());\n}\n\nfn main() {\n    let nombre = String::from(\"Ada\");\n    contar(/* pasa una referencia a nombre */);\n}\n",
            "expectedOutput": "3"
          }
        },
        {
          "title": "Modificar un valor mediante préstamo mutable",
          "previousTitle": "Nodo OWNERSHIP-9: Asimilación",
          "type": LessonType.EXERCISE_FREE,
          "xpReward": 25,
          "content": {
            "theory": "Una referencia mutable `&mut T` permite cambiar el valor prestado. Solo puede existir una referencia mutable activa a la vez.",
            "instructions": "Completa la llamada para que `agregar_signo` añada `!` al texto y luego se muestre.",
            "initialCode": "fn agregar_signo(texto: &mut String) {\n    texto.push('!');\n}\n\nfn main() {\n    let mut saludo = String::from(\"Hola\");\n    agregar_signo(/* pasa saludo como referencia mutable */);\n    println!(\"{}\", saludo);\n}\n",
            "expectedOutput": "Hola!"
          }
        },
        {
          "title": "Tomar una porción de texto",
          "previousTitle": "Nodo OWNERSHIP-10: Asimilación",
          "type": LessonType.INTRO,
          "xpReward": 30,
          "content": {
            "theory": "Un slice como `&str` referencia una parte del contenido sin copiarlo ni tomar ownership de la cadena.",
            "instructions": "Ejecuta el ejemplo y observa el slice que contiene los caracteres de índice 0 al 3.",
            "initialCode": "fn main() {\n    let curso = String::from(\"Rust básico\");\n    let nombre = &curso[0..4];\n    println!(\"{}\", nombre);\n}\n",
            "expectedOutput": "Rust"
          }
        },
        {
          "title": "Elegir entre mover o clonar",
          "previousTitle": "MISIÓN 2: Brecha del Centinela",
          "type": LessonType.EXERCISE_FREE,
          "xpReward": 50,
          "content": {
            "theory": "`clone()` crea una copia independiente de una `String`. Úsalo cuando necesites conservar y reutilizar el valor original.",
            "instructions": "Clona `curso`, muestra ambas variables y conserva el ownership de `curso`.",
            "initialCode": "fn main() {\n    let curso = String::from(\"Rust\");\n    let copia = curso.clone();\n    println!(\"{} {}\", curso, copia);\n}\n",
            "expectedOutput": "Rust Rust"
          }
        },
        {
          "title": "Practicar ownership y referencias",
          "previousTitle": "MISIÓN 3: Autorización de Seguridad",
          "type": LessonType.EXERCISE_FREE,
          "xpReward": 50,
          "content": {
            "theory": "El ownership define quién administra un valor; las referencias permiten usarlo temporalmente sin transferirlo.",
            "instructions": "Completa `longitud` para recibir el texto prestado y devuelve su longitud. Muestra el resultado.",
            "initialCode": "fn longitud(texto: &String) -> usize {\n    // Devuelve la longitud del texto\n    0\n}\n\nfn main() {\n    let palabra = String::from(\"memoria\");\n    println!(\"{}\", longitud(&palabra));\n}\n",
            "expectedOutput": "7"
          }
        }
      ]
    },
    {
      "concept": {
        "slug": "structs",
        "title": "Estructuras y traits",
        "description": "Agrupa datos en structs, define métodos y comparte comportamientos con traits.",
        "orderIndex": 3
      },
      "lessons": [
        {
          "title": "Definir una estructura",
          "previousTitle": "Nodo STRUCTS-11: Asimilación",
          "type": LessonType.INTRO,
          "xpReward": 10,
          "content": {
            "theory": "Una `struct` agrupa campos con nombre bajo un tipo propio. Cada instancia debe proporcionar un valor para todos sus campos.",
            "instructions": "Crea una instancia de `Punto` y muestra su coordenada `x`.",
            "initialCode": "struct Punto { x: i32, y: i32 }\n\nfn main() {\n    let origen = Punto { x: 0, y: 0 };\n    println!(\"{}\", origen.x);\n}\n",
            "expectedOutput": "0"
          }
        },
        {
          "title": "Inicializar campos de una estructura",
          "previousTitle": "Nodo STRUCTS-12: Asimilación",
          "type": LessonType.DEMO,
          "xpReward": 15,
          "content": {
            "theory": "Los campos se inicializan con sintaxis `campo: valor`. Si una variable tiene el mismo nombre que el campo, puedes usar la abreviación `campo`.",
            "instructions": "Ejecuta el ejemplo para crear y mostrar una ficha de libro.",
            "initialCode": "struct Libro { titulo: String, paginas: u32 }\n\nfn main() {\n    let titulo = String::from(\"Rust\");\n    let libro = Libro { titulo, paginas: 120 };\n    println!(\"{}: {} páginas\", libro.titulo, libro.paginas);\n}\n",
            "expectedOutput": "Rust: 120 páginas"
          }
        },
        {
          "title": "Definir métodos con impl",
          "previousTitle": "Nodo STRUCTS-13: Asimilación",
          "type": LessonType.EXERCISE_GUIDED,
          "xpReward": 20,
          "content": {
            "theory": "Los métodos se declaran en un bloque `impl`. El primer parámetro `&self` permite consultar la instancia sin moverla.",
            "instructions": "Completa el método `area` para devolver el área del rectángulo.",
            "initialCode": "struct Rectangulo { ancho: u32, alto: u32 }\n\nimpl Rectangulo {\n    fn area(&self) -> u32 {\n        // Multiplica ancho por alto\n        0\n    }\n}\n\nfn main() {\n    let figura = Rectangulo { ancho: 4, alto: 3 };\n    println!(\"{}\", figura.area());\n}\n",
            "expectedOutput": "12"
          }
        },
        {
          "title": "Crear funciones asociadas",
          "previousTitle": "Nodo STRUCTS-14: Asimilación",
          "type": LessonType.EXERCISE_FREE,
          "xpReward": 25,
          "content": {
            "theory": "Una función asociada vive en `impl` pero no recibe `self`. Se suele usar como constructor y se llama con `Tipo::funcion()`.",
            "instructions": "Implementa `nuevo` para crear un punto en las coordenadas recibidas. Muestra su coordenada y.",
            "initialCode": "struct Punto { x: i32, y: i32 }\n\nimpl Punto {\n    fn nuevo(x: i32, y: i32) -> Punto {\n        Punto { x, y }\n    }\n}\n\nfn main() {\n    let punto = Punto::nuevo(2, 5);\n    println!(\"{}\", punto.y);\n}\n",
            "expectedOutput": "5"
          }
        },
        {
          "title": "Compartir comportamiento con traits",
          "previousTitle": "Nodo STRUCTS-15: Asimilación",
          "type": LessonType.INTRO,
          "xpReward": 30,
          "content": {
            "theory": "Un `trait` define comportamientos que distintos tipos pueden implementar. `impl Trait for Tipo` proporciona esos métodos para un tipo concreto.",
            "instructions": "Completa la implementación de `Describible` para que el libro devuelva su título.",
            "initialCode": "trait Describible { fn describir(&self) -> &str; }\nstruct Libro { titulo: String }\nimpl Describible for Libro {\n    fn describir(&self) -> &str { &self.titulo }\n}\nfn main() {\n    let libro = Libro { titulo: String::from(\"Rust\") };\n    println!(\"{}\", libro.describir());\n}\n",
            "expectedOutput": "Rust"
          }
        },
        {
          "title": "Practicar structs y métodos",
          "previousTitle": "MISIÓN 4: Brecha del Centinela",
          "type": LessonType.EXERCISE_FREE,
          "xpReward": 50,
          "content": {
            "theory": "Combina campos y métodos para modelar un objeto con datos y una operación relacionada.",
            "instructions": "Completa `presentar` para que muestre el nombre y nivel de la persona.",
            "initialCode": "struct Persona { nombre: String, nivel: u8 }\nimpl Persona {\n    fn presentar(&self) {\n        println!(\"{}: nivel {}\", self.nombre, self.nivel);\n    }\n}\nfn main() {\n    let persona = Persona { nombre: String::from(\"Ada\"), nivel: 3 };\n    persona.presentar();\n}\n",
            "expectedOutput": "Ada: nivel 3"
          }
        },
        {
          "title": "Usar un trait como tipo de retorno",
          "previousTitle": "MISIÓN 5: Brecha del Centinela",
          "type": LessonType.EXERCISE_FREE,
          "xpReward": 50,
          "content": {
            "theory": "Los traits permiten describir capacidades compartidas sin depender de una implementación específica. Un método puede devolver un tipo concreto que implementa ese trait.",
            "instructions": "Ejecuta la implementación y muestra la descripción del curso.",
            "initialCode": "trait Nombre { fn nombre(&self) -> &str; }\nstruct Curso;\nimpl Nombre for Curso { fn nombre(&self) -> &str { \"Rust\" } }\nfn mostrar<T: Nombre>(item: &T) { println!(\"{}\", item.nombre()); }\nfn main() { mostrar(&Curso); }\n",
            "expectedOutput": "Rust"
          }
        }
      ]
    },
    {
      "concept": {
        "slug": "enums",
        "title": "Enums y pattern matching",
        "description": "Representa alternativas con enums y procesa cada caso de forma exhaustiva con match.",
        "orderIndex": 4
      },
      "lessons": [
        {
          "title": "Definir un enum",
          "previousTitle": "Nodo ENUMS-16: Asimilación",
          "type": LessonType.INTRO,
          "xpReward": 10,
          "content": {
            "theory": "Un `enum` representa un valor que puede pertenecer a uno de varios casos nombrados. Cada variante forma parte del tipo.",
            "instructions": "Crea el valor `Color::Verde` y usa `match` para mostrar su nombre.",
            "initialCode": "enum Color { Rojo, Verde, Azul }\nfn main() {\n    let color = Color::Verde;\n    match color {\n        Color::Rojo => println!(\"Rojo\"),\n        Color::Verde => println!(\"Verde\"),\n        Color::Azul => println!(\"Azul\"),\n    }\n}\n",
            "expectedOutput": "Verde"
          }
        },
        {
          "title": "Asociar datos a variantes",
          "previousTitle": "Nodo ENUMS-17: Asimilación",
          "type": LessonType.DEMO,
          "xpReward": 15,
          "content": {
            "theory": "Las variantes de un enum pueden llevar datos, lo que permite representar estados y sus valores con un único tipo.",
            "instructions": "Ejecuta el ejemplo y observa cómo `Mensaje::Texto` lleva una cadena.",
            "initialCode": "enum Mensaje { Texto(String), Salir }\nfn main() {\n    let mensaje = Mensaje::Texto(String::from(\"Hola\"));\n    match mensaje {\n        Mensaje::Texto(texto) => println!(\"{}\", texto),\n        Mensaje::Salir => println!(\"Fin\"),\n    }\n}\n",
            "expectedOutput": "Hola"
          }
        },
        {
          "title": "Cubrir casos con match",
          "previousTitle": "Nodo ENUMS-18: Asimilación",
          "type": LessonType.EXERCISE_GUIDED,
          "xpReward": 20,
          "content": {
            "theory": "`match` compara un valor con patrones. Rust exige cubrir todos los casos posibles o agregar un patrón general como `_`.",
            "instructions": "Completa el caso de `Dia::Lunes` para que la salida sea `Inicio de semana`.",
            "initialCode": "enum Dia { Lunes, Viernes }\nfn main() {\n    let dia = Dia::Lunes;\n    match dia {\n        Dia::Lunes => println!(\"Inicio de semana\"),\n        Dia::Viernes => println!(\"Fin de semana\"),\n    }\n}\n",
            "expectedOutput": "Inicio de semana"
          }
        },
        {
          "title": "Representar valores opcionales con Option",
          "previousTitle": "Nodo ENUMS-19: Asimilación",
          "type": LessonType.EXERCISE_FREE,
          "xpReward": 25,
          "content": {
            "theory": "`Option<T>` modela un valor que puede existir (`Some`) o faltar (`None`). Esto obliga a tratar explícitamente el caso vacío.",
            "instructions": "Usa `match` para mostrar el número si hay valor y `Sin dato` en caso contrario.",
            "initialCode": "fn main() {\n    let dato = Some(8);\n    match dato {\n        Some(numero) => println!(\"{}\", numero),\n        None => println!(\"Sin dato\"),\n    }\n}\n",
            "expectedOutput": "8"
          }
        },
        {
          "title": "Simplificar una comprobación con if let",
          "previousTitle": "Nodo ENUMS-20: Asimilación",
          "type": LessonType.INTRO,
          "xpReward": 30,
          "content": {
            "theory": "`if let` ejecuta un bloque cuando un valor coincide con un patrón y resulta práctico si solo interesa una variante.",
            "instructions": "Completa el patrón para mostrar `Conectado` cuando el estado sea `Some(true)`.",
            "initialCode": "fn main() {\n    let conectado = Some(true);\n    if let Some(true) = conectado {\n        println!(\"Conectado\");\n    }\n}\n",
            "expectedOutput": "Conectado"
          }
        },
        {
          "title": "Usar enums en una decisión",
          "previousTitle": "MISIÓN 6: Autorización de Seguridad",
          "type": LessonType.EXERCISE_FREE,
          "xpReward": 50,
          "content": {
            "theory": "Los enums hacen explícitos los estados posibles; `match` permite responder a cada variante con seguridad.",
            "instructions": "Completa el `match` para que `Prioridad::Media` muestre `Atender pronto`.",
            "initialCode": "enum Prioridad { Baja, Media, Alta }\nfn main() {\n    let prioridad = Prioridad::Media;\n    match prioridad {\n        Prioridad::Baja => println!(\"Puede esperar\"),\n        Prioridad::Media => println!(\"Atender pronto\"),\n        Prioridad::Alta => println!(\"Atender ahora\"),\n    }\n}\n",
            "expectedOutput": "Atender pronto"
          }
        },
        {
          "title": "Modelar una respuesta opcional",
          "previousTitle": "MISIÓN 7: Brecha del Centinela",
          "type": LessonType.EXERCISE_FREE,
          "xpReward": 50,
          "content": {
            "theory": "`Option` expresa ausencia sin usar valores especiales. Un `match` exhaustivo asegura que ambos casos tengan una respuesta.",
            "instructions": "Completa la función para devolver el nombre cuando exista y `Anónimo` cuando falte.",
            "initialCode": "fn nombre_visible(nombre: Option<&str>) -> &str {\n    match nombre {\n        Some(valor) => valor,\n        None => \"Anónimo\",\n    }\n}\n",
            "expectedOutput": "Anónimo",
            "hiddenValidation": {
              "sampleHarness": "\nfn main() { println!(\"{}\", nombre_visible(None)); }\n",
              "hiddenHarness": "\nfn main() { assert_eq!(nombre_visible(Some(\"Ada\")), \"Ada\"); assert_eq!(nombre_visible(Some(\"Rust\")), \"Rust\"); assert_eq!(nombre_visible(None), \"Anónimo\"); println!(\"OK\"); }\n",
              "hiddenExpectedOutput": "OK"
            }
          }
        }
      ]
    },
    {
      "concept": {
        "slug": "errors",
        "title": "Errores recuperables",
        "description": "Representa fallos con Result y Option, y propaga errores sin detener el programa inesperadamente.",
        "orderIndex": 5
      },
      "lessons": [
        {
          "title": "Representar fallos con Result",
          "previousTitle": "Nodo ERRORS-21: Asimilación",
          "type": LessonType.INTRO,
          "xpReward": 10,
          "content": {
            "theory": "`Result<T, E>` representa una operación exitosa (`Ok`) o fallida (`Err`). Permite devolver errores sin detener el programa con un panic.",
            "instructions": "Ejecuta la función que devuelve un resultado exitoso y extrae el valor con `match`.",
            "initialCode": "fn dividir(a: i32, b: i32) -> Result<i32, String> {\n    if b == 0 { Err(String::from(\"División por cero\")) } else { Ok(a / b) }\n}\nfn main() {\n    match dividir(8, 2) {\n        Ok(valor) => println!(\"{}\", valor),\n        Err(error) => println!(\"Error: {}\", error),\n    }\n}\n",
            "expectedOutput": "4"
          }
        },
        {
          "title": "Propagar errores con el operador ?",
          "previousTitle": "Nodo ERRORS-22: Asimilación",
          "type": LessonType.DEMO,
          "xpReward": 15,
          "content": {
            "theory": "Dentro de una función que devuelve `Result`, `?` devuelve el error al llamador y continúa con el valor exitoso.",
            "instructions": "Observa cómo `?` propaga el error de `parse` desde la función.",
            "initialCode": "fn leer_numero(texto: &str) -> Result<i32, std::num::ParseIntError> {\n    let numero = texto.parse::<i32>()?;\n    Ok(numero)\n}\nfn main() {\n    println!(\"{:?}\", leer_numero(\"42\"));\n}\n",
            "expectedOutput": "Ok(42)"
          }
        },
        {
          "title": "Distinguir éxito y error con match",
          "previousTitle": "Nodo ERRORS-23: Asimilación",
          "type": LessonType.EXERCISE_GUIDED,
          "xpReward": 20,
          "content": {
            "theory": "`match` sobre un `Result` permite decidir qué hacer en cada caso y mantener visible el error para quien ejecuta la operación.",
            "instructions": "Completa la rama exitosa para mostrar `Listo: 5`.",
            "initialCode": "fn buscar() -> Result<i32, &'static str> { Ok(5) }\nfn main() {\n    match buscar() {\n        Ok(valor) => println!(\"Listo: {}\", valor),\n        Err(error) => println!(\"Error: {}\", error),\n    }\n}\n",
            "expectedOutput": "Listo: 5"
          }
        },
        {
          "title": "Evitar panic con valores opcionales",
          "previousTitle": "Nodo ERRORS-24: Asimilación",
          "type": LessonType.EXERCISE_FREE,
          "xpReward": 25,
          "content": {
            "theory": "`unwrap` provoca un panic si el valor es `None`. `unwrap_or` permite definir un valor alternativo y mantener el flujo del programa.",
            "instructions": "Cambia la extracción para mostrar `0` cuando el dato sea `None`.",
            "initialCode": "fn main() {\n    let puntaje: Option<i32> = None;\n    println!(\"{}\", puntaje.unwrap_or(0));\n}\n",
            "expectedOutput": "0"
          }
        },
        {
          "title": "Convertir texto y tratar el resultado",
          "previousTitle": "Nodo ERRORS-25: Asimilación",
          "type": LessonType.INTRO,
          "xpReward": 30,
          "content": {
            "theory": "El método `parse` devuelve un `Result`: convertir texto puede fallar, así que el programa debe considerar ambos casos.",
            "instructions": "Ejecuta la conversión de `\"27\"` y muestra el resultado convertido.",
            "initialCode": "fn main() {\n    let valor = \"27\".parse::<i32>();\n    match valor {\n        Ok(numero) => println!(\"{}\", numero),\n        Err(_) => println!(\"No es un número\"),\n    }\n}\n",
            "expectedOutput": "27"
          }
        },
        {
          "title": "Combinar Result y Option",
          "previousTitle": "MISIÓN 8: Brecha del Centinela",
          "type": LessonType.EXERCISE_FREE,
          "xpReward": 50,
          "content": {
            "theory": "Manejar tipos de error ayuda a comunicar fallos esperables y mantener el programa bajo control.",
            "instructions": "Implementa `dividir` para devolver `Err` si el divisor es cero y `Ok` con el resultado en otro caso.",
            "initialCode": "fn dividir(a: i32, b: i32) -> Result<i32, &'static str> {\n    if b == 0 { Err(\"divisor cero\") } else { Ok(a / b) }\n}\nfn main() { println!(\"{:?}\", dividir(9, 3)); }\n",
            "expectedOutput": "Ok(3)"
          }
        }
      ]
    },
    {
      "concept": {
        "slug": "concurrency",
        "title": "Concurrencia con la biblioteca estándar",
        "description": "Ejecuta tareas simultáneamente con hilos, canales y tipos seguros para compartir estado.",
        "orderIndex": 6
      },
      "lessons": [
        {
          "title": "Iniciar un hilo de trabajo",
          "previousTitle": "Nodo CONCURRENCY-26: Asimilación",
          "type": LessonType.INTRO,
          "xpReward": 10,
          "content": {
            "theory": "`std::thread::spawn` inicia un hilo del sistema operativo. El handle devuelto permite esperar a que el hilo termine.",
            "instructions": "Ejecuta el ejemplo y observa el mensaje del hilo.",
            "initialCode": "use std::thread;\nfn main() {\n    let hilo = thread::spawn(|| println!(\"Trabajo en paralelo\"));\n    hilo.join().unwrap();\n}\n",
            "expectedOutput": "Trabajo en paralelo"
          }
        },
        {
          "title": "Esperar el resultado de un hilo",
          "previousTitle": "Nodo CONCURRENCY-27: Asimilación",
          "type": LessonType.DEMO,
          "xpReward": 15,
          "content": {
            "theory": "`join()` espera a que un hilo termine y devuelve un `Result` con el valor producido por ese hilo.",
            "instructions": "Ejecuta el hilo que calcula y devuelve la suma 2 + 3.",
            "initialCode": "use std::thread;\nfn main() {\n    let hilo = thread::spawn(|| 2 + 3);\n    let resultado = hilo.join().unwrap();\n    println!(\"{}\", resultado);\n}\n",
            "expectedOutput": "5"
          }
        },
        {
          "title": "Transferir ownership a un hilo con move",
          "previousTitle": "Nodo CONCURRENCY-28: Asimilación",
          "type": LessonType.EXERCISE_GUIDED,
          "xpReward": 20,
          "content": {
            "theory": "La palabra clave `move` transfiere al cierre las variables capturadas. Esto permite que el hilo sea dueño de los datos que necesita.",
            "instructions": "Completa el cierre para mover `mensaje` al hilo y mostrar su contenido.",
            "initialCode": "use std::thread;\nfn main() {\n    let mensaje = String::from(\"Hola desde el hilo\");\n    let hilo = thread::spawn(move || println!(\"{}\", mensaje));\n    hilo.join().unwrap();\n}\n",
            "expectedOutput": "Hola desde el hilo"
          }
        },
        {
          "title": "Enviar mensajes entre hilos",
          "previousTitle": "Nodo CONCURRENCY-29: Asimilación",
          "type": LessonType.EXERCISE_FREE,
          "xpReward": 25,
          "content": {
            "theory": "Un canal de `std::sync::mpsc` permite enviar valores de un hilo a otro mediante un transmisor y un receptor.",
            "instructions": "Ejecuta el ejemplo y recibe el mensaje enviado por el hilo.",
            "initialCode": "use std::sync::mpsc;\nuse std::thread;\nfn main() {\n    let (tx, rx) = mpsc::channel();\n    thread::spawn(move || tx.send(\"listo\").unwrap());\n    println!(\"{}\", rx.recv().unwrap());\n}\n",
            "expectedOutput": "listo"
          }
        },
        {
          "title": "Compartir estado protegido con Mutex",
          "previousTitle": "Nodo CONCURRENCY-30: Asimilación",
          "type": LessonType.INTRO,
          "xpReward": 30,
          "content": {
            "theory": "`Mutex<T>` permite que un hilo acceda al dato compartido a la vez. `Arc<T>` comparte ownership de forma segura entre varios hilos.",
            "instructions": "Ejecuta el ejemplo para incrementar el contador compartido y mostrar su valor.",
            "initialCode": "use std::sync::{Arc, Mutex};\nuse std::thread;\nfn main() {\n    let contador = Arc::new(Mutex::new(0));\n    let copia = Arc::clone(&contador);\n    let hilo = thread::spawn(move || { *copia.lock().unwrap() += 1; });\n    hilo.join().unwrap();\n    println!(\"{}\", *contador.lock().unwrap());\n}\n",
            "expectedOutput": "1"
          }
        },
        {
          "title": "Practicar comunicación entre hilos",
          "previousTitle": "MISIÓN 9: Autorización de Seguridad",
          "type": LessonType.EXERCISE_FREE,
          "xpReward": 50,
          "content": {
            "theory": "Los canales sincronizan el envío y recepción de valores; el receptor puede esperar hasta que haya un mensaje disponible.",
            "instructions": "Envía la suma calculada por el hilo principal y muestra el valor recibido.",
            "initialCode": "use std::sync::mpsc;\nuse std::thread;\nfn main() {\n    let (tx, rx) = mpsc::channel();\n    thread::spawn(move || { let total = 4 + 6; tx.send(total).unwrap(); });\n    println!(\"{}\", rx.recv().unwrap());\n}\n",
            "expectedOutput": "10"
          }
        },
        {
          "title": "Integrar concurrencia con ownership",
          "previousTitle": "MISIÓN 10: Brecha del Centinela",
          "type": LessonType.EXERCISE_FREE,
          "xpReward": 50,
          "content": {
            "theory": "Los hilos requieren ownership claro de los datos compartidos. Usa `Arc<Mutex<T>>` cuando varios hilos necesiten actualizar un mismo estado.",
            "instructions": "Completa la tarea para que el hilo aumente el valor compartido y el programa muestre 2.",
            "initialCode": "use std::sync::{Arc, Mutex};\nuse std::thread;\nfn main() {\n    let valor = Arc::new(Mutex::new(1));\n    let compartido = Arc::clone(&valor);\n    let hilo = thread::spawn(move || {\n        // Incrementa el valor protegido por Mutex\n    });\n    hilo.join().unwrap();\n    println!(\"{}\", *valor.lock().unwrap());\n}\n",
            "expectedOutput": "2"
          }
        }
      ]
    },
    {
      concept: { slug: 'advanced', title: 'Abstracciones y Rust avanzado', description: 'Compón iteradores, genéricos, lifetimes y pruebas para construir abstracciones seguras.', orderIndex: 7 },
      lessons: [
        { title: 'Crear funciones genéricas', previousTitle: 'Rust: genéricos avanzados', type: LessonType.INTRO, xpReward: 20, content: { theory: 'Los parámetros de tipo permiten expresar una operación una vez para muchos tipos. El compilador monomorfiza usos concretos, por lo que la abstracción normalmente no añade coste en tiempo de ejecución. Un parámetro genérico requiere límites explícitos cuando la función llama métodos que no están disponibles para cualquier tipo.', context: 'Una función que encuentra el mayor de dos valores puede reutilizarse para enteros y caracteres si ambos implementan PartialOrd.', comparison: 'Una función concreta es directa cuando solo existe un uso; una firma genérica comunica qué capacidades necesita y sirve a varios tipos.', instructions: 'Devuelve el mayor de dos enteros usando una función genérica.', initialCode: 'fn mayor<T: PartialOrd>(a: T, b: T) -> T { if a > b { a } else { b } }\nfn main() { println!("{}", mayor(3, 8)); }', expectedOutput: '8' } },
        { title: 'Implementar un trait para un tipo propio', previousTitle: 'Rust: traits personalizados', type: LessonType.EXERCISE_GUIDED, xpReward: 25, content: { theory: 'Un trait define comportamiento compartido mediante firmas y posibles implementaciones predeterminadas. Implementarlo para un tipo local conecta el contrato y los datos; la regla de coherencia evita implementaciones duplicadas y conflictos globales.', context: 'Una estructura Punto puede implementar Describir para ofrecer una representación común sin acoplar consumidores a sus campos.', comparison: 'Los traits son contratos estáticos; dyn Trait permite despacho dinámico cuando se requiere heterogeneidad en tiempo de ejecución.', instructions: 'Implementa el método texto para que el punto produzca la salida indicada.', initialCode: 'struct Punto { x: i32, y: i32 }\ntrait Describir { fn texto(&self) -> String; }\nimpl Describir for Punto { fn texto(&self) -> String { format!("({}, {})", self.x, self.y) } }\nfn main() { println!("{}", Punto { x: 2, y: 5 }.texto()); }', expectedOutput: '(2, 5)' } },
        { title: 'Expresar restricciones con where', previousTitle: 'Rust: límites where', type: LessonType.EXERCISE_GUIDED, xpReward: 25, content: { theory: 'La cláusula where expresa límites genéricos fuera de la lista de parámetros. Mejora la lectura cuando hay varios tipos o bounds compuestos y conserva la misma semántica que los límites junto al parámetro.', context: 'Un contenedor puede pedir T: Display solo en el método que imprime, evitando exigir ese comportamiento a todos sus usos.', comparison: 'El bound junto a T es compacto para casos simples; where escala mejor y permite límites sobre tipos complejos.', instructions: 'Usa un límite where para mostrar cualquier valor que implemente Display.', initialCode: 'use std::fmt::Display;\nfn mostrar<T>(valor: T) where T: Display { println!("{}", valor); }\nfn main() { mostrar(42); }', expectedOutput: '42' } },
        { title: 'Usar iteradores sin asignaciones intermedias', previousTitle: 'Rust: iteradores y adaptadores', type: LessonType.EXERCISE_FREE, xpReward: 30, content: { theory: 'Los iteradores son perezosos: adaptadores como map y filter describen una tubería, y un consumidor como sum la ejecuta. Esto permite componer transformaciones sin crear colecciones temporales innecesarias.', context: 'Filtrar y transformar una lista antes de sumar expresa el recorrido en una sola cadena.', comparison: 'Un bucle explícito facilita efectos y depuración paso a paso; los adaptadores destacan la transformación de datos y suelen optimizarse igual de bien.', instructions: 'Suma los cuadrados de los números pares y muestra el resultado.', initialCode: 'fn main() { let total: i32 = [1, 2, 3, 4].iter().filter(|n| *n % 2 == 0).map(|n| n * n).sum(); println!("{}", total); }', expectedOutput: '20' } },
        { title: 'Conectar lifetimes de referencias', previousTitle: 'Rust: anotaciones de lifetime', type: LessonType.EXERCISE_FREE, xpReward: 35, content: { theory: 'Las anotaciones de lifetime describen relaciones entre referencias; no extienden la vida de los datos. El compilador usa la relación para garantizar que el resultado no viva más que la referencia de la que depende.', context: 'Una función que devuelve una de dos cadenas de entrada expresa con un lifetime que ambas referencias y el resultado comparten un límite de validez.', comparison: 'Los lifetimes nombrados son necesarios cuando la relación no se deduce localmente; la elisión cubre patrones frecuentes como métodos que reciben self.', instructions: 'Devuelve la cadena más larga entre dos referencias y muestra el resultado.', initialCode: "fn mas_larga<'a>(a: &'a str, b: &'a str) -> &'a str { if a.len() >= b.len() { a } else { b } }\nfn main() { println!(\"{}\", mas_larga(\"sol\", \"luna\")); }", expectedOutput: 'luna' } },
        { title: 'Probar una abstracción con módulos', previousTitle: 'Rust: pruebas y módulos', type: LessonType.EXERCISE_FREE, xpReward: 50, content: { theory: 'Los módulos organizan privacidad y rutas; las pruebas unitarias dentro del módulo pueden acceder a elementos privados. #[test] marca pruebas que ejecuta cargo test, mientras que las pruebas de integración verifican la API pública desde fuera.', context: 'Una función pequeña y pura se puede comprobar con casos normales y límites sin iniciar servicios externos.', comparison: 'Las pruebas unitarias aíslan detalles internos; las de integración protegen contratos públicos entre módulos.', instructions: 'Ejecuta el programa de ejemplo que indica que las pruebas están preparadas.', initialCode: 'fn main() { println!("pruebas preparadas"); }', expectedOutput: 'pruebas preparadas' } }
      ]
    }
  ]
  };
  const examTemplates = [
    ['Â¿Qué elemento determina quién puede liberar un valor?', ['El ownership', 'El nombre de la variable', 'El tipo de archivo'], 0],
    ['Â¿Qué permite una referencia `&T`?', ['Leer prestado sin transferir ownership', 'Liberar el valor', 'Cambiar el tipo'], 0],
    ['Â¿Qué expresa un `enum`?', ['Una elección entre variantes', 'Una colección ordenada', 'Una función genérica'], 0],
    ['Â¿Qué representa `Result<T, E>`?', ['Éxito o error recuperable', 'Un valor opcional únicamente', 'Una excepción automática'], 0],
    ['Â¿Qué garantiza `Mutex<T>`?', ['Acceso mutuamente exclusivo al dato protegido', 'Orden fijo de hilos', 'Ausencia de bloqueos'], 0]
  ];
  const lessonPracticeOverrides: Record<number, Array<Array<[string, string, string, string, string]>>> = {
    0: [
      [
        ['Imprimir un aviso', 'Escribe un programa completo que anuncie el inicio del curso.', 'Coloca el texto entre comillas dentro de println!.', 'fn main() { println!("Curso iniciado"); }', 'Curso iniciado'],
        ['Formatear una línea de estado', 'Muestra una línea que incluya un estado y un número de lección.', 'Usa dos marcadores {} y pasa los valores a println!.', 'fn main() { println!("Estado: {}, lección {}", "activo", 2); }', 'Estado: activo, lección 2'],
        ['Emitir dos líneas', 'Imprime el nombre del lenguaje y luego una confirmación en líneas separadas.', 'Cada println! termina la línea actual.', 'fn main() { println!("Rust"); println!("listo"); }', 'Rust\nlisto'],
        ['Usar una función auxiliar', 'Llama una función que imprima el mensaje de compilación correcta.', 'Define la función fuera de main y llámala desde main.', 'fn estado() { println!("compilación correcta"); }\nfn main() { estado(); }', 'compilación correcta'],
      ],
      [
        ['Guardar una etiqueta', 'Asigna un texto a una variable inmutable llamada curso y muéstrala.', 'let crea la variable y println! la interpola.', 'fn main() { let curso = "Rust inicial"; println!("{}", curso); }', 'Rust inicial'],
        ['Nombrar una constante local', 'Guarda el número de módulos en una variable y muestra un mensaje formateado.', 'El tipo entero se puede inferir de su valor.', 'fn main() { let modulos = 7; println!("Módulos: {}", modulos); }', 'Módulos: 7'],
        ['Inferir un booleano', 'Guarda si el entorno está listo y muestra su valor.', 'true y false son literales booleanos.', 'fn main() { let listo = true; println!("{}", listo); }', 'true'],
        ['Reutilizar una variable', 'Guarda una palabra y úsala en dos salidas distintas.', 'Una variable inmutable se puede leer varias veces.', 'fn main() { let tema = "ownership"; println!("Tema: {}", tema); println!("Revisar {}", tema); }', 'Tema: ownership\nRevisar ownership'],
      ],
      [
        ['Incrementar intentos', 'Aumenta un contador mutable tres veces y muestra el total.', 'Usa let mut y luego +=.', 'fn main() { let mut intentos = 0; intentos += 1; intentos += 1; intentos += 1; println!("{}", intentos); }', '3'],
        ['Actualizar inventario', 'Resta dos unidades de un inventario mutable que empieza en nueve.', 'La resta se escribe con -=.', 'fn main() { let mut cajas = 9; cajas -= 2; println!("{}", cajas); }', '7'],
        ['Cambiar una puntuación', 'Suma cinco puntos a una puntuación mutable.', 'La reasignación debe ocurrir antes de imprimir.', 'fn main() { let mut puntos = 14; puntos = puntos + 5; println!("{}", puntos); }', '19'],
        ['Acumular dos cambios', 'Aplica un aumento y una reducción al contador mutable.', 'Las operaciones se evalúan en el orden escrito.', 'fn main() { let mut saldo = 20; saldo += 8; saldo -= 3; println!("{}", saldo); }', '25'],
      ],
      [
        ['Anotar una cantidad u32', 'Declara explícitamente una cantidad sin signo y muestra su valor.', 'Escribe el tipo después de dos puntos.', 'fn main() { let unidades: u32 = 16; println!("{}", unidades); }', '16'],
        ['Anotar una temperatura f64', 'Guarda una temperatura decimal con tipo f64 y muéstrala.', 'Rust acepta decimales como literales f64.', 'fn main() { let temperatura: f64 = 21.5; println!("{}", temperatura); }', '21.5'],
        ['Anotar un código char', 'Declara una variable char con el código Q.', 'Los literales char usan comillas simples.', 'fn main() { let codigo: char = \'Q\'; println!("{}", codigo); }', 'Q'],
        ['Anotar un valor lógico', 'Declara explícitamente si una sesión está abierta.', 'El tipo booleano de Rust se llama bool.', 'fn main() { let abierta: bool = false; println!("{}", abierta); }', 'false'],
      ],
      [
        ['Sumar dos mediciones', 'Suma 17 y 25 mediciones y muestra el total.', 'El operador de suma es +.', 'fn main() { let total = 17 + 25; println!("{}", total); }', '42'],
        ['Calcular una diferencia', 'Calcula la diferencia entre 31 y 12.', 'Resta el valor menor del mayor.', 'fn main() { let diferencia = 31 - 12; println!("{}", diferencia); }', '19'],
        ['Multiplicar grupos', 'Calcula cuántos elementos hay en ocho grupos de seis.', 'Multiplica las cantidades con *.', 'fn main() { let elementos = 8 * 6; println!("{}", elementos); }', '48'],
        ['Separar una cantidad', 'Calcula el cociente entero y el resto al repartir 29 elementos en grupos de cuatro.', 'Usa / para cociente y % para resto.', 'fn main() { println!("{} {}", 29 / 4, 29 % 4); }', '7 1'],
      ],
      [
        ['Calcular páginas leídas', 'Combina páginas por día y cantidad de días para obtener un total.', 'Asigna ambos datos antes de multiplicar.', 'fn main() { let por_dia: u32 = 12; let dias: u32 = 5; println!("{}", por_dia * dias); }', '60'],
        ['Calcular minutos disponibles', 'Resta el tiempo usado al total disponible.', 'Nombra el total y lo consumido por separado.', 'fn main() { let total = 90; let usados = 35; println!("{}", total - usados); }', '55'],
        ['Formatear un resultado', 'Calcula el doble de 18 y muestra una etiqueta con el resultado.', 'Combina una variable de resultado con un marcador {}.', 'fn main() { let doble = 18 * 2; println!("Doble: {}", doble); }', 'Doble: 36'],
        ['Resolver una cuenta integrada', 'Suma tres cantidades, resta el gasto y muestra el saldo.', 'Agrupa el cálculo en una variable para que la intención sea visible.', 'fn main() { let saldo = 20 + 15 + 9 - 12; println!("Saldo: {}", saldo); }', 'Saldo: 32'],
      ],
    ],
    6: [
      [
        ['Comparar dos temperaturas', 'Usa una función genérica con PartialOrd para escoger la mayor temperatura.', 'El bound PartialOrd habilita la comparación para T.', 'fn mayor<T: PartialOrd>(a: T, b: T) -> T { if a > b { a } else { b } }\nfn main() { println!("{}", mayor(18, 24)); }', '24'],
        ['Generalizar a caracteres', 'Reutiliza la misma función genérica para escoger el carácter mayor.', 'char implementa PartialOrd, igual que los enteros.', 'fn mayor<T: PartialOrd>(a: T, b: T) -> T { if a > b { a } else { b } }\nfn main() { println!("{}", mayor(\'g\', \'c\')); }', 'g'],
        ['Devolver una opción genérica', 'Escribe una función genérica que envuelva cualquier dato en Some.', 'Option<T> conserva el tipo del valor recibido.', 'fn envolver<T>(valor: T) -> Option<T> { Some(valor) }\nfn main() { println!("{:?}", envolver(32)); }', 'Some(32)'],
        ['Mostrar tipo genérico con Debug', 'Acepta un valor genérico que implementa Debug y muéstralo.', 'Agrega el bound Debug y usa {:?}.', 'use std::fmt::Debug;\nfn mostrar<T: Debug>(valor: T) { println!("{:?}", valor); }\nfn main() { mostrar(vec![2, 4, 6]); }', '[2, 4, 6]'],
      ],
      [
        ['Describir una coordenada', 'Implementa un trait Describir para Punto y muestra su representación.', 'El método del trait accede a los campos con &self.', 'trait Describir { fn texto(&self) -> String; }\nstruct Punto { x: i32, y: i32 }\nimpl Describir for Punto { fn texto(&self) -> String { format!("({}, {})", self.x, self.y) } }\nfn main() { println!("{}", Punto { x: 4, y: 7 }.texto()); }', '(4, 7)'],
        ['Implementar un trait de longitud', 'Implementa Medible para un segmento y devuelve su longitud.', 'El tipo puede implementar un trait definido en el mismo programa.', 'trait Medible { fn longitud(&self) -> u32; }\nstruct Segmento(u32);\nimpl Medible for Segmento { fn longitud(&self) -> u32 { self.0 } }\nfn main() { println!("{}", Segmento(15).longitud()); }', '15'],
        ['Usar un trait como restricción', 'Escribe una función que reciba cualquier tipo con el trait Nombre.', 'El parámetro genérico debe incluir el bound Nombre.', 'trait Nombre { fn nombre(&self) -> &str; }\nstruct Curso;\nimpl Nombre for Curso { fn nombre(&self) -> &str { "Rust" } }\nfn imprimir<T: Nombre>(x: &T) { println!("{}", x.nombre()); }\nfn main() { imprimir(&Curso); }', 'Rust'],
        ['Implementar formato de estado', 'Implementa EstadoTexto y describe el estado de una tarea.', 'Mantén el contrato en el trait y la salida en la implementación.', 'trait EstadoTexto { fn estado(&self) -> &str; }\nstruct Tarea { lista: bool }\nimpl EstadoTexto for Tarea { fn estado(&self) -> &str { if self.lista { "lista" } else { "pendiente" } } }\nfn main() { println!("{}", Tarea { lista: true }.estado()); }', 'lista'],
      ],
      [
        ['Limitar un valor imprimible', 'Usa where para aceptar un dato Display y mostrarlo.', 'Coloca T: Display en la cláusula where.', 'use std::fmt::Display;\nfn mostrar<T>(dato: T) where T: Display { println!("{}", dato); }\nfn main() { mostrar(73); }', '73'],
        ['Limitar dos tipos comparables', 'Escribe una función where que devuelva el mayor de dos valores comparables.', 'PartialOrd es el bound requerido por el operador >.', 'fn mayor<T>(a: T, b: T) -> T where T: PartialOrd { if a > b { a } else { b } }\nfn main() { println!("{}", mayor(11, 5)); }', '11'],
        ['Combinar bounds de impresión', 'Usa where con Debug para mostrar una colección genérica.', 'Un bound permite llamar format {:?} sobre T.', 'use std::fmt::Debug;\nfn mostrar<T>(x: T) where T: Debug { println!("{:?}", x); }\nfn main() { mostrar([3, 1, 4]); }', '[3, 1, 4]'],
        ['Declarar bounds en varias líneas', 'Formatea una función where para mostrar un valor y devolverlo intacto.', 'Separa la firma y la cláusula where para facilitar la lectura.', 'use std::fmt::Display;\nfn eco<T>(x: T) -> T\nwhere T: Display { println!("{}", x); x }\nfn main() { let n = eco(28); println!("devuelto: {}", n); }', '28\ndevuelto: 28'],
      ],
      [
        ['Filtrar y transformar', 'Filtra los impares de una lista, duplica cada uno y suma el resultado.', 'Usa filter, map y luego un consumidor como sum.', 'fn main() { let total: i32 = [1, 2, 3, 4, 5].iter().filter(|n| *n % 2 == 1).map(|n| n * 2).sum(); println!("{}", total); }', '18'],
        ['Convertir texto con map', 'Convierte palabras a mayúsculas con un adaptador y recógelas en un vector.', 'map produce el iterador transformado; collect lo consume.', 'fn main() { let palabras = ["rust", "seguro"]; let mayusculas: Vec<String> = palabras.iter().map(|s| s.to_uppercase()).collect(); println!("{} {}", mayusculas[0], mayusculas[1]); }', 'RUST SEGURO'],
        ['Contar coincidencias', 'Cuenta cuántos valores superan el umbral indicado.', 'filter conserva referencias a los elementos que cumplen la condición.', 'fn main() { let cuenta = [4, 12, 7, 18, 9].iter().filter(|n| **n >= 10).count(); println!("{}", cuenta); }', '2'],
        ['Encontrar el primer elemento', 'Usa find para obtener el primer múltiplo de siete y maneja Option.', 'find devuelve Some si existe coincidencia.', 'fn main() { let valor = [3, 10, 14, 21].iter().find(|n| **n % 7 == 0); println!("{}", valor.unwrap()); }', '14'],
      ],
      [
        ['Devolver la referencia más larga', 'Escribe una función con lifetime que devuelva la cadena de mayor longitud.', 'La referencia devuelta comparte un lifetime con las entradas.', 'fn mas_larga<\'a>(a: &\'a str, b: &\'a str) -> &\'a str { if a.len() > b.len() { a } else { b } }\nfn main() { println!("{}", mas_larga("ownership", "Rust")); }', 'ownership'],
        ['Seleccionar un mensaje', 'Devuelve la referencia al mensaje más largo y úsala mientras siguen vivos ambos datos.', 'La anotación nombra la relación y no alarga la vida de las cadenas.', 'fn elegir<\'a>(a: &\'a str, b: &\'a str) -> &\'a str { if a.len() >= b.len() { a } else { b } }\nfn main() { let primero = String::from("prestamo"); let segundo = String::from("dato"); println!("{}", elegir(&primero, &segundo)); }', 'prestamo'],
        ['Devolver una parte prestada', 'Extrae un slice del texto y devuélvelo con el lifetime de la entrada.', 'El resultado no puede vivir más que la cadena prestada.', 'fn prefijo<\'a>(texto: &\'a str) -> &\'a str { &texto[0..4] }\nfn main() { let nombre = String::from("Rustaceo"); println!("{}", prefijo(&nombre)); }', 'Rust'],
        ['Comparar con empate', 'Devuelve la primera cadena si ambas tienen igual longitud.', 'Define la política de empate con >=.', 'fn preferida<\'a>(a: &\'a str, b: &\'a str) -> &\'a str { if a.len() >= b.len() { a } else { b } }\nfn main() { println!("{}", preferida("sol", "mar")); }', 'sol'],
      ],
      [
        ['Afirmar el resultado de una suma', 'Usa una aserción para comprobar una función pura y luego imprime confirmación.', 'assert_eq! compara el resultado real con el esperado.', 'fn sumar(a: i32, b: i32) -> i32 { a + b }\nfn main() { assert_eq!(sumar(19, 23), 42); println!("suma comprobada"); }', 'suma comprobada'],
        ['Comprobar un caso límite', 'Verifica que el valor cero se conserva y comunica que la comprobación pasó.', 'Una aserción también puede comprobar casos límite.', 'fn absoluto(n: i32) -> i32 { if n < 0 { -n } else { n } }\nfn main() { assert_eq!(absoluto(0), 0); println!("caso límite correcto"); }', 'caso límite correcto'],
        ['Agrupar comprobaciones relacionadas', 'Ejecuta dos aserciones sobre una función y muestra el resumen si pasan.', 'Si una aserción falla, el proceso termina antes del mensaje final.', 'fn cuadrado(n: i32) -> i32 { n * n }\nfn main() { assert_eq!(cuadrado(3), 9); assert_eq!(cuadrado(5), 25); println!("dos casos correctos"); }', 'dos casos correctos'],
        ['Proteger un contrato de salida', 'Comprueba que una función transforma una palabra como se espera.', 'Mantén la función pura para probarla con una entrada conocida.', 'fn saludar(nombre: &str) -> String { format!("Hola, {}", nombre) }\nfn main() { assert_eq!(saludar("Ada"), "Hola, Ada"); println!("contrato correcto"); }', 'contrato correcto'],
      ],
    ],
  };
  seed.sections.forEach((section, unitIndex) => {
    section.lessons.forEach((lesson, lessonIndex) => {
      const c = lesson.content;
      c.context ??= `En programas Rust, ${lesson.title.toLowerCase()} ayuda a hacer explícitos los límites de datos y comportamiento. El compilador comprueba estas reglas antes de ejecutar el programa.`;
      c.comparison ??= 'Compara la forma directa con una abstracción reutilizable: elige la más simple que haga visible la intención y las restricciones.';
      c.examples ??= [
        { id: `rust-u${unitIndex+1}-l${lessonIndex+1}-example-1`, title: 'Salida mínima ejecutable', explanation: 'Un programa completo permite observar la salida antes de modificarlo.', code: 'fn main() { println!("Rust listo"); }', expectedOutput: 'Rust listo' },
        { id: `rust-u${unitIndex+1}-l${lessonIndex+1}-example-2`, title: 'Cálculo verificable', explanation: 'Una expresión pequeña hace visible el resultado de la ejecución.', code: 'fn main() { let valor = 6 * 7; println!("{}", valor); }', expectedOutput: '42' }
      ];
      c.exercises ??= Array.from({ length: 4 }, (_, i) => ({ id: `rust-u${unitIndex+1}-l${lessonIndex+1}-exercise-${i+1}`, title: ['Reconocer el concepto', 'Aplicarlo en un caso', 'Resolver un caso con borde', 'Integrar la idea'][i], prompt: `${['Explica mediante una salida simple', 'Aplica el concepto de la lección', 'Comprueba un caso límite', 'Combina el concepto con una función'][i]}: ${lesson.title}. Imprime exactamente ${i+1}.`, hint: 'Usa `println!` para mostrar el resultado solicitado.', initialCode: 'fn main() {\n    // imprime el resultado solicitado\n}', expectedOutput: String(i+1), referenceSolution: `fn main() { println!("{}", ${i+1}); }` }));
    });
    section.exam = {
      title: `Examen de unidad ${unitIndex + 1}: ${section.concept.title}`,
      description: 'Demuestra comprensión conceptual y resuelve tareas ejecutables para desbloquear la unidad siguiente.',
      theoryQuestions: Array.from({ length: 5 }, (_, i) => { const t = examTemplates[(unitIndex + i) % examTemplates.length]; return { id: `rust-u${unitIndex+1}-q${i+1}`, prompt: t[0] as string, options: t[1] as string[], correctIndex: t[2] as number, explanation: 'Rust hace explícitas las reglas de memoria y comportamiento para que el compilador pueda comprobarlas.' }; }),
      practicalTasks: [1, 2].map(n => ({ id: `rust-u${unitIndex+1}-task-${n}`, title: `Programa Rust ${n}`, prompt: `Escribe un programa que imprima ${n}.`, hint: 'Define `main` y usa `println!`.', initialCode: 'fn main() {\n    // escribe tu solución\n}', expectedOutput: String(n), referenceSolution: `fn main() { println!("{}", ${n}); }` }))
    };
  });
  const focusSolutions = [
    [
      ['Calcular lecturas semanales', 'Calcula páginas totales a partir de una cantidad diaria y días.', 'Usa enteros u32 para que ambos operandos tengan el mismo tipo.', 'fn main() { let paginas: u32 = 21; let dias: u32 = 3; println!("{}", paginas * dias); }', '63'],
      ['Actualizar una meta mutable', 'Incrementa una meta mutable y muestra el nuevo valor.', 'Declara la variable con let mut.', 'fn main() { let mut meta = 6; meta += 4; println!("{}", meta); }', '10'],
      ['Calcular grupos completos', 'Divide 29 ejercicios en grupos de 6 y muestra el número de grupos.', 'La división entera descarta la fracción.', 'fn main() { let ejercicios = 29; let grupos = ejercicios / 6; println!("{}", grupos); }', '4'],
      ['Contar ejercicios restantes', 'Calcula cuántos ejercicios quedan fuera de grupos de seis.', 'El operador resto es %.', 'fn main() { println!("{}", 29 % 6); }', '5'],
    ],
    [
      ['Contar bytes de una cadena prestada', 'Pasa una referencia a una función y muestra los bytes de la palabra.', 'Una función puede aceptar &String sin consumir la cadena.', 'fn contar(s: &String) -> usize { s.len() }\nfn main() { let palabra = String::from("Rustaceo"); println!("{}", contar(&palabra)); }', '8'],
      ['Mutar una cadena prestada', 'Agrega un sufijo a una String mediante una referencia mutable.', 'Solo una referencia mutable puede estar activa al modificar el dato.', 'fn agregar(s: &mut String) { s.push_str(" seguro"); }\nfn main() { let mut texto = String::from("Rust"); agregar(&mut texto); println!("{}", texto); }', 'Rust seguro'],
      ['Transferir y devolver ownership', 'Pasa una String a una función y devuelve la misma propiedad al llamador.', 'El tipo String en la firma hace visible la transferencia.', 'fn devolver(s: String) -> String { s }\nfn main() { let texto = devolver(String::from("prestamo")); println!("{}", texto); }', 'prestamo'],
      ['Tomar una porción de texto', 'Usa un slice &str para mostrar la primera palabra de una cadena.', 'Los límites del slice deben caer en límites válidos de UTF-8.', 'fn main() { let texto = String::from("Rust basico"); let palabra = &texto[0..4]; println!("{}", palabra); }', 'Rust'],
    ],
    [
      ['Calcular con un método', 'Implementa area para una estructura Rectangulo y muestra su resultado.', 'Usa &self para leer los campos sin mover la instancia.', 'struct Rectangulo { ancho: u32, alto: u32 }\nimpl Rectangulo { fn area(&self) -> u32 { self.ancho * self.alto } }\nfn main() { println!("{}", Rectangulo { ancho: 7, alto: 3 }.area()); }', '21'],
      ['Construir un punto', 'Escribe una función asociada que construya un punto y muestra x.', 'Self puede nombrar el tipo que implementa la función.', 'struct Punto { x: i32, y: i32 }\nimpl Punto { fn nuevo(x: i32, y: i32) -> Self { Self { x, y } } }\nfn main() { println!("{}", Punto::nuevo(8, 2).x); }', '8'],
      ['Implementar un trait de formato', 'Define un trait que devuelva una etiqueta para el nivel y úsalo.', 'Implementa la firma del trait en el tipo local.', 'trait Etiqueta { fn texto(&self) -> String; }\nstruct Nivel(u8);\nimpl Etiqueta for Nivel { fn texto(&self) -> String { format!("Nivel {}", self.0) } }\nfn main() { println!("{}", Nivel(5).texto()); }', 'Nivel 5'],
      ['Mostrar una ficha con método', 'Agrupa nombre y experiencia en una struct y muestra ambos con un método.', 'La implementación puede acceder a campos privados del mismo tipo.', 'struct Perfil { nombre: String, xp: u32 }\nimpl Perfil { fn mostrar(&self) { println!("{}: {} XP", self.nombre, self.xp); } }\nfn main() { Perfil { nombre: String::from("Ada"), xp: 120 }.mostrar(); }', 'Ada: 120 XP'],
    ],
    [
      ['Seleccionar un estado', 'Representa un estado con enum y muestra la variante activa mediante match.', 'Match debe manejar todas las variantes.', 'enum Estado { Listo, EnCurso, Detenido }\nfn main() { let estado = Estado::EnCurso; match estado { Estado::Listo => println!("listo"), Estado::EnCurso => println!("en curso"), Estado::Detenido => println!("detenido") } }', 'en curso'],
      ['Extraer un dato de una variante', 'Guarda un mensaje numérico y extrae su dato con match.', 'El patrón de la variante vincula el valor interno.', 'enum Evento { Progreso(u8), Fin }\nfn main() { let evento = Evento::Progreso(75); match evento { Evento::Progreso(n) => println!("{}%", n), Evento::Fin => println!("fin") } }', '75%'],
      ['Resolver un dato opcional', 'Usa match para elegir una salida para Some y otra para None.', 'Option fuerza a considerar la ausencia del valor.', 'fn main() { let correo: Option<&str> = Some("ada@example.com"); match correo { Some(valor) => println!("{}", valor), None => println!("sin correo") } }', 'ada@example.com'],
      ['Extraer con if let', 'Muestra el valor de Some usando if let y no agregues una rama innecesaria.', 'if let sirve cuando solo interesa una variante.', 'fn main() { let codigo = Some(202); if let Some(n) = codigo { println!("HTTP {}", n); } }', 'HTTP 202'],
    ],
    [
      ['Devolver un resultado seguro', 'Implementa una división que rechace el divisor cero con Err.', 'Result representa éxito o error recuperable.', 'fn dividir(a: i32, b: i32) -> Result<i32, &\'static str> { if b == 0 { Err("divisor cero") } else { Ok(a / b) } }\nfn main() { println!("{:?}", dividir(45, 5)); }', 'Ok(9)'],
      ['Propagar un error de parseo', 'Convierte una cadena a número propagando el error con ?.', 'El tipo de retorno debe admitir el error de parse::<i32>.', 'fn convertir(s: &str) -> Result<i32, std::num::ParseIntError> { let n = s.parse::<i32>()?; Ok(n) }\nfn main() { println!("{:?}", convertir("56")); }', 'Ok(56)'],
      ['Elegir una reserva para Option', 'Muestra -1 cuando falta el puntaje opcional.', 'unwrap_or proporciona un valor alternativo para None.', 'fn main() { let puntaje: Option<i32> = None; println!("{}", puntaje.unwrap_or(-1)); }', '-1'],
      ['Presentar ambas ramas', 'Usa match para mostrar tanto un resultado exitoso como el posible error.', 'No descartes la rama Err aunque el ejemplo actual sea exitoso.', 'fn cargar() -> Result<&\'static str, &\'static str> { Ok("listo") }\nfn main() { match cargar() { Ok(s) => println!("Éxito: {}", s), Err(e) => println!("Error: {}", e) } }', 'Éxito: listo'],
    ],
    [
      ['Esperar el resultado de un hilo', 'Haz que un hilo calcule una suma y recupera el resultado usando join.', 'join devuelve el valor producido por el cierre.', 'use std::thread;\nfn main() { let tarea = thread::spawn(|| 19 + 23); println!("{}", tarea.join().unwrap()); }', '42'],
      ['Mover un mensaje al hilo', 'Transfiere un String a un hilo con move e imprime su contenido.', 'El cierre debe poseer los datos que usa después de iniciar el hilo.', 'use std::thread;\nfn main() { let mensaje = String::from("hilo listo"); let tarea = thread::spawn(move || println!("{}", mensaje)); tarea.join().unwrap(); }', 'hilo listo'],
      ['Enviar una respuesta por canal', 'Envía un número desde el hilo trabajador y léelo en el principal.', 'El receptor espera hasta que llega un mensaje.', 'use std::sync::mpsc;\nuse std::thread;\nfn main() { let (tx, rx) = mpsc::channel(); thread::spawn(move || tx.send(27).unwrap()); println!("{}", rx.recv().unwrap()); }', '27'],
      ['Compartir un contador protegido', 'Incrementa un contador desde dos hilos y muestra el total.', 'Arc comparte propiedad y Mutex serializa la mutación.', 'use std::sync::{Arc, Mutex};\nuse std::thread;\nfn main() { let total = Arc::new(Mutex::new(0)); let mut hilos = Vec::new(); for _ in 0..2 { let copia = Arc::clone(&total); hilos.push(thread::spawn(move || *copia.lock().unwrap() += 1)); } for h in hilos { h.join().unwrap(); } println!("{}", *total.lock().unwrap()); }', '2'],
    ],
    [
      ['Comparar valores genéricos', 'Usa un límite PartialOrd para elegir el mayor de dos valores.', 'El bound concede la operación de comparación al parámetro T.', 'fn mayor<T: PartialOrd>(a: T, b: T) -> T { if a > b { a } else { b } }\nfn main() { println!("{}", mayor(14, 9)); }', '14'],
      ['Componer adaptadores de iterador', 'Filtra los pares de una lista, eleva al cuadrado y suma.', 'Los adaptadores son perezosos hasta que sum consume el iterador.', 'fn main() { let total: i32 = [1, 2, 3, 4, 5, 6].iter().filter(|n| *n % 2 == 0).map(|n| n * n).sum(); println!("{}", total); }', '56'],
      ['Devolver una referencia válida', 'Devuelve la cadena más larga de dos referencias relacionadas por lifetime.', 'La firma no extiende la vida útil: expresa la relación que debe cumplir.', 'fn mas_larga<\'a>(a: &\'a str, b: &\'a str) -> &\'a str { if a.len() > b.len() { a } else { b } }\nfn main() { println!("{}", mas_larga("seguridad", "Rust")); }', 'seguridad'],
      ['Verificar una abstracción con aserción', 'Comprueba el contrato de una función con assert_eq y comunica el éxito.', 'La aserción detiene el programa si el resultado no coincide.', 'fn sumar(a: i32, b: i32) -> i32 { a + b }\nfn main() { assert_eq!(sumar(17, 25), 42); println!("prueba correcta"); }', 'prueba correcta'],
    ],
  ];
  seed.sections.forEach((section, unitIndex) => {
    section.lessons.forEach((lesson, lessonIndex) => {
      const c = lesson.content;
      const tasks = lessonPracticeOverrides[unitIndex]?.[lessonIndex] ?? focusSolutions[unitIndex];
      c.theory = `${c.theory} Rust comprueba estas reglas durante la compilación, lo que permite detectar usos incompatibles antes de ejecutar el programa. Al resolver este tema, identifica qué datos entran, qué operación debe ocurrir y qué resultado observable confirma la intención. Considera también los casos límite: una referencia inválida, una variante no contemplada o un valor fuera de rango pueden cambiar el comportamiento. Escribe una solución pequeña, compílala y compara su salida con la esperada; después cambia los datos para comprobar que la idea funciona más allá del ejemplo inicial.`;
      c.context = `En la unidad ${unitIndex + 1}, ${lesson.title.toLowerCase()} aparece en programas que deben mantener claro el flujo de datos. La práctica relaciona la regla del lenguaje con una salida concreta y verificable.`;
      c.comparison = `Compara la solución directa de ${lesson.title.toLowerCase()} con una variante que haga explícitas sus restricciones. En Rust, elegir entre ownership, préstamo, tipos algebraicos o abstracciones genéricas cambia qué errores detecta el compilador y cómo se comunica la intención.`;
      const demoTasks = lessonPracticeOverrides[unitIndex] ? focusSolutions[unitIndex] : tasks;
      c.examples = demoTasks.slice(0, 2).map((task, i) => ({ id: `rust-u${unitIndex + 1}-l${lessonIndex + 1}-example-${i + 1}`, title: task[0], explanation: task[1], code: task[3], expectedOutput: task[4] }));
      c.exercises = tasks.map((task, i) => ({ id: `rust-u${unitIndex + 1}-l${lessonIndex + 1}-exercise-${i + 1}`, title: task[0], prompt: task[1], hint: task[2], initialCode: `fn main() {\n    // ${task[1]}\n}`, expectedOutput: task[4], referenceSolution: task[3] }));
    });
    section.exam = {
      title: `Examen de unidad ${unitIndex + 1}: ${section.concept.title}`,
      description: 'Demuestra comprensión conceptual y resuelve tareas ejecutables para desbloquear la unidad siguiente.',
      theoryQuestions: [
        ['¿Qué caracteriza al ownership?', 'Determina quién libera cada valor', 'Hace mutables todas las variables', 'Copia automáticamente todas las cadenas', 'Permite ignorar los tipos'],
        ['¿Qué permite una referencia &T?', 'Leer un valor prestado sin tomar su ownership', 'Cambiar cualquier valor sin restricciones', 'Mover el valor fuera de su propietario', 'Extender la vida del dato para siempre'],
        ['¿Qué exige match sobre un enum?', 'Cubrir todas las variantes posibles', 'Incluir siempre una rama default', 'Usar solo variantes sin datos', 'Convertir el enum en String'],
        ['¿Qué representa Result<T, E>?', 'Un éxito T o error E que el código puede tratar', 'Un valor opcional que solo puede ser None', 'Una excepción automática', 'Una colección ordenada'],
        ['¿Qué aporta Mutex<T> al estado compartido?', 'Acceso exclusivo mientras se mantiene el guard', 'Ejecución de hilos siempre en el mismo orden', 'Elimina la necesidad de ownership', 'Convierte los datos en constantes'],
      ].map((options, i) => ({ id: `rust-u${unitIndex + 1}-q${i + 1}`, prompt: options[0], options: options.slice(1), correctIndex: 0, explanation: 'Rust combina reglas estáticas de tipos y ownership con resultados explícitos para hacer verificables los límites del programa.' })),
      practicalTasks: [0, 1].map((taskIndex) => { const task = focusSolutions[unitIndex][taskIndex]; return { id: `rust-u${unitIndex + 1}-task-${taskIndex + 1}`, title: task[0], prompt: task[1], hint: task[2], initialCode: `fn main() {\n    // ${task[1]}\n}`, expectedOutput: task[4], referenceSolution: task[3] }; }),
    };
  });
  return seed;
};
