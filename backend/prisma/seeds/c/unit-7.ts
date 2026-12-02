import type { SectionSeed } from '../types';
import { buildUnit, customLesson, task, type UnitDefinition } from './unit-builder';

const stackQueue = customLesson(7, 4, 'Pilas LIFO, colas circulares FIFO y búsqueda binaria (bsearch)', 50,
  'Una pila LIFO inserta y extrae por el tope; una cola FIFO conserva el orden de llegada y puede reutilizar posiciones mediante índices circulares. La búsqueda binaria requiere datos ordenados. La función estándar bsearch recibe la clave, el arreglo, cantidad, tamaño del elemento y comparador.',
  [
    { title: 'Pila y cola circular', explanation: 'Usa un arreglo acotado para simular extracción LIFO y FIFO.', code: '#include <stdio.h>\nint main(void) { int pila[3]={4,8,12}; int tope=3; int cola[3]={5,7,0}; int inicio=0, fin=2; int salePila=pila[--tope]; int saleCola=cola[inicio++]; cola[fin]=9; printf("%d %d %d\\n",salePila,saleCola,cola[fin]); return 0; }', expectedOutput: '12 5 9' },
    { title: 'Búsqueda binaria con bsearch', explanation: 'El comparador interpreta los dos void* como int const*.', code: '#include <stdio.h>\n#include <stdlib.h>\nint cmp(const void *a,const void *b){int x=*(const int*)a,y=*(const int*)b; return (x>y)-(x<y);}\nint main(void){int d[]={1,4,7,9}, clave=7; int *r=bsearch(&clave,d,4,sizeof d[0],cmp); printf("%d\\n",r?*r:-1); return 0;}', expectedOutput: '7' },
  ],
  [
    task('c-u7-l4-ex1', 'Extraer desde una pila', 'Retira el último elemento de {4, 8, 12} y muestra el valor LIFO.', 'El tope apunta a la posición posterior al último elemento.', '#include <stdio.h>\nint main(void){int pila[]={4,8,12}; int tope=3; /* extrae */ return 0;}', '#include <stdio.h>\nint main(void){int pila[]={4,8,12}; int tope=3; printf("%d",pila[--tope]); return 0;}', '12'),
    task('c-u7-l4-ex2', 'Atender una cola FIFO', 'Retira y muestra el primer elemento de la cola {5, 7, 9}.', 'El frente avanza desde el índice cero.', '#include <stdio.h>\nint main(void){int cola[]={5,7,9}; int frente=0; /* atiende */ return 0;}', '#include <stdio.h>\nint main(void){int cola[]={5,7,9}; int frente=0; printf("%d",cola[frente++]); return 0;}', '5'),
    task('c-u7-l4-ex3', 'Buscar con bsearch', 'Busca 7 en un arreglo ordenado y muestra el valor; imprime -1 si no aparece.', 'El arreglo debe estar ordenado y el comparador devuelve signo.', '#include <stdio.h>\n#include <stdlib.h>\nint cmp(const void *a,const void *b){int x=*(const int*)a,y=*(const int*)b;return (x>y)-(x<y);}\nint main(void){int d[]={1,4,7,9}, clave=7; /* busca */ return 0;}', '#include <stdio.h>\n#include <stdlib.h>\nint cmp(const void *a,const void *b){int x=*(const int*)a,y=*(const int*)b;return (x>y)-(x<y);}\nint main(void){int d[]={1,4,7,9}, clave=7; int *r=bsearch(&clave,d,4,sizeof d[0],cmp); printf("%d",r?*r:-1); return 0;}', '7'),
    task('c-u7-l4-ex4', 'Combinar pila, cola y búsqueda', 'Muestra la extracción LIFO, FIFO y la búsqueda de 4 con bsearch.', 'Usa el mismo comparador y busca en un arreglo ordenado.', '#include <stdio.h>\n#include <stdlib.h>\nint cmp(const void *a,const void *b){int x=*(const int*)a,y=*(const int*)b;return (x>y)-(x<y);}\nint main(void){int p[]={2,4},q[]={6,8},d[]={1,4,7}; /* integra */ return 0;}', '#include <stdio.h>\n#include <stdlib.h>\nint cmp(const void *a,const void *b){int x=*(const int*)a,y=*(const int*)b;return (x>y)-(x<y);}\nint main(void){int p[]={2,4},q[]={6,8},d[]={1,4,7}; int k=4; int *r=bsearch(&k,d,3,sizeof d[0],cmp); printf("%d %d %d",p[1],q[0],r?*r:-1); return 0;}', '4 6 4'),
  ]);

