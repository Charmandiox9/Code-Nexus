import { PrismaClient, LessonType } from '@prisma/client';
import { SeederFunction } from './types';

export const getRustSeed: SeederFunction = async (prisma) => {
  return {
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
            "initialCode": "fn longitud(texto: &String) -> usize {\n    // Devuelve la longitud del texto\n    0\n}\n\nfn main() {\n    let palabra = String::from(\"memoria\");\n    println!(\"{}\", longitud(&palabra));\n}\n"
          },
            "expectedOutput": "7"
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
            "initialCode": "enum Prioridad { Baja, Media, Alta }\nfn main() {\n    let prioridad = Prioridad::Media;\n    match prioridad {\n        Prioridad::Baja => println!(\"Puede esperar\"),\n        Prioridad::Media => println!(\"Atender pronto\"),\n        Prioridad::Alta => println!(\"Atender ahora\"),\n    }\n}\n"
          },
            "expectedOutput": "Atender pronto"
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
            "initialCode": "use std::sync::mpsc;\nuse std::thread;\nfn main() {\n    let (tx, rx) = mpsc::channel();\n    thread::spawn(move || { let total = 4 + 6; tx.send(total).unwrap(); });\n    println!(\"{}\", rx.recv().unwrap());\n}\n"
          },
            "expectedOutput": "10"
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
    }
  ]
};
};
