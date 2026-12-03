import type { CurriculumTranslationSeed } from '../../types';

/** English display copy for Java; source keys preserve lesson identity and progress. */
export const englishTranslation: CurriculumTranslationSeed = {
  "language": {
    "name": "Java"
  },
  "sections": {
    "primeros-pasos-java": {
      "title": "Getting Started with Java",
      "description": "Write a first Java program, understand its entry point, and work with basic values and text.",
      "lessons": {
        "Variables, tipos primitivos y casting": {
          "title": "Variables, primitive types, and casting",
          "content": {
            "theory": "Java is statically typed: declare each variable with a type such as `int`, `double`, `boolean`, or `char`. Use `final` for a value that should not be reassigned. Widening conversions can happen automatically; narrowing conversions such as `double` to `int` require an explicit cast and truncate the decimal part.",
            "instructions": "Store the two values in `int` variables and print their sum.",
            "examples": {
              "java-u1-l2-ejemplo-1": {
                "title": "Calculate with integers",
                "explanation": "Store the two values in int variables and print their sum."
              },
              "java-u1-l2-ejemplo-2": {
                "title": "Character and text",
                "explanation": "Declare a char code and a String name, then print them on separate lines."
              }
            },
            "exercises": {
              "java-u1-l2-ex1": {
                "title": "Calculate with integers",
                "prompt": "Store the two values in int variables and print their sum.",
                "hint": "Use + before concatenating the label."
              },
              "java-u1-l2-ex2": {
                "title": "Character and text",
                "prompt": "Declare a char code and a String name, then print them on separate lines.",
                "hint": "Use single quotes for char and double quotes for String."
              },
              "java-u1-l2-ex3": {
                "title": "Immutable rate",
                "prompt": "Declare a final double rate and calculate the total for four units.",
                "hint": "Assign a final variable only once."
              },
              "java-u1-l2-ex4": {
                "title": "Quotient and remainder",
                "prompt": "Use integer division and remainder to divide 17 items into groups of 5.",
                "hint": "The / and % operators are useful here."
              }
            }
          }
        },
        "Operadores y expresiones": {
          "title": "Operators and expressions",
          "content": {
            "theory": "Operators combine values into expressions. Arithmetic operators calculate numeric results, comparison operators produce booleans, and `&&` / `||` combine conditions. Integer division discards the fractional part; use a floating-point operand when you need a decimal result.",
            "instructions": "Complete the expression with the requested arithmetic and comparison operators.",
            "examples": {
              "java-u1-l3-ejemplo-1": {
                "title": "Calculate with integers",
                "explanation": "Store the two values in int variables and print their sum."
              },
              "java-u1-l3-ejemplo-2": {
                "title": "Character and text",
                "explanation": "Declare a char code and a String name, then print them on separate lines."
              }
            },
            "exercises": {
              "java-u1-l3-ex1": {
                "title": "Calculate with integers",
                "prompt": "Store the two values in int variables and print their sum.",
                "hint": "Use + before concatenating the label."
              },
              "java-u1-l3-ex2": {
                "title": "Character and text",
                "prompt": "Declare a char code and a String name, then print them on separate lines.",
                "hint": "Use single quotes for char and double quotes for String."
              },
              "java-u1-l3-ex3": {
                "title": "Immutable rate",
                "prompt": "Declare a final double rate and calculate the total for four units.",
                "hint": "Assign a final variable only once."
              },
              "java-u1-l3-ex4": {
                "title": "Quotient and remainder",
                "prompt": "Use integer division and remainder to divide 17 items into groups of 5.",
                "hint": "The / and % operators are useful here."
              }
            }
          }
        },
        "`String` y `StringBuilder`": {
          "title": "`String` and `StringBuilder`",
          "content": {
            "theory": "A Java `String` is immutable: operations such as concatenation create a new string. Use `StringBuilder` when building text through repeated changes; append pieces and call `toString()` when the result is ready.",
            "instructions": "Build the requested message from the supplied text values and display it.",
            "examples": {
              "java-u1-l4-ejemplo-1": {
                "title": "Calculate with integers",
                "explanation": "Store the two values in int variables and print their sum."
              },
              "java-u1-l4-ejemplo-2": {
                "title": "Character and text",
                "explanation": "Declare a char code and a String name, then print them on separate lines."
              }
            },
            "exercises": {
              "java-u1-l4-ex1": {
                "title": "Calculate with integers",
                "prompt": "Store the two values in int variables and print their sum.",
                "hint": "Use + before concatenating the label."
              },
              "java-u1-l4-ex2": {
                "title": "Character and text",
                "prompt": "Declare a char code and a String name, then print them on separate lines.",
                "hint": "Use single quotes for char and double quotes for String."
              },
              "java-u1-l4-ex3": {
                "title": "Immutable rate",
                "prompt": "Declare a final double rate and calculate the total for four units.",
                "hint": "Assign a final variable only once."
              },
              "java-u1-l4-ex4": {
                "title": "Quotient and remainder",
                "prompt": "Use integer division and remainder to divide 17 items into groups of 5.",
                "hint": "The / and % operators are useful here."
              }
            }
          }
        },
        "Anatomía de `Main.java` y `System.out.println`": {
          "title": "Java program structure and `System.out.println`",
          "content": {
            "theory": "A Java program places executable code inside a class. The `main` method is its entry point, and `System.out.println()` writes text followed by a line break. A public class name must match its `.java` filename exactly.",
            "instructions": "Complete the `main` method so it prints each requested word on its own line.",
            "examples": {
              "java-u1-l1-ejemplo-1": {
                "title": "Print with println",
                "explanation": "Print each requested word on its own line."
              },
              "java-u1-l1-ejemplo-2": {
                "title": "Join a status line",
                "explanation": "Combine print and println to label a line and finish it."
              }
            },
            "exercises": {
              "java-u1-l1-ex1": {
                "title": "Print with println",
                "prompt": "Print each requested word on its own line.",
                "hint": "Use one println call for each word."
              },
              "java-u1-l1-ex2": {
                "title": "Join a status line",
                "prompt": "Combine print and println to make a labeled line and finish it.",
                "hint": "The first call should not add a line break."
              },
              "java-u1-l1-ex3": {
                "title": "Format a three-line report",
                "prompt": "Print the three labels in order, each on a separate line.",
                "hint": "Keep the output order explicit."
              },
              "java-u1-l1-ex4": {
                "title": "Keep the comment inactive",
                "prompt": "Add a comment and a message; only the message should appear.",
                "hint": "A comment that starts with // does not run."
              }
            }
          }
        }
      },
      "exam": {
        "title": "Unit 1 exam - Getting Started with Java",
        "description": "Check your understanding of getting started with java with theory questions and practical coding tasks. Passing awards XP and unlocks the next unit.",
        "theoryQuestions": {
          "java-u1-q1": {
            "prompt": "When compiling and running `Main.java` from the console, what does the JVM require to start the program?",
            "options": [
              "A standalone function named `start()` outside any class.",
              "The class `public class Main` matching `Main.java` and the method `public static void main(String[] args)`.",
              "At least two `public` classes in the same `Main.java` file.",
              "A `System.out.println` block before the class declaration."
            ],
            "explanation": "The `javac` compiler requires the public class to match the filename, and the JVM looks for the exact `public static void main(String[] args)` signature."
          },
          "java-u1-q2": {
            "prompt": "Which declaration compiles without an error in Java?",
            "options": [
              "`char code = \"K\";`",
              "`final int LIMIT = 10; LIMIT = 12;`",
              "`long population = 8_000_000_000L;`",
              "`boolean active = 1;`"
            ],
            "explanation": "A `long` literal beyond the `int` range needs the `L` suffix. `char` uses single quotes, `final` prevents reassignment, and `boolean` accepts only `true` or `false`."
          },
          "java-u1-q3": {
            "prompt": "What does this code fragment print?",
            "options": [
              "`4.0 | 4.5`",
              "`4.5 | 4.5`",
              "`4 | 4`",
              "`4.0 | 4.0`"
            ],
            "explanation": "In `r1`, integer division happens before promotion, producing `4.0`. In `r2`, casting `a` to `double` before division produces `4.5`."
          },
          "java-u1-q4": {
            "prompt": "Why is `divisor != 0 && (100 / divisor > 3)` safer than reversing the two sides?",
            "options": [
              "Because `&&` automatically converts `0` to `1`.",
              "Because `&&` always evaluates from right to left.",
              "When `divisor == 0`, the false left side short-circuits `&&` and prevents division by zero.",
              "Because parentheses remove arithmetic exceptions even if `100 / 0` is evaluated."
            ],
            "explanation": "Because `divisor != 0` is false, `&&` stops evaluation and never executes `100 / divisor`."
          },
          "java-u1-q5": {
            "prompt": "What is the correct way to check whether two `String` objects named `keyA` and `keyB` have identical contents, and why?",
            "options": [
              "`keyA == keyB`, because it always compares character by character.",
              "`keyA = keyB`, because it makes their references equal.",
              "`keyA.trim()`, because it changes both objects in memory.",
              "`keyA.equals(keyB)`, because it compares the character sequence rather than memory addresses."
            ],
            "explanation": "`==` compares object references, while `.equals()` compares the text contents of the two strings."
          }
        },
        "practicalTasks": {
          "java-u1-exam-practica-1": {
            "title": "Format a three-line report",
            "prompt": "Print the three labels in order, each on a separate line.",
            "hint": "Keep the output order explicit."
          },
          "java-u1-exam-practica-2": {
            "title": "Quotient and remainder",
            "prompt": "Use integer division and remainder to divide 17 items into groups of 5.",
            "hint": "The / and % operators are useful here."
          }
        }
      }
    },
    "control-de-flujo-java": {
      "title": "Modern Control Flow",
      "description": "Choose branches and repeat work with Java conditions, switch expressions, and loops.",
      "lessons": {
        "Condicionales `if`, `else if`, `else` y ternario `? :`": {
          "title": "`if`, `else if`, `else`, and the ternary operator",
          "content": {
            "theory": "An `if` statement runs a block when its boolean condition is true. An `else if` chain selects only the first matching branch; order specific thresholds before broad ones. Use `condition ? valueA : valueB` for a simple two-way value choice.",
            "instructions": "Print Allowed when the score is at least 60; otherwise print Retry.",
            "examples": {
              "java-u2-l1-ejemplo-1": {
                "title": "Two-way decision",
                "explanation": "Print Allowed when the score is at least 60; otherwise print Retry."
              },
              "java-u2-l1-ejemplo-2": {
                "title": "Two-way decision",
                "explanation": "Print Allowed when the score is at least 60; otherwise print Retry."
              }
            },
            "exercises": {
              "java-u2-l1-ex1": {
                "title": "Two-way decision",
                "prompt": "Print Allowed when the score is at least 60; otherwise print Retry.",
                "hint": "Try both branches by changing the score."
              },
              "java-u2-l1-ex2": {
                "title": "Combine requirements",
                "prompt": "Allow access only when active is true and level is at least 4.",
                "hint": "Both conditions must be true, so use &&."
              },
              "java-u2-l1-ex3": {
                "title": "Select with switch",
                "prompt": "Choose Archive for option 3 and Unknown for every other value.",
                "hint": "Use a default branch."
              },
              "java-u2-l1-ex4": {
                "title": "Classify a boundary value",
                "prompt": "Use a ternary expression to label temperatures below 18 as Cold and all others as Warm.",
                "hint": "The boundary value 18 belongs to Warm."
              }
            }
          }
        },
        "`switch` moderno con flechas (`->`) y expresiones `yield`": {
          "title": "Modern arrow `switch` (`->`) and `yield` expressions",
          "content": {
            "theory": "The traditional colon-form `switch` can fall through into later cases when `break` is omitted. Arrow cases (`->`), available in modern Java, execute only the matching branch. A switch expression can provide a value directly and must be exhaustive; use `yield` to return a value from a multi-statement arrow block.",
            "instructions": "Print Allowed when the score is at least 60; otherwise print Retry.",
            "examples": {
              "java-u2-l2-ejemplo-1": {
                "title": "Two-way decision",
                "explanation": "Print Allowed when the score is at least 60; otherwise print Retry."
              },
              "java-u2-l2-ejemplo-2": {
                "title": "Two-way decision",
                "explanation": "Print Allowed when the score is at least 60; otherwise print Retry."
              }
            },
            "exercises": {
              "java-u2-l2-ex1": {
                "title": "Two-way decision",
                "prompt": "Print Allowed when the score is at least 60; otherwise print Retry.",
                "hint": "Try both branches by changing the score."
              },
              "java-u2-l2-ex2": {
                "title": "Combine requirements",
                "prompt": "Allow access only when active is true and level is at least 4.",
                "hint": "Both conditions must be true, so use &&."
              },
              "java-u2-l2-ex3": {
                "title": "Select with switch",
                "prompt": "Choose Archive for option 3 and Unknown for every other value.",
                "hint": "Use a default branch."
              },
              "java-u2-l2-ex4": {
                "title": "Classify a boundary value",
                "prompt": "Use a ternary expression to label temperatures below 18 as Cold and all others as Warm.",
                "hint": "The boundary value 18 belongs to Warm."
              }
            }
          }
        },
        "Bucles `for`, `while`, `do-while`, `for-each`, `break` y `continue`": {
          "title": "`for`, `while`, `do-while`, and for-each loops, `break`, and `continue`",
          "content": {
            "theory": "Java provides several loop forms. Use `for` when the range or number of steps is known, `while` when repetition depends on a changing condition, `do-while` when the body must run at least once, and for-each to visit every element of an array or collection. `continue` skips to the next iteration; `break` exits the innermost loop.",
            "instructions": "Use a for loop to print 2, 4, and 6 on separate lines.",
            "examples": {
              "java-u2-l3-ejemplo-1": {
                "title": "Count upward",
                "explanation": "Use a for loop to print 2, 4, and 6 on separate lines."
              },
              "java-u2-l3-ejemplo-2": {
                "title": "Accumulate a total",
                "explanation": "Use a while loop to add 1 through 4 and print the result."
              }
            },
            "exercises": {
              "java-u2-l3-ex1": {
                "title": "Count upward",
                "prompt": "Use a for loop to print 2, 4, and 6 on separate lines.",
                "hint": "Start at 2 and add 2 on each iteration."
              },
              "java-u2-l3-ex2": {
                "title": "Accumulate a total",
                "prompt": "Use a while loop to add 1 through 4 and print the result.",
                "hint": "Update both the total and the counter inside the loop."
              },
              "java-u2-l3-ex3": {
                "title": "Skip a value",
                "prompt": "Print 1, 2, 4, and 5; skip 3 with continue.",
                "hint": "continue skips only the current iteration."
              },
              "java-u2-l3-ex4": {
                "title": "Stop at a sentinel value",
                "prompt": "Add 3, 4, and 5, then stop before 6 with break.",
                "hint": "Check the exit condition before adding the value."
              }
            }
          }
        }
      },
      "exam": {
        "title": "Unit 2 exam - Modern Control Flow",
        "description": "Check your understanding of modern control flow with theory questions and practical coding tasks. Passing awards XP and unlocks the next unit.",
        "theoryQuestions": {
          "java-u2-q1": {
            "prompt": "What happens if you place `if (score >= 50)` before `else if (score >= 90)` when `score` is `95`?",
            "options": [
              "Only the first branch (`score >= 50`) runs, so `score >= 90` is skipped.",
              "Both branches run in descending order.",
              "The `javac` compiler automatically sorts conditions from highest to lowest.",
              "Execution jumps directly to `else`."
            ],
            "explanation": "Java evaluates an `if / else if` chain in order and runs only the first true condition; put more restrictive thresholds first."
          },
          "java-u2-q2": {
            "prompt": "What must be true to assign the expression `condition ? a : b` to a variable?",
            "options": [
              "`condition` must be the integer `0` or `1`.",
              "`a` and `b` must produce values compatible with the variable?s target type.",
              "It can only be used inside a `while` loop.",
              "`a` and `b` must be `void` calls to `System.out.println`."
            ],
            "explanation": "A ternary expression produces a typed value, so both branches must have a type compatible with the receiving variable."
          },
          "java-u2-q3": {
            "prompt": "In an arrow-form `switch` expression, what is `yield` used for?",
            "options": [
              "To fall through automatically to the next case.",
              "To end the entire `main` method immediately.",
              "To return a value from a braced `{ ... }` case block as the result of the `switch` expression.",
              "To repeat the same case until a condition is met."
            ],
            "explanation": "When an arrow case needs multiple statements in braces, `yield value;` supplies that branch?s result to the switch expression."
          },
          "java-u2-q4": {
            "prompt": "If the condition is false at the first check, how many times does a `do-while` body run compared with a `while` body?",
            "options": [
              "`do-while` runs 0 times and `while` runs once.",
              "Both run once.",
              "Both run 0 times.",
              "`do-while` runs once and `while` runs 0 times."
            ],
            "explanation": "A `while` checks its condition before entering; a `do-while` executes the body first and checks afterward."
          },
          "java-u2-q5": {
            "prompt": "What output does this loop produce?",
            "options": [
              "`10`",
              "`8`",
              "`13`",
              "`1`"
            ],
            "explanation": "It adds `1`, skips `2` with `continue`, adds `3` and `4` (`1 + 3 + 4 = 8`), and exits with `break` at `5`."
          }
        },
        "practicalTasks": {
          "java-u2-exam-practica-1": {
            "title": "Select with switch",
            "prompt": "Choose Archive for option 3 and Unknown for every other value.",
            "hint": "Use a default branch."
          },
          "java-u2-exam-practica-2": {
            "title": "Classify a boundary value",
            "prompt": "Use a ternary expression to label temperatures below 18 as Cold and all others as Warm.",
            "hint": "The boundary value 18 belongs to Warm."
          }
        }
      }
    },
    "metodos-y-arreglos": {
      "title": "Methods, Arrays, and Recursion",
      "description": "Create reusable methods, process arrays, and solve smaller problems recursively.",
      "lessons": {
        "Métodos estáticos, firma, `return`, `void` y alcance de parámetros": {
          "title": "Static methods, signatures, `return`, `void`, and parameter scope",
          "content": {
            "theory": "A method groups a task under a name. Its signature includes the method name and ordered parameter types, preceded by its return type. A `void` method returns no value; a method with a return type must return a compatible value on every path. Java passes arguments by value, so a primitive parameter receives a copy and changing it does not change the caller's variable.",
            "instructions": "Define and call a void method that prints Start.",
            "exercises": {
              "java-u3-l1-ex1": {
                "title": "Void method",
                "prompt": "Define and call a void method that prints Start.",
                "hint": "A void method performs an action without returning a value."
              },
              "java-u3-l1-ex2": {
                "title": "Return a value",
                "prompt": "Write a method that doubles an integer and print the result for 9.",
                "hint": "Return the calculation, then print its result when you call the method."
              },
              "java-u3-l1-ex3": {
                "title": "Pass two arguments",
                "prompt": "Write a method that returns the larger of its two arguments.",
                "hint": "Compare the parameters inside the method."
              },
              "java-u3-l1-ex4": {
                "title": "Overload a method",
                "prompt": "Overload show for int and String, then call both versions.",
                "hint": "Parameter types distinguish the method signatures."
              }
            },
            "examples": {
              "java-u3-l1-ejemplo-1": {
                "title": "Void method",
                "explanation": "Define and call a void method that prints Start."
              },
              "java-u3-l1-ejemplo-2": {
                "title": "Return a value",
                "explanation": "Write a method that doubles an integer and print the result for 9."
              }
            }
          }
        },
        "Sobrecarga de métodos (*overloading*) y `varargs`": {
          "title": "Method overloading and `varargs`",
          "content": {
            "theory": "Method overloading defines multiple methods with the same name but different parameter lists; return type alone cannot distinguish overloads. A `varargs` parameter such as `int... values` accepts a variable number of arguments and behaves like an array inside the method. It must be the final parameter, and a method can have only one.",
            "instructions": "Define and call a void method that prints Start.",
            "exercises": {
              "java-u3-l2-ex1": {
                "title": "Void method",
                "prompt": "Define and call a void method that prints Start.",
                "hint": "A void method performs an action without returning a value."
              },
              "java-u3-l2-ex2": {
                "title": "Return a value",
                "prompt": "Write a method that doubles an integer and print the result for 9.",
                "hint": "Return the calculation, then print its result when you call the method."
              },
              "java-u3-l2-ex3": {
                "title": "Pass two arguments",
                "prompt": "Write a method that returns the larger of its two arguments.",
                "hint": "Compare the parameters inside the method."
              },
              "java-u3-l2-ex4": {
                "title": "Overload a method",
                "prompt": "Overload show for int and String, then call both versions.",
                "hint": "Parameter types distinguish the method signatures."
              }
            },
            "examples": {
              "java-u3-l2-ejemplo-1": {
                "title": "Void method",
                "explanation": "Define and call a void method that prints Start."
              },
              "java-u3-l2-ejemplo-2": {
                "title": "Return a value",
                "explanation": "Write a method that doubles an integer and print the result for 9."
              }
            }
          }
        },
        "Arreglos 1D y matrices 2D": {
          "title": "One-dimensional arrays and two-dimensional matrices",
          "content": {
            "theory": "A Java array stores a fixed-size sequence of values of one type, indexed from zero through `length - 1`. A two-dimensional array is an array of row arrays; use each row's own `length` because rows may differ in size. Traverse arrays to calculate totals or other summaries, and use `Arrays.toString` or `Arrays.deepToString` to display them.",
            "instructions": "Create a two-dimensional array with two rows and display the sum of the first row.",
            "exercises": {
              "java-u3-l3-ex1": {
                "title": "Sum a row",
                "prompt": "Create a two-dimensional array with two rows and display the sum of the first row.",
                "hint": "Iterate over matrix[0] with a for-each loop."
              },
              "java-u3-l3-ex2": {
                "title": "Traverse ragged rows",
                "prompt": "Sum every value in a ragged array without assuming that each row has the same length.",
                "hint": "Nest a for-each loop over each row and its values."
              },
              "java-u3-l3-ex3": {
                "title": "Transpose a square matrix",
                "prompt": "Transpose the 2?2 matrix {{1,2},{3,4}} and print each row of the result.",
                "hint": "Swap the indices: matrix[col][row]."
              },
              "java-u3-l3-ex4": {
                "title": "Column totals",
                "prompt": "Calculate the total for each column in a rectangular matrix.",
                "hint": "Use one loop for columns and another for rows."
              }
            },
            "examples": {
              "java-u3-l3-ejemplo-1": {
                "title": "Sum a row",
                "explanation": "Create a two-dimensional array with two rows and display the sum of the first row."
              },
              "java-u3-l3-ejemplo-2": {
                "title": "Traverse ragged rows",
                "explanation": "Sum every value in a ragged array without assuming that each row has the same length."
              }
            }
          }
        },
        "Recursividad limpia": {
          "title": "Well-structured recursion",
          "content": {
            "theory": "A recursive method calls itself to solve a smaller version of the same problem. It needs a base case that stops recursion and a recursive step that moves its arguments toward that case. Each call gets its own stack frame; without a reachable base case, calls continue until a `StackOverflowError` occurs.",
            "instructions": "Define and call a void method that prints Start.",
            "exercises": {
              "java-u3-l4-ex1": {
                "title": "Void method",
                "prompt": "Define and call a void method that prints Start.",
                "hint": "A void method performs an action without returning a value."
              },
              "java-u3-l4-ex2": {
                "title": "Return a value",
                "prompt": "Write a method that doubles an integer and print the result for 9.",
                "hint": "Return the calculation, then print its result when you call the method."
              },
              "java-u3-l4-ex3": {
                "title": "Pass two arguments",
                "prompt": "Write a method that returns the larger of its two arguments.",
                "hint": "Compare the parameters inside the method."
              },
              "java-u3-l4-ex4": {
                "title": "Overload a method",
                "prompt": "Overload show for int and String, then call both versions.",
                "hint": "Parameter types distinguish the method signatures."
              }
            },
            "examples": {
              "java-u3-l4-ejemplo-1": {
                "title": "Void method",
                "explanation": "Define and call a void method that prints Start."
              },
              "java-u3-l4-ejemplo-2": {
                "title": "Return a value",
                "explanation": "Write a method that doubles an integer and print the result for 9."
              }
            }
          }
        }
      },
      "exam": {
        "title": "Unit 3 exam - Methods, Arrays, and Recursion",
        "description": "Check your understanding of methods, arrays, and recursion with theory questions and practical coding tasks. Passing awards XP and unlocks the next unit.",
        "theoryQuestions": {
          "java-u3-q1": {
            "prompt": "If `main` declares `int x = 10;` and calls `static void modify(int a) { a = 50; }`, what is `x` when execution returns to `main`?",
            "options": [
              "`50`, because `a` points to the same variable in `main`.",
              "`0`, because it resets when the method ends.",
              "`10`, because Java passes arguments by value and `a` is a local copy.",
              "A compile error because the method has no `return`."
            ],
            "explanation": "Java passes the primitive value to the method; assigning to the local parameter does not change the caller?s variable."
          },
          "java-u3-q2": {
            "prompt": "Which pair of method declarations in the same Java class is invalid?",
            "options": [
              "`static void log(String a)` and `static void log(String a, int b)`",
              "`static int calc(int a)` and `static double calc(int a)`",
              "`static void join(String prefix, int... data)`",
              "`static void show(int x)` and `static void show(double x)`"
            ],
            "explanation": "Methods cannot be overloaded by return type alone; their parameter lists must differ."
          },
          "java-u3-q3": {
            "prompt": "Given `int[][] table = {{10, 20, 30}, {40, 50}};`, what do `table.length` and `table[1].length` return?",
            "options": [
              "`2` and `2`",
              "`2` and `3`",
              "`3` and `2`",
              "`5` and `2`"
            ],
            "explanation": "The outer array has two rows, and the second row has two elements."
          },
          "java-u3-q4": {
            "prompt": "Why initialize `int max = arr[0];` instead of `int max = 0;` when finding the largest element in a non-empty array?",
            "options": [
              "`arr[0]` removes the need for a `for` loop.",
              "`0` only works for arrays of type `double`.",
              "If every element is negative, starting at `0` would incorrectly return `0` as the maximum.",
              "`arr[0]` automatically sorts the array."
            ],
            "explanation": "Starting from an actual array element works for both positive and negative values."
          },
          "java-u3-q5": {
            "prompt": "What happens if a recursive method omits its base case or does not move its arguments toward it?",
            "options": [
              "The compiler automatically converts it into a finite `for` loop.",
              "The method returns `0` on the tenth call.",
              "Call frames accumulate until the stack is exhausted and a `StackOverflowError` is thrown.",
              "It runs once and ignores the recursive call."
            ],
            "explanation": "Without a reachable base case, recursion continues until the call stack runs out of space."
          }
        },
        "practicalTasks": {
          "java-u3-exam-practica-1": {
            "title": "Pass two arguments",
            "prompt": "Write a method that returns the larger of its two arguments.",
            "hint": "Compare the parameters inside the method."
          },
          "java-u3-exam-practica-2": {
            "title": "Overload a method",
            "prompt": "Overload show for int and String, then call both versions.",
            "hint": "Parameter types distinguish the method signatures."
          }
        }
      }
    },
    "poo-en-java": {
      "title": "Object-Oriented Programming",
      "description": "Model state and behavior with classes, constructors, encapsulation, and polymorphism.",
      "lessons": {
        "Clases, objetos, constructores y encapsulación": {
          "title": "Classes, objects, constructors, and encapsulation",
          "content": {
            "theory": "A class defines the fields and methods of its objects. `new` creates an instance and runs its constructor, which has the same name as the class and no return type. Use `this` to distinguish a field from a same-named parameter. Encapsulation keeps fields private and exposes controlled methods that can enforce valid state.",
            "instructions": "Define a class with a field, create an instance, and print the field.",
            "exercises": {
              "java-u4-l1-ex1": {
                "title": "Create an instance",
                "prompt": "Define a class with a field, create an instance, and print the field.",
                "hint": "Use new to create the object."
              },
              "java-u4-l1-ex2": {
                "title": "Initialize with a constructor",
                "prompt": "Create a constructor for Device that stores the model, then print it.",
                "hint": "The constructor has the same name as its class."
              },
              "java-u4-l1-ex3": {
                "title": "Keep object state separate",
                "prompt": "Create two counters with different values and print both.",
                "hint": "Each instance has its own field value."
              },
              "java-u4-l1-ex4": {
                "title": "Encapsulate a reading",
                "prompt": "Store a reading in a private field and expose it through a getter.",
                "hint": "Keep the field private and return it from a method."
              }
            },
            "examples": {
              "java-u4-l1-ejemplo-1": {
                "title": "Create an instance",
                "explanation": "Define a class with a field, create an instance, and print the field."
              },
              "java-u4-l1-ejemplo-2": {
                "title": "Initialize with a constructor",
                "explanation": "Create a constructor for Device that stores the model, then print it."
              }
            }
          }
        },
        "Miembros `static`, `final` y composición entre clases": {
          "title": "`static` and `final` members and composition between classes",
          "content": {
            "theory": "A `static` member belongs to the class and is shared rather than stored separately on each instance; static methods cannot use `this` or directly access instance fields. A `final` instance field can be assigned once, often in its constructor. Composition models a has-a relationship by storing one object as a field of another and delegating focused work to it.",
            "instructions": "Define a class with a field, create an instance, and print the field.",
            "exercises": {
              "java-u4-l2-ex1": {
                "title": "Create an instance",
                "prompt": "Define a class with a field, create an instance, and print the field.",
                "hint": "Use new to create the object."
              },
              "java-u4-l2-ex2": {
                "title": "Initialize with a constructor",
                "prompt": "Create a constructor for Device that stores the model, then print it.",
                "hint": "The constructor has the same name as its class."
              },
              "java-u4-l2-ex3": {
                "title": "Keep object state separate",
                "prompt": "Create two counters with different values and print both.",
                "hint": "Each instance has its own field value."
              },
              "java-u4-l2-ex4": {
                "title": "Encapsulate a reading",
                "prompt": "Store a reading in a private field and expose it through a getter.",
                "hint": "Keep the field private and return it from a method."
              }
            },
            "examples": {
              "java-u4-l2-ejemplo-1": {
                "title": "Create an instance",
                "explanation": "Define a class with a field, create an instance, and print the field."
              },
              "java-u4-l2-ejemplo-2": {
                "title": "Initialize with a constructor",
                "explanation": "Create a constructor for Device that stores the model, then print it."
              }
            }
          }
        },
        "Herencia, `super` y `@Override`": {
          "title": "Inheritance, `super`, and `@Override`",
          "content": {
            "theory": "Inheritance lets a subclass extend a superclass and reuse its accessible members. A subclass constructor can call `super(...)` first to initialize the parent state, and `super.method()` can call the parent's implementation. Mark overridden methods with `@Override` so the compiler catches signature mistakes; use inheritance for a true is-a relationship.",
            "instructions": "Define a class with a field, create an instance, and print the field.",
            "exercises": {
              "java-u4-l3-ex1": {
                "title": "Create an instance",
                "prompt": "Define a class with a field, create an instance, and print the field.",
                "hint": "Use new to create the object."
              },
              "java-u4-l3-ex2": {
                "title": "Initialize with a constructor",
                "prompt": "Create a constructor for Device that stores the model, then print it.",
                "hint": "The constructor has the same name as its class."
              },
              "java-u4-l3-ex3": {
                "title": "Keep object state separate",
                "prompt": "Create two counters with different values and print both.",
                "hint": "Each instance has its own field value."
              },
              "java-u4-l3-ex4": {
                "title": "Encapsulate a reading",
                "prompt": "Store a reading in a private field and expose it through a getter.",
                "hint": "Keep the field private and return it from a method."
              }
            },
            "examples": {
              "java-u4-l3-ejemplo-1": {
                "title": "Create an instance",
                "explanation": "Define a class with a field, create an instance, and print the field."
              },
              "java-u4-l3-ejemplo-2": {
                "title": "Initialize with a constructor",
                "explanation": "Create a constructor for Device that stores the model, then print it."
              }
            }
          }
        },
        "Polimorfismo dinámico, clases `abstract` e `interface`": {
          "title": "Dynamic polymorphism, `abstract` classes, and interfaces",
          "content": {
            "theory": "With dynamic polymorphism, a reference typed as a superclass or interface invokes the implementation belonging to the object's actual class. An abstract class can share state and behavior but cannot be instantiated directly. An interface defines a capability contract, and a class may implement multiple interfaces.",
            "instructions": "Define a class with a field, create an instance, and print the field.",
            "exercises": {
              "java-u4-l4-ex1": {
                "title": "Create an instance",
                "prompt": "Define a class with a field, create an instance, and print the field.",
                "hint": "Use new to create the object."
              },
              "java-u4-l4-ex2": {
                "title": "Initialize with a constructor",
                "prompt": "Create a constructor for Device that stores the model, then print it.",
                "hint": "The constructor has the same name as its class."
              },
              "java-u4-l4-ex3": {
                "title": "Keep object state separate",
                "prompt": "Create two counters with different values and print both.",
                "hint": "Each instance has its own field value."
              },
              "java-u4-l4-ex4": {
                "title": "Encapsulate a reading",
                "prompt": "Store a reading in a private field and expose it through a getter.",
                "hint": "Keep the field private and return it from a method."
              }
            },
            "examples": {
              "java-u4-l4-ejemplo-1": {
                "title": "Create an instance",
                "explanation": "Define a class with a field, create an instance, and print the field."
              },
              "java-u4-l4-ejemplo-2": {
                "title": "Initialize with a constructor",
                "explanation": "Create a constructor for Device that stores the model, then print it."
              }
            }
          }
        },
        "Contratos explícitos, múltiples interfaces y documentación Javadoc": {
          "title": "Explicit contracts, multiple interfaces, and Javadoc documentation",
          "content": {
            "theory": "A Java class can extend one superclass but implement multiple interfaces, each defining a separate capability contract. Interface static methods are called on the interface and are not inherited by implementing classes; conflicting default methods must be resolved explicitly. Validate preconditions and document contracts with Javadoc tags such as `@param`, `@return`, and `@throws`.",
            "instructions": "Implement two interfaces and use both methods on the same object.",
            "exercises": {
              "java-u4-l5-ex1": {
                "title": "Implement two contracts",
                "prompt": "Implement two interfaces and use both methods on the same object.",
                "hint": "Declare `implements Identifiable, Exportable`."
              },
              "java-u4-l5-ex2": {
                "title": "Validate the contract",
                "prompt": "Implement a contract method that rejects negative values and calculates the double.",
                "hint": "Check the argument before returning."
              },
              "java-u4-l5-ex3": {
                "title": "Document an API with Javadoc",
                "prompt": "Add Javadoc to a public function that converts minutes to seconds and display the result.",
                "hint": "Include `@param` and `@return` in the Javadoc comment."
              },
              "java-u4-l5-ex4": {
                "title": "Combine interfaces and Javadoc",
                "prompt": "Create a class that implements two interfaces and document an operation?s contract.",
                "hint": "Keep the methods public and their signatures compatible with the interfaces."
              }
            },
            "examples": {
              "java-u4-l5-ejemplo-1": {
                "title": "Implement two contracts",
                "explanation": "Implement two interfaces and use both methods on the same object."
              },
              "java-u4-l5-ejemplo-2": {
                "title": "Validate the contract",
                "explanation": "Implement a contract method that rejects negative values and calculates the double."
              }
            }
          }
        }
      },
      "exam": {
        "title": "Unit 4 exam - Object-Oriented Programming",
        "description": "Check your understanding of object-oriented programming with theory questions and practical coding tasks. Passing awards XP and unlocks the next unit.",
        "theoryQuestions": {
          "java-u4-q1": {
            "prompt": "What is the main benefit of declaring class fields `private` and validating them in constructors or setters?",
            "options": [
              "It makes the class `static` automatically.",
              "It prevents object invariants from being corrupted by direct external assignments.",
              "It removes the need for the `new` keyword.",
              "It allows the class to be instantiated without constructors."
            ],
            "explanation": "Encapsulation controls how state changes and lets a class preserve its invariants."
          },
          "java-u4-q2": {
            "prompt": "Which statement correctly describes a `static` method in a class?",
            "options": [
              "It can freely read `this.field` without an instance.",
              "It can only be called after creating at least two objects.",
              "It belongs to the class, is called as `Class.method()`, and has no direct access to `this`.",
              "It runs automatically before the constructor for each `new`."
            ],
            "explanation": "A static method belongs to the class rather than a particular object."
          },
          "java-u4-q3": {
            "prompt": "A `Order` class needs to calculate shipping with different `ShippingRate` rules. Why is composition preferable to `class Order extends ShippingRate`?",
            "options": [
              "An order has a shipping rate; it is not a shipping rate. Composition avoids an artificial inheritance hierarchy.",
              "Java subclasses cannot have `private` fields.",
              "`extends` only works with primitive types.",
              "Composition removes the need for constructors entirely."
            ],
            "explanation": "Composition models a has-a relationship and keeps responsibilities separate."
          },
          "java-u4-q4": {
            "prompt": "What does `javac` do when a subclass method is marked with `@Override`?",
            "options": [
              "It prevents the method from calling `super`.",
              "It makes the method `final`.",
              "It checks at compile time that the method matches one inherited from a superclass or interface.",
              "It copies the method automatically into every class in the package."
            ],
            "explanation": "`@Override` lets the compiler catch a signature that does not actually override an inherited method."
          },
          "java-u4-q5": {
            "prompt": "What is one advantage of an `interface` over an `abstract class` in Java?",
            "options": [
              "It can have mutable instance fields and constructors called with `new`.",
              "A class can implement multiple interfaces but can extend only one class.",
              "Implemented methods do not need to be `public`.",
              "It can be instantiated directly without concrete classes."
            ],
            "explanation": "Java supports implementing multiple interfaces, while a class can extend only one superclass."
          },
          "java-u4-q6": {
            "prompt": "If `Animal a = new Cat();` and both classes define `sound()`, which version of `a.sound()` runs?",
            "options": [
              "The `Animal` version, because `a` is declared with that type.",
              "Both versions in alphabetical order.",
              "Neither; `javac` requires an explicit cast before the call.",
              "The `Cat` version, because Java dispatches dynamically based on the instance?s runtime type."
            ],
            "explanation": "Overridden instance methods use dynamic dispatch based on the actual object."
          },
          "java-u4-q7": {
            "prompt": "A `Report` class implements `Printable` and `Exportable`, both declaring a default `String header()` method. How should it resolve the conflict, and how should it call a static `String version()` method declared in `Printable`?",
            "options": [
              "Override `header()` and call `Printable.super.header()` if reusing it; call the static method as `Printable.version()`.",
              "It automatically inherits the default method from the first listed interface and calls `report.version()`.",
              "Java forbids implementing two interfaces with default methods.",
              "Mark `Report` abstract and the compiler will ignore the conflict and copy `version()` to each instance."
            ],
            "explanation": "A class must resolve conflicting defaults explicitly; static interface methods are called through the interface name."
          },
          "java-u4-q8": {
            "prompt": "Which combination is appropriate for enforcing runtime preconditions and documenting them with Javadoc?",
            "options": [
              "Use `//` comments and silently return `null` for invalid input.",
              "Make fields `public` so callers can validate them after construction.",
              "Use only `@author` and do not validate constructor arguments.",
              "Validate nulls with `Objects.requireNonNull` and ranges with `IllegalArgumentException`, and document parameters, return values, and exceptions with Javadoc tags."
            ],
            "explanation": "Validate invalid states at runtime and document the method contract with `@param`, `@return`, and `@throws`."
          }
        },
        "practicalTasks": {
          "java-u4-exam-practica-1": {
            "title": "Keep object state separate",
            "prompt": "Create two counters with different values and print both.",
            "hint": "Each instance has its own field value."
          },
          "java-u4-exam-practica-2": {
            "title": "Encapsulate a reading",
            "prompt": "Store a reading in a private field and expose it through a getter.",
            "hint": "Keep the field private and return it from a method."
          },
          "java-u4-exam-practica-3": {
            "title": "Combine interfaces and Javadoc",
            "prompt": "Create a class that implements two interfaces and document an operation?s contract.",
            "hint": "Keep the methods public and their signatures compatible with the interfaces."
          }
        }
      }
    },
    "genericos-y-colecciones": {
      "title": "Generics and Collections",
      "description": "Use type-safe generic contracts and choose suitable Java collection types.",
      "lessons": {
        "Clases y métodos genéricos `<T>`": {
          "title": "Generic classes and methods `<T>`",
          "content": {
            "theory": "Generics let a class or method preserve the type of values it accepts and returns, avoiding unsafe `Object` casts. Java generic arguments must be reference types, so primitive values use wrapper classes such as `Integer`; autoboxing and unboxing convert between them. Bounded parameters such as `<T extends Comparable<T>>` allow only supported operations.",
            "instructions": "Define a `Box<T>` class that stores and returns a value of type `T`.",
            "exercises": {
              "java-u5-l1-ex1": {
                "title": "Create a generic box",
                "prompt": "Define a `Box<T>` class that stores and returns a value of type `T`.",
                "hint": "Use a `T value` field and an `obtain()` method."
              },
              "java-u5-l1-ex2": {
                "title": "Write a generic method",
                "prompt": "Implement a generic method that returns the first element of a list.",
                "hint": "Declare `<T>` before the return type."
              },
              "java-u5-l1-ex3": {
                "title": "Model a typed pair",
                "prompt": "Create `Pair<K,V>` and display its key and value.",
                "hint": "Keep an independent type for K and V."
              },
              "java-u5-l1-ex4": {
                "title": "Combine generics and collections",
                "prompt": "Store typed values in a list and add its elements.",
                "hint": "Declare a `List<Integer>` and iterate over it."
              }
            },
            "examples": {
              "java-u5-l1-ejemplo-1": {
                "title": "Create a generic box",
                "explanation": "Define a `Box<T>` class that stores and returns a value of type `T`."
              },
              "java-u5-l1-ejemplo-2": {
                "title": "Write a generic method",
                "explanation": "Implement a generic method that returns the first element of a list."
              }
            }
          }
        },
        "`List` y `ArrayList`": {
          "title": "`List` and `ArrayList`",
          "content": {
            "theory": "`List<E>` is an ordered sequence that permits duplicates and supports index access. `ArrayList<E>` implements it with a resizable array, so declaring variables by the `List` interface keeps code flexible. Use methods such as `add`, `get`, `set`, and `size`; avoid removing items from a list inside a for-each loop, and use `removeIf` or an iterator instead.",
            "instructions": "Create an `ArrayList` of names, add two values, and print its size.",
            "exercises": {
              "java-u5-l2-ex1": {
                "title": "Add to an ArrayList",
                "prompt": "Create an ArrayList of names, add two values, and print its size.",
                "hint": "Use `add()` and `size()`."
              },
              "java-u5-l2-ex2": {
                "title": "Update an element",
                "prompt": "Change the second element of an ArrayList and display the list.",
                "hint": "Use `set(index, value)`."
              },
              "java-u5-l2-ex3": {
                "title": "Remove by value",
                "prompt": "Remove an element and check how many remain.",
                "hint": "`remove(Object)` removes by value."
              },
              "java-u5-l2-ex4": {
                "title": "Traverse a list",
                "prompt": "Iterate over a list of prices and display their total.",
                "hint": "Accumulate each value in a variable."
              }
            },
            "examples": {
              "java-u5-l2-ejemplo-1": {
                "title": "Add to an ArrayList",
                "explanation": "Create an ArrayList of names, add two values, and print its size."
              },
              "java-u5-l2-ejemplo-2": {
                "title": "Update an element",
                "explanation": "Change the second element of an ArrayList and display the list."
              }
            }
          }
        },
        "`Set` y `Map` deterministas": {
          "title": "Deterministic `Set` and `Map` collections",
          "content": {
            "theory": "A `Set` stores unique values, while a `Map<K, V>` associates unique keys with values. Choose an implementation whose iteration behavior matches the task: `HashSet` and `HashMap` do not promise order, `LinkedHashSet` and `LinkedHashMap` preserve insertion order, and `TreeSet` and `TreeMap` sort keys or values by ordering.",
            "instructions": "Choose deterministic set and map implementations to produce the requested ordered output.",
            "exercises": {
              "java-u5-l3-ex1": {
                "title": "Remove duplicates with a Set",
                "prompt": "Create a set from a list with duplicates and display the number of unique elements.",
                "hint": "A Set does not keep duplicate values."
              },
              "java-u5-l3-ex2": {
                "title": "Look up a Map",
                "prompt": "Store and look up a key in a Map.",
                "hint": "Use `put` and `get`."
              },
              "java-u5-l3-ex3": {
                "title": "Count frequencies",
                "prompt": "Count how often each word appears by using a Map.",
                "hint": "Increment the previous value with `getOrDefault`."
              },
              "java-u5-l3-ex4": {
                "title": "Combine Set and Map",
                "prompt": "Create a score map and count how many keys it contains.",
                "hint": "Map keys are unique."
              }
            },
            "examples": {
              "java-u5-l3-ejemplo-1": {
                "title": "Remove duplicates with a Set",
                "explanation": "Create a set from a list with duplicates and display the number of unique elements."
              },
              "java-u5-l3-ejemplo-2": {
                "title": "Look up a Map",
                "explanation": "Store and look up a key in a Map."
              }
            }
          }
        },
        "Ordenamiento con `Comparable` y `Comparator`": {
          "title": "Sorting with `Comparable` and `Comparator`",
          "content": {
            "theory": "`Comparable<T>` defines a type's natural ordering through `compareTo`. A `Comparator<T>` defines an external ordering and can support several sort criteria without changing the class. Comparators can be composed with methods such as `comparing` and `thenComparing`; return a negative, zero, or positive result to express ordering.",
            "instructions": "Sort the supplied values with the requested natural or comparator-based ordering.",
            "exercises": {
              "java-u5-l4-ex1": {
                "title": "Sort with Comparator",
                "prompt": "Sort numbers from lowest to highest with Comparator.",
                "hint": "Use `Comparator.naturalOrder()`."
              },
              "java-u5-l4-ex2": {
                "title": "Sort in descending order",
                "prompt": "Sort a list from highest to lowest.",
                "hint": "Use `Comparator.reverseOrder()`."
              },
              "java-u5-l4-ex3": {
                "title": "Sort objects by a field",
                "prompt": "Sort names by length and display the first one.",
                "hint": "Use `Comparator.comparingInt`."
              },
              "java-u5-l4-ex4": {
                "title": "Add a secondary sort",
                "prompt": "Sort by ascending score, then by name.",
                "hint": "Chain comparators with `thenComparing`."
              }
            },
            "examples": {
              "java-u5-l4-ejemplo-1": {
                "title": "Sort with Comparator",
                "explanation": "Sort numbers from lowest to highest with Comparator."
              },
              "java-u5-l4-ejemplo-2": {
                "title": "Sort in descending order",
                "explanation": "Sort a list from highest to lowest."
              }
            }
          }
        },
        "`LinkedList`, `Queue`/`Deque` y comparación con `Vector` y `ArrayList`": {
          "title": "`LinkedList`, `Queue`/`Deque`, and comparison with `Vector` and `ArrayList`",
          "content": {
            "theory": "`Queue` models first-in, first-out processing, and `Deque` supports adding or removing at both ends. `LinkedList` implements both interfaces, while `ArrayList` is usually better for indexed access. `Vector` is a legacy synchronized resizable array; choose a collection based on the operations the program needs.",
            "instructions": "Use the appropriate queue or deque operations to process the values in the requested order.",
            "exercises": {
              "java-u5-l5-ex1": {
                "title": "Use LinkedList as a queue",
                "prompt": "Add two turns to a queue and process the first one.",
                "hint": "Use `addLast` and `removeFirst`."
              },
              "java-u5-l5-ex2": {
                "title": "Use Deque as a stack",
                "prompt": "Push two actions and remove the most recent one.",
                "hint": "With Deque, use `push` and `pop`."
              },
              "java-u5-l5-ex3": {
                "title": "Compare Vector and ArrayList",
                "prompt": "Add a value to Vector and ArrayList and compare their sizes.",
                "hint": "Both implement List; Vector is synchronized."
              },
              "java-u5-l5-ex4": {
                "title": "Combine a queue with Deque",
                "prompt": "Enqueue three tasks and process two in FIFO order.",
                "hint": "Remove items from the front of the queue."
              }
            },
            "examples": {
              "java-u5-l5-ejemplo-1": {
                "title": "Use LinkedList as a queue",
                "explanation": "Add two turns to a queue and process the first one."
              },
              "java-u5-l5-ejemplo-2": {
                "title": "Use Deque as a stack",
                "explanation": "Push two actions and remove the most recent one."
              }
            }
          }
        }
      },
      "exam": {
        "title": "Unit 5 exam - Generics and Collections",
        "description": "Check your understanding of generics and collections with theory questions and practical coding tasks. Passing awards XP and unlocks the next unit.",
        "theoryQuestions": {
          "java-u5-q1": {
            "prompt": "Why does `List<int> ages = new ArrayList<>();` fail to compile in Java?",
            "options": [
              "Java generic type parameters accept reference types such as `Integer`, not primitives.",
              "`ArrayList` only accepts strings.",
              "`List` requires a fixed size in brackets.",
              "The diamond operator `<>` is forbidden on interfaces."
            ],
            "explanation": "Java generics work with reference types. Use the wrapper type `Integer` for integer values."
          },
          "java-u5-q2": {
            "prompt": "What does the bound `<T extends Number>` allow inside a generic method?",
            "options": [
              "Calling `new T()` without a constructor.",
              "Calling `Number` methods such as `.doubleValue()` on values of type `T`.",
              "Storing primitive values directly without autoboxing.",
              "Automatically converting any `String` to an integer."
            ],
            "explanation": "The bound guarantees that `T` is a Number subtype, so Number methods are available."
          },
          "java-u5-q3": {
            "prompt": "What can happen if you call `list.remove(item)` inside `for (String item : list)`?",
            "options": [
              "It removes all duplicates without errors.",
              "It cleanly stops the loop after deleting the first item.",
              "It can throw `ConcurrentModificationException` because the structure changed outside the iterator.",
              "It converts the ArrayList into an immutable list."
            ],
            "explanation": "Modify a collection through its iterator or use methods such as `removeIf` while iterating."
          },
          "java-u5-q4": {
            "prompt": "Which combination removes duplicates and keeps keys or elements in natural order when iterated?",
            "options": [
              "`HashSet` and `HashMap`.",
              "`ArrayList` and `HashMap`.",
              "`List.of` and `HashSet`.",
              "`TreeSet` and `TreeMap`."
            ],
            "explanation": "TreeSet and TreeMap keep their sorted keys or elements in natural order by default."
          },
          "java-u5-q5": {
            "prompt": "When incrementing a counter in `Map<String, Integer> map`, what does `map.getOrDefault(key, 0) + 1` provide over `map.get(key) + 1`?",
            "options": [
              "It avoids `NullPointerException` when the key is not yet present.",
              "It automatically sorts values from highest to lowest.",
              "It allows null keys in a TreeMap.",
              "It prevents the map from storing values greater than `1`."
            ],
            "explanation": "`getOrDefault` supplies zero when a key is absent, so the counter can start safely."
          },
          "java-u5-q6": {
            "prompt": "How do you sort employees by descending salary and then by ascending name?",
            "options": [
              "`Comparator.comparingDouble(Emp::getSalary).thenComparing(Emp::getName).reversed()`",
              "`Comparator.comparingDouble(Emp::getSalary).reversed().thenComparing(Emp::getName)`",
              "`Collections.sort(employees).reversed()`",
              "`Comparator.comparing(Emp::getName).reversed().comparingDouble(Emp::getSalary)`"
            ],
            "explanation": "Reverse the salary comparator before adding the name comparator, so the secondary name order stays ascending."
          },
          "java-u5-q7": {
            "prompt": "What is the complexity difference when frequent insertions at both ends of a queue are needed?",
            "options": [
              "`ArrayList` inserts at the front in `O(1)` without shifting elements, while `LinkedList` takes `O(n)`.",
              "`LinkedList` provides `O(1)` random access by index, just like `ArrayDeque`.",
              "`LinkedList` and `ArrayDeque` insert or remove at both ends in `O(1)` (amortized for `ArrayDeque`), while `ArrayList` shifts elements when inserting at the front (`O(n)`).",
              "`ArrayDeque` requires every element to implement `Comparable` and accepts null values."
            ],
            "explanation": "Deque implementations are suited to operations at both ends; ArrayList must shift elements for front insertions."
          },
          "java-u5-q8": {
            "prompt": "Why does modern Java generally prefer `ArrayList` over `java.util.Vector`?",
            "options": [
              "`Vector` has not supported generics since Java 8.",
              "`Vector` has a fixed size and cannot grow.",
              "`Vector` sorts elements alphabetically on every `.add()`.",
              "Every Vector method is individually synchronized, adding overhead in a single thread without making compound sequences atomic."
            ],
            "explanation": "Use an ArrayList for ordinary single-threaded code; choose an explicit synchronized or concurrent collection when synchronization is needed."
          }
        },
        "practicalTasks": {
          "java-u5-exam-practica-1": {
            "title": "Model a typed pair",
            "prompt": "Create `Pair<K,V>` and display its key and value.",
            "hint": "Keep an independent type for K and V."
          },
          "java-u5-exam-practica-2": {
            "title": "Traverse a list",
            "prompt": "Iterate over a list of prices and display their total.",
            "hint": "Accumulate each value in a variable."
          },
          "java-u5-exam-practica-3": {
            "title": "Count frequencies",
            "prompt": "Count how often each word appears by using a Map.",
            "hint": "Increment the previous value with `getOrDefault`."
          }
        }
      }
    },
    "excepciones-enums-records": {
      "title": "Exceptions, Enums, and Records",
      "description": "Handle failures, manage resources, and model fixed choices and data records.",
      "lessons": {
        "Manejo de excepciones (`try`/`catch`/`finally`, checked vs unchecked y excepciones personalizadas)": {
          "title": "Exception handling (`try`/`catch`/`finally`, checked and unchecked exceptions, and custom exceptions)",
          "content": {
            "theory": "Put code that may fail in `try` and handle matching exceptions with `catch`; `finally` runs whether or not an exception occurs. Checked exceptions must be caught or declared, while unchecked exceptions extend `RuntimeException`. Custom exception classes can express domain-specific failures with clear meaning.",
            "instructions": "Handle the requested exception case and produce the specified output.",
            "exercises": {
              "java-u6-l1-ex1": {
                "title": "Catch an invalid conversion",
                "prompt": "Catch NumberFormatException while converting text and report the error.",
                "hint": "Wrap Integer.parseInt in try/catch."
              },
              "java-u6-l1-ex2": {
                "title": "Use finally",
                "prompt": "Show that finally runs after an exception is caught.",
                "hint": "Put the cleanup in finally."
              },
              "java-u6-l1-ex3": {
                "title": "Create a custom exception",
                "prompt": "Define and throw a custom exception for a negative value.",
                "hint": "Extend IllegalArgumentException."
              },
              "java-u6-l1-ex4": {
                "title": "Validate with an exception",
                "prompt": "Validate a value inside a method and catch the error in main.",
                "hint": "Throw IllegalArgumentException if the value is less than zero."
              }
            },
            "examples": {
              "java-u6-l1-ejemplo-1": {
                "title": "Catch an invalid conversion",
                "explanation": "Catch NumberFormatException while converting text and report the error."
              },
              "java-u6-l1-ejemplo-2": {
                "title": "Use finally",
                "explanation": "Show that finally runs after an exception is caught."
              }
            }
          }
        },
        "`try-with-resources` y `AutoCloseable`": {
          "title": "`try-with-resources` and `AutoCloseable`",
          "content": {
            "theory": "A resource that implements `AutoCloseable` can be declared in a try-with-resources statement. Java closes it automatically when the block ends, including when an exception occurs, avoiding missed cleanup and keeping resource ownership clear.",
            "instructions": "Use try-with-resources to open and automatically close the supplied resource.",
            "exercises": {
              "java-u6-l2-ex1": {
                "title": "Close a resource automatically",
                "prompt": "Use try-with-resources with StringReader and display its contents.",
                "hint": "StringReader implements AutoCloseable."
              },
              "java-u6-l2-ex2": {
                "title": "Read lines with BufferedReader",
                "prompt": "Wrap StringReader in BufferedReader and read one line.",
                "hint": "Call `readLine()` inside the try block."
              },
              "java-u6-l2-ex3": {
                "title": "Process multiple lines",
                "prompt": "Read two lines from a resource and count their characters.",
                "hint": "Repeat readLine while it does not return null."
              },
              "java-u6-l2-ex4": {
                "title": "Complete a resource block",
                "prompt": "Safely read multiline text and display its final line.",
                "hint": "The resource closes when execution leaves the try block."
              }
            },
            "examples": {
              "java-u6-l2-ejemplo-1": {
                "title": "Close a resource automatically",
                "explanation": "Use try-with-resources with StringReader and display its contents."
              },
              "java-u6-l2-ejemplo-2": {
                "title": "Read lines with BufferedReader",
                "explanation": "Wrap StringReader in BufferedReader and read one line."
              }
            }
          }
        },
        "`enum` con campos/métodos y `record` moderno": {
          "title": "`enum` values with fields and methods, and modern `record` types",
          "content": {
            "theory": "An enum defines a fixed set of named constants and can also have fields, constructors, and methods. A record concisely declares a data carrier whose components become final fields with accessors, along with generated methods such as `equals`, `hashCode`, and `toString`.",
            "instructions": "Model the fixed options with an enum and the requested data with a record.",
            "exercises": {
              "java-u6-l3-ex1": {
                "title": "Use an enum",
                "prompt": "Declare an enum with two states and print the selected state.",
                "hint": "Use `State.ACTIVE`."
              },
              "java-u6-l3-ex2": {
                "title": "Add a field to an enum",
                "prompt": "Associate a numeric code with each enum value.",
                "hint": "Declare a constructor and getter inside the enum."
              },
              "java-u6-l3-ex3": {
                "title": "Create a record",
                "prompt": "Define a Point record and access its components.",
                "hint": "Records generate accessor methods."
              },
              "java-u6-l3-ex4": {
                "title": "Combine an enum and record",
                "prompt": "Store a state in a record and display its name and code.",
                "hint": "A record can have an enum as a component."
              }
            },
            "examples": {
              "java-u6-l3-ejemplo-1": {
                "title": "Use an enum",
                "explanation": "Declare an enum with two states and print the selected state."
              },
              "java-u6-l3-ejemplo-2": {
                "title": "Add a field to an enum",
                "explanation": "Associate a numeric code with each enum value."
              }
            }
          }
        },
        "Lectura y escritura de archivos con `FileWriter`, `FileReader`, `BufferedReader` y `Scanner`": {
          "title": "Reading and writing files with `FileWriter`, `FileReader`, `BufferedReader`, and `Scanner`",
          "content": {
            "theory": "`FileReader` and `FileWriter` handle character-based file input and output. `BufferedReader` reads text efficiently by buffering and provides line-based reading, while `Scanner` can parse tokens or lines. Close file resources reliably, preferably with try-with-resources.",
            "instructions": "Read or write the requested file content using the appropriate character-based I/O class.",
            "exercises": {
              "java-u6-l4-ex1": {
                "title": "Write and read with FileWriter",
                "prompt": "Write text to a relative file and read it back with FileReader.",
                "hint": "Use try-with-resources for both resources."
              },
              "java-u6-l4-ex2": {
                "title": "Read lines with BufferedReader",
                "prompt": "Write two lines and count them while reading the file.",
                "hint": "Call `readLine()` until it returns null."
              },
              "java-u6-l4-ex3": {
                "title": "Read tokens with Scanner",
                "prompt": "Write three integers and read them with a Scanner created from a File.",
                "hint": "Use `hasNextInt()` and add each integer."
              },
              "java-u6-l4-ex4": {
                "title": "Combine safe writing and reading",
                "prompt": "Save a label, read it with BufferedReader, and display its length.",
                "hint": "FileWriter writes; BufferedReader reads inside a resource block."
              }
            },
            "examples": {
              "java-u6-l4-ejemplo-1": {
                "title": "Write and read with FileWriter",
                "explanation": "Write text to a relative file and read it back with FileReader."
              },
              "java-u6-l4-ejemplo-2": {
                "title": "Read lines with BufferedReader",
                "explanation": "Write two lines and count them while reading the file."
              }
            }
          }
        }
      },
      "exam": {
        "title": "Unit 6 exam - Exceptions, Enums, and Records",
        "description": "Check your understanding of exceptions, enums, and records with theory questions and practical coding tasks. Passing awards XP and unlocks the next unit.",
        "theoryQuestions": {
          "java-u6-q1": {
            "prompt": "How does an exception that extends `Exception` (but not `RuntimeException`) differ from one that extends `RuntimeException`?",
            "options": [
              "The first is checked and must be caught or declared with `throws`; the second is unchecked.",
              "The first cannot include a message passed to `super(message)`.",
              "The second can only be thrown inside finally blocks.",
              "The first stops `javac` before it generates code."
            ],
            "explanation": "Checked exceptions must be handled or declared; RuntimeException and its subclasses are unchecked."
          },
          "java-u6-q2": {
            "prompt": "What output does this code produce?",
            "options": [
              "Only `Outside`.",
              "`End`, then `Outside`.",
              "`Outside`, then `End`.",
              "A compile error because `catch (Exception)` is missing."
            ],
            "explanation": "The finally block runs before execution continues after the try/catch statement."
          },
          "java-u6-q3": {
            "prompt": "In `try (Resource x = new Resource(\"X\"); Resource y = new Resource(\"Y\")) { ... }`, in what order are `close()` methods called?",
            "options": [
              "First `x.close()`, then `y.close()`.",
              "First `y.close()`, then `x.close()`, before entering any catch block.",
              "Only `y` closes if no exception occurs.",
              "After the outer catch block runs."
            ],
            "explanation": "Try-with-resources closes resources in reverse declaration order."
          },
          "java-u6-q4": {
            "prompt": "What is the visibility rule for a Java enum constructor?",
            "options": [
              "It must be `public` so main can create constants.",
              "An enum cannot have constructors or fields.",
              "It is always private, implicitly or explicitly, because its fixed instances are created inside the enum.",
              "It must have `static` before the enum name."
            ],
            "explanation": "Enum constants are declared by the enum itself; its constructor cannot be public or protected."
          },
          "java-u6-q5": {
            "prompt": "Given `record Book(String title, int year) {}`, how do you access the title of instance `b`, and what does generated `equals` compare?",
            "options": [
              "`b.getTitle()`, and `equals` compares only memory references.",
              "`b.title` as a public field, and `equals` does not exist.",
              "`b.title()`, and `equals` compares all components by value.",
              "`Book.title(b)`, and it only works if the record implements Comparable."
            ],
            "explanation": "Record components have accessor methods and the generated equals implementation compares component values."
          },
          "java-u6-q6": {
            "prompt": "In the temporary CodeNexus workspace, what is the practical difference between `BufferedReader(new FileReader(\"data.txt\"))` and `new Scanner(new File(\"data.txt\"))`?",
            "options": [
              "BufferedReader only works after opening `Scanner(System.in)`.",
              "Scanner does not implement AutoCloseable and cannot be used with try-with-resources.",
              "FileReader automatically overwrites the file when opened.",
              "BufferedReader is suited to reading full lines with `.readLine()`; Scanner makes it convenient to split tokens and read typed values."
            ],
            "explanation": "Choose BufferedReader for efficient line reading and Scanner when token parsing or typed input is useful."
          },
          "java-u6-q7": {
            "prompt": "What happens when `new FileWriter(\"log.txt\")` opens an existing file, and how are FileNotFoundException and IOException related?",
            "options": [
              "It overwrites the file; pass `true` to append. FileNotFoundException is a subclass of IOException.",
              "It always appends, and IOException extends RuntimeException.",
              "It throws FileNotFoundException whenever the file already exists.",
              "It keeps the buffer open indefinitely and cannot use try-with-resources."
            ],
            "explanation": "The one-argument FileWriter truncates an existing file. FileNotFoundException extends IOException and should be caught first if catch blocks are separate."
          }
        },
        "practicalTasks": {
          "java-u6-exam-practica-1": {
            "title": "Create a custom exception",
            "prompt": "Define and throw a custom exception for a negative value.",
            "hint": "Extend IllegalArgumentException."
          },
          "java-u6-exam-practica-2": {
            "title": "Complete a resource block",
            "prompt": "Safely read multiline text and display its final line.",
            "hint": "The resource closes when execution leaves the try block."
          },
          "java-u6-exam-practica-3": {
            "title": "Create a record",
            "prompt": "Define a Point record and access its components.",
            "hint": "Records generate accessor methods."
          }
        }
      }
    },
    "java-funcional-streams": {
      "title": "Functional Java and Streams",
      "description": "Use lambdas, Optional, and stream pipelines to express data transformations.",
      "lessons": {
        "Expresiones lambda e interfaces funcionales": {
          "title": "Lambda expressions and functional interfaces",
          "content": {
            "theory": "A functional interface has exactly one abstract method and can be implemented with a lambda expression. Lambdas provide concise behavior for APIs such as `Runnable`, `Predicate`, and `Function`; captured local variables must be final or effectively final.",
            "instructions": "Implement the functional behavior with a lambda and apply it to the supplied value.",
            "exercises": {
              "java-u7-l1-ex1": {
                "title": "Define a functional interface",
                "prompt": "Use a lambda that implements a functional interface to add two values.",
                "hint": "The interface must have a single abstract method."
              },
              "java-u7-l1-ex2": {
                "title": "Filter with Predicate",
                "prompt": "Create a Predicate that detects even numbers and use it with 8.",
                "hint": "`Predicate<Integer>` returns a boolean."
              },
              "java-u7-l1-ex3": {
                "title": "Transform with Function",
                "prompt": "Use Function to convert text to uppercase.",
                "hint": "Call `Function.apply`."
              },
              "java-u7-l1-ex4": {
                "title": "Combine lambda operations",
                "prompt": "Filter even numbers and sum the result.",
                "hint": "Combine stream, filter, and sum."
              }
            },
            "examples": {
              "java-u7-l1-ejemplo-1": {
                "title": "Define a functional interface",
                "explanation": "Use a lambda that implements a functional interface to add two values."
              },
              "java-u7-l1-ejemplo-2": {
                "title": "Filter with Predicate",
                "explanation": "Create a Predicate that detects even numbers and use it with 8."
              }
            }
          }
        },
        "`Optional<T>`": {
          "title": "`Optional<T>`",
          "content": {
            "theory": "`Optional<T>` represents a value that may be present or absent. Use `ofNullable` for possibly null values and methods such as `map`, `orElse`, and `orElseGet` to transform or provide a fallback. Avoid calling `get()` without first establishing that a value exists.",
            "instructions": "Use `Optional` to transform the possibly absent value and produce the requested fallback or result.",
            "exercises": {
              "java-u7-l2-ex1": {
                "title": "Create an Optional",
                "prompt": "Wrap nullable text in Optional and use a fallback value.",
                "hint": "Use `Optional.ofNullable().orElse()`."
              },
              "java-u7-l2-ex2": {
                "title": "Transform an Optional",
                "prompt": "Transform a present value with map.",
                "hint": "map applies a function only when a value is present."
              },
              "java-u7-l2-ex3": {
                "title": "Avoid accessing a missing value",
                "prompt": "Look up a key optionally and provide a fallback.",
                "hint": "Use `orElse` when there is no value."
              },
              "java-u7-l2-ex4": {
                "title": "Combine Optional and validation",
                "prompt": "Filter a value and choose a result if it exceeds the threshold.",
                "hint": "Optional.filter keeps only values that meet the condition."
              }
            },
            "examples": {
              "java-u7-l2-ejemplo-1": {
                "title": "Create an Optional",
                "explanation": "Wrap nullable text in Optional and use a fallback value."
              },
              "java-u7-l2-ejemplo-2": {
                "title": "Transform an Optional",
                "explanation": "Transform a present value with map."
              }
            }
          }
        },
        "Pipelines con `Stream`": {
          "title": "Stream pipelines",
          "content": {
            "theory": "A stream pipeline combines a source, intermediate operations, and a terminal operation. Operations such as `filter`, `map`, and `sorted` describe transformations; terminal operations such as `collect`, `count`, and `forEach` trigger processing. Streams are generally consumed once and should avoid interfering with their source.",
            "instructions": "Build a stream pipeline that filters and transforms the supplied values to produce the requested result.",
            "exercises": {
              "java-u7-l3-ex1": {
                "title": "Filter a stream",
                "prompt": "Filter the even numbers from a list.",
                "hint": "Use `filter` and `toList`."
              },
              "java-u7-l3-ex2": {
                "title": "Transform and sum",
                "prompt": "Square each value and sum the results.",
                "hint": "Use `mapToInt` and `sum`."
              },
              "java-u7-l3-ex3": {
                "title": "Group with Collectors",
                "prompt": "Count words by their length.",
                "hint": "Use groupingBy and counting."
              },
              "java-u7-l3-ex4": {
                "title": "Combine a stream pipeline",
                "prompt": "Filter, sort, and transform names into output.",
                "hint": "Chain filter, sorted, and collect/toList."
              }
            },
            "examples": {
              "java-u7-l3-ejemplo-1": {
                "title": "Filter a stream",
                "explanation": "Filter the even numbers from a list."
              },
              "java-u7-l3-ejemplo-2": {
                "title": "Transform and sum",
                "explanation": "Square each value and sum the results."
              }
            }
          }
        }
      },
      "exam": {
        "title": "Unit 7 exam - Functional Java and Streams",
        "description": "Check your understanding of functional java and streams with theory questions and practical coding tasks. Passing awards XP and unlocks the next unit.",
        "theoryQuestions": {
          "java-u7-q1": {
            "prompt": "Which abstract method belongs to `Predicate<T>`, `Function<T, R>`, and `Consumer<T>`, respectively?",
            "options": [
              "`.apply()`, `.test()`, `.accept()`",
              "`.test()`, `.apply()`, `.accept()`",
              "`.accept()`, `.apply()`, `.test()`",
              "`.run()`, `.get()`, `.call()`"
            ],
            "explanation": "Predicate tests a condition, Function transforms a value, and Consumer accepts a value without returning one."
          },
          "java-u7-q2": {
            "prompt": "What condition must a local variable declared outside a lambda meet to be read inside it?",
            "options": [
              "It must be `final` or effectively final (not reassigned).",
              "It must have type `String`.",
              "It must be declared `static` inside main.",
              "It must be modified at least once inside the lambda."
            ],
            "explanation": "A lambda can capture local variables only when they are final or effectively final."
          },
          "java-u7-q3": {
            "prompt": "What is the critical difference between `Optional.of(value)` and `Optional.ofNullable(value)` when `value` is null?",
            "options": [
              "Both return Optional.empty() identically.",
              "`Optional.ofNullable(null)` throws IllegalArgumentException.",
              "`Optional.of(null)` immediately throws NullPointerException, while `Optional.ofNullable(null)` returns Optional.empty().",
              "`Optional.of(null)` converts null to an empty string."
            ],
            "explanation": "Use ofNullable when a value may be null; of requires a non-null value."
          },
          "java-u7-q4": {
            "prompt": "What happens if you run `list.stream().filter(x -> x > 0).map(x -> x * 2);` without a terminal operation such as `.toList()` or `.count()`?",
            "options": [
              "It changes list in place, multiplying its positive elements by 2.",
              "It throws IllegalStateException at runtime.",
              "It automatically prints results to stdout.",
              "It processes no elements because filter and map are lazy intermediate operations."
            ],
            "explanation": "A stream pipeline is lazy and does not process elements until a terminal operation is invoked."
          },
          "java-u7-q5": {
            "prompt": "Why should you not store a Stream in a variable, call `.count()`, and then call `.toList()` on the same variable?",
            "options": [
              "A Stream can be consumed by only one terminal operation; the second use throws IllegalStateException.",
              "`.count()` empties the underlying original list.",
              "`.toList()` only works with int arrays.",
              "`javac` forbids variables of type Stream."
            ],
            "explanation": "A stream is single-use; create a new stream from the source for another terminal operation."
          },
          "java-u7-q6": {
            "prompt": "How can you ensure the Map produced by `Collectors.groupingBy(...)` keeps its keys in natural order when printed?",
            "options": [
              "Call `.sorted()` after `.collect(...)`.",
              "Pass `TreeMap::new` as the map factory to `Collectors.groupingBy(classifier, TreeMap::new, downstream)`.",
              "Use `Stream.toList()` inside groupingBy.",
              "Replace Collectors.groupingBy with Optional.empty()."
            ],
            "explanation": "The overload that accepts a map factory lets you choose TreeMap, which keeps keys sorted."
          }
        },
        "practicalTasks": {
          "java-u7-exam-practica-1": {
            "title": "Transform with Function",
            "prompt": "Use Function to convert text to uppercase.",
            "hint": "Call `Function.apply`."
          },
          "java-u7-exam-practica-2": {
            "title": "Combine Optional and validation",
            "prompt": "Filter a value and choose a result if it exceeds the threshold.",
            "hint": "Optional.filter keeps only values that meet the condition."
          },
          "java-u7-exam-practica-3": {
            "title": "Group with Collectors",
            "prompt": "Count words by their length.",
            "hint": "Use groupingBy and counting."
          }
        }
      }
    }
  }
};