stackQueue.content.examples!.push({
  id: 'c-u7-l4-example-3',
  title: 'Búsqueda binaria iterativa',
  explanation: 'Cada comparación descarta la mitad del rango de búsqueda.',
  code: '#include <stdio.h>\nint main(void) { int datos[]={1,4,7,9}, clave=7, izq=0, der=3, indice=-1; while(izq<=der){int medio=izq+(der-izq)/2; if(datos[medio]==clave){indice=medio;break;} if(datos[medio]<clave)izq=medio+1;else der=medio-1;} printf("%d\\n",indice); return 0; }',
  expectedOutput: '2',
});
stackQueue.content.exercises![2] = task(
  'c-u7-l4-ex3', 'Búsqueda binaria iterativa',
  'Busca 7 en el arreglo ordenado e imprime su índice con un ciclo binario.',
  'Actualiza el límite izquierdo o derecho después de comparar el elemento medio.',
  '#include <stdio.h>\nint main(void){int datos[]={1,4,7,9}, clave=7, izq=0, der=3; /* busca */ return 0;}',
  '#include <stdio.h>\nint main(void){int datos[]={1,4,7,9}, clave=7, izq=0, der=3, indice=-1; while(izq<=der){int m=izq+(der-izq)/2; if(datos[m]==clave){indice=m;break;} if(datos[m]<clave)izq=m+1;else der=m-1;} printf("%d",indice); return 0;}',
  '2',
);
stackQueue.content.exercises![3] = task(
  'c-u7-l4-ex4', 'Búsqueda con bsearch',
  'Busca 4 en un arreglo ordenado usando bsearch y muestra el valor encontrado.',
  'El comparador recibe direcciones de dos elementos int y devuelve un entero con el signo de la comparación.',
  '#include <stdio.h>\n#include <stdlib.h>\nint cmp(const void *a,const void *b){int x=*(const int*)a,y=*(const int*)b;return (x>y)-(x<y);}\nint main(void){int datos[]={1,4,7}, clave=4; /* busca */ return 0;}',
  '#include <stdio.h>\n#include <stdlib.h>\nint cmp(const void *a,const void *b){int x=*(const int*)a,y=*(const int*)b;return (x>y)-(x<y);}\nint main(void){int datos[]={1,4,7}, clave=4; int *r=bsearch(&clave,datos,3,sizeof datos[0],cmp); printf("%d",r?*r:-1); return 0;}',
  '4',
);

const files = customLesson(7, 5, 'Manejo de archivos con FILE*: fopen, fgets, fprintf y fclose', 50,
  'fopen abre una ruta relativa del directorio aislado del ejercicio y devuelve FILE* o NULL. fprintf escribe texto con formato; fgets lee como máximo el tamaño del arreglo menos un byte y agrega terminador nulo. Comprueba cada apertura y cierra el flujo con fclose.',
  [
    { title: 'Escribir y leer una línea', explanation: 'Abre en modo escritura, guarda un registro, cierra y vuelve a leerlo con fgets.', code: '#include <stdio.h>\nint main(void){FILE *f=fopen("registro.txt","w"); if(!f)return 1; fprintf(f,"evento:ok\\n"); fclose(f); char linea[32]; f=fopen("registro.txt","r"); if(!f)return 1; if(fgets(linea,sizeof linea,f)) printf("%s",linea); fclose(f); return 0;}', expectedOutput: 'evento:ok' },
    { title: 'Anexar y contar líneas', explanation: 'El modo a agrega una línea y el ciclo fgets lee cada registro.', code: '#include <stdio.h>\nint main(void){FILE *f=fopen("conteo.txt","w"); if(!f)return 1; fputs("uno\\n",f); fclose(f); f=fopen("conteo.txt","a"); if(!f)return 1; fputs("dos\\n",f); fclose(f); f=fopen("conteo.txt","r"); if(!f)return 1; char linea[16]; int n=0; while(fgets(linea,sizeof linea,f)) n++; printf("%d\\n",n); fclose(f); return 0;}', expectedOutput: '2' },
  ],
  [
    task('c-u7-l5-ex1', 'Escribir y leer con fgets', 'Guarda la línea listo en un archivo y léela para mostrarla.', 'Comprueba fopen y cierra el flujo antes de reabrir.', '#include <stdio.h>\nint main(void){FILE *f=fopen("estado.txt","w"); if(!f)return 1; /* escribe y cierra */ return 0;}', '#include <stdio.h>\nint main(void){FILE *f=fopen("estado.txt","w"); if(!f)return 1; fprintf(f,"listo\\n"); fclose(f); char linea[16]; f=fopen("estado.txt","r"); if(!f)return 1; if(fgets(linea,sizeof linea,f)) printf("%s",linea); fclose(f); return 0;}', 'listo'),
    task('c-u7-l5-ex2', 'Escritura formateada', 'Escribe el valor 12 como registro id=12 y vuelve a leerlo.', 'Usa fprintf para formatear y fgets para leer.', '#include <stdio.h>\nint main(void){FILE *f=fopen("tabla.txt","w"); if(!f)return 1; /* guarda id */ return 0;}', '#include <stdio.h>\nint main(void){FILE *f=fopen("tabla.txt","w"); if(!f)return 1; fprintf(f,"id=%d\\n",12); fclose(f); char linea[16]; f=fopen("tabla.txt","r"); if(!f)return 1; if(fgets(linea,sizeof linea,f)) printf("%s",linea); fclose(f); return 0;}', 'id=12'),
    task('c-u7-l5-ex3', 'Leer valores y sumar', 'Guarda 3, 4 y 5 como líneas, vuelve a abrir el archivo y muestra la suma.', 'Comprueba fopen, usa fgets y convierte cada línea con atoi.', '#include <stdio.h>\n#include <stdlib.h>\nint main(void){FILE *f=fopen("datos.txt","w"); if(!f)return 1; /* escribe datos */ return 0;}', '#include <stdio.h>\n#include <stdlib.h>\nint main(void){FILE *f=fopen("datos.txt","w"); if(!f)return 1; fprintf(f,"3\\n4\\n5\\n"); fclose(f); f=fopen("datos.txt","r"); if(!f)return 1; char linea[8]; int suma=0; while(fgets(linea,sizeof linea,f)) suma+=atoi(linea); printf("%d",suma); fclose(f); return 0;}', '12'),
    task('c-u7-l5-ex4', 'Anexar sin perder registros', 'Escribe alfa, anexa beta y cuenta las dos líneas al leer el archivo.', 'Reabre en modo a para agregar sin truncar el archivo.', '#include <stdio.h>\nint main(void){FILE *f=fopen("log.txt","w"); if(!f)return 1; /* escribe y anexa */ return 0;}', '#include <stdio.h>\nint main(void){FILE *f=fopen("log.txt","w"); if(!f)return 1; fputs("alfa\\n",f); fclose(f); f=fopen("log.txt","a"); if(!f)return 1; fputs("beta\\n",f); fclose(f); f=fopen("log.txt","r"); if(!f)return 1; char linea[16]; int n=0; while(fgets(linea,sizeof linea,f)) n++; printf("%d",n); fclose(f); return 0;}', '2'),
  ]);

const definition: UnitDefinition = {
  slug: 'memoria-dinamica-c', previousSlug: 'c-dynamic-memory', title: 'Memoria dinámica y estructuras enlazadas',
  description: 'Reserva y libera memoria con seguridad, gestiona estructuras enlazadas, pilas, colas y archivos temporales.',
  lessons: [
    { title: 'malloc, calloc y free sin fugas ni punteros colgantes', xp: 40, previousTitles: ['Reservar memoria con malloc', 'Asignación del Montículo (Heap)', 'Inicializar memoria con calloc', 'Asignación Puesta a Cero', 'Liberar un bloque con free', 'Desasignación de Memoria', 'Liberar memoria después de usarla', 'Fuga de Memoria'], legacy: 0 },
    { title: 'Arreglos dinámicos redimensionables con realloc seguro', xp: 45, previousTitles: ['Cambiar el tamaño de un bloque con realloc', 'Redimensionamiento Dinámico'], legacy: 3 },
    { title: 'Listas enlazadas dinámicas', xp: 50, previousTitles: [], legacy: 4 },
    { title: stackQueue.title, xp: 50, previousTitles: [], custom: stackQueue },
    { title: files.title, xp: 50, previousTitles: [], custom: files },
  ],
  practicalCount: 3,
  questions: [
    ['¿Qué funciones se declaran en stdlib.h?', 'malloc y free', 'printf y fprintf', 'memcpy y memmove', 'sizeof y NULL'],
    ['¿Qué devuelve realloc si no puede ampliar?', 'NULL sin invalidar el bloque original', 'Un puntero colgante siempre', 'El tamaño anterior', 'Cero bytes'],
    ['¿Qué debe guardarse antes de liberar cada nodo?', 'El puntero al siguiente nodo', 'La dirección de main', 'El valor de stdin', 'El resultado de sizeof'],
    ['¿Qué estructura extrae primero el último elemento insertado?', 'Pila LIFO', 'Cola FIFO', 'Arreglo circular', 'Lista ordenada'],
    ['¿Qué condición exige bsearch?', 'El arreglo está ordenado según el comparador', 'Los elementos son strings', 'La clave debe estar presente', 'El arreglo debe tener longitud potencia de dos'],
    ['¿Qué función abre un flujo de archivo?', 'fopen', 'fgets', 'fprintf', 'fclose'],
    ['¿Qué se debe hacer al terminar de usar un FILE* válido?', 'Llamar fclose', 'Llamar free al FILE*', 'Dejarlo abierto', 'Usar bsearch'],
  ],
};

export function unit7(seed: SectionSeed): SectionSeed { return buildUnit(seed, definition, 7); }
