# Curso de Ciberseguridad y Hacking Ético — Laboratorios CTF Controlados — Especificación Curricular Completa

## 1. Ficha del curso y visión pedagógica

| Campo | Especificación |
| --- | --- |
| **Curso** | Ciberseguridad y Hacking Ético — Laboratorios CTF Controlados (`slug: ciberseguridad-ctf`) |
| **Prefijo de identificadores** | `ctf` (`ctf-u<N>-l<M>-ex1`..`ex4`, `ctf-u<N>-q1`..`q6`, `ctf-u<N>-p1`..`p3`) |
| **Versión objetivo de currículo y sandbox** | Python 3.11 (biblioteca estándar exclusivamente: `sqlite3`, `hashlib`, `hmac`, `base64`, `urllib.parse`, `html`, `secrets`, `pathlib`, `re`, `json`, `io`) |
| **Estructura total** | **7 unidades**, **25 lecciones**, **50 ejemplos ejecutables**, **100 ejercicios prácticos** (4 por lección) y **7 exámenes de unidad** (**42 preguntas teóricas** y **15 retos prácticos**; **XP total estimado: 3415 XP**) |
| **Idioma del contenido** | 100 % español (código, palabras clave, identificadores técnicos y salidas literales en sintaxis nativa) |
| **Modelo de ejecución** | Laboratorios cerrados **100 % offline** en `TemporaryDirectory` efímero y memoria local; cero tráfico de red real, cero escaneos externos, cero `input()` interactivo y salidas `stdout` 100 % deterministas |
| **Estética dedicada** | `data-course-theme="ctf-terminal"` en Pure CSS (`web/app/globals.css`), paleta verde fósforo (`#22c55e`) + cian terminal (`#38bdf8`) con paridad claro/oscuro |
| **Propósito de las evaluaciones** | Evaluación formativa continua, obtención de **XP**, verificación dual (captura de `FLAG{...}` controlada + remediación defensiva) y desbloqueo progresivo de unidades |

### Visión pedagógica

El curso de **Ciberseguridad y Hacking Ético — Laboratorios CTF Controlados** adopta un enfoque dual **Red Team controlado + Blue Team defensivo**. En lugar de memorizar comandos aislados o usar herramientas externas contra objetivos reales, el estudiante opera exclusivamente dentro de simuladores autocontenidos en memoria y en un `workspace` temporal efímero, comprendiendo *por qué* nace una vulnerabilidad y *cómo* remediarla en el código del servidor.

Cada lección sigue un recorrido de cuatro etapas:

1. **Modelo mental y teoría defensiva-ofensiva controlada**: explica el mecanismo subyacente (codificación, hashing, SQL, rutas de archivo, sesiones, bitácoras) con énfasis en ética profesional, alcance autorizado y diseño seguro.
2. **Visualización interactiva (`ConceptVisualizer`)**: descompone paso a paso cómo viaja la entrada del usuario, dónde falla la validación insegura y cómo el parche bloquea el abuso.
3. **Dos ejemplos ejecutables aislados (`RunnableExample`)**: simulaciones deterministas en Python 3.11 stdlib que contrastan el comportamiento vulnerable en laboratorio frente a la implementación endurecida.
4. **Cuatro ejercicios prácticos progresivos (`LessonWorkbench`)**:
   - **Nivel 1/4 — Calentamiento guiado**: inspección o decodificación directa sobre un artefacto controlado.
   - **Nivel 2/4 — Aplicación directa**: extracción de pista o verificación de propiedad de seguridad en un escenario distinto.
   - **Nivel 3/4 — Variación, caso límite o depuración**: identificación y corrección de un fallo sutil (parámetros faltantes, comparación no constante, validación incompleta).
   - **Nivel 4/4 — Mini-integrador accesible**: flujo completo Red + Blue Team en miniatura que captura la bandera `FLAG{...}` simulada y verifica el parche defensivo.

---

## 2. Arquitectura visual Terminal / Kali, Toolkit integrado y reglas de progresión

### 2.1 Estética dedicada Terminal / Kali (`data-course-theme="ctf-terminal"`)

Cuando el estudiante navega a `/[locale]/aprender/ciberseguridad-ctf` (y sus subrutas de lecciones y exámenes), el contenedor raíz `CourseShell` activa el atributo `data-course-theme="ctf-terminal"`. Este tema extiende el sistema visual *Tactile Editorial Terminal* de CodeNexus usando **Pure CSS en `web/app/globals.css`** (sin Tailwind), manteniendo estricta paridad entre modo claro y oscuro, y respetando la escala tipográfica mínima legible `>= 12px` (`0.75rem`) en etiquetas, insignias y metadatos de consola.

| Elemento visual | Modo oscuro (`ctf-terminal` dark) | Modo claro (`ctf-terminal` light) | Regla de implementación Pure CSS |
| --- | --- | --- | --- |
| **Color primario (`--course-accent`)** | Verde fósforo `#22c55e` | Verde táctico `#15803d` (contraste AA/AAA sobre pizarra clara) | Definido en `--lang-accent-dark` / `--lang-accent-light` |
| **Acento secundario (`--ctf-cyan`)** | Cian terminal `#38bdf8` | Cian profundo `#0369a1` | Resalta cabeceras HTTP, payloads inspeccionados y tokens JWT |
| **Superficie de consola** | Consola profunda `#070d0b` con borde `#163024` | Pizarra táctica de alto contraste `#f1f5f3` con borde `#cbd5d0` | Variables `--ui-surface-*` y `--ui-border-*` con override bajo `[data-course-theme="ctf-terminal"]` |
| **Cabecera de sesión simulada** | Prompt fijo `analyst@codenexus-lab:~/unidad-N$` en `--font-mono` | Mismo prompt en tono pizarra oscuro `#0f172a` | Renderizada en la barra superior de `LessonWorkbench` y `UnitExamWorkbench` |
| **Panel lateral de misión** | Muestra objetivos de la lección, contador de banderas `FLAG{...}` capturadas y estado de parcheos verificados | Mismo panel integrado dentro de `CourseNavigator` / barra lateral | Sin tamaños menores a `0.75rem` (`12px`) y con áreas táctiles `>= 44px` |

### 2.2 Catálogo detallado del Toolkit de 6 herramientas integradas del laboratorio (100 % offline y controladas)

Todas las herramientas del Toolkit operan de forma **100 % offline** dentro del navegador y del sandbox Python efímero del servidor, sin abrir sockets ni realizar peticiones externas:

| ID | Herramienta | Capacidad en el laboratorio | Alcance y salvaguarda offline |
| --- | --- | --- | --- |
| **H1** | **Inspector & Constructor HTTP Local** | Construye y envía peticiones simuladas (`GET`/`POST`, cabeceras, cookies, *query params*) a manejadores Python locales en memoria. | Opera únicamente sobre diccionarios y rutas ficticias de la lección; sin red ni URLs externas. |
| **H2** | **Decodificador / Transformador Multi-formato** | Convierte entre Base64, Base64URL, Hex, URL encode/decode, ASCII/XOR y descompone JWT (`Header.Payload.Signature`). | Transformaciones locales deterministas para inspección educativa de datos en tránsito. |
| **H3** | **Analizador de Hashes & Cripto educativo** | Calcula y verifica `MD5`, `SHA-256` y `HMAC`, ejecuta auditorías acotadas sobre diccionarios de laboratorio (≤ 20 entradas) y análisis de frecuencia. | Sin GPU cracking ni listas reales; demuestra por qué las contraseñas débiles y falta de *salt* fallan. |
| **H4** | **Consola de Archivos y Logs (`grep` controlado)** | Explora el árbol efímero del `workspace`, detecta archivos `.ocultos` y filtra bitácoras HTTP/Auth con expresiones regulares seguras. | Restringida al `TemporaryDirectory` aislado de la ejecución actual. |
| **H5** | **Cliente SQL del Laboratorio** | Ejecuta consultas sobre una base de datos `sqlite3` en memoria (`:memory:`) para observar concatenaciones inseguras y validar consultas parametrizadas (`?`). | Base efímera descartada al finalizar la ejecución; cero acceso a PostgreSQL del sistema. |
| **H6** | **Validador de `FLAG{...}` y Parcheo Dual** | Verifica simultáneamente la captura controlada de `FLAG{...}` y que la función defensiva parcheada bloquee la entrada maliciosa en `ExecutionService`. | Evalúa ambos criterios (hallazgo + mitigación) antes de marcar el reto como superado. |

#### Matriz de habilitación del Toolkit por unidad (`U1` a `U7`)

| Unidad | H1 HTTP Local | H2 Decodificador | H3 Hashes & Cripto | H4 Archivos & Logs | H5 Cliente SQL | H6 Validador Dual |
| --- | :---: | :---: | :---: | :---: | :---: | :---: |
| **U1 — Fundamentos, terminal y reconocimiento** | Activa (`L04`) | Activa (`L03`) | — | Activa (`L02`) | — | Activa (`L01–L04`) |
| **U2 — Criptografía clásica, hashing y aleatoriedad** | — | Activa (`L01`) | Activa (`L01–L04`) | — | — | Activa (`L01–L04`) |
| **U3 — Inyecciones SQL y de comandos** | — | — | — | Activa (`L04`) | Activa (`L01–L03`) | Activa (`L01–L04`) |
| **U4 — Vulnerabilidades web y control de acceso** | Activa (`L02–L03`) | Activa (`L03`) | — | Activa (`L01`) | — | Activa (`L01–L03`) |
| **U5 — Autenticación, sesiones y JWT** | Activa (`L01–L03`) | Activa (`L01–L03`) | Activa (`L01, L03`) | — | — | Activa (`L01–L03`) |
| **U6 — Forense de bitácoras, lógica y código seguro** | — | — | — | Activa (`L01–L02`) | — | Activa (`L01–L04`) |
| **U7 — Retos CTF integradores Red + Blue Team** | Activa (`L01, L03`) | Activa (`L01–L03`) | Activa (`L02–L03`) | Activa (`L02–L03`) | Activa (`L01, L03`) | Activa (`L01–L03`) |

### 2.3 Reglas de progresión, desbloqueo y XP

- **Unidad 1, Lección 1 (`U1-L01`)**: abierta desde el inicio para cualquier estudiante o visitante en modo invitado (ejecución libre en sandbox sin persistencia hasta iniciar sesión).
- **Desbloqueo secuencial de lecciones**: una lección `U<N>-L<M>` se desbloquea al aprobar los **4 ejercicios** de la lección inmediatamente anterior (`U<N>-L<M-1>`). En cada ejercicio de parcheo, el estudiante debe obtener la salida determinista esperada y cumplir las aserciones de validación (`mustContain` / `mustNotContain`).
- **Desbloqueo de examen de unidad**: `Examen de la Unidad <N>` se habilita al completar todas las lecciones de la Unidad `N`.
- **Desbloqueo de unidad siguiente**: aprobar `Examen de la Unidad <N>` con `passingScore >= 70` (combinando preguntas teóricas y retos prácticos) otorga el `xpReward` del examen y desbloquea `U<N+1>-L01`.
- **Política estricta de aprendizaje**: las evaluaciones y banderas `FLAG{...}` son puramente formativas dentro del entorno simulado; otorgan **XP** y desbloquean contenido progresivo dentro de CodeNexus.

### 2.4 Mapa de unidades (`Concept`)

| Orden | `slug` | Título de la unidad | Lecciones | XP Lecciones | XP Examen | XP Unidad |
| :---: | --- | --- | :---: | :---: | :---: | :---: |
| 1 | `fundamentos-terminal-y-recon` | Fundamentos, ética, terminal y reconocimiento | 4 | 150 | 120 | 270 |
| 2 | `criptografia-y-hashing` | Criptografía clásica, hashing y aleatoriedad | 4 | 205 | 150 | 355 |
| 3 | `inyecciones-sql-y-comandos` | Inyecciones SQL y de comandos en laboratorio | 4 | 265 | 180 | 445 |
| 4 | `vulnerabilidades-web-y-acceso` | Vulnerabilidades web comunes y control de acceso | 3 | 240 | 200 | 440 |
| 5 | `autenticacion-sesiones-y-jwt` | Autenticación, sesiones y JWT | 3 | 285 | 220 | 505 |
| 6 | `forense-logs-y-codigo-seguro` | Forense de bitácoras, lógica de negocio y código seguro | 4 | 430 | 250 | 680 |
| 7 | `retos-ctf-integradores` | Retos CTF integradores Red + Blue Team | 3 | 420 | 300 | 720 |

### 2.5 Mapa completo de las 25 lecciones

| Código | Título | Unidad | XP | Prerequisito |
| --- | --- | --- | :---: | --- |
| `U1-L01` | Hacking ético responsable, tríada CIA y anatomía de un reto CTF (`FLAG{...}`) | Unidad 1 | 30 | `Ninguno (abierta en modo invitado)` |
| `U1-L02` | Reconocimiento de archivos y logs en el workspace del laboratorio (`pathlib`, archivos `.ocultos`, búsqueda de pistas) | Unidad 1 | 35 | `U1-L01` |
| `U1-L03` | Codificaciones esenciales (ASCII, Hex, Base64, URL encoding) y decodificación encadenada | Unidad 1 | 40 | `U1-L02` |
| `U1-L04` | Análisis HTTP controlado en laboratorio (métodos, cabeceras, cookies y metadatos expuestos en respuestas locales simuladas) | Unidad 1 | 45 | `U1-L03` |
| `U2-L01` | Cifrados clásicos y análisis (César por fuerza bruta de 26 desplazamientos y XOR con clave repetida) | Unidad 2 | 45 | `EXAM-U1` |
| `U2-L02` | Hashing (`MD5` roto vs `SHA-256` con *salt*) y auditoría de diccionario controlada sobre lista reducida de laboratorio | Unidad 2 | 50 | `U2-L01` |
| `U2-L03` | Autenticidad e integridad con HMAC-SHA256 (`hmac.compare_digest` y protección contra manipulación de mensajes) | Unidad 2 | 55 | `U2-L02` |
| `U2-L04` | Aleatoriedad predecible vs criptográficamente segura (`random.seed` predecible frente a `secrets.token_hex`) | Unidad 2 | 55 | `U2-L03` |
| `U3-L01` | Fundamentos de SQL Injection sobre mini-BD `sqlite3` en memoria (bypass de login por concatenación insegura) | Unidad 3 | 60 | `EXAM-U2` |
| `U3-L02` | Extracción controlada con `UNION SELECT` en laboratorio SQLite para capturar una `FLAG{...}` simulada | Unidad 3 | 65 | `U3-L01` |
| `U3-L03` | Remediación definitiva de SQLi: consultas parametrizadas (`?`) y validación estricta de entradas | Unidad 3 | 70 | `U3-L02` |
| `U3-L04` | Inyección de comandos simulada (`shell=True` / despachador local ficticio) y prevención con listas de argumentos sin shell | Unidad 3 | 70 | `U3-L03` |
| `U4-L01` | *Path Traversal* acotado en `workspace` `/tmp` (`../../secreto.txt`) y defensa con `Path.resolve()` + verificación `is_relative_to()` | Unidad 4 | 75 | `EXAM-U3` |
| `U4-L02` | Control de acceso roto e IDOR (`user_id` manipulable en consulta simulada) y remediación por verificación de propietario/sesión | Unidad 4 | 80 | `U4-L01` |
| `U4-L03` | XSS reflejado en plantillas HTML simuladas y remediación mediante escape contextual (`html.escape`) + cabeceras CSP | Unidad 4 | 85 | `U4-L02` |
| `U5-L01` | Anatomía de JWT (`header.payload.signature` Base64URL) y detección/explotación controlada de `alg: none` o secreto débil en laboratorio | Unidad 5 | 90 | `EXAM-U4` |
| `U5-L02` | Seguridad en cookies y sesiones (`HttpOnly`, `Secure`, `SameSite`, rotación contra fijación de sesión en simulador local) | Unidad 5 | 95 | `U5-L01` |
| `U5-L03` | Endurecimiento completo del validador de tokens (whitelist de `HS256`, verificación `exp`, firma HMAC constante y control de rol) | Unidad 5 | 100 | `U5-L02` |
| `U6-L01` | Caza automatizada de secretos y llaves filtradas en configuraciones ficticias usando regex controlada | Unidad 6 | 100 | `EXAM-U5` |
| `U6-L02` | Análisis forense de logs HTTP/Auth en laboratorio (detección de fuerza bruta, `User-Agent` anómalo y reconstrucción de línea temporal) | Unidad 6 | 105 | `U6-L01` |
| `U6-L03` | Fallos de lógica de negocio (precios o cantidades negativas, descuentos apilados, transición de estados sin validar) y su parcheo | Unidad 6 | 110 | `U6-L02` |
| `U6-L04` | Lectura defensiva y límites de memoria/entrada (simulación didáctica de desbordamiento/truncamiento por falta de cota y validación estricta de longitud) | Unidad 6 | 115 | `U6-L03` |
| `U7-L01` | CTF Misión 1 — Cadena Web + SQLi + JWT en aplicación simulada en memoria (capturar `FLAG{...}` y validar función parcheada) | Unidad 7 | 130 | `EXAM-U6` |
| `U7-L02` | CTF Misión 2 — Cadena Forense + Cripto XOR/Base64 + Path Traversal en `workspace` efímero | Unidad 7 | 140 | `U7-L01` |
| `U7-L03` | CTF Misión 3 (Evaluación final) — Auditoría integral encontrando 3 vulnerabilidades encadenadas y aplicando la remediación segura | Unidad 7 | 150 | `U7-L02` |

---

## 3. Desarrollo por unidades (Unidades 1 a 7)

### Unidad 1: Fundamentos, ética, terminal y reconocimiento (`fundamentos-terminal-y-recon`)

**Descripción de la unidad**: Establece la ética profesional del hacking responsable, la tríada CIA, la anatomía de una bandera `FLAG{...}` y las técnicas básicas de reconocimiento offline sobre archivos locales, codificaciones y cabeceras HTTP simuladas.

#### Lección U1-L01: Hacking ético responsable, tríada CIA y anatomía de un reto CTF (`FLAG{...}`)

- **Código**: `U1-L01`
- **Título**: Hacking ético responsable, tríada CIA y anatomía de un reto CTF (`FLAG{...}`)
- **Duración estimada**: `15 min`
- **xpReward**: `30`
- **Prerequisito**: `Ninguno (abierta en modo invitado)`

**Objetivo pedagógico**: Distinguir las reglas éticas y de alcance autorizado en pruebas controladas, asociar incidentes cotidianos con la tríada CIA (Confidencialidad, Integridad, Disponibilidad) y validar la estructura de una bandera `FLAG{...}` en laboratorio.

**Contexto práctico**: Todo analista de seguridad comienza verificando si una prueba cuenta con autorización explícita y dentro de qué límites puede operar. En CodeNexus, los laboratorios simulan servicios en memoria o carpetas efímeras para practicar detección y parcheo sin tocar sistemas reales.

**Teoría detallada**:
El hacking ético se diferencia de cualquier intrusión indebida por tres condiciones obligatorias: **autorización explícita**, **alcance delimitado** (*scope*) y **divulgación responsable** orientada a remediar fallos. En este curso cerrado, el alcance es siempre 100 % offline dentro del `workspace` local o estructuras en memoria.

Toda evaluación de riesgo se apoya en la **tríada CIA**:
- **Confidencialidad**: impedir que datos sensibles sean leídos por quien no tiene permiso (por ejemplo, secretos filtrados o contraseñas sin cifrar).
- **Integridad**: garantizar que los datos no sean alterados sin autorización (como modificar un rol o un precio en tránsito).
- **Disponibilidad**: asegurar que el servicio siga respondiendo legítimamente frente a fallos o saturación.

En un reto CTF (*Capture The Flag*) formativo, demostrar una debilidad controlada produce una cadena verificable llamada bandera con formato `FLAG{identificador_en_minusculas}`. En nuestro modelo dual (Toolkit **H6**), encontrar la bandera solo completa la mitad del reto: la segunda mitad exige verificar el parche defensivo en el código.

**Comparación y errores comunes**:
- Confundir **autenticación** (quién eres) con **autorización** (qué puedes hacer) provoca fallos de confidencialidad e integridad.
- Probar técnicas aprendidas contra dominios o IPs externas sin permiso escrito es ilegal y queda estrictamente fuera del propósito de estos laboratorios offline.
- Olvidar llaves `{}` o usar espacios en `FLAG{...}` hace que el validador automático rechace la bandera.

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Verificación de alcance**: El analista comprueba que el entorno es `lab_offline=True` antes de ejecutar cualquier inspección.
2. **Paso 2 — Clasificación CIA**: Se identifica si el fallo expone datos (C), permite alterarlos (I) o detiene el servicio (D).
3. **Paso 3 — Captura controlada**: Al reproducir el escenario en el simulador local, aparece la cadena `FLAG{...}` esperada.
4. **Paso 4 — Remediación verificada**: Se aplica la corrección en el código local y el validador H6 confirma que el fallo desapareció.

**Ejemplos ejecutables (`RunnableExample`)**:

- **`ctf-u1-l1-ejemplo-1` — Validador de formato `FLAG{...}` con regex**:
  Comprueba si distintas cadenas cumplen el formato estándar `FLAG{[a-z0-9_]+}` usado en el laboratorio.
```python
import re

PATRON_FLAG = re.compile(r"^FLAG\{[a-z0-9_]+\}$")
muestras = ["FLAG{cia_triada_ok}", "FLAG{MAYUS}", "flag{minuscula}", "FLAG{alcance_2026}"]

for candidato in muestras:
    estado = "VALIDA" if PATRON_FLAG.match(candidato) else "INVALIDA"
    print(f"{candidato} -> {estado}")
```
  **`expectedOutput`**:
```text
FLAG{cia_triada_ok} -> VALIDA
FLAG{MAYUS} -> INVALIDA
flag{minuscula} -> INVALIDA
FLAG{alcance_2026} -> VALIDA
```

- **`ctf-u1-l1-ejemplo-2` — Clasificador de alcance autorizado y pilar CIA**:
  Simula la regla ética previa a cualquier auditoría: solo se ejecutan objetivos marcados como entorno local autorizado.
```python
objetivos = [
    {"destino": "lab-local-01", "autorizado": True, "pilar": "Confidencialidad"},
    {"destino": "externo.ejemplo", "autorizado": False, "pilar": "Integridad"},
    {"destino": "sandbox-sqlite", "autorizado": True, "pilar": "Disponibilidad"},
]

for obj in objetivos:
    if not obj["autorizado"]:
        print(f"BLOQUEADO: {obj['destino']} (fuera de alcance)")
    else:
        print(f"PERMITIDO: {obj['destino']} -> {obj['pilar']}")
```
  **`expectedOutput`**:
```text
PERMITIDO: lab-local-01 -> Confidencialidad
BLOQUEADO: externo.ejemplo (fuera de alcance)
PERMITIDO: sandbox-sqlite -> Disponibilidad
```

**Ejercicios prácticos (`LessonWorkbench`)**:

1. **`ctf-u1-l1-ex1` — Filtrar únicamente banderas válidas**
   - **Dificultad**: `Nivel 1/4 — Calentamiento guiado`
   - **Habilidad evaluada**: Aplicar `re.compile(r"^FLAG\{[a-z0-9_]+\}$")` para validar artefactos de laboratorio.
   - **Enunciado**: Recorre la lista `entradas` e imprime solo las cadenas que cumplan exactamente con `^FLAG\{[a-z0-9_]+\}$`, una por línea.
   - **Código inicial (`initialCode`)**:
```python
import re

entradas = ["FLAG{inicio_seguro}", "FLAG{con espacio}", "TX{no}", "FLAG{laboratorio_01}"]
# Filtra e imprime las banderas válidas
```
   - **Salida esperada (`expectedOutput`)**:
```text
FLAG{inicio_seguro}
FLAG{laboratorio_01}
```
   - **Validación**: `mustContain: ["re.", "FLAG", "print("]`, `mustNotContain: ["FLAG{inicio_seguro}\nFLAG{laboratorio_01}"]`.
   - **Pista (`hint`)**: Usa `if re.match(r"^FLAG\{[a-z0-9_]+\}$", item): print(item)`.

2. **`ctf-u1-l1-ex2` — Mapear incidentes a la tríada CIA**
   - **Dificultad**: `Nivel 2/4 — Aplicación directa`
   - **Habilidad evaluada**: Clasificar escenarios técnicos según el pilar principal afectado (`Confidencialidad`, `Integridad`, `Disponibilidad`).
   - **Enunciado**: Completa el diccionario `mapa_cia` para asignar el pilar correcto a cada clave (`"archivo_expuesto"`, `"saldo_alterado"`, `"servicio_caido"`) e imprime `clave: Pilar` en orden.
   - **Código inicial (`initialCode`)**:
```python
eventos = ["archivo_expuesto", "saldo_alterado", "servicio_caido"]
mapa_cia = {
    # Completa los tres pilares exactos
}
for ev in eventos:
    print(f"{ev}: {mapa_cia[ev]}")
```
   - **Salida esperada (`expectedOutput`)**:
```text
archivo_expuesto: Confidencialidad
saldo_alterado: Integridad
servicio_caido: Disponibilidad
```
   - **Validación**: `mustContain: ["Confidencialidad", "Integridad", "Disponibilidad"]`, `mustNotContain: []`.
   - **Pista (`hint`)**: Exposición de datos afecta Confidencialidad; alteración no autorizada afecta Integridad; caída del servicio afecta Disponibilidad.

3. **`ctf-u1-l1-ex3` — Corregir regla de alcance en simulador ético**
   - **Dificultad**: `Nivel 3/4 — Variación, caso límite o depuración`
   - **Habilidad evaluada**: Detectar una condición invertida o permisiva que autorizaría destinos fuera del laboratorio offline.
   - **Enunciado**: La función `es_alcance_valido(objetivo)` tiene un fallo lógico que permite entornos sin bandera `offline=True` o con `ambiente="produccion"`. Corrígela para que solo devuelva `True` cuando `offline` sea `True` y `ambiente` sea `"sandbox"`.
   - **Código inicial (`initialCode`)**:
```python
def es_alcance_valido(objetivo: dict) -> bool:
    return objetivo.get("offline") or objetivo.get("ambiente") == "sandbox"

pruebas = [
    {"nombre": "lab_a", "offline": True, "ambiente": "sandbox"},
    {"nombre": "prod_b", "offline": False, "ambiente": "sandbox"},
    {"nombre": "ext_c", "offline": True, "ambiente": "produccion"},
]
for p in pruebas:
    print(p["nombre"], es_alcance_valido(p))
```
   - **Salida esperada (`expectedOutput`)**:
```text
lab_a True
prod_b False
ext_c False
```
   - **Validación**: `mustContain: ["and", "== \"sandbox\""]`, `mustNotContain: [" or "]`.
   - **Pista (`hint`)**: Reemplaza `or` por `and` y verifica explícitamente `objetivo.get("offline") is True`.

4. **`ctf-u1-l1-ex4` — Validador dual H6 (Bandera + Parche)**
   - **Dificultad**: `Nivel 4/4 — Mini-integrador accesible`
   - **Habilidad evaluada**: Implementar una comprobación dual que exige tanto la bandera válida como la mitigación aplicada.
   - **Enunciado**: Completa `evaluar_entrega(flag, parcheado)` para que devuelva `"APROBADO"` solo si `flag` cumple `^FLAG\{[a-z0-9_]+\}$` y `parcheado is True`; de lo contrario devuelve `"PENDIENTE"`.
   - **Código inicial (`initialCode`)**:
```python
import re

def evaluar_entrega(flag: str, parcheado: bool) -> str:
    # Valida formato de flag y estado de parcheo
    pass

casos = [
    ("FLAG{etica_101}", True),
    ("FLAG{etica_101}", False),
    ("invalida", True),
]
for f, ok in casos:
    print(evaluar_entrega(f, ok))
```
   - **Salida esperada (`expectedOutput`)**:
```text
APROBADO
PENDIENTE
PENDIENTE
```
   - **Validación**: `mustContain: ["re.match", "parcheado", "APROBADO", "PENDIENTE"]`, `mustNotContain: []`.
   - **Pista (`hint`)**: Usa `bool(re.match(r"^FLAG\{[a-z0-9_]+\}$", flag)) and parcheado is True`.

---

#### Lección U1-L02: Reconocimiento de archivos y logs en el workspace del laboratorio (`pathlib`, archivos `.ocultos`, búsqueda de pistas)

- **Código**: `U1-L02`
- **Título**: Reconocimiento de archivos y logs en el workspace del laboratorio (`pathlib`, archivos `.ocultos`, búsqueda de pistas)
- **Duración estimada**: `20 min`
- **xpReward**: `35`
- **Prerequisito**: `U1-L01`

**Objetivo pedagógico**: Inspeccionar directorios temporales locales con `pathlib.Path.rglob()`, localizar archivos cuyo nombre comienza con punto (`.ocultos`) y filtrar bitácoras buscando patrones de interés de forma segura.

**Contexto práctico**: En auditorías de configuración o respuesta a incidentes, muchos rastros se esconden en archivos ocultos (`.env`, `.bak`) o en registros extensos. Con la consola **H4** del Toolkit y `pathlib`, recorres de forma determinista el `workspace` efímero de la lección.

**Teoría detallada**:
En sistemas tipo Unix/Linux, un archivo o carpeta cuyo nombre empieza por `.` (como `.secret_cfg` o `.history`) no aparece en listados simples por defecto, aunque sigue siendo legible para cualquier proceso con permisos. En Python, `Path("carpeta").rglob("*")` recorre recursivamente todos los subdirectorios e **incluye archivos ocultos** automáticamente.

Para mantener la salida 100 % determinista en pruebas automatizadas, es buena práctica ordenar las rutas encontradas con `sorted(base.rglob("*"))` usando `.as_posix()`, ya que el orden devuelto por el sistema de archivos puede variar según el sistema operativo.

Al revisar bitácoras con una búsqueda tipo `grep`, conviene leer línea por línea con `encoding="utf-8"`, ignorar líneas vacías o comentarios `#` y aplicar `in` o `re.search()` para aislar coincidencias como `WARN`, `FAIL` o `FLAG{`.

**Comparación y errores comunes**:
- Usar `Path.glob("*")` solo inspecciona el primer nivel; para subcarpetas se requiere `rglob("*")`.
- Olvidar `is_file()` al iterar `rglob("*")` intenta leer directorios como si fueran archivos de texto y lanza `IsADirectoryError` / `PermissionError`.
- No ordenar `rglob("*")` con `sorted(...)` produce resultados en distinto orden entre Windows y Linux.

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Semilla en `workspace`**: El laboratorio crea una carpeta temporal local con archivos visibles, subcarpetas y un archivo `.oculto`.
2. **Paso 2 — Recorrido ordenado**: `sorted(raiz.rglob("*"))` lista rutas de archivos regulares normalizadas con `/`.
3. **Paso 3 — Detección de ocultos**: Se filtran nombres con `ruta.name.startswith(".")` para priorizar configuraciones olvidadas.
4. **Paso 4 — Filtrado tipo `grep`**: Se leen líneas UTF-8 buscando el prefijo `FLAG{` y se muestra archivo, número de línea y hallazgo.

**Ejemplos ejecutables (`RunnableExample`)**:

- **`ctf-u1-l2-ejemplo-1` — Enumeración de archivos visibles y `.ocultos` en `workspace`**:
  Crea un mini-árbol efímero dentro del directorio temporal de trabajo y enumera todos los archivos regulares identificando los ocultos.
```python
from pathlib import Path

base = Path("recon_demo")
(base / "logs").mkdir(parents=True, exist_ok=True)
(base / "readme.txt").write_text("Manual del laboratorio\n", encoding="utf-8")
(base / ".env_lab").write_text("APP_MODE=sandbox\n", encoding="utf-8")
(base / "logs" / ".audit_trace").write_text("FLAG{archivo_oculto_visto}\n", encoding="utf-8")

archivos = sorted(p for p in base.rglob("*") if p.is_file())
for p in archivos:
    tipo = "OCULTO" if p.name.startswith(".") else "VISIBLE"
    print(f"[{tipo}] {p.relative_to(base).as_posix()}")
```
  **`expectedOutput`**:
```text
[OCULTO] .env_lab
[OCULTO] logs/.audit_trace
[VISIBLE] readme.txt
```

- **`ctf-u1-l2-ejemplo-2` — Búsqueda controlada tipo `grep` con número de línea**:
  Recorre bitácoras simuladas ignorando comentarios y reporta coincidencias de `FLAG{` o `ALERTA`.
```python
from pathlib import Path

base = Path("logs_demo")
base.mkdir(exist_ok=True)
(base / "auth.log").write_text(
    "# cabecera\nINFO login ok\nALERTA intento sospechoso\nINFO token=FLAG{grep_limpio}\n",
    encoding="utf-8",
)

for idx, linea in enumerate((base / "auth.log").read_text(encoding="utf-8").splitlines(), start=1):
    if linea.startswith("#"):
        continue
    if "ALERTA" in linea or "FLAG{" in linea:
        print(f"L{idx}: {linea}")
```
  **`expectedOutput`**:
```text
L3: ALERTA intento sospechoso
L4: INFO token=FLAG{grep_limpio}
```

**Ejercicios prácticos (`LessonWorkbench`)**:

1. **`ctf-u1-l2-ex1` — Listar archivos `.ocultos` ordenados**
   - **Dificultad**: `Nivel 1/4 — Calentamiento guiado`
   - **Habilidad evaluada**: Filtrar entradas ocultas (`startswith(".")`) en `Path.rglob("*")` garantizando orden determinista.
   - **Enunciado**: Crea la estructura indicada en `lab_ex1` y luego imprime exclusivamente las rutas relativas (`.as_posix()`) de los archivos cuyo nombre empiece con `.`, ordenadas alfabéticamente.
   - **Código inicial (`initialCode`)**:
```python
from pathlib import Path

raiz = Path("lab_ex1")
(raiz / "sub").mkdir(parents=True, exist_ok=True)
(raiz / "notas.txt").write_text("ok", encoding="utf-8")
(raiz / ".config").write_text("debug=1", encoding="utf-8")
(raiz / "sub" / ".flag_hint").write_text("pista", encoding="utf-8")

# Imprime ordenadas las rutas relativas de archivos ocultos
```
   - **Salida esperada (`expectedOutput`)**:
```text
.config
sub/.flag_hint
```
   - **Validación**: `mustContain: ["rglob(", "startswith(\".\")", "sorted("]`, `mustNotContain: []`.
   - **Pista (`hint`)**: Combina `if p.is_file() and p.name.startswith(".")` y ordena con `sorted(...)` antes de `p.relative_to(raiz).as_posix()`.

2. **`ctf-u1-l2-ex2` — Extraer bandera desde bitácora ignorando comentarios**
   - **Dificultad**: `Nivel 2/4 — Aplicación directa`
   - **Habilidad evaluada**: Implementar un filtro de líneas que excluye comentarios `#` y captura la subcadena `FLAG{...}`.
   - **Enunciado**: Lee `sistema.log`, ignora las líneas que comiencen con `#` (aunque contengan una bandera falsa comentada) e imprime la línea activa que contiene `FLAG{`.
   - **Código inicial (`initialCode`)**:
```python
from pathlib import Path

log = Path("sistema.log")
log.write_text(
    "# FLAG{falsa_en_comentario}\nINFO arranque\nDEBUG clave=FLAG{pista_activa}\n",
    encoding="utf-8",
)
# Recorre las líneas, ignora comentarios e imprime la línea con FLAG{
```
   - **Salida esperada (`expectedOutput`)**:
```text
DEBUG clave=FLAG{pista_activa}
```
   - **Validación**: `mustContain: ["splitlines()", "startswith(\"#\")", "FLAG{"]`, `mustNotContain: ["FLAG{falsa_en_comentario}"]`.
   - **Pista (`hint`)**: Usa `if linea.lstrip().startswith("#"): continue` antes de comprobar `if "FLAG{" in linea:`.

3. **`ctf-u1-l2-ex3` — Depurar buscador que falla con subcarpetas**
   - **Dificultad**: `Nivel 3/4 — Variación, caso límite o depuración`
   - **Habilidad evaluada**: Evitar `IsADirectoryError`/`PermissionError` al iterar directorios con `rglob("*")` y manejar codificación explícita.
   - **Enunciado**: El siguiente fragmento falla porque intenta leer una carpeta como si fuera archivo y usa `glob("*")` en lugar de búsqueda recursiva. Corrígelo para encontrar e imprimir la línea exacta de `pista.txt` dentro de `nivel1/nivel2/`.
   - **Código inicial (`initialCode`)**:
```python
from pathlib import Path

base = Path("arbol_ex3")
(base / "nivel1" / "nivel2").mkdir(parents=True, exist_ok=True)
(base / "nivel1" / "nivel2" / "pista.txt").write_text("FLAG{profundidad_ok}\n", encoding="utf-8")

for item in base.glob("*"):
    texto = item.read_text()
    if "FLAG{" in texto:
        print(texto.strip())
```
   - **Salida esperada (`expectedOutput`)**:
```text
FLAG{profundidad_ok}
```
   - **Validación**: `mustContain: ["rglob(", "is_file()", "encoding=\"utf-8\""]`, `mustNotContain: [".glob(\"*\")"]`.
   - **Pista (`hint`)**: Cambia `base.glob("*")` por `sorted(base.rglob("*"))` y verifica `if not item.is_file(): continue`.

4. **`ctf-u1-l2-ex4` — Mini-consola H4: Inventario y reporte de hallazgos**
   - **Dificultad**: `Nivel 4/4 — Mini-integrador accesible`
   - **Habilidad evaluada**: Combinar recorrido recursivo, detección de extensiones `.bak`/ocultos y extracción regex de `FLAG{...}`.
   - **Enunciado**: Crea los tres archivos de prueba en `ws_ex4`, recórrelos ordenados y construye un resumen que imprima cada archivo sensible (`.bak` o que inicie con `.`) y finalmente la bandera extraída con regex.
   - **Código inicial (`initialCode`)**:
```python
import re
from pathlib import Path

ws = Path("ws_ex4")
(ws / "cfg").mkdir(parents=True, exist_ok=True)
(ws / "index.txt").write_text("publico", encoding="utf-8")
(ws / "cfg" / ".env").write_text("TOKEN=123", encoding="utf-8")
(ws / "cfg" / "db.bak").write_text("nota: FLAG{backup_expuesto}", encoding="utf-8")

# 1) Imprime "SENSIBLE: <ruta_posix>" para archivos ocultos o .bak
# 2) Imprime la bandera encontrada con regex FLAG\{[a-z0-9_]+\}
```
   - **Salida esperada (`expectedOutput`)**:
```text
SENSIBLE: cfg/.env
SENSIBLE: cfg/db.bak
FLAG{backup_expuesto}
```
   - **Validación**: `mustContain: ["rglob(", "re.search", ".as_posix()"]`, `mustNotContain: []`.
   - **Pista (`hint`)**: Comprueba `if p.name.startswith(".") or p.suffix == ".bak":` y guarda cualquier coincidencia de `re.search(r"FLAG\{[a-z0-9_]+\}", contenido)` para imprimirla al final.

---

#### Lección U1-L03: Codificaciones esenciales (ASCII, Hex, Base64, URL encoding) y decodificación encadenada

- **Código**: `U1-L03`
- **Título**: Codificaciones esenciales (ASCII, Hex, Base64, URL encoding) y decodificación encadenada
- **Duración estimada**: `20 min`
- **xpReward**: `40`
- **Prerequisito**: `U1-L02`

**Objetivo pedagógico**: Diferenciar codificación de cifrado, convertir datos entre ASCII, Hexadecimal, Base64 y URL encoding con la biblioteca estándar de Python, y revertir cadenas con múltiples capas de codificación.

**Contexto práctico**: Las aplicaciones web codifican parámetros en URL (`%3D`, `%20`), cabeceras en Base64 o volcados binarios en Hexadecimal para transportarlos sin corrupción. Con el módulo **H2** del Toolkit y Python (`base64`, `urllib.parse`), el analista inspecciona esos datos al instante.

**Teoría detallada**:
Un error muy común al iniciar en seguridad es pensar que Base64 o Hexadecimal protegen información secreta. **Codificar no es cifrar**: no usa clave secreta y cualquiera puede revertir el formato usando reglas públicas.

Las cuatro representaciones más frecuentes en laboratorio son:
1. **ASCII / UTF-8**: asigna un entero a cada carácter (`ord("A") == 65`, `chr(65) == "A"`).
2. **Hexadecimal (`hex`)**: representa cada byte con dos dígitos `0-9a-f` (`b"AB".hex() == "4142"`, reversible con `bytes.fromhex("4142")`).
3. **Base64**: representa bloques de 3 bytes usando 64 caracteres imprimibles (`A-Z`, `a-z`, `0-9`, `+`, `/`, relleno `=`). En Python se usa `base64.b64encode()` y `base64.b64decode()`.
4. **URL encoding (porcentaje)**: escapa caracteres reservados en rutas o *query strings* (`%20` para espacio, `%7B` para `{`), manejado con `urllib.parse.quote()` y `urllib.parse.unquote()`.

Cuando una pista pasa por varias capas (por ejemplo URL -> Hex -> Base64), la decodificación debe aplicarse en el **orden exactamente inverso** al que fue codificada.

**Comparación y errores comunes**:
- Pasar `str` en lugar de `bytes` a `base64.b64encode()` lanza `TypeError`; siempre codifica primero con `.encode("utf-8")`.
- Usar `unquote` antes de decodificar Base64 es indispensable si el `=` final llegó como `%3D`.
- Base64URL (usado en JWT) reemplaza `+` y `/` por `-` y `_` y suele omitir `=`; se maneja con `urlsafe_b64decode`.

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Texto plano**: `"FLAG{h2}"` se convierte a bytes UTF-8 (`[70, 76, 65, 71, 123, 104, 50, 125]`).
2. **Paso 2 — Capa Base64**: Los bytes se agrupan en bloques de 6 bits generando `"RkxBR3toMn0="`.
3. **Paso 3 — Capa URL**: El signo `=` se escapa a `%3D` produciendo `"RkxBR3toMn0%3D"`.
4. **Paso 4 — Reversión ordenada**: Primero `unquote()`, luego `b64decode()`, recuperando `"FLAG{h2}"`.

**Ejemplos ejecutables (`RunnableExample`)**:

- **`ctf-u1-l3-ejemplo-1` — Conversión múltiple desde texto plano**:
  Muestra la misma cadena `"lab42"` representada en ASCII decimal, Hexadecimal, Base64 y URL encoding.
```python
import base64
from urllib.parse import quote

texto = "lab 42=ok"
datos = texto.encode("utf-8")

print("ASCII:", [ord(c) for c in "lab"])
print("Hex:", datos.hex())
print("Base64:", base64.b64encode(datos).decode("ascii"))
print("URL:", quote(texto))
```
  **`expectedOutput`**:
```text
ASCII: [108, 97, 98]
Hex: 6c61622034323d6f6b
Base64: bGFiIDQyPW9r
URL: lab%2042%3Dok
```

- **`ctf-u1-l3-ejemplo-2` — Decodificación encadenada (Hex -> URL -> Base64)**:
  Revierte tres capas aplicadas en orden inverso para recuperar la bandera original.
```python
import base64
from urllib.parse import unquote

payload = "526b78425233746a5957526c626d466662476c7463476c68583355786651253344253344"
capa1 = bytes.fromhex(payload).decode("ascii")
capa2 = unquote(capa1)
capa3 = base64.b64decode(capa2).decode("utf-8")
print("Recuperado:", capa3)
```
  **`expectedOutput`**:
```text
Recuperado: FLAG{cadena_limpia_u1}
```

**Ejercicios prácticos (`LessonWorkbench`)**:

1. **`ctf-u1-l3-ex1` — Decodificar ASCII decimal y Base64 básico**
   - **Dificultad**: `Nivel 1/4 — Calentamiento guiado`
   - **Habilidad evaluada**: Convertir códigos ASCII a texto con `chr()` y decodificar una cadena Base64 simple.
   - **Enunciado**: Convierte la lista de enteros `codigos` a una cadena usando `chr()` e imprime el resultado; luego decodifica `b64` a UTF-8 e imprímelo en la segunda línea.
   - **Código inicial (`initialCode`)**:
```python
import base64

codigos = [72, 84, 84, 80]
b64 = "RkxBR3tiNjRfb2t9"
# Imprime la cadena ASCII y la cadena Base64 decodificada
```
   - **Salida esperada (`expectedOutput`)**:
```text
HTTP
FLAG{b64_ok}
```
   - **Validación**: `mustContain: ["chr(", "b64decode("]`, `mustNotContain: ["FLAG{b64_ok}"]`.
   - **Pista (`hint`)**: `"".join(chr(n) for n in codigos)` y `base64.b64decode(b64).decode("utf-8")`.

2. **`ctf-u1-l3-ex2` — Extraer y decodificar parámetro URL con Hex**
   - **Dificultad**: `Nivel 2/4 — Aplicación directa`
   - **Habilidad evaluada**: Combinar `urllib.parse.parse_qs` / `unquote` con `bytes.fromhex()` sobre parámetros de consulta.
   - **Enunciado**: A partir de `query = "user=ana&token=464c41477b75726c5f6865787d"`, extrae el valor de `token`, decodifícalo de hexadecimal a UTF-8 e imprímelo.
   - **Código inicial (`initialCode`)**:
```python
from urllib.parse import parse_qs

query = "user=ana&token=464c41477b75726c5f6865787d"
# Parsea el query string y convierte token de hex a texto
```
   - **Salida esperada (`expectedOutput`)**:
```text
FLAG{url_hex}
```
   - **Validación**: `mustContain: ["parse_qs(", "fromhex("]`, `mustNotContain: ["FLAG{url_hex}"]`.
   - **Pista (`hint`)**: `params = parse_qs(query)` devuelve listas por clave, así que usa `params["token"][0]`.

3. **`ctf-u1-l3-ex3` — Reparar Base64URL sin relleno (`=`)**
   - **Dificultad**: `Nivel 3/4 — Variación, caso límite o depuración`
   - **Habilidad evaluada**: Resolver el error `binascii.Error: Incorrect padding` en cadenas Base64URL sin relleno.
   - **Enunciado**: El fragmento falla al decodificar `b64url` porque le faltan los caracteres de relleno `=` (múltiplo de 4) y usa alfabeto URL-safe. Añade el relleno necesario y usa `urlsafe_b64decode` para imprimir el contenido.
   - **Código inicial (`initialCode`)**:
```python
import base64

b64url = "RkxBR3twYWRkaW5nX3VybF9va30"
# Corrige el relleno y decodifica usando urlsafe_b64decode
print(base64.b64decode(b64url).decode("utf-8"))
```
   - **Salida esperada (`expectedOutput`)**:
```text
FLAG{padding_url_ok}
```
   - **Validación**: `mustContain: ["urlsafe_b64decode", "% 4"]`, `mustNotContain: []`.
   - **Pista (`hint`)**: Calcula `b64url + "=" * (-len(b64url) % 4)` antes de llamar a `base64.urlsafe_b64decode(...)`.

4. **`ctf-u1-l3-ex4` — Decodificador recursivo H2 hasta detectar `FLAG{`**
   - **Dificultad**: `Nivel 4/4 — Mini-integrador accesible`
   - **Habilidad evaluada**: Automatizar el desensamblado de múltiples capas Base64 mostrando el conteo de rondas hasta hallar la bandera.
   - **Enunciado**: Implementa un bucle (máximo 6 rondas) que aplique `base64.b64decode` repetidamente a `dato` hasta que la cadena comience con `"FLAG{"`, e imprime `"Capas: <n>"` seguido de la bandera.
   - **Código inicial (`initialCode`)**:
```python
import base64

dato = "VW10NFFsSXpkREJqYlZaNldESk9hR05IUm5wbVVUMDk="
# Decodifica capa a capa contando cuántas rondas Base64 fueron necesarias
```
   - **Salida esperada (`expectedOutput`)**:
```text
Capas: 3
FLAG{tres_capas}
```
   - **Validación**: `mustContain: ["b64decode(", "startswith(\"FLAG{\")"]`, `mustNotContain: ["FLAG{tres_capas}"]`.
   - **Pista (`hint`)**: En cada iteración verifica `if actual.startswith("FLAG{"): break`; de lo contrario incrementa el contador y decodifica de nuevo.

---

#### Lección U1-L04: Análisis HTTP controlado en laboratorio (métodos, cabeceras, cookies y metadatos expuestos en respuestas locales simuladas)

- **Código**: `U1-L04`
- **Título**: Análisis HTTP controlado en laboratorio (métodos, cabeceras, cookies y metadatos expuestos en respuestas locales simuladas)
- **Duración estimada**: `20 min`
- **xpReward**: `45`
- **Prerequisito**: `U1-L03`

**Objetivo pedagógico**: Analizar respuestas HTTP simuladas en memoria (código de estado, cabeceras personalizadas, cookies y metadatos de depuración) e implementar la limpieza defensiva de cabeceras antes de enviarlas al cliente.

**Contexto práctico**: Muchos servicios filtran accidentalmente versiones de servidor (`Server`), trazas de depuración (`X-Debug-Hint`) o cookies con valores codificados. Mediante el **Inspector HTTP Local H1**, simulamos peticiones `GET`/`POST` en Python sin tráfico de red real.

**Teoría detallada**:
Una transacción HTTP consta de una **petición** (*request*: método `GET`/`POST`, ruta, parámetros, cabeceras, cuerpo) y una **respuesta** (*response*: código de estado como `200`/`403`, cabeceras `Clave: Valor` y cuerpo).

En auditorías de laboratorio (Red Team controlado), revisamos las respuestas del servidor simulado buscando metadatos innecesarios:
- Cabeceras `X-Powered-By`, `X-Debug-*` o comentarios HTML ocultos que revelan rutas internas.
- Cookies de sesión o preferencias codificadas en Base64/Hex.
- Rutas administrativas que responden distinto según el método HTTP o una cabecera de prueba.

Desde la perspectiva Blue Team, una respuesta endurecida **elimina cabeceras de depuración en producción** y valida los métodos permitidos (`405 Method Not Allowed` si no corresponde).

**Comparación y errores comunes**:
- Confiar en que el usuario no verá una cabecera HTTP porque no se dibuja en la pantalla HTML es un error clásico: cualquier inspector local muestra todas las cabeceras.
- Comparar nombres de cabeceras HTTP de forma sensible a mayúsculas falla cuando un cliente envía `x-api-role` en lugar de `X-API-Role` (las cabeceras HTTP son *case-insensitive*).

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Construcción en H1**: Se prepara una petición simulada `{"method": "GET", "path": "/estado", "headers": {}}`.
2. **Paso 2 — Despacho en memoria**: El servidor local procesa el diccionario y construye `status`, `headers` y `body`.
3. **Paso 3 — Inspección de metadatos**: El analista detecta una cabecera `X-Lab-Clue` con valor codificado en Base64.
4. **Paso 4 — Endurecimiento Blue Team**: Un filtro de salida elimina `X-Lab-Clue` y `X-Debug-*` antes de devolver la respuesta pública.

**Ejemplos ejecutables (`RunnableExample`)**:

- **`ctf-u1-l4-ejemplo-1` — Simulador HTTP local H1 e inspección de cabecera expuesta**:
  Ejecuta un manejador HTTP simulado en memoria y decodifica la pista expuesta en `X-Lab-Clue`.
```python
import base64

def servidor_local(req: dict) -> dict:
    if req["method"] == "GET" and req["path"] == "/salud":
        return {
            "status": 200,
            "headers": {
                "Content-Type": "application/json",
                "X-Lab-Clue": "RkxBR3toZWFkZXJfdmlzaWJsZX0=",
            },
            "body": '{"ok": true}',
        }
    return {"status": 404, "headers": {}, "body": "no encontrado"}

resp = servidor_local({"method": "GET", "path": "/salud"})
print("Estado:", resp["status"])
print("Pista:", base64.b64decode(resp["headers"]["X-Lab-Clue"]).decode("utf-8"))
```
  **`expectedOutput`**:
```text
Estado: 200
Pista: FLAG{header_visible}
```

- **`ctf-u1-l4-ejemplo-2` — Filtro defensivo de cabeceras sensibles**:
  Implementa una función Blue Team que suprime cabeceras internas (`X-Debug-*`, `Server`) antes de responder.
```python
def sanitizar_cabeceras(headers: dict[str, str]) -> dict[str, str]:
    bloqueadas = {"server", "x-powered-by"}
    limpias = {}
    for k, v in headers.items():
        kl = k.lower()
        if kl in bloqueadas or kl.startswith("x-debug-"):
            continue
        limpias[k] = v
    return limpias

originales = {
    "Content-Type": "text/plain",
    "Server": "SimPy/0.1",
    "X-Debug-Token": "secreto",
    "Cache-Control": "no-store",
}
print(sanitizar_cabeceras(originales))
```
  **`expectedOutput`**:
```text
{'Content-Type': 'text/plain', 'Cache-Control': 'no-store'}
```

**Ejercicios prácticos (`LessonWorkbench`)**:

1. **`ctf-u1-l4-ex1` — Extraer cookie de sesión desde respuesta simulada**
   - **Dificultad**: `Nivel 1/4 — Calentamiento guiado`
   - **Habilidad evaluada**: Leer cabeceras `Set-Cookie` en una respuesta simulada y decodificar su valor hexadecimal.
   - **Enunciado**: Inspecciona la respuesta `resp` devuelta por `simular_login()`, extrae el valor de `lab_flag=` dentro de `Set-Cookie` y conviértelo de hexadecimal a UTF-8.
   - **Código inicial (`initialCode`)**:
```python
def simular_login() -> dict:
    return {
        "status": 200,
        "headers": {"Set-Cookie": "lab_flag=464c41477b636f6f6b69655f6f6b7d; Path=/"},
    }

resp = simular_login()
# Extrae el valor hexadecimal de lab_flag e imprímelo decodificado
```
   - **Salida esperada (`expectedOutput`)**:
```text
FLAG{cookie_ok}
```
   - **Validación**: `mustContain: ["Set-Cookie", "fromhex("]`, `mustNotContain: ["FLAG{cookie_ok}"]`.
   - **Pista (`hint`)**: Divide por `";"` para quedarte con `"lab_flag=..."` y luego por `"="` para obtener el hex.

2. **`ctf-u1-l4-ex2` — Descubrir ruta protegida por método HTTP**
   - **Dificultad**: `Nivel 2/4 — Aplicación directa`
   - **Habilidad evaluada**: Consultar un despachador HTTP local probando métodos permitidos (`GET`, `POST`, `OPTIONS`) para identificar el comportamiento correcto.
   - **Enunciado**: Llama a `endpoint(method)` con los métodos de `["GET", "POST", "OPTIONS"]` e imprime `METODO -> STATUS` y el contenido de `Allow` o `FLAG` cuando el estado sea `200`.
   - **Código inicial (`initialCode`)**:
```python
def endpoint(method: str) -> dict:
    if method == "OPTIONS":
        return {"status": 200, "body": "Allow: POST"}
    if method == "POST":
        return {"status": 200, "body": "FLAG{metodo_post}"}
    return {"status": 405, "body": "Method Not Allowed"}

# Prueba GET, POST y OPTIONS e imprime el resultado esperado
```
   - **Salida esperada (`expectedOutput`)**:
```text
GET -> 405
POST -> 200 | FLAG{metodo_post}
OPTIONS -> 200 | Allow: POST
```
   - **Validación**: `mustContain: ["endpoint(", "for "]`, `mustNotContain: ["FLAG{metodo_post}"]`.
   - **Pista (`hint`)**: Si `r["status"] == 200`, imprime `f"{m} -> {r['status']} | {r['body']}"`; si no, `f"{m} -> {r['status']}"`.

3. **`ctf-u1-l4-ex3` — Normalizar cabeceras *case-insensitive***
   - **Dificultad**: `Nivel 3/4 — Variación, caso límite o depuración`
   - **Habilidad evaluada**: Corregir un filtro de cabeceras HTTP que fallaba cuando la cabecera llegaba en minúsculas o formato mixto.
   - **Enunciado**: La función `tiene_cabecera_debug(headers)` compara claves con sensibilidad exacta a mayúsculas y deja pasar `"x-debug-mode"`. Corrígela para que detecte cualquier variante (`X-Debug-Mode`, `x-debug-mode`, `X-DEBUG-MODE`).
   - **Código inicial (`initialCode`)**:
```python
def tiene_cabecera_debug(headers: dict[str, str]) -> bool:
    return "X-Debug-Mode" in headers

print(tiene_cabecera_debug({"X-Debug-Mode": "1"}))
print(tiene_cabecera_debug({"x-debug-mode": "1"}))
print(tiene_cabecera_debug({"Content-Type": "text/plain"}))
```
   - **Salida esperada (`expectedOutput`)**:
```text
True
True
False
```
   - **Validación**: `mustContain: [".lower()", "any("]`, `mustNotContain: []`.
   - **Pista (`hint`)**: Usa `any(k.lower() == "x-debug-mode" for k in headers)`.

4. **`ctf-u1-l4-ex4` — Parche dual H1+H6 en respuesta HTTP**
   - **Dificultad**: `Nivel 4/4 — Mini-integrador accesible`
   - **Habilidad evaluada**: Combinar lectura de metadatos filtrados en modo laboratorio con sanitización Blue Team antes de publicar.
   - **Enunciado**: Dada `respuesta_cruda`, primero decodifica `X-Debug-Flag` (Base64) para registrar la bandera hallada; luego implementa `publicar_seguro(resp)` eliminando cualquier cabecera que empiece por `X-Debug-` (sin importar mayúsculas) y muestra las claves resultantes ordenadas.
   - **Código inicial (`initialCode`)**:
```python
import base64

respuesta_cruda = {
    "status": 200,
    "headers": {
        "Content-Type": "application/json",
        "X-Debug-Flag": "RkxBR3todHRwX3BhcmNoZWFkb30=",
        "x-debug-trace": "linea 42",
        "X-Request-Id": "req-01",
    },
}

# 1) Decodifica X-Debug-Flag
# 2) Implementa publicar_seguro(resp) e imprime claves restantes ordenadas
```
   - **Salida esperada (`expectedOutput`)**:
```text
Hallazgo: FLAG{http_parcheado}
Cabeceras limpias: ['Content-Type', 'X-Request-Id']
```
   - **Validación**: `mustContain: ["b64decode(", ".lower().startswith(\"x-debug-\")", "sorted("]`, `mustNotContain: ["FLAG{http_parcheado}"]`.
   - **Pista (`hint`)**: Construye un nuevo diccionario filtrando `not k.lower().startswith("x-debug-")` y ordénalo con `sorted(limpias.keys())`.

---

#### Examen de la Unidad 1: Fundamentos, ética, terminal y reconocimiento

- **Código**: `EXAM-U1`
- **Título**: Examen de la Unidad 1: Fundamentos, ética, terminal y reconocimiento
- **Descripción**: Evalúa ética del hacking responsable, tríada CIA, reconocimiento en `workspace` con `pathlib`, decodificación multicapa (ASCII, Hex, Base64, URL) y análisis defensivo de cabeceras HTTP simuladas tras completar hasta `U1-L04`. Aprobar este examen otorga **120 XP** y desbloquea la Unidad 2.
- **xpReward**: `120`
- **passingScore**: `70`

**Parte 1 — Teoría (`ctf-u1-q1` a `ctf-u1-q6`)**

1. **`ctf-u1-q1`** *(Tema: Hacking ético y alcance)*
   - **Enunciado**: ¿Cuál de los siguientes requisitos distingue de forma obligatoria a una prueba de seguridad ética frente a una intrusión no autorizada?
   - **Opciones**:
     - `A`: Ejecutar herramientas automáticas sin avisar al propietario
     - `B`: Contar con autorización explícita, alcance delimitado y enfoque de remediación
     - `C`: Utilizar únicamente el navegador en modo incógnito
     - `D`: Publicar inmediatamente los datos encontrados en redes sociales
   - **Respuesta correcta**: `B`
   - **Explicación**: El hacking ético exige permiso formal, límites claros de evaluación (*scope*) y reporte responsable para corregir las debilidades.

2. **`ctf-u1-q2`** *(Tema: Tríada CIA)*
   - **Enunciado**: Si un error en un formulario permite que cualquier visitante altere el precio de un pedido almacenado en la base de datos, ¿qué pilar de la tríada CIA se ve comprometido principalmente?
   - **Opciones**:
     - `A`: Integridad
     - `B`: Disponibilidad
     - `C`: Portabilidad
     - `D`: Compresión
   - **Respuesta correcta**: `A`
   - **Explicación**: La integridad garantiza que los datos no sean modificados de manera no autorizada ni alterados indebidamente.

3. **`ctf-u1-q3`** *(Tema: Reconocimiento en `workspace`)*
   - **Enunciado**: En Python 3.11, ¿qué combinación asegura listar todos los archivos (incluidos `.ocultos` en subcarpetas) en orden determinista sin fallar al encontrar directorios?
   - **Opciones**:
     - `A`: `Path(".").glob("*")` sin filtrar
     - `B`: `os.listdir(".")` sin ordenar
     - `C`: `sorted(p for p in Path(".").rglob("*") if p.is_file())`
     - `D`: `Path(".").read_text()` directamente
   - **Respuesta correcta**: `C`
   - **Explicación**: `rglob("*")` recorre subdirectorios e incluye nombres que comienzan con `.`, `is_file()` descarta carpetas y `sorted(...)` garantiza orden reproducible.

4. **`ctf-u1-q4`** *(Tema: Codificaciones vs Cifrado)*
   - **Enunciado**: ¿Por qué Base64 no debe usarse nunca como mecanismo para proteger contraseñas o secretos?
   - **Opciones**:
     - `A`: Porque solo funciona con números enteros
     - `B`: Porque requiere conexión a internet para decodificarse
     - `C`: Porque corrompe todas las letras mayúsculas
     - `D`: Porque es una codificación reversible pública sin clave secreta
   - **Respuesta correcta**: `D`
   - **Explicación**: Base64 transforma bytes para transporte seguro en texto; cualquier persona puede revertirlo sin necesitar ninguna clave.

5. **`ctf-u1-q5`** *(Tema: Decodificación encadenada)*
   - **Enunciado**: Si un valor original fue codificado primero en Hexadecimal y luego en Base64, ¿en qué orden debe revertirse para recuperar el texto original?
   - **Opciones**:
     - `A`: Primero Base64 y después Hexadecimal
     - `B`: Primero Hexadecimal y después Base64
     - `C`: Únicamente con `urllib.parse.unquote`
     - `D`: Aplicando Base64 dos veces seguidas
   - **Respuesta correcta**: `A`
   - **Explicación**: Las capas de codificación se quitan en orden inverso al aplicado (LIFO): primero la capa exterior (Base64) y luego la interior (Hexadecimal).

6. **`ctf-u1-q6`** *(Tema: Análisis HTTP)*
   - **Enunciado**: Al implementar un filtro Blue Team que elimina cabeceras internas como `X-Debug-Info`, ¿por qué es necesario normalizar el nombre de la cabecera con `.lower()`?
   - **Opciones**:
     - `A`: Porque Python elimina los guiones automáticamente
     - `B`: Porque el protocolo HTTP trata los nombres de cabecera sin distinción entre mayúsculas y minúsculas
     - `C`: Porque `X-Debug-Info` solo existe en peticiones `DELETE`
     - `D`: Porque Base64 convierte todo a minúsculas
   - **Respuesta correcta**: `B`
   - **Explicación**: En HTTP los nombres de cabeceras son *case-insensitive*; validar con `.lower()` evita evadir filtros usando variantes como `x-debug-info`.

**Parte 2 — Práctica (`ctf-u1-p1` a `ctf-u1-p2`)**

1. **`ctf-u1-p1` — Reconocimiento en `workspace` y decodificación encadenada**
   - **Enunciado**: Crea el árbol `exam_u1_ws` con una subcarpeta `audit` y un archivo oculto `.trace` que contenga `"526b784252337476593356736447396664544639"`. Lee ese archivo ignorando cualquier otro archivo `.txt`, decodifica primero de Hexadecimal y luego de Base64 para obtener la bandera e imprímela junto a su ruta relativa POSIX.
   - **Código inicial (`initialCode`)**:
```python
import base64
from pathlib import Path

ws = Path("exam_u1_ws")
(ws / "audit").mkdir(parents=True, exist_ok=True)
(ws / "readme.txt").write_text("sin pistas", encoding="utf-8")
(ws / "audit" / ".trace").write_text("526b784252337476593356736447396664544639", encoding="utf-8")

# Localiza el archivo oculto, decodifica Hex -> Base64 e imprime ruta y bandera
```
   - **Salida esperada (`expectedOutput`)**:
```text
Archivo: audit/.trace
Bandera: FLAG{oculto_u1}
```
   - **Validación**: `mustContain: ["rglob(", "fromhex(", "b64decode("]`, `mustNotContain: ["FLAG{oculto_u1}"]`.
   - **Pista (`hint`)**: `bytes.fromhex(contenido).decode("ascii")` entrega la cadena Base64 lista para `base64.b64decode(...)`.

2. **`ctf-u1-p2` — Inspector HTTP H1 y limpieza de respuesta**
   - **Enunciado**: Simula una inspección sobre `resp_lab`: verifica que exista una cookie `session_clue=` en `Set-Cookie`, decodifica su valor URL+Base64 para mostrar la bandera capturada, y luego aplica una función `limpiar_respuesta(resp)` que elimine cabeceras `x-debug-*` y `server`, imprimiendo las claves restantes ordenadas.
   - **Código inicial (`initialCode`)**:
```python
import base64
from urllib.parse import unquote

resp_lab = {
    "status": 200,
    "headers": {
        "Content-Type": "text/html",
        "Server": "LabSim/1.0",
        "X-Debug-Hint": "interno",
        "Set-Cookie": "session_clue=RkxBR3todHRwX2V4YW1fdTF9; HttpOnly",
    },
}

# 1) Extrae session_clue, decodifica Base64 e imprime la bandera
# 2) Implementa limpiar_respuesta(resp_lab) e imprime las claves limpias ordenadas
```
   - **Salida esperada (`expectedOutput`)**:
```text
Bandera: FLAG{http_exam_u1}
Claves: ['Content-Type', 'Set-Cookie']
```
   - **Validación**: `mustContain: ["b64decode(", ".lower()", "sorted("]`, `mustNotContain: ["FLAG{http_exam_u1}"]`.
   - **Pista (`hint`)**: Usa `unquote(...)` si hubiera `%3D`, luego `b64decode`, y filtra claves donde `k.lower() != "server" and not k.lower().startswith("x-debug-")`.

---

### Unidad 2: Criptografía clásica, hashing y aleatoriedad (`criptografia-y-hashing`)

**Descripción de la unidad**: Explora por qué los cifrados clásicos y las funciones resumen débiles (`MD5`) fallan frente al análisis sistemático, cómo garantizar integridad con `HMAC-SHA256` y por qué la generación de tokens requiere `secrets` en lugar de `random`.

#### Lección U2-L01: Cifrados clásicos y análisis (César por fuerza bruta de 26 desplazamientos y XOR con clave repetida)

- **Código**: `U2-L01`
- **Título**: Cifrados clásicos y análisis (César por fuerza bruta de 26 desplazamientos y XOR con clave repetida)
- **Duración estimada**: `20 min`
- **xpReward**: `45`
- **Prerequisito**: `EXAM-U1`

**Objetivo pedagógico**: Comprender la debilidad estructural del cifrado por desplazamiento (espacio de claves reducido a 26 opciones) y aplicar la propiedad involutiva del operador XOR (`A ^ K ^ K == A`) sobre bytes en Python.

**Contexto práctico**: Aunque ningún sistema moderno usa César para proteger tráfico real, el análisis de espacios de claves pequeños y el enmascaramiento XOR siguen apareciendo en retos CTF, ofuscación de configuraciones y análisis de protocolos propietarios. El módulo **H3** y **H2** del Toolkit permiten inspeccionarlos offline.

**Teoría detallada**:
El **cifrado César** desplaza cada letra del alfabeto un número fijo `k` de posiciones módulo 26. Su vulnerabilidad radica en que el espacio de claves tiene apenas 26 valores posibles (`k = 0..25`), por lo que probar todos los desplazamientos toma microsegundos y revela el texto legible al instante cuando reconocemos el prefijo `FLAG{`.

Por su parte, el **cifrado XOR con clave repetida** combina cada byte del mensaje `m[i]` con un byte de la clave `k[i % len(k)]` usando el operador bit a bit `^`. Su propiedad matemática fundamental es que es **simétrico e involutivo**: aplicar la misma clave por segunda vez revierte exactamente el cifrado (`(m ^ k) ^ k == m`). Si la clave es de 1 byte (`0..255`), basta fuerza bruta sobre 256 valores; si es corta y repetida, el conocimiento de los primeros bytes conocidos (`"FLAG{"` = *known-plaintext*) permite deducir la clave directamente.

**Comparación y errores comunes**:
- Aplicar desplazamiento módulo 26 sobre caracteres no alfabéticos (`{`, `}`, `_`, dígitos) corrompe la estructura de `FLAG{...}`; deben conservarse intactos.
- En XOR sobre cadenas hexadecimales, olvidar convertir primero con `bytes.fromhex(...)` aplica XOR sobre los caracteres ASCII `'0'..'f'` en lugar de los bytes reales.
- Usar `XOR` con clave corta repetida sobre textos largos permite recuperar la clave mediante *known-plaintext attack*.

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Espacio reducido**: César prueba `k = 0, 1, 2...` hasta que aparece el patrón conocido `FLAG{`.
2. **Paso 2 — Operación XOR bit a bit**: Cada byte del mensaje se combina con `clave[i % len(clave)]`.
3. **Paso 3 — Ataque de texto claro conocido**: Conociendo que empieza por `b"FLAG{"`, hacer `cifrado[:5] ^ b"FLAG{"` revela los primeros 5 bytes de la clave.
4. **Paso 4 — Reversión exacta**: Volver a aplicar `^ clave` sobre todo el mensaje restaura el texto original sin pérdida.

**Ejemplos ejecutables (`RunnableExample`)**:

- **`ctf-u2-l1-ejemplo-1` — Fuerza bruta de 26 desplazamientos en cifrado César**:
  Prueba los 26 desplazamientos posibles sobre `MSHN{jlzhy_yvav_b2}` e imprime el desplazamiento correcto que inicia con `FLAG{`.
```python
def descifrar_cesar(texto: str, k: int) -> str:
    res = []
    for c in texto:
        if "A" <= c <= "Z":
            res.append(chr((ord(c) - 65 - k) % 26 + 65))
        elif "a" <= c <= "z":
            res.append(chr((ord(c) - 97 - k) % 26 + 97))
        else:
            res.append(c)
    return "".join(res)

cifrado = "MSHN{jlzhy_yvav_b2}"
for k in range(26):
    candidato = descifrar_cesar(cifrado, k)
    if candidato.startswith("FLAG{"):
        print(f"k={k} -> {candidato}")
```
  **`expectedOutput`**:
```text
k=7 -> FLAG{cesar_roto_u2}
```

- **`ctf-u2-l1-ejemplo-2` — Fuerza bruta XOR de 1 byte con detección de `FLAG{`**:
  Recorre las 256 claves posibles de un solo byte sobre un paquete hexadecimal hasta encontrar una cadena UTF-8 que inicie con `FLAG{`.
```python
cifrado_hex = "6c666b6d515245587548535e4f57"
datos = bytes.fromhex(cifrado_hex)

for clave in range(256):
    plano = bytes(b ^ clave for b in datos)
    if plano.startswith(b"FLAG{") and plano.endswith(b"}"):
        print(f"Clave=0x{clave:02x} -> {plano.decode('ascii')}")
```
  **`expectedOutput`**:
```text
Clave=0x2a -> FLAG{xor_byte}
```

**Ejercicios prácticos (`LessonWorkbench`)**:

1. **`ctf-u2-l1-ex1` — Descifrar César con desplazamiento conocido (`ROT13`)**
   - **Dificultad**: `Nivel 1/4 — Calentamiento guiado`
   - **Habilidad evaluada**: Implementar rotación alfabética de 13 posiciones conservando dígitos y símbolos intactos.
   - **Enunciado**: Descifra `"SYNT{ebg13_bx}"` aplicando desplazamiento César de `13` posiciones y muestra el resultado.
   - **Código inicial (`initialCode`)**:
```python
mensaje = "SYNT{ebg13_bx}"
# Implementa el descifrado César con k=13 preservando dígitos y llaves
```
   - **Salida esperada (`expectedOutput`)**:
```text
FLAG{rot13_ok}
```
   - **Validación**: `mustContain: ["ord(", "chr(", "% 26"]`, `mustNotContain: ["FLAG{rot13_ok}"]`.
   - **Pista (`hint`)**: Separa el caso `"A" <= c <= "Z"` (base 65) y `"a" <= c <= "z"` (base 97); cualquier otro carácter pasa sin cambios.

2. **`ctf-u2-l1-ex2` — Descifrado XOR con clave repetida conocida**
   - **Dificultad**: `Nivel 2/4 — Aplicación directa`
   - **Habilidad evaluada**: Combinar `bytes.fromhex()` con `i % len(clave)` para revertir un cifrado XOR de múltiples bytes.
   - **Enunciado**: Dado `cifrado_hex = "0d750a7e3041244b145a27583d5c36"` cifrado con clave ASCII `"K9"`, decodifica los bytes y aplica XOR repetido para imprimir la bandera.
   - **Código inicial (`initialCode`)**:
```python
cifrado_hex = "0d750a7e3041244b145a27583d5c36"
clave = b"K9"
# Decodifica hex y aplica XOR cíclico con clave
```
   - **Salida esperada (`expectedOutput`)**:
```text
FLAG{xor_clave}
```
   - **Validación**: `mustContain: ["fromhex(", "^ clave[", "% len("]`, `mustNotContain: ["FLAG{xor_clave}"]`.
   - **Pista (`hint`)**: Usa `bytes(b ^ clave[i % len(clave)] for i, b in enumerate(bytes.fromhex(cifrado_hex))).decode("ascii")`.

3. **`ctf-u2-l1-ex3` — Corregir bug de índice en descifrado César**
   - **Dificultad**: `Nivel 3/4 — Variación, caso límite o depuración`
   - **Habilidad evaluada**: Identificar errores al mezclar índices de letras minúsculas y mayúsculas o no envolver con módulo 26.
   - **Enunciado**: La función `cesar_descifrar` rompe las letras minúsculas al usar la base `65` (`'A'`) para todo el texto. Corrígela para probar qué desplazamiento recupera la bandera en `"OUJP{vjd_p1}"`.
   - **Código inicial (`initialCode`)**:
```python
def cesar_descifrar(texto: str, k: int) -> str:
    salida = []
    for c in texto:
        if c.isalpha():
            salida.append(chr((ord(c) - 65 - k) % 26 + 65))
        else:
            salida.append(c)
    return "".join(salida)

for k in range(26):
    cand = cesar_descifrar("OUJP{vjd_p1}", k)
    if cand.startswith("FLAG{"):
        print(cand)
```
   - **Salida esperada (`expectedOutput`)**:
```text
FLAG{mau_g1}
```
   - **Validación**: `mustContain: ["97", "65", "% 26"]`, `mustNotContain: ["FLAG{mau_g1}"]`.
   - **Pista (`hint`)**: Distingue `c.isupper()` (base `65`) de `c.islower()` (base `97`).

4. **`ctf-u2-l1-ex4` — Recuperar clave XOR de 3 bytes mediante *known-plaintext***
   - **Dificultad**: `Nivel 4/4 — Mini-integrador accesible`
   - **Habilidad evaluada**: Deducir una clave XOR corta aprovechando el prefijo conocido `b"FLAG{"` y descifrar el mensaje completo.
   - **Enunciado**: Sabes que el mensaje original comienza con `b"FLAG{"` y se cifró con una clave de **3 bytes** repetida generando `cif_hex = "0d09180c3e212437062630353f2c24"`. Deduce los 3 bytes de la clave haciendo XOR entre los 3 primeros bytes del cifrado y `b"FLA"`, imprime la clave hallada y luego descifra todo el mensaje.
   - **Código inicial (`initialCode`)**:
```python
cif_hex = "0d09180c3e212437062630353f2c24"
datos = bytes.fromhex(cif_hex)
prefijo = b"FLA"
# Deduce la clave de 3 bytes, imprímela y descifra todo el mensaje
```
   - **Salida esperada (`expectedOutput`)**:
```text
Clave: KEY
Mensaje: FLAG{xor_multi}
```
   - **Validación**: `mustContain: ["fromhex(", "enumerate(", "% 3"]`, `mustNotContain: ["FLAG{xor_multi}"]`.
   - **Pista (`hint`)**: `clave = bytes(datos[i] ^ prefijo[i] for i in range(3))`; luego aplica `datos[i] ^ clave[i % 3]`.

---

#### Lección U2-L02: Hashing (`MD5` roto vs `SHA-256` con *salt*) y auditoría de diccionario controlada sobre lista reducida de laboratorio

- **Código**: `U2-L02`
- **Título**: Hashing (`MD5` roto vs `SHA-256` con *salt*) y auditoría de diccionario controlada sobre lista reducida de laboratorio
- **Duración estimada**: `20 min`
- **xpReward**: `50`
- **Prerequisito**: `U2-L01`

**Objetivo pedagógico**: Diferenciar funciones resumen unidireccionales de un cifrado reversible, demostrar por qué `MD5` sin *salt* falla frente a diccionarios y tablas arcoíris, y aplicar *salt* único por usuario con `SHA-256` (y `hashlib.pbkdf2_hmac`) como mitigación defensiva.

**Contexto práctico**: En el analizador **H3** del Toolkit, auditar credenciales heredadas implica verificar si la base usa hashes obsoletos (`MD5`) sin *salt*. Reproducir un diccionario acotado de laboratorio (≤ 15 palabras) demuestra el riesgo sin usar listas externas ni herramientas agresivas.

**Teoría detallada**:
Una **función hash criptográfica** transforma una entrada de longitud arbitraria en una huella fija (por ejemplo, 32 dígitos hexadecimales para `MD5` y 64 para `SHA-256`). Es determinista y unidireccional: no existe una función "descifrar" para un hash.

Sin embargo, el almacenamiento inseguro de contraseñas comete dos errores graves:
1. **Usar algoritmos rotos y demasiado rápidos como `MD5` o `SHA-1`**: hoy existen colisiones conocidas y se pueden calcular miles de millones de hashes por segundo.
2. **Omitir el *salt* (sal aleatoria por usuario)**: si dos cuentas usan `"clave123"`, producen exactamente el mismo hash sin *salt*, facilitando ataques con tablas precalculadas.

La mitigación profesional consiste en generar un **salt aleatorio único** por usuario (`secrets.token_hex(16)`) y combinarlo con un algoritmo resistente o derivación lenta con coste de iteraciones como `hashlib.pbkdf2_hmac("sha256", password, salt, 100_000)`.

**Comparación y errores comunes**:
- Llamar a `hashlib.sha256("texto")` sin `.encode("utf-8")` lanza `TypeError: Strings must be encoded before hashing`.
- Usar el mismo *salt* fijo global (*pepper* único sin *salt* por fila) sigue revelando qué usuarios comparten la misma contraseña.
- Verificar contraseñas comparando hashes en claro sin `hmac.compare_digest` puede filtrar pistas de tiempo (tratado en `U2-L03`).

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Hash sin *salt***: `"clave123"` -> `MD5` siempre produce `eb52fc9a4b3a81a2000a9e774d5aa515`.
2. **Paso 2 — Auditoría H3**: El diccionario de laboratorio prueba 6 palabras comunes y detecta coincidencia inmediata.
3. **Paso 3 — Sal única por cuenta**: Se genera `salt = "s4lt_u2"` y se concatena antes de calcular `SHA-256`.
4. **Paso 4 — Derivación lenta**: `pbkdf2_hmac` repite 100 000 rondas, encareciendo masivamente cualquier fuerza bruta.

**Ejemplos ejecutables (`RunnableExample`)**:

- **`ctf-u2-l2-ejemplo-1` — Auditoría controlada de diccionario sobre `MD5` sin *salt***:
  Simula la recuperación de una clave débil de laboratorio probando un diccionario reducido de 5 candidatos contra un hash `MD5`.
```python
import hashlib

objetivo_md5 = "6e3f560530f160dc58dcd01aabb2e9c2"
diccionario = ["123456", "admin2026", "laboratorio", "qwerty", "delta"]

for palabra in diccionario:
    digest = hashlib.md5(palabra.encode("utf-8")).hexdigest()
    if digest == objetivo_md5:
        print(f"Coincidencia MD5: {palabra}")
        break
```
  **`expectedOutput`**:
```text
Coincidencia MD5: laboratorio
```

- **`ctf-u2-l2-ejemplo-2` — Efecto del *salt* único con `SHA-256` y `pbkdf2_hmac`**:
  Demuestra que una misma contraseña con dos *salts* distintos produce huellas completamente diferentes.
```python
import hashlib

pwd = b"segura99"
h_salt1 = hashlib.sha256(b"s4lt_u2:" + pwd).hexdigest()
h_salt2 = hashlib.sha256(b"otro_salt:" + pwd).hexdigest()
kdf = hashlib.pbkdf2_hmac("sha256", pwd, b"s4lt_u2", 10_000).hex()

print("Igual con distinto salt:", h_salt1 == h_salt2)
print("Salt1 SHA256:", h_salt1[:16])
print("PBKDF2 prefix:", kdf[:16])
```
  **`expectedOutput`**:
```text
Igual con distinto salt: False
Salt1 SHA256: 8683da432ec42ab8
PBKDF2 prefix: f0e1115d0f41f00d
```

**Ejercicios prácticos (`LessonWorkbench`)**:

1. **`ctf-u2-l2-ex1` — Calcular huella `SHA-256` y validar coincidencia**
   - **Dificultad**: `Nivel 1/4 — Calentamiento guiado`
   - **Habilidad evaluada**: Codificar una cadena a bytes UTF-8, obtener su `SHA-256` hexadecimal y compararlo con un objetivo.
   - **Enunciado**: Calcula el hash `SHA-256` de `"ctf2026"` e imprime los primeros 16 caracteres seguidos de `True` si coincide con `esperado`.
   - **Código inicial (`initialCode`)**:
```python
import hashlib

esperado = "249b43985f89a2055f9cd29cad7d293df8e767bb1fc1b5aec8de6873fadf1f6e"
clave = "ctf2026"
# Calcula sha256, imprime primeros 16 hex y si coincide con esperado
```
   - **Salida esperada (`expectedOutput`)**:
```text
249b43985f89a205 True
```
   - **Validación**: `mustContain: ["hashlib.sha256", ".encode(", ".hexdigest()"]`, `mustNotContain: []`.
   - **Pista (`hint`)**: `h = hashlib.sha256(clave.encode("utf-8")).hexdigest()` y luego `print(h[:16], h == esperado)`.

2. **`ctf-u2-l2-ex2` — Identificar usuarios con contraseña repetida por falta de *salt***
   - **Dificultad**: `Nivel 2/4 — Aplicación directa`
   - **Habilidad evaluada**: Detectar en un volcado simulado qué cuentas comparten contraseña al observar hashes `MD5` idénticos y auditar su valor contra una lista de laboratorio.
   - **Enunciado**: Dado el diccionario `cuentas` y `lista_lab`, encuentra qué par de usuarios comparte hash `MD5` y qué palabra de `lista_lab` corresponde a ese hash.
   - **Código inicial (`initialCode`)**:
```python
import hashlib

cuentas = {
    "ana": "eb52fc9a4b3a81a2000a9e774d5aa515",
    "luis": "08a76a2ec5240c9e3786d7f2ee7d78ec",
    "marta": "eb52fc9a4b3a81a2000a9e774d5aa515",
}
lista_lab = ["clave123", "invitado", "admin2026"]
# Imprime los usuarios duplicados ordenados y su contraseña de laboratorio
```
   - **Salida esperada (`expectedOutput`)**:
```text
Duplicados: ['ana', 'marta']
Clave expuesta: clave123
```
   - **Validación**: `mustContain: ["hashlib.md5", "sorted("]`, `mustNotContain: []`.
   - **Pista (`hint`)**: Agrupa usuarios por hash en un diccionario auxiliar; cuando un hash tenga `len(usuarios) > 1`, busca qué entrada de `lista_lab` genera ese `md5`.

3. **`ctf-u2-l2-ex3` — Corregir verificación con *salt* en login simulado**
   - **Dificultad**: `Nivel 3/4 — Variación, caso límite o depuración`
   - **Habilidad evaluada**: Reparar una función de verificación que olvida anteponer el *salt* almacenado antes de calcular `SHA-256`.
   - **Enunciado**: `verificar_usuario` ignora el campo `salt` de `registro` y rechaza credenciales válidas. Corrígela usando el formato `f"{salt}:{password}"` antes de aplicar `SHA-256`.
   - **Código inicial (`initialCode`)**:
```python
import hashlib

registro = {
    "salt": "s4lt_u2",
    "hash": "8683da432ec42ab86c868b2336c6b84d11f79d809187d67b4e882d5b7263e444",
}

def verificar_usuario(password: str, reg: dict) -> bool:
    calculado = hashlib.sha256(password.encode("utf-8")).hexdigest()
    return calculado == reg["hash"]

print("segura99:", verificar_usuario("segura99", registro))
print("otra:", verificar_usuario("otra", registro))
```
   - **Salida esperada (`expectedOutput`)**:
```text
segura99: True
otra: False
```
   - **Validación**: `mustContain: ["reg[\"salt\"]", "hashlib.sha256"]`, `mustNotContain: []`.
   - **Pista (`hint`)**: Combina `f"{reg['salt']}:{password}".encode("utf-8")` antes de llamar a `hashlib.sha256(...)`.

4. **`ctf-u2-l2-ex4` — Auditoría H3 + migración a `pbkdf2_hmac`**
   - **Dificultad**: `Nivel 4/4 — Mini-integrador accesible`
   - **Habilidad evaluada**: Encontrar la clave de una cuenta `MD5` débil en laboratorio para formar la bandera y migrarla a `PBKDF2-HMAC-SHA256` con *salt*.
   - **Enunciado**: Descubre qué palabra de `candidatos` produce `hash_legado = "67c3edd63463fdad0a5b399f4fec9077"` (`MD5`), imprime `FLAG{<palabra>}` y luego genera su nuevo registro seguro con `hashlib.pbkdf2_hmac("sha256", palabra.encode(), b"salt_migrado", 50_000)` imprimiendo los primeros 16 caracteres hex.
   - **Código inicial (`initialCode`)**:
```python
import hashlib

hash_legado = "67c3edd63463fdad0a5b399f4fec9077"
candidatos = ["alfa11", "bravo22", "delta99", "gamma00"]
# 1) Encuentra la palabra y muestra FLAG{<palabra>}
# 2) Migra usando pbkdf2_hmac("sha256", ..., b"salt_migrado", 50_000)
```
   - **Salida esperada (`expectedOutput`)**:
```text
FLAG{delta99}
Migrado: f651450479b2c64b
```
   - **Validación**: `mustContain: ["hashlib.md5", "pbkdf2_hmac("]`, `mustNotContain: ["FLAG{delta99}"]`.
   - **Pista (`hint`)**: Al hallar `p` cuyo `md5` iguala `hash_legado`, calcula `hashlib.pbkdf2_hmac("sha256", p.encode("utf-8"), b"salt_migrado", 50_000).hex()[:16]`.

---

#### Lección U2-L03: Autenticidad e integridad con HMAC-SHA256 (`hmac.compare_digest` y protección contra manipulación de mensajes)

- **Código**: `U2-L03`
- **Título**: Autenticidad e integridad con HMAC-SHA256 (`hmac.compare_digest` y protección contra manipulación de mensajes)
- **Duración estimada**: `20 min`
- **xpReward**: `55`
- **Prerequisito**: `U2-L02`

**Objetivo pedagógico**: Comprender cómo `HMAC-SHA256` garantiza autenticidad e integridad combinando una clave secreta con el mensaje, y por qué la comparación de firmas debe hacerse en tiempo constante con `hmac.compare_digest`.

**Contexto práctico**: Un hash simple `SHA-256(mensaje)` no impide que un atacante modifique el mensaje y recalcule el hash. En tokens de descarga, webhooks o parámetros firmados del simulador **H3**, el servidor requiere una firma con clave secreta (`HMAC`) y comparación resistente a ataques de temporización.

**Teoría detallada**:
Un **HMAC** (*Hash-based Message Authentication Code*) mezcla la clave secreta y el mensaje mediante dos pasadas estructuradas (`ipad` y `opad`) sobre una función hash como `SHA-256`. Sin conocer la clave secreta, nadie puede forjar una firma válida para un mensaje alterado, ni siquiera extendiendo su longitud.

En Python se calcula con `hmac.new(clave_bytes, mensaje_bytes, hashlib.sha256).hexdigest()`. Al validar una firma entrante en el servidor, nunca debe usarse `firma_recibida == firma_esperada`: el operador `==` se detiene en el primer byte diferente, lo que en escenarios sensibles podría filtrar información mediante micro-variaciones de tiempo (*timing side-channel*). Para evitarlo, la biblioteca estándar provee `hmac.compare_digest(a, b)`, que recorre la longitud completa en tiempo constante.

**Comparación y errores comunes**:
- Concatenar `SHA256(clave + mensaje)` en lugar de `hmac.new(...)` es vulnerable en ciertos diseños a ataques de extensión de longitud (*length extension*).
- Usar `==` para verificar firmas o tokens HMAC en lugar de `hmac.compare_digest()` abre la puerta a filtraciones de temporización.
- Pasar `str` en lugar de `bytes` a `hmac.new()` o mezclar tipos (`str` vs `bytes`) en `hmac.compare_digest()` produce `TypeError`.

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Emisión**: El servidor genera `firma = hmac.new(clave, b"rol=lector", hashlib.sha256).hexdigest()`.
2. **Paso 2 — Alteración en tránsito**: Un usuario cambia `"rol=lector"` a `"rol=admin"` conservando la firma original.
3. **Paso 3 — Recálculo en servidor**: El servidor calcula la firma esperada para el nuevo mensaje `"rol=admin"`.
4. **Paso 4 — Comparación constante**: `hmac.compare_digest(recibida, esperada)` devuelve `False` en tiempo constante y bloquea la petición.

**Ejemplos ejecutables (`RunnableExample`)**:

- **`ctf-u2-l3-ejemplo-1` — Firma y verificación contra manipulación de parámetros**:
  Firma un mensaje y demuestra que cambiar un solo carácter invalida la verificación con `hmac.compare_digest`.
```python
import hashlib
import hmac

clave = b"clave_lab_u2"
mensaje = b"usuario=ana&rol=lector"
firma = hmac.new(clave, mensaje, hashlib.sha256).hexdigest()

verif_ok = hmac.compare_digest(
    firma, hmac.new(clave, b"usuario=ana&rol=lector", hashlib.sha256).hexdigest()
)
verif_alterada = hmac.compare_digest(
    firma, hmac.new(clave, b"usuario=ana&rol=admin", hashlib.sha256).hexdigest()
)

print("Firma:", firma[:16])
print("Original:", verif_ok)
print("Alterado:", verif_alterada)
```
  **`expectedOutput`**:
```text
Firma: 6c3f367b7c365e6d
Original: True
Alterado: False
```

- **`ctf-u2-l3-ejemplo-2` — Vulnerabilidad de `SHA256(clave + msg)` vs `HMAC`**:
  Muestra que la verificación con firma distinta falla y cómo encapsular un verificador seguro que valida tipos y longitudes antes de comparar.
```python
import hashlib
import hmac

def verificar_hmac_seguro(clave: bytes, msg: bytes, firma_hex: str) -> bool:
    if not isinstance(firma_hex, str) or len(firma_hex) != 64:
        return False
    esperada = hmac.new(clave, msg, hashlib.sha256).hexdigest()
    return hmac.compare_digest(esperada, firma_hex.lower())

clave = b"sec_u2"
firma_valida = hmac.new(clave, b"id=10", hashlib.sha256).hexdigest()
print("Valida:", verificar_hmac_seguro(clave, b"id=10", firma_valida))
print("Corta:", verificar_hmac_seguro(clave, b"id=10", "abcd"))
```
  **`expectedOutput`**:
```text
Valida: True
Corta: False
```

**Ejercicios prácticos (`LessonWorkbench`)**:

1. **`ctf-u2-l3-ex1` — Generar firma HMAC-SHA256 de un pedido**
   - **Dificultad**: `Nivel 1/4 — Calentamiento guiado`
   - **Habilidad evaluada**: Invocar `hmac.new(..., hashlib.sha256)` con clave y mensaje en bytes.
   - **Enunciado**: Calcula la firma `HMAC-SHA256` del mensaje `b"pedido=105&estado=ok"` usando `clave = b"llave_hmac"` e imprime los primeros 16 caracteres hexadecimales.
   - **Código inicial (`initialCode`)**:
```python
import hashlib
import hmac

clave = b"llave_hmac"
mensaje = b"pedido=105&estado=ok"
# Calcula HMAC-SHA256 e imprime los primeros 16 caracteres hex
```
   - **Salida esperada (`expectedOutput`)**:
```text
f4da3279cf9be077
```
   - **Validación**: `mustContain: ["hmac.new(", "hashlib.sha256", ".hexdigest()"]`, `mustNotContain: ["f4da3279cf9be077"]`.
   - **Pista (`hint`)**: `hmac.new(clave, mensaje, hashlib.sha256).hexdigest()[:16]`.

2. **`ctf-u2-l3-ex2` — Detectar mensaje manipulado en lote de peticiones**
   - **Dificultad**: `Nivel 2/4 — Aplicación directa`
   - **Habilidad evaluada**: Validar varios pares `(mensaje, firma)` usando `hmac.compare_digest` y separar los auténticos de los manipulados.
   - **Enunciado**: Verifica cada tupla de `lote` contra `clave = b"llave_u2"` e imprime `"OK: <mensaje>"` o `"ALTERADO: <mensaje>"`.
   - **Código inicial (`initialCode`)**:
```python
import hashlib
import hmac

clave = b"llave_u2"
lote = [
    ("rol=invitado", "fad2d3bf344b0a258427ce9bc1f1a2428281947e48c7c5408cf63bc8fd4fc4cd"),
    ("rol=admin", "fad2d3bf344b0a258427ce9bc1f1a2428281947e48c7c5408cf63bc8fd4fc4cd"),
]
# Valida cada par usando hmac.compare_digest
```
   - **Salida esperada (`expectedOutput`)**:
```text
OK: rol=invitado
ALTERADO: rol=admin
```
   - **Validación**: `mustContain: ["hmac.compare_digest(", "hmac.new("]`, `mustNotContain: []`.
   - **Pista (`hint`)**: Recalcula `esperada = hmac.new(clave, msg.encode("utf-8"), hashlib.sha256).hexdigest()` y compárala con `hmac.compare_digest(esperada, firma)`.

3. **`ctf-u2-l3-ex3` — Endurecer verificador que usa `==` y omite mayúsculas**
   - **Dificultad**: `Nivel 3/4 — Variación, caso límite o depuración`
   - **Habilidad evaluada**: Reemplazar `==` por `hmac.compare_digest` y normalizar a minúsculas sin lanzar excepciones ante cadenas no válidas.
   - **Enunciado**: Corrige `validar_webhook(payload, firma)` para que use `hmac.compare_digest`, acepte hex en mayúsculas o minúsculas y no falle si `firma` es `None`.
   - **Código inicial (`initialCode`)**:
```python
import hashlib
import hmac

CLAVE = b"wh_lab_2026"

def validar_webhook(payload: str, firma: str | None) -> bool:
    esperada = hmac.new(CLAVE, payload.encode("utf-8"), hashlib.sha256).hexdigest()
    return firma == esperada

f_mayus = hmac.new(CLAVE, b"evento=pago", hashlib.sha256).hexdigest().upper()
print(validar_webhook("evento=pago", f_mayus))
print(validar_webhook("evento=pago", None))
```
   - **Salida esperada (`expectedOutput`)**:
```text
True
False
```
   - **Validación**: `mustContain: ["hmac.compare_digest(", ".lower()"]`, `mustNotContain: ["firma == esperada"]`.
   - **Pista (`hint`)**: Si `not isinstance(firma, str): return False`, luego devuelve `hmac.compare_digest(esperada, firma.lower())`.

4. **`ctf-u2-l3-ex4` — Auditoría de clave débil HMAC y rotación defensiva**
   - **Dificultad**: `Nivel 4/4 — Mini-integrador accesible`
   - **Habilidad evaluada**: Comprobar por diccionario acotado que una firma HMAC usó una clave débil de laboratorio y emitir una nueva firma robusta.
   - **Enunciado**: Encuentra qué clave de `claves_lab` generó la firma `prefijo_objetivo = "3f0b35aea9476fe9"` para `b"FLAG{hmac_integro}"`, imprime `Clave debil: <clave>` y luego calcula la firma con `b"clave_robusta_256_bits_u2"` mostrando sus primeros 16 hex.
   - **Código inicial (`initialCode`)**:
```python
import hashlib
import hmac

mensaje = b"FLAG{hmac_integro}"
prefijo_objetivo = "3f0b35aea9476fe9"
claves_lab = [b"1234", b"k_u2", b"test"]
# 1) Identifica la clave débil cuyo HMAC inicia con prefijo_objetivo
# 2) Firma el mismo mensaje con b"clave_robusta_256_bits_u2"
```
   - **Salida esperada (`expectedOutput`)**:
```text
Clave debil: k_u2
Nueva firma: b5133bac4a29c347
```
   - **Validación**: `mustContain: ["hmac.new(", "hmac.compare_digest("]`, `mustNotContain: []`.
   - **Pista (`hint`)**: Usa `hmac.compare_digest(hmac.new(k, mensaje, hashlib.sha256).hexdigest()[:16], prefijo_objetivo)` para comprobar cada clave candidata.

---

#### Lección U2-L04: Aleatoriedad predecible vs criptográficamente segura (`random.seed` predecible frente a `secrets.token_hex`)

- **Código**: `U2-L04`
- **Título**: Aleatoriedad predecible vs criptográficamente segura (`random.seed` predecible frente a `secrets.token_hex`)
- **Duración estimada**: `20 min`
- **xpReward**: `55`
- **Prerequisito**: `U2-L03`

**Objetivo pedagógico**: Demostrar por qué el generador pseudoaleatorio estándar (`random`) es predecible cuando se conoce o deduce su semilla, y reemplazarlo por `secrets` (`token_hex`, `token_urlsafe`, `randbelow`) en tokens de sesión, recuperaciones y códigos OTP.

**Contexto práctico**: Muchos fallos reales de autenticación nacen al generar códigos de recuperación de contraseña con `random.randint()` o `random.seed(timestamp)`. Si la secuencia es determinista, otro participante en el laboratorio puede predecir el siguiente token.

**Teoría detallada**:
El módulo `random` de Python implementa el algoritmo **Mersenne Twister**, diseñado para simulaciones estadísticas y juegos, **nunca para seguridad**. Si alguien conoce la semilla inicial (por ejemplo, una hora UNIX aproximada o un entero pequeño) o observa suficientes salidas consecutivas, puede reconstruir el estado interno y predecir los valores futuros exactamente.

Para tokens de sesión, claves API, *salts* y enlaces de restablecimiento de contraseña, Python incluye desde la versión 3.6 el módulo **`secrets`**, respaldado por la fuente de entropía criptográfica del sistema operativo (`os.urandom()`):
- `secrets.token_hex(32)`: genera 32 bytes aleatorios (64 caracteres hexadecimales, 256 bits de entropía).
- `secrets.token_urlsafe(32)`: cadena segura para URLs y cookies.
- `secrets.choice(alfabeto)` y `secrets.randbelow(n)`: selección uniforme segura.

**Comparación y errores comunes**:
- Usar `random.seed(int(time.time()))` permite adivinar el token probando los segundos cercanos al momento del registro.
- Un token corto como `secrets.token_hex(2)` (4 hex = 16 bits = 65 536 combinaciones) sigue siendo vulnerable por baja entropía aunque use `secrets`; para tokens de sesión se recomiendan al menos 16–32 bytes (`128–256` bits).
- Nunca mezcles `random` para seguridad ni imprimas tokens reales en bitácoras de diagnóstico.

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Semilla compartida**: `random.seed(99)` fija exactamente la secuencia interna del Mersenne Twister.
2. **Paso 2 — Predicción**: Un analista que prueba `seed = 99` reproduce idénticamente el código OTP generado por el servidor.
3. **Paso 3 — Entropía del sistema**: Se sustituye `random` por `secrets.token_hex(16)`.
4. **Paso 4 — Inviolabilidad práctica**: Aunque se conozca el instante exacto de creación, dos llamadas sucesivas a `secrets` son independientes e impredecibles.

**Ejemplos ejecutables (`RunnableExample`)**:

- **`ctf-u2-l4-ejemplo-1` — Reproducción de secuencia predecible con `random.seed`**:
  Demuestra que fijar una semilla conocida permite predecir exactamente el siguiente código generado por `random`.
```python
import random

# Servidor simulado usando semilla predecible
random.seed(99)
otp_servidor = random.randint(1000, 9999)
siguiente_servidor = random.randint(1000, 9999)

# Analista prueba semillas pequeñas en laboratorio
for semilla in range(95, 105):
    random.seed(semilla)
    if random.randint(1000, 9999) == otp_servidor:
        prediccion = random.randint(1000, 9999)
        print(f"Semilla hallada: {semilla}")
        print(f"Prediccion exacta: {prediccion == siguiente_servidor}")
        break
```
  **`expectedOutput`**:
```text
Semilla hallada: 99
Prediccion exacta: True
```

- **`ctf-u2-l4-ejemplo-2` — Generador seguro con `secrets` y verificación de entropía mínima**:
  Genera un token criptográfico con `secrets.token_hex(16)` y comprueba sus propiedades deterministas (longitud, formato hex y unicidad).
```python
import secrets

def crear_token_sesion(n_bytes: int = 16) -> str:
    if n_bytes < 16:
        raise ValueError("Se requieren al menos 16 bytes (128 bits)")
    return secrets.token_hex(n_bytes)

t1 = crear_token_sesion(16)
t2 = crear_token_sesion(16)
print("Longitud hex:", len(t1))
print("Solo hex:", all(c in "0123456789abcdef" for c in t1))
print("Distintos:", t1 != t2)
```
  **`expectedOutput`**:
```text
Longitud hex: 32
Solo hex: True
Distintos: True
```

**Ejercicios prácticos (`LessonWorkbench`)**:

1. **`ctf-u2-l4-ex1` — Verificar determinismo de `random.seed(42)`**
   - **Dificultad**: `Nivel 1/4 — Calentamiento guiado`
   - **Habilidad evaluada**: Observar cómo `random.seed(42)` produce siempre la misma secuencia de números.
   - **Enunciado**: Inicializa `random.seed(42)` y genera una lista de 3 enteros con `random.randint(100, 999)`. Repite `random.seed(42)` en una segunda lista e imprime ambas y si son iguales.
   - **Código inicial (`initialCode`)**:
```python
import random

# Genera lista_a y lista_b fijando seed(42) antes de cada una
```
   - **Salida esperada (`expectedOutput`)**:
```text
[754, 214, 125]
Iguales: True
```
   - **Validación**: `mustContain: ["random.seed(42)", "randint(100, 999)"]`, `mustNotContain: []`.
   - **Pista (`hint`)**: Llama a `random.seed(42)` antes de construir `lista_a` y de nuevo antes de `lista_b`.

2. **`ctf-u2-l4-ex2` — Descubrir semilla de un token de laboratorio**
   - **Dificultad**: `Nivel 2/4 — Aplicación directa`
   - **Habilidad evaluada**: Buscar una semilla entera en rango acotado `[1000..1020]` que reproduzca un código observado y predecir el siguiente valor.
   - **Enunciado**: Un servicio ficticio sembró `random.seed(s)` con un entero entre `1000` y `1020` y emitió el primer código `446` (mediante `random.randint(100, 999)`). Encuentra la semilla `s` y predice el segundo código para formar `FLAG{seed_<s_y_segundo>}`.
   - **Código inicial (`initialCode`)**:
```python
import random

observado = 446
# Busca s en range(1000, 1021) tal que randint(100, 999) == observado
```
   - **Salida esperada (`expectedOutput`)**:
```text
FLAG{seed_1012_262}
```
   - **Validación**: `mustContain: ["range(1000, 1021)", "random.seed("]`, `mustNotContain: ["FLAG{seed_1012_262}"]`.
   - **Pista (`hint`)**: Cuando el primer `random.randint(100, 999)` coincida con `observado`, llama una segunda vez a `random.randint(100, 999)` para obtener el siguiente número.

3. **`ctf-u2-l4-ex3` — Migrar generador de OTP de `random` a `secrets`**
   - **Dificultad**: `Nivel 3/4 — Variación, caso límite o depuración`
   - **Habilidad evaluada**: Sustituir `random.choice` por `secrets.choice` y validar longitud mínima segura sin usar `random`.
   - **Enunciado**: La función `generar_codigo(longitud)` usa `random.choice` y permite códigos de 2 dígitos. Reemplaza `random` por `secrets`, exige `longitud >= 8` (lanzando `ValueError` si es menor) y prueba con `longitud=4` y `longitud=12`.
   - **Código inicial (`initialCode`)**:
```python
import random

def generar_codigo(longitud: int) -> str:
    alfabeto = "ABCDEF0123456789"
    return "".join(random.choice(alfabeto) for _ in range(longitud))

# Migra a secrets, exige longitud >= 8 e imprime el error para 4 y la longitud para 12
```
   - **Salida esperada (`expectedOutput`)**:
```text
Error: Longitud minima 8
Longitud valida: 12
```
   - **Validación**: `mustContain: ["import secrets", "secrets.choice(", "raise ValueError("]`, `mustNotContain: ["import random", "random.choice"]`.
   - **Pista (`hint`)**: Captura `ValueError` al llamar `generar_codigo(4)` para imprimir `"Error: Longitud minima 8"` y luego imprime `len(generar_codigo(12))`.

4. **`ctf-u2-l4-ex4` — Cadena dual H3+H6: Predecir semilla y emitir token `secrets`**
   - **Dificultad**: `Nivel 4/4 — Mini-integrador accesible`
   - **Habilidad evaluada**: Demostrar la debilidad de `random.seed(77)` obteniendo el par generado y reemplazar el generador por `secrets.token_urlsafe(24)`.
   - **Enunciado**: Primero reproduce la secuencia de `random.seed(77)` para dos llamadas `randint(1000, 9999)` confirmando `[5140, 6339]`; después define `nuevo_token_seguro()` usando `secrets.token_urlsafe(24)` y comprueba que tenga longitud `>= 32` y dos llamadas distintas.
   - **Código inicial (`initialCode`)**:
```python
import random
import secrets

# 1) Reproduce random.seed(77) con dos randint(1000, 9999)
# 2) Implementa nuevo_token_seguro() usando secrets.token_urlsafe(24)
```
   - **Salida esperada (`expectedOutput`)**:
```text
Predecible: [5140, 6339]
Seguro len>=32: True
Unicos: True
```
   - **Validación**: `mustContain: ["secrets.token_urlsafe(24)", "random.seed(77)"]`, `mustNotContain: []`.
   - **Pista (`hint`)**: Genera `t1 = nuevo_token_seguro()` y `t2 = nuevo_token_seguro()`, e imprime `len(t1) >= 32` y `t1 != t2`.

---

#### Examen de la Unidad 2: Criptografía clásica, hashing y aleatoriedad

- **Código**: `EXAM-U2`
- **Título**: Examen de la Unidad 2: Criptografía clásica, hashing y aleatoriedad
- **Descripción**: Evalúa análisis de cifrados César y XOR, diferencias entre `MD5`, `SHA-256` con *salt* y `pbkdf2_hmac`, autenticación de mensajes con `HMAC-SHA256` (`hmac.compare_digest`) y generación criptográfica de aleatoriedad con `secrets` tras completar hasta `U2-L04`. Aprobar este examen otorga **150 XP** y desbloquea la Unidad 3.
- **xpReward**: `150`
- **passingScore**: `70`

**Parte 1 — Teoría (`ctf-u2-q1` a `ctf-u2-q6`)**

1. **`ctf-u2-q1`** *(Tema: Cifrado XOR)*
   - **Enunciado**: Si un mensaje que comienza con `b"FLAG{"` se cifra con una clave XOR repetida de 4 bytes, ¿cómo puede un analista recuperar los 4 bytes de la clave?
   - **Opciones**:
     - `A`: Aplicando Base64 sobre los primeros 4 bytes
     - `B`: Calculando `MD5` de los últimos 4 bytes
     - `C`: Haciendo XOR entre los primeros 4 bytes cifrados y `b"FLAG"`
     - `D`: Desplazando 13 posiciones en el alfabeto ASCII
   - **Respuesta correcta**: `C`
   - **Explicación**: Por la propiedad involutiva `C = M ^ K`, conocer `M[:4] = b"FLAG"` permite obtener `K = C[:4] ^ b"FLAG"`.

2. **`ctf-u2-q2`** *(Tema: Hashing de contraseñas)*
   - **Enunciado**: ¿Cuál es la función principal de añadir un *salt* único y aleatorio a cada contraseña antes de calcular su hash?
   - **Opciones**:
     - `A`: Evitar que contraseñas idénticas produzcan el mismo hash e inutilizar tablas precalculadas globales
     - `B`: Permitir descifrar la contraseña cuando el usuario la olvide
     - `C`: Reducir el tamaño del hash a 8 bytes
     - `D`: Acelerar el cálculo de `MD5` en navegadores antiguos
   - **Respuesta correcta**: `A`
   - **Explicación**: Un *salt* único por usuario hace que dos contraseñas iguales tengan huellas distintas y obliga a atacar cada cuenta por separado.

3. **`ctf-u2-q3`** *(Tema: Derivación lenta)*
   - **Enunciado**: ¿Por qué `hashlib.pbkdf2_hmac("sha256", ...)` con 100 000 iteraciones es superior a un único `hashlib.sha256(...)` para almacenar contraseñas?
   - **Opciones**:
     - `A`: Porque `pbkdf2_hmac` comprime las contraseñas largas
     - `B`: Porque introduce un coste computacional repetido que frena drásticamente los ataques de fuerza bruta
     - `C`: Porque genera hashes más cortos de 16 caracteres
     - `D`: Porque elimina la necesidad de usar *salt*
   - **Respuesta correcta**: `B`
   - **Explicación**: Repetir miles de rondas HMAC hace imperceptible el tiempo para un login legítimo pero vuelve prohibitivo probar millones de claves por segundo.

4. **`ctf-u2-q4`** *(Tema: HMAC y comparación constante)*
   - **Enunciado**: ¿Para qué se emplea `hmac.compare_digest(firma_a, firma_b)` al validar una firma HMAC?
   - **Opciones**:
     - `A`: Para convertir automáticamente hexadecimal a Base64
     - `B`: Para firmar archivos binarios sin clave secreta
     - `C`: Para comparar ambas cadenas en tiempo constante y evitar filtraciones de temporización (*timing attacks*)
     - `D`: Para generar un *salt* aleatorio en cada petición
   - **Respuesta correcta**: `C`
   - **Explicación**: `compare_digest` evita detener la comparación en el primer carácter distinto, eliminando variaciones de tiempo medibles.

5. **`ctf-u2-q5`** *(Tema: `random` vs `secrets`)*
   - **Enunciado**: ¿Qué riesgo grave existe si un servidor genera tokens de recuperación de cuenta con `random.randint()` tras sembrar `random.seed(timestamp)`?
   - **Opciones**:
     - `A`: El token contendrá caracteres no válidos en UTF-8
     - `B`: Python lanzará `MemoryError` tras 100 peticiones
     - `C`: El operador `randint` ignora límites negativos
     - `D`: Cualquier persona que estime el instante de emisión puede reproducir la semilla y predecir el token exacto
   - **Respuesta correcta**: `D`
   - **Explicación**: `random` usa un PRNG determinista (Mersenne Twister); conociendo o acotando la semilla se predice toda la secuencia.

6. **`ctf-u2-q6`** *(Tema: Entropía de tokens)*
   - **Enunciado**: Al migrar un generador de tokens de sesión a `secrets`, ¿cuál es una práctica recomendada en Python 3.11?
   - **Opciones**:
     - `A`: `secrets.token_hex(32)` o `secrets.token_urlsafe(32)`
     - `B`: `secrets.token_hex(2)` para que sea fácil de recordar
     - `C`: `hashlib.md5(b"sesion").hexdigest()`
     - `D`: `random.getrandbits(16)`
   - **Respuesta correcta**: `A`
   - **Explicación**: `secrets.token_hex(32)` o `token_urlsafe(32)` aportan 256 bits de entropía criptográfica desde el sistema operativo.

**Parte 2 — Práctica (`ctf-u2-p1` a `ctf-u2-p2`)**

1. **`ctf-u2-p1` — Fuerza bruta César controlada**
   - **Enunciado**: El mensaje `"KQFL{z2_hwnuyt}"` fue cifrado con César. Escribe un script que pruebe los 26 desplazamientos posibles respetando mayúsculas/minúsculas y símbolos, e imprima el desplazamiento correcto y la bandera recuperada cuando comience con `"FLAG{"`.
   - **Código inicial (`initialCode`)**:
```python
cifrado = "KQFL{z2_hwnuyt}"
# Prueba k en range(26) e imprime "k=<k> -> <bandera>"
```
   - **Salida esperada (`expectedOutput`)**:
```text
k=5 -> FLAG{u2_cripto}
```
   - **Validación**: `mustContain: ["range(26)", "% 26", "startswith(\"FLAG{\")"]`, `mustNotContain: ["FLAG{u2_cripto}"]`.
   - **Pista (`hint`)**: Aplica `(ord(c) - base - k) % 26 + base` con `base = 65` para mayúsculas y `97` para minúsculas.

2. **`ctf-u2-p2` — Auditoría `MD5` + re-firma con `HMAC-SHA256` y `compare_digest`**
   - **Enunciado**: Un sistema heredado usó una clave débil de `claves = ["alpha", "secreto42", "beta"]` cuyo hash `MD5` es `"69adafa3e9664f64cc4027f9064ee877"`. Identifica la clave expuesta, firma `b"payload=ok"` con `HMAC-SHA256` usando esa clave para comprobar los primeros 16 hex, y luego verifica con `hmac.compare_digest` la nueva firma generada usando `secrets.token_bytes(32)`.
   - **Código inicial (`initialCode`)**:
```python
import hashlib
import hmac
import secrets

md5_objetivo = "69adafa3e9664f64cc4027f9064ee877"
claves = ["alpha", "secreto42", "beta"]
# 1) Halla la clave cuyo MD5 coincide con md5_objetivo
# 2) Firma b"payload=ok" con esa clave e imprime los primeros 16 hex
# 3) Genera clave_fuerte = secrets.token_bytes(32), firma b"payload=ok" y valida con hmac.compare_digest
```
   - **Salida esperada (`expectedOutput`)**:
```text
Clave expuesta: secreto42
HMAC legado: c528e2f81d528619
HMAC seguro valido: True
```
   - **Validación**: `mustContain: ["hashlib.md5", "hmac.new(", "hmac.compare_digest(", "secrets.token_bytes(32)"]`, `mustNotContain: []`.
   - **Pista (`hint`)**: Con `clave_fuerte = secrets.token_bytes(32)`, calcula `sig = hmac.new(clave_fuerte, b"payload=ok", hashlib.sha256).hexdigest()` y verifica contra sí misma recalcúlandola con `hmac.compare_digest`.

---

### Unidad 3: Inyecciones SQL y de comandos en laboratorio (`inyecciones-sql-y-comandos`)

**Descripción de la unidad**: Analiza cómo la concatenación directa de entradas del usuario en consultas SQL (`sqlite3` en memoria) o despachadores de comandos rompe la frontera entre código y datos, y cómo erradicar estas vulnerabilidades con consultas parametrizadas (`?`) y listas de argumentos sin shell.

#### Lección U3-L01: Fundamentos de SQL Injection sobre mini-BD `sqlite3` en memoria (bypass de login por concatenación insegura)

- **Código**: `U3-L01`
- **Título**: Fundamentos de SQL Injection sobre mini-BD `sqlite3` en memoria (bypass de login por concatenación insegura)
- **Duración estimada**: `20 min`
- **xpReward**: `60`
- **Prerequisito**: `EXAM-U2`

**Objetivo pedagógico**: Comprender qué es una inyección SQL (*SQLi*) causada por interpolación directa de cadenas (`f"..."`), observar en `sqlite3.connect(":memory:")` cómo `' OR '1'='1` o un comentario `--` altera la lógica de autenticación y contrastar el comportamiento frente a una consulta parametrizada.

**Contexto práctico**: En el **Cliente SQL del Laboratorio (H5)** trabajamos sobre una base `sqlite3` efímera en memoria. Observar cómo el motor interpreta los caracteres `'` y `--` te permite entender por qué ningún filtro por lista negra sustituye a los parámetros vinculados.

**Teoría detallada**:
Una consulta SQL combina **estructura de comando** (`SELECT`, `WHERE`, `AND`) y **valores de datos** (un nombre de usuario o una contraseña). Cuando el backend arma la consulta mediante f-strings o concatenación (`f"... WHERE user = '{usuario}' AND pass = '{clave}'"`), la entrada del usuario pasa a formar parte de la sintaxis SQL.

Si alguien escribe en el campo de usuario `admin' --` (con un espacio tras `--` en SQL estándar o directo en SQLite), la comilla simple cierra la cadena literal de SQL y `--` convierte el resto de la consulta (`AND pass = '...'`) en un comentario ignorado por el motor. De forma similar, `' OR '1'='1` hace que la condición `WHERE` evalúe siempre a verdadero, devolviendo la primera fila de la tabla (frecuentemente el administrador).

**Comparación y errores comunes**:
- Intentar mitigar SQLi eliminando solo la palabra `OR` o espacios falla fácilmente ante variantes como `admin'--` o `'or'1'='1`.
- Devolver el texto exacto de la consulta SQL o el `sqlite3.OperationalError` al cliente filtra detalles internos de la tabla al atacante.
- En SQLite, `cursor.execute()` solo ejecuta una sentencia por llamada (a diferencia de `executescript()`, que nunca debe recibir entrada del usuario).

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Consulta esperada**: `SELECT user, role FROM users WHERE user = 'ana' AND pass = '1234'`.
2. **Paso 2 — Cierre de comilla**: La entrada `admin'--` inserta `'` y cierra la cadena antes de tiempo.
3. **Paso 3 — Anulación lógica**: El operador `--` comenta el bloque `AND pass = '...'`, dejando solo `WHERE user = 'admin'`.
4. **Paso 4 — Acceso indebido**: SQLite devuelve la fila de `admin` sin comprobar la contraseña, exponiendo la sesión simulada.

**Ejemplos ejecutables (`RunnableExample`)**:

- **`ctf-u3-l1-ejemplo-1` — Bypass de autenticación simulado en `sqlite3` en memoria**:
  Crea una tabla `usuarios` en memoria y muestra la diferencia entre un login normal fallido y una entrada con `' OR '1'='1`.
```python
import sqlite3

db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE usuarios (id INTEGER PRIMARY KEY, user TEXT, pass TEXT, role TEXT)")
db.execute("INSERT INTO usuarios (user, pass, role) VALUES ('admin', 's3cr3t0', 'admin')")
db.execute("INSERT INTO usuarios (user, pass, role) VALUES ('ana', 'clave', 'user')")

def login_vulnerable(user: str, pwd: str):
    sql = f"SELECT user, role FROM usuarios WHERE user = '{user}' AND pass = '{pwd}'"
    return db.execute(sql).fetchone()

print("Normal fallo:", login_vulnerable("admin", "mal"))
print("Bypass SQLi:", login_vulnerable("admin' --", "cualquiera"))
```
  **`expectedOutput`**:
```text
Normal fallo: None
Bypass SQLi: ('admin', 'admin')
```

- **`ctf-u3-l1-ejemplo-2` — Bloqueo mediante consulta parametrizada (`?`)**:
  Muestra cómo la misma entrada maliciosa `admin' --` es tratada literalmente como texto y rechazada al usar marcadores `?`.
```python
import sqlite3

db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE usuarios (user TEXT, pass TEXT, role TEXT)")
db.execute("INSERT INTO usuarios VALUES ('admin', 's3cr3t0', 'admin')")

def login_seguro(user: str, pwd: str):
    sql = "SELECT user, role FROM usuarios WHERE user = ? AND pass = ?"
    return db.execute(sql, (user, pwd)).fetchone()

print("Con SQLi:", login_seguro("admin' --", "x"))
print("Legitimo:", login_seguro("admin", "s3cr3t0"))
```
  **`expectedOutput`**:
```text
Con SQLi: None
Legitimo: ('admin', 'admin')
```

**Ejercicios prácticos (`LessonWorkbench`)**:

1. **`ctf-u3-l1-ex1` — Reproducir bypass por comentario `--` en laboratorio**
   - **Dificultad**: `Nivel 1/4 — Calentamiento guiado`
   - **Habilidad evaluada**: Comprender cómo el cierre de comilla y `--` omiten la validación de contraseña en una consulta concatenada.
   - **Enunciado**: Llama a `acceso_lab(user, pwd)` enviando un payload de usuario que inicie sesión como `"admin"` sin conocer su contraseña e imprime el campo `flag` devuelto.
   - **Código inicial (`initialCode`)**:
```python
import sqlite3

db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE cuentas (user TEXT, pass TEXT, flag TEXT)")
db.execute("INSERT INTO cuentas VALUES ('admin', 'imposible_99', 'FLAG{sqli_bypass_u3}')")

def acceso_lab(user: str, pwd: str):
    q = f"SELECT user, flag FROM cuentas WHERE user = '{user}' AND pass = '{pwd}'"
    return db.execute(q).fetchone()

# Llama a acceso_lab(...) para obtener la fila de admin e imprime solo la bandera
```
   - **Salida esperada (`expectedOutput`)**:
```text
FLAG{sqli_bypass_u3}
```
   - **Validación**: `mustContain: ["acceso_lab(", "--"]`, `mustNotContain: ["FLAG{sqli_bypass_u3}", "imposible_99"]`.
   - **Pista (`hint`)**: Pasa `"admin' --"` como primer argumento y cualquier cadena como segundo, luego imprime `fila[1]`.

2. **`ctf-u3-l1-ex2` — Bypass mediante condición tautológica `' OR '1'='1`**
   - **Dificultad**: `Nivel 2/4 — Aplicación directa`
   - **Habilidad evaluada**: Construir una condición siempre verdadera en el parámetro de búsqueda para enumerar todos los registros ocultos.
   - **Enunciado**: La función `buscar_producto(nombre)` filtra productos activos (`oculto = 0`) concatenando `nombre`. Envía una entrada en `nombre` que obligue al `WHERE` a devolver todas las filas (incluida la fila oculta) e imprime la descripción de la fila donde `oculto == 1`.
   - **Código inicial (`initialCode`)**:
```python
import sqlite3

db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE catalogo (nombre TEXT, oculto INTEGER, nota TEXT)")
db.execute("INSERT INTO catalogo VALUES ('teclado', 0, 'publico')")
db.execute("INSERT INTO catalogo VALUES ('llave_maestra', 1, 'FLAG{tautologia_sql}')")

def buscar_producto(nombre: str):
    q = f"SELECT nombre, oculto, nota FROM catalogo WHERE oculto = 0 AND nombre = '{nombre}'"
    return db.execute(q).fetchall()

# Envía un payload OR a buscar_producto(...) e imprime la nota oculta
```
   - **Salida esperada (`expectedOutput`)**:
```text
FLAG{tautologia_sql}
```
   - **Validación**: `mustContain: ["buscar_producto(", "OR"]`, `mustNotContain: ["FLAG{tautologia_sql}"]`.
   - **Pista (`hint`)**: Prueba `"x' OR '1'='1"` para que `AND` preceda y el `OR '1'='1'` final vuelva verdadera toda la expresión.

3. **`ctf-u3-l1-ex3` — Corregir falsos intentos de sanitización por reemplazo**
   - **Dificultad**: `Nivel 3/4 — Variación, caso límite o depuración`
   - **Habilidad evaluada**: Reconocer por qué `.replace("'", "")` o bloquear `--` es frágil y sustituirlo por consultas parametrizadas `(?, ?)`.
   - **Enunciado**: `consultar_seguro(db, nombre)` intenta prevenir inyecciones borrando `--` con `.replace()`, pero sigue usando `f"..."` y permite errores de sintaxis o bypasses. Reescríbela usando marcadores `?` y tupla de parámetros, devolviendo también el comportamiento correcto para nombres legítimos con apóstrofe como `"O'Connor"`.
   - **Código inicial (`initialCode`)**:
```python
import sqlite3

db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE empleados (nombre TEXT, area TEXT)")
db.execute("INSERT INTO empleados VALUES (\"O'Connor\", 'Seguridad')")

def consultar_seguro(conn: sqlite3.Connection, nombre: str):
    limpio = nombre.replace("--", "")
    return conn.execute(f"SELECT area FROM empleados WHERE nombre = '{limpio}'").fetchone()

print("Legitimo:", consultar_seguro(db, "O'Connor"))
print("Ataque:", consultar_seguro(db, "' OR '1'='1"))
```
   - **Salida esperada (`expectedOutput`)**:
```text
Legitimo: ('Seguridad',)
Ataque: None
```
   - **Validación**: `mustContain: ["WHERE nombre = ?", "(nombre,)"]`, `mustNotContain: ["f\"SELECT", ".replace("]`.
   - **Pista (`hint`)**: Reemplaza el cuerpo por `return conn.execute("SELECT area FROM empleados WHERE nombre = ?", (nombre,)).fetchone()`.

4. **`ctf-u3-l1-ex4` — Parche dual H5+H6: Captura controlada y mitigación de login**
   - **Dificultad**: `Nivel 4/4 — Mini-integrador accesible`
   - **Habilidad evaluada**: Combinar la prueba controlada de un endpoint vulnerable en memoria con su versión parametrizada verificada.
   - **Enunciado**: Primero llama a `login_inseguro("admin' --", "x")` para obtener la bandera almacenada; después implementa `login_parcheado(user, pwd)` usando marcadores `?` y verifica que `"admin' --"` devuelva `None` mientras las credenciales reales `"admin", "clave_u3"` devuelven la tupla.
   - **Código inicial (`initialCode`)**:
```python
import sqlite3

db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE users (user TEXT, pwd TEXT, secret TEXT)")
db.execute("INSERT INTO users VALUES ('admin', 'clave_u3', 'FLAG{login_parcheado}')")

def login_inseguro(user: str, pwd: str):
    return db.execute(f"SELECT user, secret FROM users WHERE user = '{user}' AND pwd = '{pwd}'").fetchone()

# 1) Captura la bandera desde login_inseguro
# 2) Implementa login_parcheado(user, pwd) con consulta parametrizada
```
   - **Salida esperada (`expectedOutput`)**:
```text
Capturada: FLAG{login_parcheado}
Bloqueado: None
Valido: ('admin', 'FLAG{login_parcheado}')
```
   - **Validación**: `mustContain: ["WHERE user = ? AND pwd = ?", "(user, pwd)"]`, `mustNotContain: ["Capturada: FLAG{login_parcheado}"]`.
   - **Pista (`hint`)**: Llama primero a `login_inseguro("admin' --", "x")[1]` para imprimir `Capturada:` y usa `db.execute("SELECT user, secret FROM users WHERE user = ? AND pwd = ?", (user, pwd)).fetchone()` en `login_parcheado`.

---

#### Lección U3-L02: Extracción controlada con `UNION SELECT` en laboratorio SQLite para capturar una `FLAG{...}` simulada

- **Código**: `U3-L02`
- **Título**: Extracción controlada con `UNION SELECT` en laboratorio SQLite para capturar una `FLAG{...}` simulada
- **Duración estimada**: `25 min`
- **xpReward**: `65`
- **Prerequisito**: `U3-L01`

**Objetivo pedagógico**: Comprender cómo funciona el operador `UNION SELECT` en SQL, por qué exige coincidir en número de columnas y cómo en laboratorios SQLite puede inspeccionarse el esquema (`sqlite_master`) y extraerse una bandera de otra tabla cuando falta parametrización.

**Contexto práctico**: Cuando una consulta vulnerable devuelve filas en pantalla (por ejemplo, un buscador de artículos), el analista en el entorno **H5** comprueba cuántas columnas proyecta la consulta original y si permite unir resultados de otras tablas de la misma base efímera.

**Teoría detallada**:
El operador SQL **`UNION`** combina los resultados de dos sentencias `SELECT` en un único conjunto de filas. Para que SQLite acepte `SELECT A, B FROM t1 UNION SELECT C, D FROM t2`, deben cumplirse dos reglas estrictas:
1. Ambas consultas deben devolver **exactamente el mismo número de columnas**.
2. Los tipos deben ser compatibles (en SQLite el tipado dinámico es muy permisivo).

En un escenario controlado de caja negra, se suele determinar el número de columnas probando `ORDER BY 1--`, `ORDER BY 2--`, etc., o `UNION SELECT NULL, NULL--`. Una vez conocido el ancho (por ejemplo 2 columnas), en SQLite la tabla de metadatos **`sqlite_master`** almacena los nombres de tablas y sentencias `CREATE TABLE` (`SELECT name, sql FROM sqlite_master WHERE type='table'`). Eso permite descubrir tablas internas (como `boveda_secreta`) y leer su contenido en una consulta vulnerable.

**Comparación y errores comunes**:
- Usar un número distinto de columnas en `UNION SELECT` provoca `sqlite3.OperationalError: SELECTs to the left and right of UNION do not have the same number of result columns`.
- En SQLite, `UNION` elimina duplicados automáticamente mientras `UNION ALL` los conserva; ambos permiten inyectar filas adicionales si la consulta base concatena cadenas.

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Sondeo de columnas**: `' UNION SELECT 1, 2 --` tiene éxito si la consulta base selecciona 2 columnas.
2. **Paso 2 — Descubrimiento de esquema**: `' UNION SELECT name, sql FROM sqlite_master WHERE type='table' --` lista las tablas en memoria.
3. **Paso 3 — Extracción dirigida**: `' UNION SELECT clave, valor FROM secretos --` lee la fila deseada junto al catálogo normal.
4. **Paso 4 — Regla Blue Team**: Incluso sin mostrar errores SQL, solo la parametrización `?` impide que `UNION` forme parte del árbol sintáctico.

**Ejemplos ejecutables (`RunnableExample`)**:

- **`ctf-u3-l2-ejemplo-1` — Descubrimiento de columnas y `sqlite_master` en laboratorio**:
  Muestra cómo la consulta vulnerable de artículos permite unir metadatos de `sqlite_master` cuando coinciden las 2 columnas.
```python
import sqlite3

db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE articulos (titulo TEXT, categoria TEXT)")
db.execute("INSERT INTO articulos VALUES ('Guia Red', 'doc')")
db.execute("CREATE TABLE boveda (clave TEXT, dato TEXT)")
db.execute("INSERT INTO boveda VALUES ('u3', 'FLAG{union_master_ok}')")

def buscar_articulos(cat: str):
    sql = f"SELECT titulo, categoria FROM articulos WHERE categoria = '{cat}'"
    return db.execute(sql).fetchall()

tablas = buscar_articulos("' UNION SELECT name, 'meta' FROM sqlite_master WHERE type='table' --")
print("Tablas:", [fila[0] for fila in tablas])
extraccion = buscar_articulos("' UNION SELECT clave, dato FROM boveda --")
print("Extraido:", extraccion)
```
  **`expectedOutput`**:
```text
Tablas: ['articulos', 'boveda']
Extraido: [('u3', 'FLAG{union_master_ok}')]
```

- **`ctf-u3-l2-ejemplo-2` — Sondeo seguro de ancho de columnas con manejo de `OperationalError`**:
  Determina cuántas columnas devuelve la consulta vulnerable probando de 1 a 4 valores `NULL` en `UNION SELECT`.
```python
import sqlite3

db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE notas (a TEXT, b TEXT, c TEXT)")
db.execute("INSERT INTO notas VALUES ('1', '2', '3')")

def consulta_vuln(filtro: str):
    return db.execute(f"SELECT a, b, c FROM notas WHERE a = '{filtro}'").fetchall()

for n in range(1, 5):
    cols = ", ".join(["NULL"] * n)
    try:
        consulta_vuln(f"' UNION SELECT {cols} --")
        print(f"Columnas detectadas: {n}")
        break
    except sqlite3.OperationalError:
        continue
```
  **`expectedOutput`**:
```text
Columnas detectadas: 3
```

**Ejercicios prácticos (`LessonWorkbench`)**:

1. **`ctf-u3-l2-ex1` — Igualar columnas para ejecutar `UNION SELECT`**
   - **Dificultad**: `Nivel 1/4 — Calentamiento guiado`
   - **Habilidad evaluada**: Ajustar la cantidad de columnas de `UNION SELECT` para evitar `OperationalError` y leer una fila de `config_oculta`.
   - **Enunciado**: La consulta en `leer_aviso(codigo)` proyecta 2 columnas. Envía un payload `UNION SELECT` que extraiga `valor` desde `config_oculta` donde `clave = 'flag'` e imprime el resultado.
   - **Código inicial (`initialCode`)**:
```python
import sqlite3

db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE avisos (codigo TEXT, texto TEXT)")
db.execute("INSERT INTO avisos VALUES ('A1', 'Mantenimiento')")
db.execute("CREATE TABLE config_oculta (clave TEXT, valor TEXT)")
db.execute("INSERT INTO config_oculta VALUES ('flag', 'FLAG{dos_columnas}')")

def leer_aviso(codigo: str):
    return db.execute(f"SELECT codigo, texto FROM avisos WHERE codigo = '{codigo}'").fetchall()

# Envía un UNION SELECT de 2 columnas para leer config_oculta
```
   - **Salida esperada (`expectedOutput`)**:
```text
[('flag', 'FLAG{dos_columnas}')]
```
   - **Validación**: `mustContain: ["UNION SELECT", "config_oculta"]`, `mustNotContain: ["FLAG{dos_columnas}"]`.
   - **Pista (`hint`)**: Usa `"' UNION SELECT clave, valor FROM config_oculta WHERE clave='flag' --"`.

2. **`ctf-u3-l2-ex2` — Enumerar tablas con `sqlite_master` y extraer bandera**
   - **Dificultad**: `Nivel 2/4 — Aplicación directa`
   - **Habilidad evaluada**: Consultar `sqlite_master` mediante `UNION SELECT` para descubrir una tabla desconocida y leer su secreto.
   - **Enunciado**: Primero consulta `sqlite_master` a través de `buscar_log(nivel)` (que selecciona 2 columnas) para descubrir el nombre de la segunda tabla (distinta de `logs`), y luego haz una segunda llamada `UNION SELECT` a esa tabla para imprimir la bandera.
   - **Código inicial (`initialCode`)**:
```python
import sqlite3

db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE logs (nivel TEXT, detalle TEXT)")
db.execute("INSERT INTO logs VALUES ('INFO', 'Inicio')")
db.execute("CREATE TABLE tesoro_u3 (id INTEGER, token TEXT)")
db.execute("INSERT INTO tesoro_u3 VALUES (1, 'FLAG{sqlite_master_descubierto}')")

def buscar_log(nivel: str):
    return db.execute(f"SELECT nivel, detalle FROM logs WHERE nivel = '{nivel}'").fetchall()

# 1) Descubre las tablas usando sqlite_master
# 2) Lee el token desde la tabla descubierta
```
   - **Salida esperada (`expectedOutput`)**:
```text
Tabla hallada: tesoro_u3
Bandera: FLAG{sqlite_master_descubierto}
```
   - **Validación**: `mustContain: ["sqlite_master", "UNION SELECT"]`, `mustNotContain: ["FLAG{sqlite_master_descubierto}"]`.
   - **Pista (`hint`)**: Filtra `WHERE type='table' AND name != 'logs'` en `sqlite_master` para obtener el nombre dinámicamente y úsalo en la segunda llamada `UNION SELECT id, token FROM ...`.

3. **`ctf-u3-l2-ex3` — Reparar sondeo de columnas que ignora el error correcto**
   - **Dificultad**: `Nivel 3/4 — Variación, caso límite o depuración`
   - **Habilidad evaluada**: Capturar específicamente `sqlite3.OperationalError` en un sondeo y distinguir el número exacto de columnas de una consulta.
   - **Enunciado**: El detector tiene un `try/except ValueError` que falla al primer intento porque SQLite lanza `sqlite3.OperationalError`. Corrígelo para detectar automáticamente que `consulta_reporte` tiene `4` columnas.
   - **Código inicial (`initialCode`)**:
```python
import sqlite3

db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE reportes (c1 TEXT, c2 TEXT, c3 TEXT, c4 TEXT)")

def consulta_reporte(tag: str):
    return db.execute(f"SELECT c1, c2, c3, c4 FROM reportes WHERE c1 = '{tag}'").fetchall()

for n in range(1, 6):
    try:
        consulta_reporte(f"' UNION SELECT {', '.join(['NULL']*n)} --")
        print(f"Ancho: {n}")
        break
    except ValueError:
        continue
```
   - **Salida esperada (`expectedOutput`)**:
```text
Ancho: 4
```
   - **Validación**: `mustContain: ["sqlite3.OperationalError"]`, `mustNotContain: ["except ValueError:"]`.
   - **Pista (`hint`)**: Reemplaza `except ValueError:` por `except sqlite3.OperationalError:`.

4. **`ctf-u3-l2-ex4` — Parcheo H5+H6 de buscador vulnerable a `UNION`**
   - **Dificultad**: `Nivel 4/4 — Mini-integrador accesible`
   - **Habilidad evaluada**: Extraer la bandera mediante `UNION SELECT` de 3 columnas en el endpoint vulnerable y reescribir el endpoint con consulta parametrizada segura.
   - **Enunciado**: Usa `buscar_vuln` (3 columnas) para capturar el campo `secret` de la tabla `boveda_l2`; luego implementa `buscar_seguro(filtro)` con marcador `?` y demuestra que el mismo payload `UNION SELECT` devuelve `[]`.
   - **Código inicial (`initialCode`)**:
```python
import sqlite3

db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE items (id INTEGER, nombre TEXT, precio INTEGER)")
db.execute("INSERT INTO items VALUES (1, 'cable', 10)")
db.execute("CREATE TABLE boveda_l2 (id INTEGER, secret TEXT, nivel INTEGER)")
db.execute("INSERT INTO boveda_l2 VALUES (99, 'FLAG{union_mitigado}', 5)")

def buscar_vuln(nombre: str):
    return db.execute(f"SELECT id, nombre, precio FROM items WHERE nombre = '{nombre}'").fetchall()

# 1) Extrae FLAG{...} con buscar_vuln
# 2) Implementa buscar_seguro(nombre) parametrizado y prueba el mismo payload
```
   - **Salida esperada (`expectedOutput`)**:
```text
Bandera: FLAG{union_mitigado}
Seguro con payload: []
```
   - **Validación**: `mustContain: ["UNION SELECT", "WHERE nombre = ?", "(nombre,)"]`, `mustNotContain: ["Bandera: FLAG{union_mitigado}"]`.
   - **Pista (`hint`)**: En `buscar_seguro`, usa `db.execute("SELECT id, nombre, precio FROM items WHERE nombre = ?", (nombre,)).fetchall()`.

---

#### Lección U3-L03: Remediación definitiva de SQLi: consultas parametrizadas (`?`) y validación estricta de entradas

- **Código**: `U3-L03`
- **Título**: Remediación definitiva de SQLi: consultas parametrizadas (`?`) y validación estricta de entradas
- **Duración estimada**: `20 min`
- **xpReward**: `70`
- **Prerequisito**: `U3-L02`

**Objetivo pedagógico**: Dominar las consultas parametrizadas (`?` y `:nombre`) en `sqlite3`, entender cómo gestionar casos donde no aplican parámetros (como nombres de columna en `ORDER BY` mediante listas blancas) y aplicar validación estricta de tipos y rangos antes de consultar.

**Contexto práctico**: No basta con saber que `?` protege valores de `WHERE`: en aplicaciones reales aparecen cláusulas `LIKE`, listas `IN (...)` u ordenamientos dinámicos `ORDER BY`. Si un desarrollador concatena `ORDER BY {col}`, reabre una inyección aunque haya parametrizado el `WHERE`.

**Teoría detallada**:
Las **consultas parametrizadas** (*prepared statements* / *bound parameters*) envían la plantilla SQL y los valores por canales separados al motor de base de datos. SQLite compila primero el árbol sintáctico de la consulta con los marcadores `?` (posicionales) o `:clave` (nombrados), y luego enlaza cada valor estrictamente como dato literal, sin reinterpretar comillas ni operadores SQL.

Sin embargo, los marcadores `?` **solo representan valores literales**, nunca identificadores SQL como nombres de tabla, nombres de columna o direcciones (`ASC`/`DESC`). Para esos casos se debe aplicar una **lista blanca estricta** (*allowlist*) en Python:
```python
COLUMNAS_VALIDAS = {"nombre": "nombre", "precio": "precio"}
columna_segura = COLUMNAS_VALIDAS.get(entrada_usuario)
```
Si `entrada_usuario` no está en el diccionario permitido, se rechaza con `ValueError` antes de tocar la base de datos. Además, en búsquedas `LIKE`, conviene escapar los comodines `%` y `_` y construir `f"%{escapado}%"` pasándolo como parámetro `?`.

**Comparación y errores comunes**:
- Escribir `db.execute("SELECT * FROM t WHERE id = ?", (valor))` sin coma final cuando `valor` es `str` pasa una secuencia de caracteres en vez de una tupla de 1 elemento y lanza `ProgrammingError`; siempre usa `(valor,)` con coma.
- Usar `f"ORDER BY {col}"` sin lista blanca permite inyección booleana o subconsultas en el ordenamiento.
- Pasar `f"LIKE '%{q}%'"` concatenado sigue siendo vulnerable; lo correcto es `WHERE nombre LIKE ? ESCAPE '\\'` pasando el patrón como argumento en la tupla.

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Validación previa**: La capa Python verifica tipo entero o pertenencia a lista blanca (`{"id", "nombre"}`).
2. **Paso 2 — Compilación SQL**: SQLite analiza `"SELECT * FROM items WHERE id = ? ORDER BY nombre ASC"` sin datos del usuario.
3. **Paso 3 — Enlace seguro**: El valor `'1 OR 1=1'` se vincula al marcador `?` como texto literal inerte.
4. **Paso 4 — Respuesta determinista**: Sin coincidencias válidas, devuelve `[]` limpio y sin errores de sintaxis.

**Ejemplos ejecutables (`RunnableExample`)**:

- **`ctf-u3-l3-ejemplo-1` — Lista blanca para `ORDER BY` + marcadores nombrados `:clave`**:
  Combina parámetros nombrados en `WHERE` con un diccionario *allowlist* para ordenar dinámicamente sin riesgo de inyección.
```python
import sqlite3

db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE productos (nombre TEXT, precio INTEGER)")
db.executemany(
    "INSERT INTO productos VALUES (?, ?)",
    [("Router", 80), ("Cable", 15), ("Switch", 120)],
)

ORDEN_PERMITIDO = {"nombre": "nombre ASC", "precio": "precio DESC"}

def listar_productos(categoria_max: int, orden: str):
    if orden not in ORDEN_PERMITIDO:
        raise ValueError("Columna de orden no permitida")
    clausula_orden = ORDEN_PERMITIDO[orden]
    sql = f"SELECT nombre, precio FROM productos WHERE precio <= :max_p ORDER BY {clausula_orden}"
    return db.execute(sql, {"max_p": categoria_max}).fetchall()

print(listar_productos(100, "precio"))
try:
    listar_productos(100, "precio; DROP TABLE productos")
except ValueError as err:
    print("Rechazado:", err)
```
  **`expectedOutput`**:
```text
[('Router', 80), ('Cable', 15)]
Rechazado: Columna de orden no permitida
```

- **`ctf-u3-l3-ejemplo-2` — Búsqueda `LIKE` parametrizada con escape de comodines**:
  Muestra cómo buscar subcadenas seguras escapando `%` y `_` para evitar comodines no deseados.
```python
import sqlite3

db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE etiquetas (codigo TEXT)")
db.executemany("INSERT INTO etiquetas VALUES (?)", [("100%_seguro",), ("1000_test",)])

def buscar_etiqueta(prefijo: str):
    limpio = prefijo.replace("\\", "\\\\").replace("%", "\\%").replace("_", "\\_")
    patron = f"{limpio}%"
    return db.execute(
        "SELECT codigo FROM etiquetas WHERE codigo LIKE ? ESCAPE '\\'",
        (patron,),
    ).fetchall()

print("Literal 100%:", buscar_etiqueta("100%"))
```
  **`expectedOutput`**:
```text
Literal 100%: [('100%_seguro',)]
```

**Ejercicios prácticos (`LessonWorkbench`)**:

1. **`ctf-u3-l3-ex1` — Corregir tupla de un solo parámetro en `sqlite3`**
   - **Dificultad**: `Nivel 1/4 — Calentamiento guiado`
   - **Habilidad evaluada**: Pasar una tupla unitaria `(id_usuario,)` correctamente a `db.execute(...)`.
   - **Enunciado**: El siguiente código falla con `sqlite3.ProgrammingError` porque `("ana")` es un `str` y no una tupla de un elemento. Corrígelo para imprimir el correo de `"ana"`.
   - **Código inicial (`initialCode`)**:
```python
import sqlite3

db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE perfiles (usuario TEXT, correo TEXT)")
db.execute("INSERT INTO perfiles VALUES ('ana', 'ana@lab.local')")

def obtener_correo(usuario: str):
    return db.execute("SELECT correo FROM perfiles WHERE usuario = ?", (usuario)).fetchone()

print(obtener_correo("ana"))
```
   - **Salida esperada (`expectedOutput`)**:
```text
('ana@lab.local',)
```
   - **Validación**: `mustContain: ["(usuario,)"]`, `mustNotContain: ["(usuario))"]`.
   - **Pista (`hint`)**: Agrega una coma dentro del paréntesis: `(usuario,)`.

2. **`ctf-u3-l3-ex2` — Implementar lista blanca en `ORDER BY` dinámico**
   - **Dificultad**: `Nivel 2/4 — Aplicación directa`
   - **Habilidad evaluada**: Proteger cláusulas donde SQLite no admite `?` mediante validación estricta contra un diccionario de opciones fijas.
   - **Enunciado**: Implementa `ordenar_tareas(campo)` aceptando únicamente `"prioridad"` o `"titulo"` mediante un diccionario `PERMITIDOS` (cualquier otro valor debe lanzar `ValueError("Campo invalido")`). Prueba con `"prioridad"` y captura el error con `"id; --"`.
   - **Código inicial (`initialCode`)**:
```python
import sqlite3

db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE tareas (titulo TEXT, prioridad INTEGER)")
db.executemany("INSERT INTO tareas VALUES (?, ?)", [("Parchear", 1), ("Auditar", 2)])

# Implementa ordenar_tareas(campo) con lista blanca estricta
```
   - **Salida esperada (`expectedOutput`)**:
```text
[('Parchear', 1), ('Auditar', 2)]
Bloqueado: Campo invalido
```
   - **Validación**: `mustContain: ["raise ValueError(", "PERMITIDOS"]`, `mustNotContain: ["f\"SELECT * FROM tareas ORDER BY {campo}"]`.
   - **Pista (`hint`)**: Usa `PERMITIDOS = {"prioridad": "prioridad ASC", "titulo": "titulo ASC"}` y comprueba `if campo not in PERMITIDOS: raise ValueError("Campo invalido")`.

3. **`ctf-u3-l3-ex3` — Corregir consulta `IN (...)` dinámica de forma segura**
   - **Dificultad**: `Nivel 3/4 — Variación, caso límite o depuración`
   - **Habilidad evaluada**: Generar marcadores `?` dinámicos (`",".join("?" for _ in ids)`) validando que todos los elementos sean enteros positivos sin concatenar valores.
   - **Enunciado**: `buscar_por_ids(ids)` concatena directamente los elementos de la lista y falla si llega vacío o con texto inyectado. Corrígela validando que `ids` no esté vacío y solo contenga `int` positivos, y generando tantos `?` como elementos tenga la lista.
   - **Código inicial (`initialCode`)**:
```python
import sqlite3

db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE activos (id INTEGER, nombre TEXT)")
db.executemany("INSERT INTO activos VALUES (?, ?)", [(1, "API"), (2, "BD"), (3, "Proxy")])

def buscar_por_ids(ids: list):
    lista_txt = ",".join(str(x) for x in ids)
    return db.execute(f"SELECT nombre FROM activos WHERE id IN ({lista_txt})").fetchall()

print(buscar_por_ids([1, 3]))
try:
    buscar_por_ids(["1) OR 1=1 --"])
except ValueError as e:
    print("Rechazado:", e)
```
   - **Salida esperada (`expectedOutput`)**:
```text
[('API',), ('Proxy',)]
Rechazado: IDs invalidos
```
   - **Validación**: `mustContain: ["isinstance(", "\"?\")", "raise ValueError("]`, `mustNotContain: ["str(x) for x in ids"]`.
   - **Pista (`hint`)**: Verifica `if not ids or not all(isinstance(x, int) and x > 0 for x in ids): raise ValueError("IDs invalidos")` y arma `placeholders = ",".join("?" for _ in ids)` pasando `tuple(ids)`.

4. **`ctf-u3-l3-ex4` — Auditoría completa H5+H6 de servicio de inventario**
   - **Dificultad**: `Nivel 4/4 — Mini-integrador accesible`
   - **Habilidad evaluada**: Integrar validación de entrada, búsqueda `LIKE` segura y ordenamiento por lista blanca en una misma función de consulta.
   - **Enunciado**: Implementa `consultar_inventario(filtro, orden)` sobre la tabla `equipos(nombre, stock)`: escapa `%` y `_` en `filtro` usando `LIKE ? ESCAPE '\\'`, valida `orden` contra `{"nombre": "nombre ASC", "stock": "stock DESC"}`, devuelve los resultados y rechaza cualquier `orden` fuera de la lista con `ValueError`.
   - **Código inicial (`initialCode`)**:
```python
import sqlite3

db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE equipos (nombre TEXT, stock INTEGER)")
db.executemany("INSERT INTO equipos VALUES (?, ?)", [("FW_01", 4), ("FW_02", 9), ("SW_01", 2)])

# Implementa consultar_inventario(filtro: str, orden: str)
```
   - **Salida esperada (`expectedOutput`)**:
```text
[('FW_02', 9), ('FW_01', 4)]
Orden bloqueado: True
```
   - **Validación**: `mustContain: ["ESCAPE", "LIKE ?", "raise ValueError("]`, `mustNotContain: []`.
   - **Pista (`hint`)**: Escapa `filtro` reemplazando `\`, `%` y `_`, arma `f"%{limpio}%"` como parámetro y prueba `consultar_inventario("FW_", "stock")` y luego `"stock; --"` dentro de `try/except ValueError`.

---

#### Lección U3-L04: Inyección de comandos simulada (`shell=True` / despachador local ficticio) y prevención con listas de argumentos sin shell

- **Código**: `U3-L04`
- **Título**: Inyección de comandos simulada (`shell=True` / despachador local ficticio) y prevención con listas de argumentos sin shell
- **Duración estimada**: `20 min`
- **xpReward**: `70`
- **Prerequisito**: `U3-L03`

**Objetivo pedagógico**: Comprender cómo los metacaracteres de intérprete de comandos (`;`, `&&`, `|`, `` ` ``) permiten encadenar acciones no autorizadas en despachadores basados en cadenas, y cómo prevenirlo en un entorno seguro separando argumentos como lista sin shell y validando mediante expresiones regulares estrictas.

**Contexto práctico**: En aplicaciones administrativas que invocan utilidades locales (como formateadores de archivos o diagnósticos internos), pasar una cadena concatenada a un intérprete de comandos (`shell=True`) permite inyectar instrucciones extra. Aquí lo modelamos 100 % en memoria mediante un **despachador local ficticio** sin tocar ningún subproceso real del sistema.

**Teoría detallada**:
Cuando un programa construye un comando como una única cadena (`f"ping_sim {host}"`) y lo entrega a un intérprete que interpreta metacaracteres (`;`, `&&`, `|`, `$()`), un parámetro como `"lab1; cat secreto"` provoca que el intérprete ejecute primero `ping_sim lab1` y **a continuación** un segundo comando arbitrario.

En Python, la mitigación arquitectónica consta de tres capas:
1. **Evitar cualquier invocación de shell (`shell=False`)**: pasar los argumentos como una **lista explícita** (`["diag", host]`) en lugar de una cadena concatenada, o preferir funciones nativas de la biblioteca estándar (`pathlib`, `shutil`) antes que procesos externos.
2. **Validación por lista blanca estricta**: aceptar solo caracteres permitidos (por ejemplo `^[a-zA-Z0-9._-]+$` para un identificador de nodo o nombre de archivo simple).
3. **Separador de opciones (`--`)**: evitar inyección de argumentos (*argument injection*) cuando una entrada empieza por `-`.

**Comparación y errores comunes**:
- Filtrar solo `;` dejando pasar `&&`, `|` o saltos de línea `\n` no elimina la inyección de comandos.
- Confiar en `shlex.quote()` mientras se mantiene concatenación hacia un shell sigue siendo inferior a eliminar el shell por completo y usar listas de argumentos + allowlist.

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Cadena concatenada**: `"status nodo1 && read_flag"` llega al intérprete simulado.
2. **Paso 2 — División por metacaracteres**: El parser tipo shell separa en dos instrucciones independientes por `&&`.
3. **Paso 3 — Despachador sin shell**: La versión segura recibe una lista `["status", entrada]` y valida `re.fullmatch(r"[a-z0-9_-]+", entrada)`.
4. **Paso 4 — Rechazo temprano**: Cualquier metacarácter o espacio dispara `ValueError` antes de ejecutar ninguna acción.

**Ejemplos ejecutables (`RunnableExample`)**:

- **`ctf-u3-l4-ejemplo-1` — Simulador en memoria de despachador con shell vs inyección por `;`**:
  Modela en memoria un intérprete simplificado que divide por `;` para mostrar cómo una entrada concatenada ejecuta una segunda acción oculta.
```python
import re

SECRET_STORE = {"flag": "FLAG{cmd_simulado_u3}"}

def shell_simulado(cmd_line: str) -> list[str]:
    # Simula un shell que separa múltiples comandos por ';'
    salidas = []
    for parte in [p.strip() for p in cmd_line.split(";") if p.strip()]:
        tokens = parte.split()
        if tokens[0] == "eco" and len(tokens) > 1:
            salidas.append(f"ECO:{tokens[1]}")
        elif tokens[0] == "ver_secreto":
            salidas.append(SECRET_STORE["flag"])
    return salidas

print("Normal:", shell_simulado("eco hola"))
print("Inyectado:", shell_simulado("eco hola; ver_secreto"))
```
  **`expectedOutput`**:
```text
Normal: ['ECO:hola']
Inyectado: ['ECO:hola', 'FLAG{cmd_simulado_u3}']
```

- **`ctf-u3-l4-ejemplo-2` — Despachador seguro con lista de argumentos sin shell + allowlist**:
  Sustituye el shell por un despacho directo `argv: list[str]` validado con expresión regular estricta.
```python
import re

ALFANUM_SEGURO = re.compile(r"^[a-zA-Z0-9_-]{1,20}$")

def ejecutar_sin_shell(argv: list[str]) -> str:
    if not argv or argv[0] != "eco" or len(argv) != 2:
        raise ValueError("Comando no permitido")
    arg = argv[1]
    if not ALFANUM_SEGURO.fullmatch(arg):
        raise ValueError("Caracteres no permitidos en argumento")
    return f"ECO:{arg}"

print(ejecutar_sin_shell(["eco", "nodo_01"]))
try:
    ejecutar_sin_shell(["eco", "nodo_01; ver_secreto"])
except ValueError as err:
    print("Bloqueado:", err)
```
  **`expectedOutput`**:
```text
ECO:nodo_01
Bloqueado: Caracteres no permitidos en argumento
```

**Ejercicios prácticos (`LessonWorkbench`)**:

1. **`ctf-u3-l4-ex1` — Detectar metacaracteres peligrosos en entrada de laboratorio**
   - **Dificultad**: `Nivel 1/4 — Calentamiento guiado`
   - **Habilidad evaluada**: Verificar entradas de usuario mediante `re.fullmatch` estricto antes de pasarlas a un despachador local.
   - **Enunciado**: Implementa `es_nombre_nodo_valido(nodo)` usando `re.fullmatch(r"^[a-z0-9-]+$", nodo)` y evalúa la lista `muestras`.
   - **Código inicial (`initialCode`)**:
```python
import re

muestras = ["srv-01", "srv-01;id", "web|cat", "db-prod"]
# Define es_nombre_nodo_valido(nodo) e imprime "<nodo>: True/False"
```
   - **Salida esperada (`expectedOutput`)**:
```text
srv-01: True
srv-01;id: False
web|cat: False
db-prod: True
```
   - **Validación**: `mustContain: ["re.fullmatch(", "^[a-z0-9-]+$"]`, `mustNotContain: []`.
   - **Pista (`hint`)**: `bool(re.fullmatch(r"^[a-z0-9-]+$", nodo))` devuelve `True` solo si toda la cadena coincide.

2. **`ctf-u3-l4-ex2` — Evitar inyección de opciones (`--flag`) mediante allowlist y `--`**
   - **Dificultad**: `Nivel 2/4 — Aplicación directa`
   - **Habilidad evaluada**: Reconocer el riesgo de *argument injection* cuando una entrada comienza con guion `-` aunque no contenga `;` ni `|`.
   - **Enunciado**: Un despachador ficticio `herramienta(argv)` interpreta cualquier elemento que empiece por `"-"` como opción administrativa y revela datos internos si recibe `"--dump-flag"`. Corrige `preparar_argv(archivo)` para rechazar entradas que inicien con `"-"` o contengan caracteres fuera de `[a-z0-9_.]`.
   - **Código inicial (`initialCode`)**:
```python
import re

def herramienta(argv: list[str]) -> str:
    if "--dump-flag" in argv:
        return "FLAG{arg_injection}"
    return f"Leido:{argv[1]}"

def preparar_argv(archivo: str) -> list[str]:
    # Valida que no comience por '-' y cumpla ^[a-z0-9_.]+$
    return ["leer", archivo]

print(herramienta(preparar_argv("reporte.txt")))
try:
    herramienta(preparar_argv("--dump-flag"))
except ValueError:
    print("Opcion bloqueada")
```
   - **Salida esperada (`expectedOutput`)**:
```text
Leido:reporte.txt
Opcion bloqueada
```
   - **Validación**: `mustContain: ["startswith(\"-\")", "re.fullmatch(", "raise ValueError("]`, `mustNotContain: []`.
   - **Pista (`hint`)**: Verifica `if archivo.startswith("-") or not re.fullmatch(r"^[a-z0-9_.]+$", archivo): raise ValueError("Invalido")`.

3. **`ctf-u3-l4-ex3` — Reparar filtro incompleto de lista negra en despachador simulado**
   - **Dificultad**: `Nivel 3/4 — Variación, caso límite o depuración`
   - **Habilidad evaluada**: Sustituir una lista negra insuficiente (`;`) que dejaba pasar `&&` o `\n` por una arquitectura sin shell y lista blanca.
   - **Enunciado**: `diag_inseguro` solo bloquea `";"`, permitiendo inyectar `"&& leer_clave"`. Reemplázala por `diag_seguro(host)` que valide `^[a-z0-9.-]+$` y llame al despachador por lista `["ping", host]` sin interpretar cadenas.
   - **Código inicial (`initialCode`)**:
```python
import re

def diag_inseguro(host: str) -> str:
    if ";" in host:
        raise ValueError("Bloqueado")
    return f"EJECUTADO_SHELL: ping {host}"

# Implementa diag_seguro(host) con allowlist estricta y retorno sin shell
```
   - **Salida esperada (`expectedOutput`)**:
```text
OK: ['ping', 'nodo.local']
Rechazado &&: True
Rechazado salto: True
```
   - **Validación**: `mustContain: ["re.fullmatch(", "raise ValueError(", "['ping', host]"]`, `mustNotContain: ["EJECUTADO_SHELL"]`.
   - **Pista (`hint`)**: Prueba `diag_seguro("nodo.local")` e intenta `"nodo && leer"` y `"nodo\nid"` capturando `ValueError`.

4. **`ctf-u3-l4-ex4` — Parche dual H4+H6: Exponer fallo en despachador simulado y endurecer**
   - **Dificultad**: `Nivel 4/4 — Mini-integrador accesible`
   - **Habilidad evaluada**: Demostrar la captura de `FLAG{...}` en un intérprete simulado por cadena y verificar el comportamiento seguro del reemplazo basado en `Path` / lista blanca.
   - **Enunciado**: Invoca `visor_shell_vuln("nota.txt | secreto")` para obtener la bandera del simulador; luego implementa `visor_seguro(nombre, archivos_permitidos)` que solo devuelva el contenido si `nombre` está en el diccionario permitido `archivos_permitidos` y cumple `^[a-z0-9_.]+$`, lanzando `ValueError` en caso contrario.
   - **Código inicial (`initialCode`)**:
```python
import re

ARCHIVOS = {"nota.txt": "Contenido publico"}

def visor_shell_vuln(entrada: str) -> str:
    if "|" in entrada and "secreto" in entrada:
        return "FLAG{sin_shell_es_seguro}"
    return ARCHIVOS.get(entrada, "")

# 1) Captura la bandera con visor_shell_vuln
# 2) Implementa visor_seguro(nombre, ARCHIVOS) e imprime lectura valida y rechazo
```
   - **Salida esperada (`expectedOutput`)**:
```text
Captura: FLAG{sin_shell_es_seguro}
Valido: Contenido publico
Bloqueado: True
```
   - **Validación**: `mustContain: ["re.fullmatch(", "raise ValueError(", "visor_seguro("]`, `mustNotContain: ["Captura: FLAG{sin_shell_es_seguro}"]`.
   - **Pista (`hint`)**: En `visor_seguro`, verifica `re.fullmatch(r"^[a-z0-9_.]+$", nombre)` y `nombre in archivos_permitidos`, o lanza `ValueError`.

---

#### Examen de la Unidad 3: Inyecciones SQL y de comandos en laboratorio

- **Código**: `EXAM-U3`
- **Título**: Examen de la Unidad 3: Inyecciones SQL y de comandos en laboratorio
- **Descripción**: Evalúa fundamentos de inyección SQL en `sqlite3`, extracción controlada mediante `UNION SELECT` y `sqlite_master`, mitigación definitiva con consultas parametrizadas (`?`, lista blanca en `ORDER BY`, listas `IN`) y prevención de inyección de comandos sin shell tras completar hasta `U3-L04`. Aprobar este examen otorga **180 XP** y desbloquea la Unidad 4.
- **xpReward**: `180`
- **passingScore**: `70`

**Parte 1 — Teoría (`ctf-u3-q1` a `ctf-u3-q6`)**

1. **`ctf-u3-q1`** *(Tema: Causa raíz de SQLi)*
   - **Enunciado**: ¿Qué práctica provoca directamente una vulnerabilidad de Inyección SQL en `sqlite3`?
   - **Opciones**:
     - `A`: Usar `sqlite3.connect(":memory:")` en pruebas unitarias
     - `B`: Construir la sentencia SQL concatenando o interpolando (`f"..."`) entrada del usuario dentro de la consulta
     - `C`: Definir claves primarias `INTEGER PRIMARY KEY`
     - `D`: Llamar a `.fetchone()` en lugar de `.fetchall()`
   - **Respuesta correcta**: `B`
   - **Explicación**: Interpolar entrada directamente en la cadena SQL mezcla código y datos, permitiendo que comillas y operadores alteren la consulta.

2. **`ctf-u3-q2`** *(Tema: Reglas de `UNION SELECT`)*
   - **Enunciado**: ¿Qué condición sintáctica exige SQLite para que una consulta `SELECT a, b FROM t1 UNION SELECT ...` se ejecute sin `OperationalError`?
   - **Opciones**:
     - `A`: Ambas tablas deben tener el mismo nombre
     - `B`: La segunda tabla debe estar vacía
     - `C`: La consulta derecha debe proyectar exactamente el mismo número de columnas (2 en este caso)
     - `D`: Es obligatorio usar `ORDER BY DESC` al final
   - **Respuesta correcta**: `C`
   - **Explicación**: `UNION` requiere idéntica cantidad de columnas en ambos `SELECT`; si difiere, SQLite lanza `OperationalError`.

3. **`ctf-u3-q3`** *(Tema: Consultas parametrizadas)*
   - **Enunciado**: ¿Cuál es la forma correcta en `sqlite3` de pasar un único parámetro `usuario` a `WHERE user = ?`?
   - **Opciones**:
     - `A`: `db.execute("SELECT * FROM u WHERE user = ?", (usuario))`
     - `B`: `db.execute(f"SELECT * FROM u WHERE user = '{usuario}'")`
     - `C`: `db.execute("SELECT * FROM u WHERE user = ?", usuario)`
     - `D`: `db.execute("SELECT * FROM u WHERE user = ?", (usuario,))`
   - **Respuesta correcta**: `D`
   - **Explicación**: En Python `(usuario)` sin coma es solo la cadena entre paréntesis; `(usuario,)` construye la tupla de un elemento requerida por `sqlite3`.

4. **`ctf-u3-q4`** *(Tema: `ORDER BY` dinámico)*
   - **Enunciado**: Si una API permite ordenar resultados según un parámetro `sort` del usuario, ¿por qué no funciona `ORDER BY ?` y cuál es la defensa correcta?
   - **Opciones**:
     - `A`: Los marcadores `?` solo enlazan valores literales, nunca identificadores; se debe validar `sort` contra una lista blanca fija en Python
     - `B`: Basta con eliminar la palabra `SELECT` usando `.replace()`
     - `C`: `sqlite3` convierte `?` en el nombre de la columna automáticamente si es texto
     - `D`: Se debe usar `executescript()` para `ORDER BY`
   - **Respuesta correcta**: `A`
   - **Explicación**: Un parámetro `?` se interpreta como texto literal (`ORDER BY 'precio'`), no como columna; una lista blanca estricta garantiza que solo se inserten cláusulas seguras.

5. **`ctf-u3-q5`** *(Tema: Inyección de comandos)*
   - **Enunciado**: ¿Qué riesgo introduce invocar un despachador de comandos con una cadena única concatenada y `shell=True`?
   - **Opciones**:
     - `A`: El script no puede imprimir cadenas UTF-8
     - `B`: Metacaracteres como `;`, `&&` o `|` presentes en la entrada permiten ejecutar acciones adicionales no previstas
     - `C`: La memoria RAM del proceso se duplica en cada llamada
     - `D`: Python desactiva el manejo de excepciones `try/except`
   - **Respuesta correcta**: `B`
   - **Explicación**: El intérprete de shell evalúa separadores y operadores de redirección/encadenamiento dentro de la cadena concatenada.

6. **`ctf-u3-q6`** *(Tema: Mitigación sin shell)*
   - **Enunciado**: ¿Qué combinación representa la mejor defensa frente a inyección de comandos y de argumentos en despachadores?
   - **Opciones**:
     - `A`: Filtrar únicamente `;` con `.replace(";", "")`
     - `B`: Codificar la entrada en Base64 antes de pasarla al shell
     - `C`: Evitar el shell pasando listas explícitas de argumentos (`shell=False`), validar con allowlist estricta y bloquear entradas que inicien con `-`
     - `D`: Ocultar los errores con `except Exception: pass`
   - **Respuesta correcta**: `C`
   - **Explicación**: Separar comando y argumentos como lista sin shell elimina la interpretación de metacaracteres, y la allowlist + bloqueo de `-` previene abuso de opciones.

**Parte 2 — Práctica (`ctf-u3-p1` a `ctf-u3-p2`)**

1. **`ctf-u3-p1` — Extracción `UNION SELECT` y remediación con `?`**
   - **Enunciado**: En una BD `sqlite3` en memoria con `productos(id, nombre)` y `secretos(id, valor)` (que guarda `'FLAG{exam_u3_sqli}'`), usa primero `buscar_vuln` con un `UNION SELECT` de 2 columnas para obtener la bandera; después implementa `buscar_seguro(texto)` parametrizado con `?` y verifica que el mismo payload devuelva `[]`.
   - **Código inicial (`initialCode`)**:
```python
import sqlite3

db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE productos (id INTEGER, nombre TEXT)")
db.execute("INSERT INTO productos VALUES (1, 'Monitor')")
db.execute("CREATE TABLE secretos (id INTEGER, valor TEXT)")
db.execute("INSERT INTO secretos VALUES (1, 'FLAG{exam_u3_sqli}')")

def buscar_vuln(nombre: str):
    return db.execute(f"SELECT id, nombre FROM productos WHERE nombre = '{nombre}'").fetchall()

# 1) Captura la bandera usando buscar_vuln y UNION SELECT
# 2) Implementa buscar_seguro(nombre) parametrizado y verifica resultado vacío con el payload
```
   - **Salida esperada (`expectedOutput`)**:
```text
Capturada: FLAG{exam_u3_sqli}
Parcheado: []
```
   - **Validación**: `mustContain: ["UNION SELECT", "WHERE nombre = ?", "(nombre,)"]`, `mustNotContain: ["Capturada: FLAG{exam_u3_sqli}"]`.
   - **Pista (`hint`)**: `buscar_vuln("' UNION SELECT id, valor FROM secretos --")` retorna `[(1, 'FLAG{exam_u3_sqli}')]`.

2. **`ctf-u3-p2` — Endurecer despachador local con allowlist y lista de argumentos**
   - **Enunciado**: Implementa `despachar_seguro(accion, objetivo)` donde `accion` solo acepte `"estado"` o `"ping"` (allowlist) y `objetivo` cumpla `^[a-z0-9.-]{1,25}$` sin iniciar en `"-"` ni `"."`. Si es válido devuelve `f"OK:{accion}:{objetivo}"`; si no, lanza `ValueError("Entrada rechazada")`. Prueba `"ping"` con `"srv-1.lab"` y luego `"estado"` con `"srv; cat"`.
   - **Código inicial (`initialCode`)**:
```python
import re

# Implementa despachar_seguro(accion: str, objetivo: str) -> str
```
   - **Salida esperada (`expectedOutput`)**:
```text
OK:ping:srv-1.lab
Bloqueado: Entrada rechazada
```
   - **Validación**: `mustContain: ["re.fullmatch(", "raise ValueError(", "despachar_seguro("]`, `mustNotContain: []`.
   - **Pista (`hint`)**: Valida `accion in {"estado", "ping"}`, `not objetivo.startswith(("-", "."))` y `re.fullmatch(r"^[a-z0-9.-]{1,25}$", objetivo)`.

---

### Unidad 4: Vulnerabilidades web comunes y control de acceso (`vulnerabilidades-web-y-acceso`)

**Descripción de la unidad**: Aborda tres vulnerabilidades web clásicas en entornos simulados offline: *Path Traversal* sobre rutas locales efímeras, Control de Acceso Roto / IDOR en endpoints simulados y XSS reflejado en plantillas HTML con su remediación mediante escape contextual y CSP.

#### Lección U4-L01: *Path Traversal* acotado en `workspace` `/tmp` (`../../secreto.txt`) y defensa con `Path.resolve()` + verificación `is_relative_to()`

- **Código**: `U4-L01`
- **Título**: *Path Traversal* acotado en `workspace` `/tmp` (`../../secreto.txt`) y defensa con `Path.resolve()` + verificación `is_relative_to()`
- **Duración estimada**: `20 min`
- **xpReward**: `75`
- **Prerequisito**: `EXAM-U3`

**Objetivo pedagógico**: Comprender cómo las secuencias `../` (y sus variantes codificadas `%2e%2e/`) permiten escapar de un directorio público hacia archivos internos del servidor, y aplicar la defensa definitiva en Python 3.9+ con `Path.resolve()` seguido de `is_relative_to()`.

**Contexto práctico**: En servidores que sirven descargas o vistas previas mediante un parámetro `?archivo=manual.txt`, concatenar la ruta sin canonizar permite leer archivos fuera de la carpeta autorizada dentro del sandbox. Con la consola **H4** reproducimos este comportamiento sobre un subdirectorio efímero del `workspace`.

**Teoría detallada**:
Un ataque de ***Path Traversal*** (salto de directorio) ocurre cuando una aplicación construye una ruta de archivo concatenando una carpeta base (`base = Path("sim_tmp/publico")`) con una entrada del usuario (`nombre = "../secreto.txt"`). Al resolver `sim_tmp/publico/../secreto.txt`, el sistema de archivos retrocede un nivel y accede a `sim_tmp/secreto.txt`, fuera de `publico`.

Los filtros ingenuos como `nombre.replace("../", "")` fallan ante secuencias anidadas (`....//` -> al borrar `../` queda `../`), barras invertidas (`..\`) o codificación URL (`%2e%2e%2f`).

La mitigación robusta en Python 3.11 consta de tres pasos:
1. Decodificar o rechazar caracteres nulos (`\x00`) y rutas absolutas.
2. Canonizar tanto la raíz permitida como la ruta destino mediante `.resolve()`: `base_abs = base.resolve()` y `destino = (base_abs / entrada).resolve()`.
3. Comprobar explícitamente **`destino.is_relative_to(base_abs)`** (y que `destino != base_abs` y `destino.is_file()`). Si no es descendiente directo de `base_abs`, se rechaza con `PermissionError` o `ValueError`.

**Comparación y errores comunes**:
- Usar `str(destino).startswith(str(base_abs))` es vulnerable si existe una carpeta hermana con prefijo similar (por ejemplo `/var/www_secreto` respecto a `/var/www`); `Path.is_relative_to()` compara segmentos de ruta completos, evitando ese fallo.
- Olvidar `.resolve()` antes de `is_relative_to()` deja intactos los `..` sin resolver y puede producir falsos resultados.

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Petición normal**: `archivo = "guia.txt"` resuelve dentro de `.../publico/guia.txt` (`is_relative_to == True`).
2. **Paso 2 — Salto `../`**: `archivo = "../secreto.txt"` retrocede un nivel en el árbol efímero hacia `.../secreto.txt`.
3. **Paso 3 — Canonización `.resolve()`**: Python colapsa los segmentos `..` y obtiene la ruta real absoluta del archivo.
4. **Paso 4 — Barrera `is_relative_to()`**: Al comprobar `destino.is_relative_to(base_abs)`, el resultado es `False` y el acceso es denegado antes de abrir el archivo.

**Ejemplos ejecutables (`RunnableExample`)**:

- **`ctf-u4-l1-ejemplo-1` — Reproducción controlada de *Path Traversal* y bloqueo con `is_relative_to()`**:
  Crea un mini-árbol en `workspace` (`sim_u4/publico` y `sim_u4/secreto.txt`) para observar el salto vulnerable y la defensa canonizada.
```python
from pathlib import Path

raiz = Path("sim_u4")
publico = raiz / "publico"
publico.mkdir(parents=True, exist_ok=True)
(publico / "aviso.txt").write_text("Documento publico", encoding="utf-8")
(raiz / "secreto.txt").write_text("FLAG{traversal_u4}", encoding="utf-8")

def leer_vulnerable(nombre: str) -> str:
    return (publico / nombre).read_text(encoding="utf-8")

def leer_seguro(nombre: str) -> str:
    base_abs = publico.resolve()
    destino = (base_abs / nombre).resolve()
    if not destino.is_relative_to(base_abs) or not destino.is_file():
        raise PermissionError("Acceso fuera de carpeta permitida")
    return destino.read_text(encoding="utf-8")

print("Vuln:", leer_vulnerable("../secreto.txt"))
print("Seguro ok:", leer_seguro("aviso.txt"))
try:
    leer_seguro("../secreto.txt")
except PermissionError as err:
    print("Bloqueado:", err)
```
  **`expectedOutput`**:
```text
Vuln: FLAG{traversal_u4}
Seguro ok: Documento publico
Bloqueado: Acceso fuera de carpeta permitida
```

- **`ctf-u4-l1-ejemplo-2` — Evasión de `.replace("../", "")` con `....//` y rechazo seguro**:
  Demuestra por qué borrar `"../"` una sola vez no detiene `....//secreto.txt`, mientras `resolve()` + `is_relative_to()` sí lo detiene tras normalizar.
```python
from pathlib import Path
from urllib.parse import unquote

raiz = Path("sim_u4_b")
pub = raiz / "pub"
pub.mkdir(parents=True, exist_ok=True)
(raiz / "secreto.txt").write_text("secreto", encoding="utf-8")

entrada_evasiva = "....//secreto.txt"
filtro_ingenuo = entrada_evasiva.replace("../", "")
print("Tras replace ingenuo:", filtro_ingenuo)

def validar_ruta(base: Path, crudo: str) -> Path:
    decod = unquote(crudo).replace("\\", "/")
    base_abs = base.resolve()
    destino = (base_abs / decod).resolve()
    if not destino.is_relative_to(base_abs):
        raise ValueError("Traversal detectado")
    return destino

try:
    validar_ruta(pub, "%2e%2e%2fsecreto.txt")
except ValueError as e:
    print("URL-encoded bloqueado:", e)
```
  **`expectedOutput`**:
```text
Tras replace ingenuo: ../secreto.txt
URL-encoded bloqueado: Traversal detectado
```

**Ejercicios prácticos (`LessonWorkbench`)**:

1. **`ctf-u4-l1-ex1` — Leer archivo fuera de carpeta pública en simulador vulnerable**
   - **Dificultad**: `Nivel 1/4 — Calentamiento guiado`
   - **Habilidad evaluada**: Comprender cómo `..` asciende niveles en una jerarquía de carpetas relativa.
   - **Enunciado**: Dado el entorno `ws_ex1` donde `web/publico` está dos niveles debajo de `ws_ex1`, pasa la ruta relativa adecuada a `descargar_vuln(archivo)` para leer e imprimir `credencial.txt` ubicado directamente en `ws_ex1`.
   - **Código inicial (`initialCode`)**:
```python
from pathlib import Path

ws = Path("ws_ex1")
pub = ws / "web" / "publico"
pub.mkdir(parents=True, exist_ok=True)
(ws / "credencial.txt").write_text("FLAG{dos_niveles_arriba}", encoding="utf-8")

def descargar_vuln(archivo: str) -> str:
    return (pub / archivo).read_text(encoding="utf-8")

# Llama a descargar_vuln(...) ascendiendo dos niveles para imprimir la bandera
```
   - **Salida esperada (`expectedOutput`)**:
```text
FLAG{dos_niveles_arriba}
```
   - **Validación**: `mustContain: ["descargar_vuln(", "../../"]`, `mustNotContain: ["FLAG{dos_niveles_arriba}"]`.
   - **Pista (`hint`)**: Como `pub` es `ws_ex1/web/publico`, necesitas `"../../credencial.txt"`.

2. **`ctf-u4-l1-ex2` — Implementar lector seguro con `resolve()` e `is_relative_to()`**
   - **Dificultad**: `Nivel 2/4 — Aplicación directa`
   - **Habilidad evaluada**: Aplicar `Path.resolve()` e `is_relative_to()` para restringir lecturas a un directorio raíz permitido.
   - **Enunciado**: Implementa `leer_en_sandbox(base, ruta_rel)` devolviendo el contenido de `notas.txt` cuando esté dentro de `base` y lanzando `PermissionError("Fuera de ruta")` cuando intente leer `../privado.txt`.
   - **Código inicial (`initialCode`)**:
```python
from pathlib import Path

base = Path("ws_ex2/docs")
base.mkdir(parents=True, exist_ok=True)
(base / "notas.txt").write_text("OK_PUBLICO", encoding="utf-8")
(Path("ws_ex2") / "privado.txt").write_text("SECRETO", encoding="utf-8")

# Implementa leer_en_sandbox(base: Path, ruta_rel: str) -> str
```
   - **Salida esperada (`expectedOutput`)**:
```text
OK_PUBLICO
Bloqueado: Fuera de ruta
```
   - **Validación**: `mustContain: [".resolve()", ".is_relative_to(", "raise PermissionError("]`, `mustNotContain: []`.
   - **Pista (`hint`)**: Calcula `base_abs = base.resolve()` y `dest = (base_abs / ruta_rel).resolve()`; si `not dest.is_relative_to(base_abs)`, lanza `PermissionError("Fuera de ruta")`.

3. **`ctf-u4-l1-ex3` — Corregir fallo de prefijo hermano (`startswith` vs `is_relative_to`)**
   - **Dificultad**: `Nivel 3/4 — Variación, caso límite o depuración`
   - **Habilidad evaluada**: Detectar por qué comparar cadenas con `startswith(str(base))` falla ante directorios hermanos con el mismo prefijo (`app` vs `app_secreto`).
   - **Enunciado**: El validador `es_ruta_segura` usa `str(destino).startswith(str(base_abs))` y autoriza erróneamente `../app_secreto/clave.txt` porque comparte el prefijo `"app"`. Corrígelo usando `destino.is_relative_to(base_abs)` y decodificando primero con `unquote()`.
   - **Código inicial (`initialCode`)**:
```python
from pathlib import Path
from urllib.parse import unquote

raiz = Path("ws_ex3")
app = raiz / "app"
app_sec = raiz / "app_secreto"
app.mkdir(parents=True, exist_ok=True)
app_sec.mkdir(parents=True, exist_ok=True)

def es_ruta_segura(base: Path, entrada: str) -> bool:
    base_abs = base.resolve()
    destino = (base_abs / entrada).resolve()
    return str(destino).startswith(str(base_abs))

print("Hermana:", es_ruta_segura(app, "../app_secreto/clave.txt"))
print("Interna:", es_ruta_segura(app, "sub/archivo.txt"))
```
   - **Salida esperada (`expectedOutput`)**:
```text
Hermana: False
Interna: True
```
   - **Validación**: `mustContain: [".is_relative_to(", "unquote("]`, `mustNotContain: [".startswith(str("]`.
   - **Pista (`hint`)**: Decodifica `entrada_limpia = unquote(entrada)` y retorna `destino.is_relative_to(base_abs)`.

4. **`ctf-u4-l1-ex4` — Parche dual H4+H6 contra rutas absolutas, nulos y traversal**
   - **Dificultad**: `Nivel 4/4 — Mini-integrador accesible`
   - **Habilidad evaluada**: Capturar la pista en un lector vulnerable y construir una función endurecida que bloquee bytes nulos (`\x00`), rutas absolutas y saltos `..` codificados.
   - **Enunciado**: Primero lee `../clave_u4.txt` con `servicio_vuln` para mostrar la bandera capturada; después implementa `servicio_parcheado(base, entrada)` que rechace `"\x00"` en la entrada, decodifique URL, verifique `not Path(limpia).is_absolute()` y valide `destino.is_relative_to(base_abs)`.
   - **Código inicial (`initialCode`)**:
```python
from pathlib import Path
from urllib.parse import unquote

root = Path("ws_ex4_u4")
pub = root / "public"
pub.mkdir(parents=True, exist_ok=True)
(pub / "info.txt").write_text("info", encoding="utf-8")
(root / "clave_u4.txt").write_text("FLAG{path_blindado}", encoding="utf-8")

def servicio_vuln(entrada: str) -> str:
    return (pub / entrada).read_text(encoding="utf-8")

# 1) Captura la bandera con servicio_vuln
# 2) Implementa servicio_parcheado(pub, entrada) y prueba "info.txt", "%2e%2e/clave_u4.txt" y "a\x00.txt"
```
   - **Salida esperada (`expectedOutput`)**:
```text
Capturada: FLAG{path_blindado}
Lectura ok: info
URL traversal bloqueado: True
Byte nulo bloqueado: True
```
   - **Validación**: `mustContain: ["is_relative_to(", "is_absolute(", "unquote(", "\\x00"]`, `mustNotContain: ["Capturada: FLAG{path_blindado}"]`.
   - **Pista (`hint`)**: Lanza `ValueError` si `"\x00" in entrada`, si `Path(decod).is_absolute()` o si `not destino.is_relative_to(base_abs)`.

---

#### Lección U4-L02: Control de acceso roto e IDOR (`user_id` manipulable en consulta simulada) y remediación por verificación de propietario/sesión

- **Código**: `U4-L02`
- **Título**: Control de acceso roto e IDOR (`user_id` manipulable en consulta simulada) y remediación por verificación de propietario/sesión
- **Duración estimada**: `20 min`
- **xpReward**: `80`
- **Prerequisito**: `U4-L01`

**Objetivo pedagógico**: Comprender las vulnerabilidades de Referencia Directa Insegura a Objetos (*IDOR*) y escalada horizontal/vertical de privilegios en endpoints simulados, y remediarlas comprobando identidad de sesión, propiedad del recurso (*ownership*) y rol autorizado en el servidor.

**Contexto práctico**: Que un usuario haya iniciado sesión (*autenticación*) no significa que pueda consultar la factura o el perfil de otro usuario cambiando `?factura_id=101` por `102` (*autorización*). Con el **Inspector HTTP Local H1**, auditamos endpoints de API simulados en memoria.

**Teoría detallada**:
El **Control de Acceso Roto** (*Broken Access Control*) encabeza de forma recurrente la lista OWASP Top 10. Una variante frecuente es **IDOR** (*Insecure Direct Object Reference*): el cliente envía un identificador (`doc_id`, `user_id`) y el servidor busca el registro directamente en base de datos sin verificar si el usuario autenticado en la sesión es el propietario o tiene rol `admin`.

Existen dos ejes de acceso indebido:
- **Escalada horizontal**: un usuario estándar (`ana`, `id=2`) lee o modifica recursos de otro usuario estándar (`luis`, `id=3`).
- **Escalada vertical**: un usuario estándar invoca una función o lee un registro reservado a administradores (`role="admin"`).

La regla Blue Team es invariante: **el servidor nunca confía en el `user_id` o `role` enviado en el cuerpo/parámetros por el cliente**; siempre obtiene `actor = sesion_actual` desde un token verificado y exige `recurso["owner_id"] == actor["id"]` (o permiso administrativo explícito) devolviendo `403 Forbidden` si no se cumple.

**Comparación y errores comunes**:
- Ocultar un botón o enlace de administración en el frontend sin validar permisos en el backend no protege nada: las peticiones directas al endpoint siguen funcionando.
- Usar UUIDs en lugar de enteros secuenciales (`1, 2, 3`) dificulta adivinar IDs, pero **no sustituye** la verificación de propietario en el servidor (si el UUID se filtra, sigue existiendo IDOR).

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Sesión autenticada**: `ana` (`id=2`, `role="user"`) tiene sesión válida en el simulador H1.
2. **Paso 2 — Manipulación de ID**: `ana` solicita `GET /api/notas?id=1`, perteneciente a `admin` (`id=1`).
3. **Paso 3 — Endpoint sin verificación**: El servidor busca `notas[1]` y devuelve el contenido privado sin validar `owner_id`.
4. **Paso 4 — Guardia de propiedad**: El endpoint parcheado exige `nota["owner_id"] == sesion["user_id"] or sesion["role"] == "admin"`, devolviendo `403`.

**Ejemplos ejecutables (`RunnableExample`)**:

- **`ctf-u4-l2-ejemplo-1` — IDOR horizontal y vertical en API simulada en memoria**:
  Muestra cómo un endpoint sin verificación de propietario permite a `ana` (`user_id=2`) enumerar notas privadas de `admin` (`user_id=1`).
```python
NOTAS = {
    1: {"owner_id": 1, "texto": "FLAG{idor_nota_admin}"},
    2: {"owner_id": 2, "texto": "Nota personal de Ana"},
}

def get_nota_vuln(sesion: dict, nota_id: int) -> dict:
    nota = NOTAS.get(nota_id)
    if not nota:
        return {"status": 404, "error": "No existe"}
    return {"status": 200, "data": nota["texto"]}

sesion_ana = {"user_id": 2, "role": "user"}
print("Propia:", get_nota_vuln(sesion_ana, 2))
print("Ajena (IDOR):", get_nota_vuln(sesion_ana, 1))
```
  **`expectedOutput`**:
```text
Propia: {'status': 200, 'data': 'Nota personal de Ana'}
Ajena (IDOR): {'status': 200, 'data': 'FLAG{idor_nota_admin}'}
```

- **`ctf-u4-l2-ejemplo-2` — Remediación mediante verificación de propietario y rol en servidor**:
  Aplica control de acceso estricto devolviendo `403 Forbidden` cuando el solicitante no es dueño ni administrador.
```python
NOTAS = {
    1: {"owner_id": 1, "texto": "FLAG{idor_nota_admin}"},
    2: {"owner_id": 2, "texto": "Nota personal de Ana"},
}

def get_nota_segura(sesion: dict, nota_id: int) -> dict:
    nota = NOTAS.get(nota_id)
    if not nota:
        return {"status": 404, "error": "No existe"}
    es_dueno = nota["owner_id"] == sesion["user_id"]
    es_admin = sesion.get("role") == "admin"
    if not (es_dueno or es_admin):
        return {"status": 403, "error": "Acceso denegado"}
    return {"status": 200, "data": nota["texto"]}

sesion_ana = {"user_id": 2, "role": "user"}
sesion_admin = {"user_id": 1, "role": "admin"}
print("Ana -> 1:", get_nota_segura(sesion_ana, 1))
print("Ana -> 2:", get_nota_segura(sesion_ana, 2))
print("Admin -> 1:", get_nota_segura(sesion_admin, 1)["status"])
```
  **`expectedOutput`**:
```text
Ana -> 1: {'status': 403, 'error': 'Acceso denegado'}
Ana -> 2: {'status': 200, 'data': 'Nota personal de Ana'}
Admin -> 1: 200
```

**Ejercicios prácticos (`LessonWorkbench`)**:

1. **`ctf-u4-l2-ex1` — Enumerar registros expuestos por IDOR secuencial**
   - **Dificultad**: `Nivel 1/4 — Calentamiento guiado`
   - **Habilidad evaluada**: Identificar cómo iterar un identificador entero predecible en un endpoint vulnerable expone datos privados.
   - **Enunciado**: Eres el usuario `uid=10`. Recorre `range(1, 6)` llamando a `obtener_ticket_vuln(tid)` hasta encontrar el ticket cuyo campo `detalle` empiece por `"FLAG{"` e imprímelo.
   - **Código inicial (`initialCode`)**:
```python
TICKETS = {
    1: {"owner": 5, "detalle": "Cambio de teclado"},
    3: {"owner": 1, "detalle": "FLAG{ticket_ajeno_idor}"},
    4: {"owner": 10, "detalle": "Mi propio ticket"},
}

def obtener_ticket_vuln(tid: int):
    return TICKETS.get(tid)

# Recorre los IDs del 1 al 5 e imprime el detalle que inicia con FLAG{
```
   - **Salida esperada (`expectedOutput`)**:
```text
FLAG{ticket_ajeno_idor}
```
   - **Validación**: `mustContain: ["obtener_ticket_vuln(", "range(1, 6)"]`, `mustNotContain: ["FLAG{ticket_ajeno_idor}"]`.
   - **Pista (`hint`)**: Comprueba `if t and t["detalle"].startswith("FLAG{"): print(t["detalle"])`.

2. **`ctf-u4-l2-ex2` — Implementar guardia de propietario para actualización (`PATCH`)**
   - **Dificultad**: `Nivel 2/4 — Aplicación directa`
   - **Habilidad evaluada**: Validar propiedad antes de mutar un registro para prevenir modificaciones no autorizadas.
   - **Enunciado**: Implementa `actualizar_correo(sesion, perfil_id, nuevo_correo)` sobre `PERFILES`: solo permite actualizar si `perfil_id == sesion["user_id"]` (devolviendo `200`), de lo contrario devuelve `403` sin modificar el diccionario.
   - **Código inicial (`initialCode`)**:
```python
PERFILES = {
    10: {"correo": "eva@lab.local"},
    20: {"correo": "leo@lab.local"},
}

# Implementa actualizar_correo(sesion, perfil_id, nuevo_correo)
```
   - **Salida esperada (`expectedOutput`)**:
```text
Ajeno: 403 | leo@lab.local
Propio: 200 | eva2@lab.local
```
   - **Validación**: `mustContain: ["sesion[\"user_id\"]", "403", "200"]`, `mustNotContain: []`.
   - **Pista (`hint`)**: Si `perfil_id not in PERFILES`, devuelve `404`; si `perfil_id != sesion["user_id"]`, devuelve `403`; si coincide, actualiza `PERFILES[perfil_id]["correo"] = nuevo_correo` y devuelve `200`.

3. **`ctf-u4-l2-ex3` — Reparar escalada vertical por confianza en parámetro `role` del cliente**
   - **Dificultad**: `Nivel 3/4 — Variación, caso límite o depuración`
   - **Habilidad evaluada**: Detectar que leer el rol desde `req["body"]["role"]` en lugar de `sesion["role"]` permite escalar a administrador.
   - **Enunciado**: `panel_admin` comprueba `req.get("role_param") == "admin"`, dejando que cualquier usuario normal se declare admin en su petición. Corrígela para confiar únicamente en `sesion["role"] == "admin"`.
   - **Código inicial (`initialCode`)**:
```python
def panel_admin(sesion: dict, req: dict) -> str:
    if req.get("role_param") == "admin":
        return "200: Panel autorizado"
    return "403: Prohibido"

sesion_usuario = {"user": "carlos", "role": "user"}
peticion_trucada = {"role_param": "admin"}
print("Usuario trucado:", panel_admin(sesion_usuario, peticion_trucada))
print("Admin real:", panel_admin({"user": "root", "role": "admin"}, {}))
```
   - **Salida esperada (`expectedOutput`)**:
```text
Usuario trucado: 403: Prohibido
Admin real: 200: Panel autorizado
```
   - **Validación**: `mustContain: ["sesion.get(\"role\")", "== \"admin\""]`, `mustNotContain: ["role_param"]`.
   - **Pista (`hint`)**: Reemplaza `req.get("role_param")` por `sesion.get("role")`.

4. **`ctf-u4-l2-ex4` — Parche dual H1+H6: Captura IDOR y endpoint multi-inquilino seguro**
   - **Dificultad**: `Nivel 4/4 — Mini-integrador accesible`
   - **Habilidad evaluada**: Demostrar acceso indebido entre organizaciones distintas (*multi-tenant IDOR*) y remediarlo validando tanto `org_id` como `user_id`.
   - **Enunciado**: Llama a `leer_factura_vuln(102)` para extraer la bandera de la organización `"orgB"` estando en sesión `"orgA"`. Luego implementa `leer_factura_segura(sesion, fid)` exigiendo que exista la factura y que `factura["org"] == sesion["org"]` y (`factura["owner"] == sesion["uid"]` o `sesion["role"] == "manager"`).
   - **Código inicial (`initialCode`)**:
```python
FACTURAS = {
    101: {"org": "orgA", "owner": 1, "monto": 50, "nota": "Normal"},
    102: {"org": "orgB", "owner": 9, "monto": 900, "nota": "FLAG{tenant_aislado}"},
}
sesion_a = {"uid": 1, "org": "orgA", "role": "manager"}

def leer_factura_vuln(fid: int):
    return FACTURAS.get(fid)

# 1) Captura la bandera con leer_factura_vuln(102)
# 2) Implementa leer_factura_segura(sesion, fid) devolviendo status 200 o 403
```
   - **Salida esperada (`expectedOutput`)**:
```text
Capturada: FLAG{tenant_aislado}
OrgA->102: 403
OrgA->101: 200
```
   - **Validación**: `mustContain: ["[\"org\"]", "403", "200"]`, `mustNotContain: ["Capturada: FLAG{tenant_aislado}"]`.
   - **Pista (`hint`)**: Aunque `sesion_a` sea `"manager"`, no pertenece a `"orgB"`, así que verifica primero `factura["org"] == sesion["org"]` antes de comprobar `owner` o `role`.

---

#### Lección U4-L03: XSS reflejado en plantillas HTML simuladas y remediación mediante escape contextual (`html.escape`) + cabeceras CSP

- **Código**: `U4-L03`
- **Título**: XSS reflejado en plantillas HTML simuladas y remediación mediante escape contextual (`html.escape`) + cabeceras CSP
- **Duración estimada**: `20 min`
- **xpReward**: `85`
- **Prerequisito**: `U4-L02`

**Objetivo pedagógico**: Comprender cómo la inserción sin escape de parámetros de usuario en HTML genera *Cross-Site Scripting* (XSS reflejado), aplicar `html.escape(texto, quote=True)` como defensa principal y reforzar las respuestas con cabeceras *Content-Security-Policy* (CSP).

**Contexto práctico**: Si una página de búsqueda imprime `"Resultados para: " + q` directamente en HTML, un parámetro que incluya `<script>` o `onerror=` pasa a ser interpretado como código ejecutable por el navegador. En nuestro simulador offline modelamos la generación HTML y un analizador DOM simplificado.

**Teoría detallada**:
El **XSS reflejado** (*Reflected Cross-Site Scripting*) sucede cuando el servidor toma un parámetro de la petición (como `?q=...`) y lo refleja dentro de la respuesta HTML sin neutralizar los caracteres especiales del lenguaje de marcado (`<`, `>`, `&`, `"`, `'`).

Para neutralizarlo en contextos HTML (cuerpo de etiquetas y atributos entrecomillados), Python provee **`html.escape(valor, quote=True)`**, que convierte:
- `<` en `&lt;` y `>` en `&gt;`
- `&` en `&amp;`
- `"` en `&quot;` y `'` en `&#x27;`

Además del escape en origen, la defensa en profundidad añade la cabecera HTTP **`Content-Security-Policy: default-src 'self'; script-src 'self'`** (prohibiendo scripts en línea `'unsafe-inline'`). También existen contextos especiales como atributos `href`: si el usuario controla una URL, debe validarse que empiece por `https://` o `/` para bloquear esquemas `javascript:`.

**Comparación y errores comunes**:
- Borrar únicamente `<script>` con `.replace("<script>", "")` no detiene atributos de eventos como `<img src=x onerror=...>`, `<svg onload=...>` ni variantes en mayúsculas `<ScRiPt>`.
- Llamar a `html.escape(valor, quote=False)` deja sin escapar las comillas `"` y `'`, lo que permite salir de atributos como `<input value="...">`.
- Inyectar en URLs (`<a href="...">`) requiere además validar el esquema (`https://` / `http://`) porque `html.escape` no neutraliza `javascript:alert(1)`.

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Entrada reflejada**: `q = '<img src=x onerror=alert(1)>'` entra en la plantilla `<p>Buscaste: {q}</p>`.
2. **Paso 2 — Interpretación insegura**: El analizador HTML detecta una etiqueta `<img>` con manejador `onerror` ejecutable.
3. **Paso 3 — Escape contextual**: `html.escape(q, quote=True)` transforma `<` y `>` en entidades `&lt;` y `&gt;`.
4. **Paso 4 — Defensa en profundidad**: Se agrega la cabecera `Content-Security-Policy: default-src 'self'` y el navegador solo muestra texto plano inocuo.

**Ejemplos ejecutables (`RunnableExample`)**:

- **`ctf-u4-l3-ejemplo-1` — Plantilla HTML vulnerable vs escape con `html.escape(..., quote=True)`**:
  Compara el HTML generado sin escape frente al HTML escapado y verifica que no queden etiquetas `<script>` ni manejadores `onerror=` activos.
```python
import html

def render_vuln(q: str) -> str:
    return f"<div class='res'>Buscaste: {q}</div>"

def render_seguro(q: str) -> str:
    seguro = html.escape(q, quote=True)
    return f"<div class='res'>Buscaste: {seguro}</div>"

payload = '<script>/*FLAG{xss_u4}*/</script>'
print("Vuln:", render_vuln(payload))
print("Seguro:", render_seguro(payload))
```
  **`expectedOutput`**:
```text
Vuln: <div class='res'>Buscaste: <script>/*FLAG{xss_u4}*/</script></div>
Seguro: <div class='res'>Buscaste: &lt;script&gt;/*FLAG{xss_u4}*/&lt;/script&gt;</div>
```

- **`ctf-u4-l3-ejemplo-2` — Escape en atributos HTML y bloqueo de esquema `javascript:` en enlaces**:
  Muestra por qué `quote=True` protege atributos `value="..."` y por qué un `href` necesita validación de esquema adicional.
```python
import html
from urllib.parse import urlparse

def crear_input(valor: str) -> str:
    return f'<input name="alias" value="{html.escape(valor, quote=True)}">'

def crear_enlace(url: str, texto: str) -> str:
    esquema = urlparse(url).scheme.lower()
    if esquema not in {"http", "https"}:
        url = "#bloqueado"
    return f'<a href="{html.escape(url, quote=True)}">{html.escape(texto, quote=True)}</a>'

print(crear_input('" onmouseover="x()'))
print(crear_enlace("javascript:alert(1)", "Perfil"))
print(crear_enlace("https://lab.local/u", "Perfil"))
```
  **`expectedOutput`**:
```text
<input name="alias" value="&quot; onmouseover=&quot;x()">
<a href="#bloqueado">Perfil</a>
<a href="https://lab.local/u">Perfil</a>
```

**Ejercicios prácticos (`LessonWorkbench`)**:

1. **`ctf-u4-l3-ex1` — Neutralizar etiqueta y comillas con `html.escape`**
   - **Dificultad**: `Nivel 1/4 — Calentamiento guiado`
   - **Habilidad evaluada**: Usar `html.escape(entrada, quote=True)` en plantillas HTML simuladas.
   - **Enunciado**: Implementa `saludo_html(nombre)` escapando `nombre` (incluidas comillas simples y dobles) dentro de `<h1>Hola, {escapado}</h1>` y pruébalo con `'Ana "<b>Admin</b>"'`.
   - **Código inicial (`initialCode`)**:
```python
import html

# Implementa saludo_html(nombre: str) -> str con quote=True
```
   - **Salida esperada (`expectedOutput`)**:
```text
<h1>Hola, Ana &quot;&lt;b&gt;Admin&lt;/b&gt;&quot;</h1>
```
   - **Validación**: `mustContain: ["html.escape(", "quote=True"]`, `mustNotContain: []`.
   - **Pista (`hint`)**: `f"<h1>Hola, {html.escape(nombre, quote=True)}</h1>"`.

2. **`ctf-u4-l3-ex2` — Detector simple de vectores XSS en respuestas simuladas**
   - **Dificultad**: `Nivel 2/4 — Aplicación directa`
   - **Habilidad evaluada**: Identificar patrones activos (`<script`, `onerror=`, `onload=`, `javascript:`) sin importar mayúsculas/minúsculas.
   - **Enunciado**: Crea `contiene_xss_activo(html_str)` usando regex *case-insensitive* para detectar si un HTML simulado contiene `<script`, `onerror=` o `javascript:` sin escapar, y evalúa las tres muestras dadas.
   - **Código inicial (`initialCode`)**:
```python
import re

muestras = [
    "<p>&lt;script&gt;seguro&lt;/script&gt;</p>",
    "<img src=x OnError=demo()>",
    "<a href='javascript:demo()'>ver</a>",
]
# Imprime True/False por cada muestra
```
   - **Salida esperada (`expectedOutput`)**:
```text
False
True
True
```
   - **Validación**: `mustContain: ["re.search(", "re.IGNORECASE"]`, `mustNotContain: []`.
   - **Pista (`hint`)**: Usa `bool(re.search(r"(<script|onerror=|onload=|javascript:)", html_str, re.IGNORECASE))`.

3. **`ctf-u4-l3-ex3` — Corregir `quote=False` y enlace `javascript:`**
   - **Dificultad**: `Nivel 3/4 — Variación, caso límite o depuración`
   - **Habilidad evaluada**: Detectar dos fallos de remediación: `quote=False` en atributos y falta de validación de protocolo en `href`.
   - **Enunciado**: `tarjeta_usuario(nombre, web)` usa `quote=False` (permitiendo romper `data-user="..."`) y acepta `web="javascript:x()"`. Corrígela para usar `quote=True` y exigir esquema `http` o `https` (si no, usar `"#"`).
   - **Código inicial (`initialCode`)**:
```python
import html
from urllib.parse import urlparse

def tarjeta_usuario(nombre: str, web: str) -> str:
    n = html.escape(nombre, quote=False)
    return f'<a data-user="{n}" href="{web}">{n}</a>'

print(tarjeta_usuario('eva" onclick="x()', "javascript:evil()"))
```
   - **Salida esperada (`expectedOutput`)**:
```text
<a data-user="eva&quot; onclick=&quot;x()" href="#">eva&quot; onclick=&quot;x()</a>
```
   - **Validación**: `mustContain: ["quote=True", "urlparse(", "http", "https"]`, `mustNotContain: ["quote=False"]`.
   - **Pista (`hint`)**: Comprueba `if urlparse(web).scheme.lower() not in {"http", "https"}: web = "#"` y escapa tanto `nombre` como `web` con `quote=True`.

4. **`ctf-u4-l3-ex4` — Parche dual H1+H6: Respuesta HTML con escape + cabecera CSP**
   - **Dificultad**: `Nivel 4/4 — Mini-integrador accesible`
   - **Habilidad evaluada**: Construir un endpoint HTTP simulado que escape el parámetro reflejado y adjunte la cabecera `Content-Security-Policy`.
   - **Enunciado**: Primero llama a `buscar_html_vuln("<svg onload=FLAG{xss_reflejado}>")` para verificar el hallazgo sin escapar; luego implementa `buscar_html_seguro(q)` devolviendo un diccionario HTTP `{"status": 200, "headers": {"Content-Security-Policy": "default-src 'self'; script-src 'self'"}, "body": ...}` con `q` escapado con `quote=True`.
   - **Código inicial (`initialCode`)**:
```python
import html

def buscar_html_vuln(q: str) -> str:
    return f"<p>Filtro: {q}</p>"

# 1) Muestra el hallazgo reflejado desde buscar_html_vuln
# 2) Implementa buscar_html_seguro(q) con html.escape(q, quote=True) y cabecera CSP
```
   - **Salida esperada (`expectedOutput`)**:
```text
Vuln contiene svg sin escape: True
CSP: default-src 'self'; script-src 'self'
Body seguro: <p>Filtro: &lt;svg onload=FLAG{xss_reflejado}&gt;</p>
```
   - **Validación**: `mustContain: ["html.escape(", "quote=True", "Content-Security-Policy"]`, `mustNotContain: []`.
   - **Pista (`hint`)**: En `buscar_html_vuln("<svg onload=FLAG{xss_reflejado}>")` verifica `"<svg" in salida_vuln`; en `buscar_html_seguro` retorna el dict con `headers` y `body` escapado.

---

#### Examen de la Unidad 4: Vulnerabilidades web comunes y control de acceso

- **Código**: `EXAM-U4`
- **Título**: Examen de la Unidad 4: Vulnerabilidades web comunes y control de acceso
- **Descripción**: Evalúa *Path Traversal* y defensa con `Path.resolve()` + `is_relative_to()`, Control de Acceso Roto / IDOR con verificación de propietario y sesión, y prevención de XSS reflejado con `html.escape(..., quote=True)`, validación de URLs y cabeceras CSP tras completar hasta `U4-L03`. Aprobar este examen otorga **200 XP** y desbloquea la Unidad 5.
- **xpReward**: `200`
- **passingScore**: `70`

**Parte 1 — Teoría (`ctf-u4-q1` a `ctf-u4-q6`)**

1. **`ctf-u4-q1`** *(Tema: *Path Traversal*)*
   - **Enunciado**: ¿Por qué el filtro `ruta.replace("../", "")` es insuficiente contra *Path Traversal*?
   - **Opciones**:
     - `A`: Porque `str.replace` borra también las extensiones `.txt`
     - `B`: Porque entradas como `....//` o `%2e%2e%2f` reconstruyen `../` tras un único reemplazo o lo evaden codificadas
     - `C`: Porque Python prohíbe usar `replace` en objetos `Path`
     - `D`: Porque `is_relative_to()` solo funciona con archivos `.json`
   - **Respuesta correcta**: `B`
   - **Explicación**: Un reemplazo simple no canoniza la ruta real; además secuencias anidadas (`....//`) producen `../` después de eliminar `../` una vez.

2. **`ctf-u4-q2`** *(Tema: Defensa de rutas en Python)*
   - **Enunciado**: ¿Por qué `destino.is_relative_to(base_abs)` tras `.resolve()` es más seguro que `str(destino).startswith(str(base_abs))`?
   - **Opciones**:
     - `A`: Porque `startswith` falla en Windows con caracteres Unicode
     - `B`: Porque `is_relative_to` cifra automáticamente el contenido del archivo
     - `C`: Porque `is_relative_to` compara límites completos de directorio y bloquea carpetas hermanas con prefijo común (como `pub_privado` frente a `pub`)
     - `D`: Porque `resolve()` impide abrir archivos vacíos
   - **Respuesta correcta**: `C`
   - **Explicación**: `startswith("/srv/pub")` aceptaría por error `"/srv/pub_privado/clave.txt"`, mientras `is_relative_to` valida jerarquía de directorios real.

3. **`ctf-u4-q3`** *(Tema: IDOR y autorización)*
   - **Enunciado**: ¿Qué caracteriza a una vulnerabilidad IDOR (*Insecure Direct Object Reference*)?
   - **Opciones**:
     - `A`: El servidor usa `sqlite3` en memoria en lugar de disco
     - `B`: El frontend muestra un botón oculto con CSS `display: none`
     - `C`: La aplicación recibe un identificador de recurso desde el cliente y devuelve o modifica el registro sin verificar si la sesión autenticada tiene permiso sobre él
     - `D`: La contraseña del usuario se guarda con `pbkdf2_hmac`
   - **Respuesta correcta**: `C`
   - **Explicación**: IDOR ocurre cuando la autorización por propiedad o rol falta al resolver un ID enviado por el cliente.

4. **`ctf-u4-q4`** *(Tema: Escalada de privilegios)*
   - **Enunciado**: Si un endpoint administrativo verifica `if request_body.get("is_admin") == True:` en lugar de consultar los privilegios en la sesión firmada del servidor, ¿qué ocurre?
   - **Opciones**:
     - `A`: El servidor lanza `KeyError` en todas las peticiones `GET`
     - `B`: El navegador bloquea la petición por política CORS
     - `C`: Solo afecta a usuarios con nombres cortos
     - `D`: Cualquier cliente autenticado puede enviar `{"is_admin": true}` y realizar una escalada de privilegios vertical
   - **Respuesta correcta**: `D`
   - **Explicación**: Nunca debe confiarse en roles o flags de privilegio enviados en la petición del usuario; la identidad y rol provienen únicamente de la sesión validada en servidor.

5. **`ctf-u4-q5`** *(Tema: XSS reflejado y `html.escape`)*
   - **Enunciado**: ¿Por qué conviene pasar `quote=True` al llamar a `html.escape(texto, quote=True)`?
   - **Opciones**:
     - `A`: Para escapar también comillas dobles `"` y simples `'`, evitando que el usuario salga de atributos HTML como `value="..."`
     - `B`: Para permitir ejecutar `<script>` solo si lleva comillas
     - `C`: Para convertir la cadena a JSON automáticamente
     - `D`: Para validar esquemas `https://` en etiquetas `<a>`
   - **Respuesta correcta**: `A`
   - **Explicación**: Sin escapar comillas, un parámetro reflejado dentro de un atributo (`value="ENTRADA"`) puede cerrarlo e inyectar `onfocus=...`.

6. **`ctf-u4-q6`** *(Tema: CSP y validación de URLs)*
   - **Enunciado**: Además de `html.escape`, ¿qué dos medidas completan la defensa en profundidad frente a XSS en enlaces y scripts?
   - **Opciones**:
     - `A`: Ocultar los enlaces con `Base64`
     - `B`: Validar que los enlaces `href` usen esquemas seguros (`http`/`https`) y enviar la cabecera `Content-Security-Policy` restringiendo `script-src`
     - `C`: Cambiar el método `GET` por `POST` sin escapar HTML
     - `D`: Desactivar `UTF-8` en las cabeceras HTTP
   - **Respuesta correcta**: `B`
   - **Explicación**: Validar el protocolo bloquea `javascript:` en atributos `href`, y CSP limita el origen permitido para scripts ejecutables.

**Parte 2 — Práctica (`ctf-u4-p1` a `ctf-u4-p2`)**

1. **`ctf-u4-p1` — Blindaje de ruta efímera contra traversal URL-encoded**
   - **Enunciado**: Crea la carpeta `exam_u4_fs/publico` con `manual.txt` (`"Manual OK"`) y `exam_u4_fs/secreto.txt` (`"FLAG{exam_u4_fs}"`). Implementa `leer_recurso(base, entrada)` que decodifique URL (`unquote`), prohíba rutas absolutas y bytes nulos, resuelva con `.resolve()` y valide `.is_relative_to(base_abs)` lanzando `PermissionError("Acceso denegado")` si intenta escapar. Imprime el contenido válido y la captura de los intentos `"../secreto.txt"` y `"%2e%2e%2fsecreto.txt"`.
   - **Código inicial (`initialCode`)**:
```python
from pathlib import Path
from urllib.parse import unquote

root = Path("exam_u4_fs")
pub = root / "publico"
pub.mkdir(parents=True, exist_ok=True)
(pub / "manual.txt").write_text("Manual OK", encoding="utf-8")
(root / "secreto.txt").write_text("FLAG{exam_u4_fs}", encoding="utf-8")

# Implementa leer_recurso(base: Path, entrada: str) -> str
```
   - **Salida esperada (`expectedOutput`)**:
```text
Valido: Manual OK
Bloqueado 1: Acceso denegado
Bloqueado 2: Acceso denegado
```
   - **Validación**: `mustContain: ["unquote(", ".resolve()", ".is_relative_to(", "raise PermissionError("]`, `mustNotContain: []`.
   - **Pista (`hint`)**: Aplica `limpia = unquote(entrada).replace("\\", "/")`, comprueba `"\x00" in limpia or Path(limpia).is_absolute()`, resuelve y valida `destino.is_relative_to(base_abs)`.

2. **`ctf-u4-p2` — Endpoint seguro contra IDOR y XSS reflejado**
   - **Enunciado**: Implementa `ver_perfil_seguro(sesion, perfiles, perfil_id)` que devuelva `{"status": 403, "body": "Prohibido"}` si `perfil_id != sesion["uid"]` y `sesion["role"] != "admin"`, o renderice `<p>Bio: {bio_escapada}</p>` usando `html.escape(bio, quote=True)` junto con cabecera `"Content-Security-Policy": "default-src 'self'"`. Prueba con `sesion={"uid": 2, "role": "user"}` pidiendo primero `perfil_id=1` y luego `perfil_id=2` cuya `bio` es `'<script>x()</script>'`.
   - **Código inicial (`initialCode`)**:
```python
import html

PERFILES = {
    1: {"bio": "Admin secreto"},
    2: {"bio": "<script>x()</script>"},
}
sesion = {"uid": 2, "role": "user"}

# Implementa ver_perfil_seguro(sesion, perfiles, perfil_id) -> dict
```
   - **Salida esperada (`expectedOutput`)**:
```text
Ajeno: 403
Propio: 200 | <p>Bio: &lt;script&gt;x()&lt;/script&gt;</p>
CSP: default-src 'self'
```
   - **Validación**: `mustContain: ["html.escape(", "quote=True", "Content-Security-Policy", "403"]`, `mustNotContain: []`.
   - **Pista (`hint`)**: Verifica `if perfil_id != sesion["uid"] and sesion.get("role") != "admin": return {"status": 403, ...}`; cuando proceda, escapa `perfiles[perfil_id]["bio"]`.

---

### Unidad 5: Autenticación, sesiones y JWT (`autenticacion-sesiones-y-jwt`)

**Descripción de la unidad**: Analiza la estructura real de los tokens JWT (`Header.Payload.Signature`), las fallas clásicas (`alg: none` y secretos débiles), el aseguramiento de cookies y rotación contra fijación de sesión, y el endurecimiento completo del validador de tokens en servidor.

#### Lección U5-L01: Anatomía de JWT (`header.payload.signature` Base64URL) y detección/explotación controlada de `alg: none` o secreto débil en laboratorio

- **Código**: `U5-L01`
- **Título**: Anatomía de JWT (`header.payload.signature` Base64URL) y detección/explotación controlada de `alg: none` o secreto débil en laboratorio
- **Duración estimada**: `25 min`
- **xpReward**: `90`
- **Prerequisito**: `EXAM-U4`

**Objetivo pedagógico**: Descomponer un JWT en sus tres segmentos Base64URL (`Header`, `Payload`, `Signature`), comprender por qué el payload es legible sin clave y demostrar en laboratorio el riesgo de aceptar `alg: "none"` o firmar con secretos débiles predecibles.

**Contexto práctico**: Muchos servicios guardan roles o permisos dentro de un JWT. Mediante el **Decodificador H2** y el **Analizador H3**, comprobamos si el servidor valida correctamente la firma HMAC-SHA256 o si acepta tokens sin firma (`alg: none`) o firmados con claves triviales.

**Teoría detallada**:
Un **JSON Web Token (JWT)** compacto se compone de tres partes separadas por puntos (`.`):
1. **`Header`**: objeto JSON codificado en Base64URL indicando el algoritmo (`"alg": "HS256"`) y tipo (`"typ": "JWT"`).
2. **`Payload`**: objeto JSON codificado en Base64URL con *claims* como `sub` (sujeto), `role` (rol) y `exp` (expiración UNIX). **No está cifrado**: cualquiera puede leerlo decodificando Base64URL.
3. **`Signature`**: resumen HMAC-SHA256 calculado sobre la cadena ASCII `f"{header_b64}.{payload_b64}"` y codificado igualmente en Base64URL sin relleno `=`.

Dos vulnerabilidades clásicas de JWT aparecen en auditorías:
- **Ataque `alg: none`**: bibliotecas mal configuradas leen `header["alg"]` y, si ven `"none"`, omiten verificar la firma, permitiendo forjar `"role": "admin"` sin conocer ningún secreto.
- **Secreto HMAC débil**: si el servidor firma `HS256` con `"12345"` o `"secreto"`, una auditoría offline puede verificar el token contra un diccionario acotado de claves y forjar un nuevo token válido.

**Comparación y errores comunes**:
- Creer que un JWT oculta datos sensibles al usuario: el `Payload` es simple Base64URL público (si no es JWE, jamás guardes contraseñas o secretos dentro).
- Confiar en el valor `alg` del propio header sin aplicar una lista blanca del servidor (`alg == "HS256"`).
- Olvidar reponer el relleno `=` (`(-len(seg) % 4)`) al decodificar con `base64.urlsafe_b64decode`.

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Separación por `.`**: El token se divide en `[h_b64, p_b64, s_b64]`.
2. **Paso 2 — Lectura pública**: `urlsafe_b64decode` sobre `h_b64` y `p_b64` muestra JSON legible sin clave secreta.
3. **Paso 3 — Fallo `alg: none`**: Un validador ingenuo confía en el header `"alg": "none"` y acepta un token sin firma (`s_b64 == ""`).
4. **Paso 4 — Barrera Blue Team**: El servidor exige `header.get("alg") == "HS256"`, firma no vacía y verificación HMAC con clave fuerte.

**Ejemplos ejecutables (`RunnableExample`)**:

- **`ctf-u5-l1-ejemplo-1` — Inspección de las tres partes de un JWT y verificación HMAC**:
  Decodifica cabecera y payload de un JWT en Base64URL y comprueba la firma `HS256` con `hmac.compare_digest`.
```python
import base64
import hashlib
import hmac
import json

def b64u_decode(seg: str) -> bytes:
    return base64.urlsafe_b64decode(seg + "=" * (-len(seg) % 4))

def b64u_encode(data: bytes) -> str:
    return base64.urlsafe_b64encode(data).rstrip(b"=").decode("ascii")

token = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJhbmEiLCJyb2xlIjoidXNlciIsImV4cCI6MjAwMDAwMDAwMH0.XJprDqlmIydJCX9ZDkb4XljkXh2wheKzviI0fenDCjQ"
h_b64, p_b64, s_b64 = token.split(".")

header = json.loads(b64u_decode(h_b64))
payload = json.loads(b64u_decode(p_b64))
esperada = b64u_encode(hmac.new(b"clave_lab", f"{h_b64}.{p_b64}".encode(), hashlib.sha256).digest())

print("Header:", header)
print("Payload:", payload)
print("Firma valida:", hmac.compare_digest(esperada, s_b64))
```
  **`expectedOutput`**:
```text
Header: {'alg': 'HS256', 'typ': 'JWT'}
Payload: {'sub': 'ana', 'role': 'user', 'exp': 2000000000}
Firma valida: True
```

- **`ctf-u5-l1-ejemplo-2` — Demostración de fallo `alg: none` y rechazo defensivo**:
  Muestra cómo un validador ingenuo acepta un token forjado con `alg: none` y cómo el validador seguro lo bloquea.
```python
import base64
import json

def b64u_decode(seg: str) -> bytes:
    return base64.urlsafe_b64decode(seg + "=" * (-len(seg) % 4))

token_none = "eyJhbGciOiJub25lIiwidHlwIjoiSldUIn0.eyJzdWIiOiJhbmEiLCJyb2xlIjoiYWRtaW4ifQ."

def validar_ingenuo(tok: str) -> dict:
    h_b64, p_b64, _ = tok.split(".")
    h = json.loads(b64u_decode(h_b64))
    if h.get("alg") == "none":
        return json.loads(b64u_decode(p_b64))
    raise ValueError("No soportado")

def validar_seguro_alg(tok: str) -> dict:
    h_b64, p_b64, s_b64 = tok.split(".")
    h = json.loads(b64u_decode(h_b64))
    if h.get("alg") != "HS256" or not s_b64:
        raise ValueError("Algoritmo rechazado")
    return json.loads(b64u_decode(p_b64))

print("Ingenuo acepta rol:", validar_ingenuo(token_none)["role"])
try:
    validar_seguro_alg(token_none)
except ValueError as err:
    print("Seguro bloquea:", err)
```
  **`expectedOutput`**:
```text
Ingenuo acepta rol: admin
Seguro bloquea: Algoritmo rechazado
```

**Ejercicios prácticos (`LessonWorkbench`)**:

1. **`ctf-u5-l1-ex1` — Decodificar el payload de un JWT para leer una pista**
   - **Dificultad**: `Nivel 1/4 — Calentamiento guiado`
   - **Habilidad evaluada**: Separar un JWT por `.` y decodificar el segundo segmento con Base64URL y `json.loads`.
   - **Enunciado**: Extrae el campo `"flag"` del payload del JWT proporcionado e imprímelo.
   - **Código inicial (`initialCode`)**:
```python
import base64
import json

jwt_tok = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VyIjoibGVvIiwiZmxhZyI6IkZMQUd7and0X2xlaWRvfSJ9.obLL6YC0bcu7GLen5wBt3tdnnBx3EaHXTRip6c4DR08"
# Decodifica el payload Base64URL e imprime payload["flag"]
```
   - **Salida esperada (`expectedOutput`)**:
```text
FLAG{jwt_leido}
```
   - **Validación**: `mustContain: [".split(\".\")", "urlsafe_b64decode(", "json.loads("]`, `mustNotContain: ["FLAG{jwt_leido}"]`.
   - **Pista (`hint`)**: Toma `p = jwt_tok.split(".")[1]`, añade `"=" * (-len(p) % 4)` y decodifica con `urlsafe_b64decode`.

2. **`ctf-u5-l1-ex2` — Detectar clave débil de firma HMAC en laboratorio**
   - **Dificultad**: `Nivel 2/4 — Aplicación directa`
   - **Habilidad evaluada**: Verificar la firma `HS256` de un JWT contra una lista reducida de claves débiles de laboratorio.
   - **Enunciado**: Dado el token `tok`, prueba qué secreto de `candidatos = ["admin", "12345", "clave"]` genera exactamente la tercera parte (firma Base64URL sin `=`) usando `HMAC-SHA256` e imprime `"Secreto debil: <clave>"`.
   - **Código inicial (`initialCode`)**:
```python
import base64
import hashlib
import hmac

tok = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJldmEiLCJyb2xlIjoidXNlciJ9.RbDLgFZxjyh8UA69TlZsedv7aJBMBGVOxh8_RKwB54E"
candidatos = ["admin", "12345", "clave"]
# Encuentra el secreto que valida la firma HS256
```
   - **Salida esperada (`expectedOutput`)**:
```text
Secreto debil: 12345
```
   - **Validación**: `mustContain: ["hmac.new(", "urlsafe_b64encode(", "hmac.compare_digest("]`, `mustNotContain: []`.
   - **Pista (`hint`)**: Firma `f"{h}.{p}".encode("ascii")` con cada clave, convierte con `urlsafe_b64encode(...).rstrip(b"=").decode("ascii")` y compara con `hmac.compare_digest`.

3. **`ctf-u5-l1-ex3` — Corregir validador vulnerable a `alg: None` en mayúsculas**
   - **Dificultad**: `Nivel 3/4 — Variación, caso límite o depuración`
   - **Habilidad evaluada**: Impedir evasiones basadas en variantes de capitalización (`"None"`, `"NONE"`) rechazando todo algoritmo distinto de `"HS256"` por lista blanca.
   - **Enunciado**: `es_algoritmo_valido(header)` usaba una lista negra `alg != "none"`, permitiendo pasar `"None"` o `"HS512"` sin soporte. Corrígela para usar lista blanca estricta aceptando únicamente `"HS256"`.
   - **Código inicial (`initialCode`)**:
```python
def es_algoritmo_valido(header: dict) -> bool:
    return header.get("alg") != "none"

for alg in ["HS256", "none", "None", "HS512"]:
    print(alg, es_algoritmo_valido({"alg": alg}))
```
   - **Salida esperada (`expectedOutput`)**:
```text
HS256 True
none False
None False
HS512 False
```
   - **Validación**: `mustContain: ["== \"HS256\""]`, `mustNotContain: ["!= \"none\""]`.
   - **Pista (`hint`)**: Retorna `header.get("alg") == "HS256"`.

4. **`ctf-u5-l1-ex4` — Parche dual H2+H6: Forja controlada por secreto débil y endurecimiento**
   - **Dificultad**: `Nivel 4/4 — Mini-integrador accesible`
   - **Habilidad evaluada**: Identificar una clave débil (`"secreto"`) en un JWT de laboratorio, forjar un token con `"role": "admin"` para verificar la falla y validar que el verificador endurecido con secreto fuerte la rechace.
   - **Enunciado**: Comprueba qué secreto de `["test", "secreto"]` firma `tok_user`, forja un token con el mismo header y payload `{"sub": "invitado", "role": "admin"}` firmado con ese secreto débil para demostrar la escalada en `verificar_debil`, y luego comprueba que `verificar_fuerte` (con `b"super_clave_256_u5"`) lo rechaza.
   - **Código inicial (`initialCode`)**:
```python
import base64
import hashlib
import hmac
import json

tok_user = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJpbnZpdGFkbyIsInJvbGUiOiJ1c2VyIn0.dF62FWBLnnc-mwGd0N0nO6cRM8XTSVQeg9dvWllUipQ"
# 1) Encuentra el secreto débil entre ["test", "secreto"]
# 2) Forja tok_admin con payload {"sub": "invitado", "role": "admin"}
# 3) Valida tok_admin con verificar(tok, b"secreto") -> True y verificar(tok, b"super_clave_256_u5") -> False
```
   - **Salida esperada (`expectedOutput`)**:
```text
Clave hallada: secreto
Escalado con debil: admin
Bloqueado con fuerte: False
```
   - **Validación**: `mustContain: ["hmac.new(", "hmac.compare_digest(", "urlsafe_b64encode("]`, `mustNotContain: []`.
   - **Pista (`hint`)**: Serializa `json.dumps({"sub": "invitado", "role": "admin"}, separators=(",", ":")).encode()` en Base64URL sin `=` y fírmalo con la clave descubierta.

---

#### Lección U5-L02: Seguridad en cookies y sesiones (`HttpOnly`, `Secure`, `SameSite`, rotación contra fijación de sesión en simulador local)

- **Código**: `U5-L02`
- **Título**: Seguridad en cookies y sesiones (`HttpOnly`, `Secure`, `SameSite`, rotación contra fijación de sesión en simulador local)
- **Duración estimada**: `20 min`
- **xpReward**: `95`
- **Prerequisito**: `U5-L01`

**Objetivo pedagógico**: Configurar las banderas de seguridad esenciales en cookies (`HttpOnly`, `Secure`, `SameSite=Lax/Strict`), comprender el ataque de fijación de sesión (*Session Fixation*) y remediarlo rotando el identificador de sesión inmediatamente después de autenticar.

**Contexto práctico**: Incluso con tokens aleatorios de 256 bits, una cookie mal configurada puede ser leída por scripts en el navegador (si falta `HttpOnly`), viajar en claro sin TLS (si falta `Secure`), enviarse en peticiones de terceros (CSRF si falta `SameSite`) o conservar un ID pre-fijado antes del login.

**Teoría detallada**:
Cuando un servidor emite una cookie de sesión mediante `Set-Cookie`, debe adjuntar tres atributos protectores:
- **`HttpOnly`**: impide que JavaScript (`document.cookie`) lea el valor de la cookie, mitigando el robo directo de sesión ante un XSS.
- **`Secure`**: instruye al navegador a enviar la cookie únicamente sobre conexiones cifradas HTTPS.
- **`SameSite=Lax` o `Strict`**: restringe el envío automático en peticiones originadas desde sitios externos, reduciendo el riesgo de CSRF (*Cross-Site Request Forgery*).

Por otro lado, la **fijación de sesión** (*Session Fixation*) ocurre si el sistema asigna un `sid` anónimo antes de iniciar sesión y, tras autenticarse el usuario, **mantiene exactamente el mismo `sid`** elevándolo a usuario autenticado. Si alguien fijó ese `sid` previamente, hereda la sesión autenticada. La defensa obligatoria es **rotar (regenerar) el `sid`** con `secrets.token_urlsafe(32)` al autenticar y invalidar el identificador anterior.

**Comparación y errores comunes**:
- Guardar secretos o el `sid` dentro de `SameSite=None` sin `Secure` es rechazado por navegadores modernos y expone la cookie a tráfico cruzado.
- Validar solo que una cookie exista sin verificar caducidad ni rotación tras cambio de privilegio deja sesiones huérfanas activas.

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Pre-autenticación**: Visitante recibe `sid_anon = "pre_111"`.
2. **Paso 2 — Fallo de fijación**: Sin rotación, el login simplemente marca `SESIONES["pre_111"] = {"user": "ana"}`, conservando el ID conocido.
3. **Paso 3 — Rotación en login**: El servidor parcheado borra `"pre_111"`, crea `nuevo_sid = secrets.token_urlsafe(24)` y asocia ahí a `"ana"`.
4. **Paso 4 — Atributos de cookie**: Emite `Set-Cookie: sid=...; HttpOnly; Secure; SameSite=Lax; Path=/`.

**Ejemplos ejecutables (`RunnableExample`)**:

- **`ctf-u5-l2-ejemplo-1` — Auditoría de atributos `Set-Cookie` en simulador H1**:
  Inspecciona cadenas `Set-Cookie` para verificar si cumplen `HttpOnly`, `Secure` y `SameSite`.
```python
def auditar_cookie(set_cookie: str) -> list[str]:
    partes = {p.strip().lower() for p in set_cookie.split(";")}
    faltantes = []
    if "httponly" not in partes:
        faltantes.append("HttpOnly")
    if "secure" not in partes:
        faltantes.append("Secure")
    if not any(p.startswith("samesite=") for p in partes):
        faltantes.append("SameSite")
    return faltantes

c_debil = "sid=abc123; Path=/"
c_fuerte = "sid=abc123; Path=/; HttpOnly; Secure; SameSite=Lax"
print("Debil faltan:", auditar_cookie(c_debil))
print("Fuerte faltan:", auditar_cookie(c_fuerte))
```
  **`expectedOutput`**:
```text
Debil faltan: ['HttpOnly', 'Secure', 'SameSite']
Fuerte faltan: []
```

- **`ctf-u5-l2-ejemplo-2` — Simulación de fijación de sesión y mitigación por rotación**:
  Muestra cómo reutilizar `sid_previo` mantiene válida la sesión fijada, mientras rotar el ID invalida el anterior.
```python
import secrets

def login_con_rotacion(almacen: dict, sid_previo: str, usuario: str) -> str:
    almacen.pop(sid_previo, None)
    nuevo_sid = secrets.token_urlsafe(24)
    almacen[nuevo_sid] = {"usuario": usuario, "autenticado": True}
    return nuevo_sid

sesiones = {"sid_fijado_01": {"usuario": None, "autenticado": False}}
nuevo = login_con_rotacion(sesiones, "sid_fijado_01", "ana")
print("Viejo sigue activo:", "sid_fijado_01" in sesiones)
print("Nuevo valido:", sesiones[nuevo]["usuario"], len(nuevo) >= 32)
```
  **`expectedOutput`**:
```text
Viejo sigue activo: False
Nuevo valido: ana True
```

**Ejercicios prácticos (`LessonWorkbench`)**:

1. **`ctf-u5-l2-ex1` — Constructor seguro de cabecera `Set-Cookie`**
   - **Dificultad**: `Nivel 1/4 — Calentamiento guiado`
   - **Habilidad evaluada**: Formatear una cabecera `Set-Cookie` incluyendo `HttpOnly`, `Secure`, `SameSite=Strict` y `Path=/`.
   - **Enunciado**: Implementa `construir_cookie_segura(nombre, valor)` que retorne la cadena exacta con `Path=/; HttpOnly; Secure; SameSite=Strict` y pruébala con `("sid", "tok99")`.
   - **Código inicial (`initialCode`)**:
```python
# Implementa construir_cookie_segura(nombre: str, valor: str) -> str
```
   - **Salida esperada (`expectedOutput`)**:
```text
sid=tok99; Path=/; HttpOnly; Secure; SameSite=Strict
```
   - **Validación**: `mustContain: ["HttpOnly", "Secure", "SameSite=Strict", "Path=/"]`, `mustNotContain: []`.
   - **Pista (`hint`)**: Devuelve `f"{nombre}={valor}; Path=/; HttpOnly; Secure; SameSite=Strict"`.

2. **`ctf-u5-l2-ex2` — Detectar cookies vulnerables en bitácora de respuestas**
   - **Dificultad**: `Nivel 2/4 — Aplicación directa`
   - **Habilidad evaluada**: Analizar múltiples cabeceras `Set-Cookie` identificando qué bandera falta o si `SameSite=None` carece de `Secure`.
   - **Enunciado**: Escribe `evaluar_cookies(lista)` que imprima el nombre de la cookie y `"SEGURA"` solo si tiene `HttpOnly`, `Secure` y (`SameSite=Lax` o `SameSite=Strict`); de lo contrario imprime `"INSEGURA"`.
   - **Código inicial (`initialCode`)**:
```python
cookies = [
    "prefs=oscuro; Path=/; HttpOnly; SameSite=Lax",
    "auth=xyz; Path=/; HttpOnly; Secure; SameSite=Strict",
    "trk=1; Path=/; Secure; SameSite=None",
]
# Evalúa cada cookie e imprime "<nombre>: SEGURA/INSEGURA"
```
   - **Salida esperada (`expectedOutput`)**:
```text
prefs: INSEGURA
auth: SEGURA
trk: INSEGURA
```
   - **Validación**: `mustContain: ["httponly", "secure", "samesite=lax", "samesite=strict"]`, `mustNotContain: []`.
   - **Pista (`hint`)**: Extrae el nombre con `c.split("=", 1)[0]` y normaliza los atributos por `";"` con `.strip().lower()`.

3. **`ctf-u5-l2-ex3` — Reparar login que no invalida el `sid` previo**
   - **Dificultad**: `Nivel 3/4 — Variación, caso límite o depuración`
   - **Habilidad evaluada**: Corregir un flujo de login que generaba un nuevo `sid` pero olvidaba eliminar el antiguo del almacén de sesiones.
   - **Enunciado**: `autenticar(store, sid_actual, user)` crea un `nuevo_sid` pero deja `sid_actual` activo en `store`, permitiendo usar ambos IDs. Corrígela para eliminar `sid_actual` con `.pop(sid_actual, None)` y además rechazar `SameSite` distinto de `Lax`/`Strict` en el emisor.
   - **Código inicial (`initialCode`)**:
```python
import secrets

store = {"sid_viejo": {"user": None}}

def autenticar(almacen: dict, sid_actual: str, user: str) -> str:
    nuevo = secrets.token_hex(16)
    almacen[nuevo] = {"user": user}
    return nuevo

nuevo_id = autenticar(store, "sid_viejo", "marta")
print("Viejo eliminado:", "sid_viejo" not in store)
print("Total sesiones:", len(store))
```
   - **Salida esperada (`expectedOutput`)**:
```text
Viejo eliminado: True
Total sesiones: 1
```
   - **Validación**: `mustContain: [".pop(", "secrets.token_"]`, `mustNotContain: []`.
   - **Pista (`hint`)**: Agrega `almacen.pop(sid_actual, None)` antes de asignar `almacen[nuevo]`.

4. **`ctf-u5-l2-ex4` — Parche dual H1+H6: Explotación de fijación y rotación segura**
   - **Dificultad**: `Nivel 4/4 — Mini-integrador accesible`
   - **Habilidad evaluada**: Reproducir el acceso indebido cuando `sid` no rota en el login y verificar que la versión parcheada invalida el `sid` fijado y emite cookie endurecida.
   - **Enunciado**: Simula un ataque de fijación en `login_vuln(sesiones, "sid_prefijado", "admin")` para leer `"FLAG{session_fixation}"` usando `"sid_prefijado"`; luego implementa `login_parcheado(sesiones, sid_in, user)` que rote a un nuevo token `secrets.token_urlsafe(24)`, devuelva `Set-Cookie` con `HttpOnly; Secure; SameSite=Lax` y asegure que `"sid_prefijado"` ya no dé acceso.
   - **Código inicial (`initialCode`)**:
```python
import secrets

sesiones_v = {"sid_prefijado": {"role": "anon", "flag": "FLAG{session_fixation}"}}

def login_vuln(store: dict, sid: str, role: str) -> str:
    store[sid]["role"] = role
    return sid

# 1) Usa login_vuln con "sid_prefijado" y lee la bandera del mismo sid
# 2) Implementa login_parcheado(store, sid, role) -> tuple[str, str] (nuevo_sid, set_cookie)
```
   - **Salida esperada (`expectedOutput`)**:
```text
Capturada: FLAG{session_fixation}
Viejo invalido tras parche: True
Cookie segura: True
```
   - **Validación**: `mustContain: ["secrets.token_urlsafe(24)", ".pop(", "HttpOnly", "Secure", "SameSite=Lax"]`, `mustNotContain: ["Capturada: FLAG{session_fixation}"]`.
   - **Pista (`hint`)**: Prueba `login_parcheado` sobre un nuevo dict `sesiones_p = {"sid_prefijado": {"role": "anon"}}`, verifica `"sid_prefijado" not in sesiones_p` y que `"HttpOnly; Secure; SameSite=Lax"` esté en la cookie devuelta.

---

#### Lección U5-L03: Endurecimiento completo del validador de tokens (whitelist de `HS256`, verificación `exp`, firma HMAC constante y control de rol)

- **Código**: `U5-L03`
- **Título**: Endurecimiento completo del validador de tokens (whitelist de `HS256`, verificación `exp`, firma HMAC constante y control de rol)
- **Duración estimada**: `25 min`
- **xpReward**: `100`
- **Prerequisito**: `U5-L02`

**Objetivo pedagógico**: Diseñar un validador completo de JWT `HS256` en Python 3.11 stdlib que verifique estructura de 3 segmentos, lista blanca estricta del algoritmo `HS256`, firma HMAC en tiempo constante (`hmac.compare_digest`), expiración (`exp > ahora`) y control de rol obligatorio.

**Contexto práctico**: En producción, un único descuido —como validar la firma pero olvidar comprobar `exp`, o no verificar el tipo de `exp`— deja válidos tokens caducados o manipulados. Con **H1**, **H2** y **H6** construimos un validador integral libre de fallos comunes.

**Teoría detallada**:
Un validador robusto de JWT nunca ejecuta decisiones parciales; sigue una cadena de comprobaciones estricta en orden fijo:
1. **Estructura sintáctica**: comprobar que el token es `str`, contiene exactamente 2 puntos (3 partes no vacías) y no excede un tamaño máximo razonable.
2. **Lista blanca de cabecera**: decodificar el `Header` JSON y exigir `header.get("alg") == "HS256"` y `header.get("typ") == "JWT"`.
3. **Firma antes de confiar en claims**: calcular `HMAC-SHA256` sobre `f"{h_b64}.{p_b64}".encode("ascii")` usando la clave secreta fuerte del servidor y verificar con `hmac.compare_digest`.
4. **Validación de claims temporales y de autorización**: decodificar el `Payload` JSON, exigir que `exp` sea `int` (no `bool`) y `payload["exp"] > ahora_ts`, y comprobar `sub` y `role` frente al permiso requerido por la ruta.

Para mantener las pruebas 100 % deterministas en laboratorio, el instante actual `ahora_ts` se pasa como parámetro explícito a la función validadora.

**Comparación y errores comunes**:
- Decodificar y procesar el `Payload` o ejecutar consultas con `payload["sub"]` **antes** de verificar la firma HMAC abre riesgos de parseo inseguro y filtración de errores.
- Aceptar tokens sin campo `exp` como "nunca expiran" convierte cualquier token filtrado en permanente.
- En Python, `isinstance(True, int)` es `True`; al validar `exp` conviene excluir `bool` (`isinstance(exp, int) and not isinstance(exp, bool)`).

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Split y tamaño**: El token pasa de texto a `[h_b64, p_b64, s_b64]`; se rechaza si faltan partes o `s_b64` está vacío.
2. **Paso 2 — Whitelist `HS256`**: Se inspecciona `header["alg"]`; todo valor distinto de `"HS256"` aborta inmediatamente.
3. **Paso 3 — Firma constante**: `hmac.compare_digest(firma_calc, s_b64)` garantiza integridad antes de leer `role` o `sub`.
4. **Paso 4 — Vigencia y rol**: Se comprueba `exp > ahora_ts` y `role in roles_permitidos` antes de autorizar la operación.

**Ejemplos ejecutables (`RunnableExample`)**:

- **`ctf-u5-l3-ejemplo-1` — Validador completo de JWT `HS256` con verificación `exp` y rol**:
  Implementa una función `validar_jwt` integral y prueba un token válido, uno caducado y otro con algoritmo manipulado.
```python
import base64
import hashlib
import hmac
import json

def b64u_dec(s: str) -> bytes:
    return base64.urlsafe_b64decode(s + "=" * (-len(s) % 4))

def b64u_enc(b: bytes) -> str:
    return base64.urlsafe_b64encode(b).rstrip(b"=").decode("ascii")

def validar_jwt(token: str, clave: bytes, ahora: int, rol_req: str | None = None) -> dict:
    partes = token.split(".")
    if len(partes) != 3 or not all(partes):
        raise ValueError("Formato JWT invalido")
    h_b64, p_b64, s_b64 = partes
    header = json.loads(b64u_dec(h_b64))
    if header.get("alg") != "HS256" or header.get("typ") != "JWT":
        raise ValueError("Cabecera no permitida")
    esperada = b64u_enc(hmac.new(clave, f"{h_b64}.{p_b64}".encode("ascii"), hashlib.sha256).digest())
    if not hmac.compare_digest(esperada, s_b64):
        raise ValueError("Firma invalida")
    payload = json.loads(b64u_dec(p_b64))
    exp = payload.get("exp")
    if not isinstance(exp, int) or isinstance(exp, bool) or exp <= ahora:
        raise ValueError("Token expirado")
    if rol_req and payload.get("role") != rol_req:
        raise PermissionError("Rol insuficiente")
    return payload

CLAVE = b"clave_fuerte_u5"
tok = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJhbmEiLCJyb2xlIjoiYWRtaW4iLCJleHAiOjk5OTk5OTk5OTl9.jbUxYk-fb7ylLvIALVARRZlVcwZ2eQB7A98ElmeyJio"
print("Valido:", validar_jwt(tok, CLAVE, 1700000000, "admin")["sub"])
try:
    validar_jwt(tok, CLAVE, 9999999999, "admin")
except ValueError as e:
    print("Caducado:", e)
```
  **`expectedOutput`**:
```text
Valido: ana
Caducado: Token expirado
```

- **`ctf-u5-l3-ejemplo-2` — Emisor + validador con manejo seguro de JSON corrupto**:
  Muestra cómo envolver la decodificación en `try/except (ValueError, json.JSONDecodeError)` para nunca exponer trazas internas ante tokens malformados.
```python
import base64
import json

def leer_header_seguro(h_b64: str) -> dict:
    try:
        raw = base64.urlsafe_b64decode(h_b64 + "=" * (-len(h_b64) % 4))
        obj = json.loads(raw.decode("utf-8"))
        if not isinstance(obj, dict):
            raise ValueError("Header no es objeto")
        return obj
    except Exception as exc:
        raise ValueError("Header malformado") from exc

for prueba in ["eyJhbGciOiJIUzI1NiJ9", "no_es_json!!!"]:
    try:
        print("OK:", leer_header_seguro(prueba))
    except ValueError as err:
        print("Error limpio:", err)
```
  **`expectedOutput`**:
```text
OK: {'alg': 'HS256'}
Error limpio: Header malformado
```

**Ejercicios prácticos (`LessonWorkbench`)**:

1. **`ctf-u5-l3-ex1` — Validar expiración `exp` determinista**
   - **Dificultad**: `Nivel 1/4 — Calentamiento guiado`
   - **Habilidad evaluada**: Comprobar que `exp` exista, sea entero (no booleano) y sea estrictamente mayor que `ahora`.
   - **Enunciado**: Completa `esta_vigente(payload, ahora)` para devolver `True` solo si `exp` es `int` (no `bool`) y `exp > ahora`. Evalúa los tres diccionarios con `ahora = 1700000100`.
   - **Código inicial (`initialCode`)**:
```python
ahora = 1700000100
casos = [
    {"sub": "u1", "exp": 1700000500},
    {"sub": "u2", "exp": 1700000050},
    {"sub": "u3"},
]
# Define esta_vigente(payload: dict, ahora: int) -> bool e imprime cada resultado
```
   - **Salida esperada (`expectedOutput`)**:
```text
u1: True
u2: False
u3: False
```
   - **Validación**: `mustContain: ["isinstance(", "not isinstance(", "> ahora"]`, `mustNotContain: []`.
   - **Pista (`hint`)**: `exp = payload.get("exp"); return isinstance(exp, int) and not isinstance(exp, bool) and exp > ahora`.

2. **`ctf-u5-l3-ex2` — Constructor y verificador compacto de tokens `HS256`**
   - **Dificultad**: `Nivel 2/4 — Aplicación directa`
   - **Habilidad evaluada**: Emitir un JWT `HS256` con `sub`, `role` y `exp = ahora + 300`, y verificarlo en tiempo constante con `hmac.compare_digest`.
   - **Enunciado**: Implementa `emitir(sub, role, ahora, clave)` y `verificar(tok, ahora, clave)` para emitir un token de `"luis"` con rol `"auditor"` en `ahora=1000` (vigencia 300 s), verificarlo en `t=1100` y rechazarlo en `t=1400`.
   - **Código inicial (`initialCode`)**:
```python
import base64
import hashlib
import hmac
import json

CLAVE = b"clave_emisor_u5"
# Implementa emitir(...) y verificar(...) devolviendo payload o "EXPIRADO"
```
   - **Salida esperada (`expectedOutput`)**:
```text
t=1100: luis auditor
t=1400: EXPIRADO
```
   - **Validación**: `mustContain: ["hmac.new(", "hmac.compare_digest(", "urlsafe_b64encode("]`, `mustNotContain: []`.
   - **Pista (`hint`)**: Recuerda quitar `=` al codificar con `.rstrip(b"=")` y añadir `"=" * (-len(s) % 4)` al decodificar.

3. **`ctf-u5-l3-ex3` — Reparar orden de validación y fallo ante `bool` en `exp`**
   - **Dificultad**: `Nivel 3/4 — Variación, caso límite o depuración`
   - **Habilidad evaluada**: Corregir un validador que confiaba en un claim `exp: True` (porque en Python `True > 0` es `True`!) y validaba rol antes de firma.
   - **Enunciado**: `validar_roto` acepta un token manipulado donde alguien puso `"exp": True` (evaluado como `1` o tratado como entero) y revisa `role` antes de validar la firma HMAC. Corrígela verificando la firma HMAC primero y rechazando `bool` en `exp`.
   - **Código inicial (`initialCode`)**:
```python
import base64, hashlib, hmac, json

def b64u_dec(s: str) -> bytes:
    return base64.urlsafe_b64decode(s + "=" * (-len(s) % 4))

def validar_roto(tok: str, clave: bytes, ahora: int) -> str:
    h, p, sig = tok.split(".")
    payload = json.loads(b64u_dec(p))
    if payload.get("role") != "admin":
        return "DENEGADO_ROL"
    esp = base64.urlsafe_b64encode(hmac.new(clave, f"{h}.{p}".encode(), hashlib.sha256).digest()).rstrip(b"=").decode()
    if not hmac.compare_digest(esp, sig):
        return "FIRMA_MAL"
    if isinstance(payload.get("exp"), int) and payload["exp"] > ahora:
        return "OK"
    return "EXPIRADO"

# Token con firma falsa pero role='user' -> antes filtraba DENEGADO_ROL antes de comprobar firma
h = base64.urlsafe_b64encode(b'{"alg":"HS256"}').rstrip(b"=").decode()
p = base64.urlsafe_b64encode(b'{"role":"user","exp":true}').rstrip(b"=").decode()
print("Firma falsa:", validar_roto(f"{h}.{p}.firmafalsa", b"k", 0))
```
   - **Salida esperada (`expectedOutput`)**:
```text
Firma falsa: FIRMA_MAL
```
   - **Validación**: `mustContain: ["hmac.compare_digest(", "not isinstance(", "bool"]`, `mustNotContain: []`.
   - **Pista (`hint`)**: Mueve la verificación de `alg == "HS256"` y `hmac.compare_digest(esp, sig)` antes de leer `payload.get("role")`, y agrega `not isinstance(exp, bool)`.

4. **`ctf-u5-l3-ex4` — Auditoría integral H1+H2+H6 de gateway de API**
   - **Dificultad**: `Nivel 4/4 — Mini-integrador accesible`
   - **Habilidad evaluada**: Combinar whitelist de algoritmo, verificación HMAC constante, control de expiración, control de rol y limpieza de respuesta en un simulador HTTP.
   - **Enunciado**: Implementa `gateway_seguro(req, clave, ahora)` que lea `req["headers"].get("Authorization", "")` con prefijo `"Bearer "`, valide el JWT (`alg == "HS256"`, firma HMAC, `exp > ahora`) y exija `role == "admin"` para devolver `{"status": 200, "flag": "FLAG{jwt_endurecido}"}` (o `401`/`403` según corresponda).
   - **Código inicial (`initialCode`)**:
```python
import base64, hashlib, hmac, json

CLAVE = b"gw_secret_u5"
# Implementa crear_jwt(payload, clave) y gateway_seguro(req, clave, ahora)
# Prueba: 1) token válido role="user" -> 403, 2) token expirado -> 401, 3) token válido role="admin" -> 200
```
   - **Salida esperada (`expectedOutput`)**:
```text
User->403
Expirado->401
Admin->200 FLAG{jwt_endurecido}
```
   - **Validación**: `mustContain: ["Bearer ", "hmac.compare_digest(", "== \"HS256\"", "401", "403"]`, `mustNotContain: []`.
   - **Pista (`hint`)**: Errores de formato, firma, algoritmo o expiración retornan `401`; firma válida con rol distinto de `"admin"` retorna `403`.

---

#### Examen de la Unidad 5: Autenticación, sesiones y JWT

- **Código**: `EXAM-U5`
- **Título**: Examen de la Unidad 5: Autenticación, sesiones y JWT
- **Descripción**: Evalúa anatomía JWT (`Header.Payload.Signature`), detección de `alg: none` y secretos débiles, atributos de cookies (`HttpOnly`, `Secure`, `SameSite`), mitigación de fijación de sesión mediante rotación y validación integral `HS256` tras completar hasta `U5-L03`. Aprobar este examen otorga **220 XP** y desbloquea la Unidad 6.
- **xpReward**: `220`
- **passingScore**: `70`

**Parte 1 — Teoría (`ctf-u5-q1` a `ctf-u5-q6`)**

1. **`ctf-u5-q1`** *(Tema: Anatomía JWT)*
   - **Enunciado**: ¿Qué es cierto respecto al segmento `Payload` de un JWT estándar (`HS256`)?
   - **Opciones**:
     - `A`: Está cifrado con AES-256 y solo el servidor puede leerlo
     - `B`: Está codificado en Base64URL y cualquier persona con el token puede decodificar y leer su contenido JSON
     - `C`: Contiene la clave secreta del servidor en texto plano
     - `D`: Se calcula aplicando `MD5` al `Header`
   - **Respuesta correcta**: `B`
   - **Explicación**: Un JWT firmado (`JWS`) protege la integridad mediante firma, pero no oculta la confidencialidad del payload, que es simple Base64URL.

2. **`ctf-u5-q2`** *(Tema: `alg: none`)*
   - **Enunciado**: ¿Cuál es la forma correcta de prevenir el ataque `alg: none` en un validador JWT?
   - **Opciones**:
     - `A`: Comprobar únicamente que `header["alg"] != "none"` en minúsculas
     - `B`: Ocultar la cabecera `Authorization` en JavaScript
     - `C`: Aplicar una lista blanca estricta del lado servidor exigiendo `header.get("alg") == "HS256"` (el algoritmo esperado) y firma no vacía
     - `D`: Guardar el token dentro de `localStorage`
   - **Respuesta correcta**: `C`
   - **Explicación**: Las listas negras fallan ante variantes como `"None"`; solo una lista blanca explícita definida por el servidor impide cambiar o anular el algoritmo.

3. **`ctf-u5-q3`** *(Tema: Cookies `HttpOnly` y `SameSite`)*
   - **Enunciado**: ¿Qué protege específicamente la bandera `HttpOnly` en una cookie de sesión?
   - **Opciones**:
     - `A`: Impide que la cookie sea enviada por conexiones HTTP sin cifrar
     - `B`: Cifra automáticamente la base de datos SQLite
     - `C`: Fuerza la rotación del ID de sesión cada 5 segundos
     - `D`: Impide que el código JavaScript del navegador acceda a la cookie vía `document.cookie`, mitigando su robo en un XSS
   - **Respuesta correcta**: `D`
   - **Explicación**: `HttpOnly` oculta la cookie al entorno DOM/JavaScript; para exigir HTTPS se usa `Secure` y para mitigar CSRF se usa `SameSite`.

4. **`ctf-u5-q4`** *(Tema: Fijación de sesión)*
   - **Enunciado**: ¿Cómo se mitiga de raíz una vulnerabilidad de fijación de sesión (*Session Fixation*)?
   - **Opciones**:
     - `A`: Regenerando (rotando) un nuevo identificador criptográfico con `secrets` al autenticarse e invalidando el `sid` previo
     - `B`: Codificando el nombre de usuario en Base64 como `sid`
     - `C`: Quitando la bandera `Secure` de `Set-Cookie`
     - `D`: Permitiendo que el cliente envíe `?sid=123` en la URL
   - **Respuesta correcta**: `A`
   - **Explicación**: Rotar e invalidar el identificador anterior garantiza que ningún atacante que conociera el `sid` previo pueda reutilizarlo tras el inicio de sesión.

5. **`ctf-u5-q5`** *(Tema: Orden de validación JWT)*
   - **Enunciado**: En un validador JWT `HS256`, ¿por qué debe verificarse la firma HMAC antes de confiar en los claims `sub`, `role` o `exp`?
   - **Opciones**:
     - `A`: Porque `json.loads` no funciona sin una firma HMAC previa
     - `B`: Porque si no se verifica primero la firma, un atacante puede alterar `role` o `exp` en el payload arbitrariamente
     - `C`: Porque `hmac.compare_digest` modifica el contenido del payload
     - `D`: Porque `Base64URL` requiere conocer la clave secreta
   - **Respuesta correcta**: `B`
   - **Explicación**: La firma garantiza que ni el `Header` ni el `Payload` fueron modificados; confiar en cualquier claim previo a validar firma rompe la seguridad del token.

6. **`ctf-u5-q6`** *(Tema: Validación de `exp`)*
   - **Enunciado**: ¿Qué error sutil ocurre en Python si validas `exp` solo con `isinstance(exp, int) and exp > ahora`?
   - **Opciones**:
     - `A`: `int` no soporta comparaciones con `>`
     - `B`: `exp` se convierte automáticamente a `float`
     - `C`: En Python `bool` es subclase de `int`, por lo que `exp: true` pasa `isinstance(True, int)` como `1`
     - `D`: `json.loads` siempre convierte números a cadenas
   - **Respuesta correcta**: `C`
   - **Explicación**: `isinstance(True, int)` evalúa a `True` en Python; siempre hay que añadir `and not isinstance(exp, bool)`.

**Parte 2 — Práctica (`ctf-u5-p1` a `ctf-u5-p2`)**

1. **`ctf-u5-p1` — Auditoría de secreto débil JWT y reemplazo con validador endurecido**
   - **Enunciado**: Dado `tok = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJyb290Iiwicm9sZSI6InVzZXIiLCJleHAiOjIwMDAwMDAwMDB9.pgnLqQRybuZGO1ry0PhDcP7vgnyz75BqtNUWJPMBmBY"`, identifica qué clave de `["1234", "secret123", "lab"]` lo firma válidamente, imprime la clave hallada y luego implementa `validar_estricto(tok, clave, ahora)` exigiendo `alg == "HS256"`, firma válida con `hmac.compare_digest` y `exp > ahora`.
   - **Código inicial (`initialCode`)**:
```python
import base64, hashlib, hmac, json

tok = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJyb290Iiwicm9sZSI6InVzZXIiLCJleHAiOjIwMDAwMDAwMDB9.pgnLqQRybuZGO1ry0PhDcP7vgnyz75BqtNUWJPMBmBY"
candidatos = ["1234", "secret123", "lab"]
# 1) Descubre la clave débil
# 2) Implementa validar_estricto(tok, clave_bytes, ahora) y prueba en ahora=1700000000 y ahora=2500000000
```
   - **Salida esperada (`expectedOutput`)**:
```text
Clave debil: secret123
Vigente: root
Expirado bloqueado: True
```
   - **Validación**: `mustContain: ["hmac.compare_digest(", "== \"HS256\"", "not isinstance("]`, `mustNotContain: []`.
   - **Pista (`hint`)**: Captura `ValueError` cuando `ahora = 2500000000` sea mayor o igual que `exp = 2000000000` para imprimir `Expirado bloqueado: True`.

2. **`ctf-u5-p2` — Gestor de sesiones con rotación y cookie segura**
   - **Enunciado**: Implementa `iniciar_sesion(almacen, sid_previo, usuario)` que elimine `sid_previo` de `almacen`, genere un `nuevo_sid = secrets.token_urlsafe(24)` y retorne `(nuevo_sid, cookie)` donde `cookie` sea `f"sid={nuevo_sid}; Path=/; HttpOnly; Secure; SameSite=Lax"`. Verifica que `sid_previo` ya no exista en `almacen` y que la cookie contenga las tres banderas de seguridad.
   - **Código inicial (`initialCode`)**:
```python
import secrets

almacen = {"sid_pre": {"usuario": None}}
# Implementa iniciar_sesion(almacen, "sid_pre", "clara")
```
   - **Salida esperada (`expectedOutput`)**:
```text
Previo eliminado: True
Nuevo usuario: clara
Banderas OK: True
```
   - **Validación**: `mustContain: [".pop(", "secrets.token_urlsafe(24)", "HttpOnly", "Secure", "SameSite=Lax"]`, `mustNotContain: []`.
   - **Pista (`hint`)**: Comprueba `all(flag in cookie for flag in ("HttpOnly", "Secure", "SameSite=Lax"))` para imprimir `Banderas OK: True`.

---

### Unidad 6: Forense de bitácoras, lógica de negocio y código seguro (`forense-logs-y-codigo-seguro`)

**Descripción de la unidad**: Desarrolla capacidades de Blue Team y auditoría de código: búsqueda automatizada de secretos en archivos de configuración ficticios, análisis forense de bitácoras HTTP/Auth, corrección de fallos de lógica de negocio y validación defensiva de límites de longitud y memoria.

#### Lección U6-L01: Caza automatizada de secretos y llaves filtradas en configuraciones ficticias usando regex controlada

- **Código**: `U6-L01`
- **Título**: Caza automatizada de secretos y llaves filtradas en configuraciones ficticias usando regex controlada
- **Duración estimada**: `20 min`
- **xpReward**: `100`
- **Prerequisito**: `EXAM-U5`

**Objetivo pedagógico**: Diseñar expresiones regulares seguras (libres de *ReDoS* por retroceso catastrófico) para detectar credenciales ficticias, tokens de API simulados y banderas expuestas en configuraciones de laboratorio, y aplicar enmascaramiento (*redaction*) al generar reportes.

**Contexto práctico**: Uno de los incidentes más frecuentes en repositorios es subir archivos `.env`, `.json` o `.ini` con llaves de prueba o producción olvidadas. Con la consola **H4** del Toolkit automatizamos un escáner local offline que detecta secretos ficticios y enmascara su valor antes de registrar la alerta.

**Teoría detallada**:
Un detector estático de secretos (*secret scanner*) combina tres estrategias:
1. **Patrones de prefijo conocido**: identificadores estructurados ficticios del laboratorio como `CNX_KEY_[A-Za-z0-9]{12}` o `LABTOK_[a-f0-9]{16}`.
2. **Asignaciones clave-valor sensibles**: nombres de variable como `API_SECRET`, `DB_PASSWORD`, `TOKEN` seguidos de `=` o `:` con un literal no vacío (ignorando marcadores de ejemplo como `<CAMBIAR>` o `""`).
3. **Prevención de ReDoS (*Regular Expression Denial of Service*)**: evitar cuantificadores anidados ambiguos (`(a+)+`) y limitar explícitamente longitudes (`{8,64}`), garantizando tiempo lineal en entradas largas.

Al reportar un hallazgo en bitácoras, nunca se debe imprimir el secreto completo en claro: se aplica **redacción parcial** (`valor[:4] + "***"`).

**Comparación y errores comunes**:
- Imprimir el valor completo de un secreto detectado dentro del log del escáner duplica la exposición del dato sensible.
- Usar patrones demasiado genéricos (`[A-Za-z0-9]{20,}`) genera cientos de falsos positivos sobre URLs o identificadores públicos.
- Ignorar archivos ocultos (`.env.local`) o comentarios en código deja fugas sin detectar.

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Carga efímera**: El escáner lee archivos del directorio de laboratorio en `workspace`.
2. **Paso 2 — Coincidencia acotada**: Las regex con límites explícitos (`{12}`, `{16}`) localizan prefijos ficticios `CNX_KEY_` sin backtracking peligroso.
3. **Paso 3 — Filtro de placeholders**: Valores de plantilla como `"TU_CLAVE_AQUI"` o `"changeme"` se excluyen como falsos positivos.
4. **Paso 4 — Redacción segura**: El reporte emite archivo, línea y prefijo enmascarado (`CNX_***`) junto con la alerta.

**Ejemplos ejecutables (`RunnableExample`)**:

- **`ctf-u6-l1-ejemplo-1` — Escáner regex de secretos ficticios en archivos de configuración**:
  Explora un archivo `.env.sim` en memoria/workspace y reporta línea y valor enmascarado para tokens `CNX_KEY_...`.
```python
import re

PATRON_LLAVE = re.compile(r"\b(CNX_KEY_[A-Za-z0-9]{8,20})\b")
contenido = """APP_ENV=sandbox
PUBLIC_NAME=codenexus
API_KEY=CNX_KEY_Ab92Lm01Pq77
# Backup antiguo
OLD_KEY=CNX_KEY_Zz11Xx22Cc33
"""

for num, linea in enumerate(contenido.splitlines(), start=1):
    m = PATRON_LLAVE.search(linea)
    if m:
        secreto = m.group(1)
        enmascarado = f"{secreto[:10]}***"
        print(f"L{num} hallazgo: {enmascarado}")
```
  **`expectedOutput`**:
```text
L3 hallazgo: CNX_KEY_Ab***
L5 hallazgo: CNX_KEY_Zz***
```

- **`ctf-u6-l1-ejemplo-2` — Detector de asignaciones `PASSWORD` / `SECRET` excluyendo placeholders**:
  Detecta credenciales literales en formato clave=valor ignorando placeholders de ejemplo (`<PENDIENTE>`, `changeme`).
```python
import re

PATRON_ASIG = re.compile(r"^\s*([A-Z_]*(?:SECRET|PASSWORD|TOKEN))\s*=\s*['\"]?([^'\"\s#]+)['\"]?")
PLACEHOLDERS = {"changeme", "<pendiente>", "placeholder", "none"}

lineas = [
    "DB_PASSWORD=changeme",
    "JWT_SECRET=clave_lab_filtrada_99",
    "APP_PORT=8080",
    "API_TOKEN=<PENDIENTE>",
]

for ln in lineas:
    m = PATRON_ASIG.match(ln)
    if m:
        clave, val = m.group(1), m.group(2)
        if val.lower() not in PLACEHOLDERS:
            print(f"FUGA {clave}: {val[:4]}***")
```
  **`expectedOutput`**:
```text
FUGA JWT_SECRET: clav***
```

**Ejercicios prácticos (`LessonWorkbench`)**:

1. **`ctf-u6-l1-ex1` — Localizar llaves ficticias `LABTOK_` en configuración**
   - **Dificultad**: `Nivel 1/4 — Calentamiento guiado`
   - **Habilidad evaluada**: Escribir una expresión regular acotada para extraer tokens con formato `LABTOK_[a-f0-9]{8}` y reportar su versión redactada.
   - **Enunciado**: Recorre las líneas de `config_texto` buscando coincidencias con `LABTOK_[a-f0-9]{8}` e imprime `"L<n>: <primeros 10 chars>..."` para cada hallazgo.
   - **Código inicial (`initialCode`)**:
```python
import re

config_texto = """HOST=localhost
SVC_A=LABTOK_a1b2c3d4
MODE=offline
SVC_B=LABTOK_ff00ee11
"""
# Busca LABTOK_[a-f0-9]{8} e imprime el reporte redactado por línea
```
   - **Salida esperada (`expectedOutput`)**:
```text
L2: LABTOK_a1b...
L4: LABTOK_ff0...
```
   - **Validación**: `mustContain: ["re.compile(", "LABTOK_", "enumerate("]`, `mustNotContain: ["a1b2c3d4", "ff00ee11"]`.
   - **Pista (`hint`)**: `m.group(0)[:10]` conserva `"LABTOK_"` más los primeros 3 dígitos hexadecimales.

2. **`ctf-u6-l1-ex2` — Escanear archivos de `workspace` e ignorar falsos positivos**
   - **Dificultad**: `Nivel 2/4 — Aplicación directa`
   - **Habilidad evaluada**: Recorrer archivos efímeros con `Path.rglob("*")` buscando asignaciones `PASS=` o `KEY=` reales y excluyendo valores vacíos o `"example"`.
   - **Enunciado**: Crea los archivos en `ws_u6_l1`, escanéalos en orden y reporta en qué archivo aparece una credencial real (`!= ""` y `!= "example"`) junto con la bandera incrustada en `FLAG{...}` si existe.
   - **Código inicial (`initialCode`)**:
```python
import re
from pathlib import Path

ws = Path("ws_u6_l1")
ws.mkdir(exist_ok=True)
(ws / "ejemplo.env").write_text("API_KEY=example\n", encoding="utf-8")
(ws / ".prod.env").write_text("API_KEY=FLAG{secreto_en_env}\n", encoding="utf-8")

# Escanea archivos ordenados ignorando valor "example" e imprime archivo y bandera
```
   - **Salida esperada (`expectedOutput`)**:
```text
Archivo: .prod.env -> FLAG{secreto_en_env}
```
   - **Validación**: `mustContain: ["rglob(", "re.search(", "example"]`, `mustNotContain: ["FLAG{secreto_en_env}"]`.
   - **Pista (`hint`)**: Busca `r"API_KEY=([^\s]+)"` y descarta la coincidencia si `valor == "example"`.

3. **`ctf-u6-l1-ex3` — Reparar regex lenta (evitar ReDoS) y falsos positivos**
   - **Dificultad**: `Nivel 3/4 — Variación, caso límite o depuración`
   - **Habilidad evaluada**: Reescribir una expresión regular vulnerable a retroceso exponencial (`(a+)+`) en una forma lineal acotada.
   - **Enunciado**: La expresión `r"^KEY=([A-Za-z0-9]+)+$"` sufre retroceso exponencial si la cadena falla al final con `"!"`. Reemplázala por una regex lineal con cuantificador simple acotado `{8,32}` y evalúa las dos entradas.
   - **Código inicial (`initialCode`)**:
```python
import re

PATRON_MALO = re.compile(r"^KEY=([A-Za-z0-9]+)+$")
# Reemplaza PATRON_MALO por PATRON_SEGURO sin cuantificadores anidados

pruebas = ["KEY=Abcd1234Efgh", "KEY=" + ("a" * 25) + "!"]
for p in pruebas:
    print(bool(PATRON_MALO.match(p)))
```
   - **Salida esperada (`expectedOutput`)**:
```text
True
False
```
   - **Validación**: `mustContain: ["{8,32}", "re.compile("]`, `mustNotContain: ["([A-Za-z0-9]+)+"]`.
   - **Pista (`hint`)**: Usa `r"^KEY=[A-Za-z0-9]{8,32}$"` sin grupos repetidos anidados.

4. **`ctf-u6-l1-ex4` — Parche dual H4+H6: Auditoría JSON y redacción defensiva de logs**
   - **Dificultad**: `Nivel 4/4 — Mini-integrador accesible`
   - **Habilidad evaluada**: Extraer una clave filtrada en una configuración JSON ficticia y escribir un sanitizador de logs que enmascare cualquier campo sensible (`password`, `token`, `api_key`).
   - **Enunciado**: Dado el objeto JSON `cfg_txt`, primero localiza el valor de `"backup_token"` que contiene `FLAG{...}` para imprimir `Hallazgo: <flag>`; luego implementa `sanitizar_evento(ev: dict)` reemplazando los valores de claves en `{"password", "token", "backup_token", "api_key"}` por `"***REDACTED***"` sin mutar el diccionario original.
   - **Código inicial (`initialCode`)**:
```python
import json

cfg_txt = '{"servicio": "pagos", "backup_token": "FLAG{json_expuesto}", "puerto": 443}'
# 1) Parsea cfg_txt e imprime el hallazgo
# 2) Implementa sanitizar_evento(ev) devolviendo copia con secretos redactados
```
   - **Salida esperada (`expectedOutput`)**:
```text
Hallazgo: FLAG{json_expuesto}
Original intacto: True
Sanitizado: {'servicio': 'pagos', 'backup_token': '***REDACTED***', 'puerto': 443}
```
   - **Validación**: `mustContain: ["json.loads(", "***REDACTED***", "def sanitizar_evento"]`, `mustNotContain: ["Hallazgo: FLAG{json_expuesto}"]`.
   - **Pista (`hint`)**: Devuelve `{k: ("***REDACTED***" if k in SENSIBLES else v) for k, v in ev.items()}` para no mutar el diccionario original.

---

#### Lección U6-L02: Análisis forense de logs HTTP/Auth en laboratorio (detección de fuerza bruta, `User-Agent` anómalo y reconstrucción de línea temporal)

- **Código**: `U6-L02`
- **Título**: Análisis forense de logs HTTP/Auth en laboratorio (detección de fuerza bruta, `User-Agent` anómalo y reconstrucción de línea temporal)
- **Duración estimada**: `25 min`
- **xpReward**: `105`
- **Prerequisito**: `U6-L01`

**Objetivo pedagógico**: Parsear bitácoras estructuradas de autenticación y HTTP en laboratorio offline, detectar ráfagas de intentos fallidos (`401`/`FAIL`) por dirección simulada, identificar `User-Agent` anómalos y reconstruir cronológicamente un incidente de seguridad.

**Contexto práctico**: Tras un incidente simulado, las respuestas están en los registros (`auth.log`, `access.log`). Con la herramienta **H4** del Toolkit y Python (`re`, `collections`), un analista Blue Team correlaciona marcas de tiempo, rutas consultadas y códigos de estado para identificar el vector de entrada.

**Teoría detallada**:
El **análisis forense de bitácoras** transforma miles de líneas de texto plano en una línea temporal verificable de eventos. Cada línea de un log HTTP/Auth suele incluir:
- **Timestamp ISO** (`2026-12-02T10:01:02Z`) para ordenar cronológicamente los hechos.
- **Origen simulado** (por ejemplo identificador de cliente o IP ficticia de documentación RFC 5737 como `192.0.2.10` / `198.51.100.4`).
- **Acción / Ruta y Estado** (`POST /login 401`, `GET /admin 200`).
- **User-Agent** (cadena del cliente; valores vacíos, scripts genéricos o inyecciones en cabecera destacan como anomalías).

Dos indicadores típicos en laboratorio:
1. **Fuerza bruta / relleno de credenciales**: múltiples `401` o `FAIL` consecutivos desde el mismo origen en pocos segundos, seguidos opcionalmente de un `200` exitoso.
2. **Sondeo automatizado**: peticiones `404` repetidas a rutas sensibles (`/backup.zip`, `/.env`) acompañadas de `User-Agent` inusual.

**Comparación y errores comunes**:
- Confiar en que las líneas de un log ya vienen ordenadas por tiempo cuando provienen de múltiples servicios fusionados; siempre ordena por timestamp ISO.
- Bloquear una IP tras un único `401` afecta a usuarios legítimos que se equivocan de tecla; se definen umbrales razonables (por ejemplo `>= 4` fallos en ventana acotada).

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Parseo regex**: Cada línea cruda se convierte en un diccionario tipado `(ts, origen, metodo, ruta, status, ua)`.
2. **Paso 2 — Conteo de anomalías**: Se acumulan fallos `401` por `origen` y se detecta quién supera el umbral.
3. **Paso 3 — Línea temporal ordenada**: Se filtran todos los eventos del origen sospechoso ordenados por `ts`.
4. **Paso 4 — Reconstrucción del incidente**: Se observa la secuencia `sondeo 404 -> fuerza bruta 401 -> acceso 200` y se extrae la pista o regla de bloqueo.

**Ejemplos ejecutables (`RunnableExample`)**:

- **`ctf-u6-l2-ejemplo-1` — Detección de ráfaga de fallos `401` y compromiso posterior**:
  Analiza un log HTTP simulado con direcciones de documentación RFC 5737 para identificar qué cliente superó 3 fallos `401` y luego logró `200`.
```python
import re
from collections import Counter

LOG = """2026-12-02T10:00:01Z 192.0.2.50 POST /login 401 ua=Mozilla
2026-12-02T10:00:02Z 192.0.2.50 POST /login 401 ua=Mozilla
2026-12-02T10:00:03Z 198.51.100.8 GET /inicio 200 ua=Mozilla
2026-12-02T10:00:04Z 192.0.2.50 POST /login 401 ua=Mozilla
2026-12-02T10:00:05Z 192.0.2.50 POST /login 200 ua=Mozilla
"""

PAT = re.compile(r"^(\S+)\s+(\S+)\s+(\S+)\s+(\S+)\s+(\d+)\s+ua=(\S+)$")
fallos = Counter()
eventos = []

for linea in LOG.strip().splitlines():
    ts, ip, met, ruta, st, ua = PAT.match(linea).groups()
    eventos.append((ts, ip, met, ruta, int(st), ua))
    if int(st) == 401:
        fallos[ip] += 1

sospechoso = [ip for ip, cnt in fallos.items() if cnt >= 3][0]
print("Sospechoso:", sospechoso, "fallos:", fallos[sospechoso])
print("Ultimo estado:", [e[4] for e in eventos if e[1] == sospechoso][-1])
```
  **`expectedOutput`**:
```text
Sospechoso: 192.0.2.50 fallos: 3
Ultimo estado: 200
```

- **`ctf-u6-l2-ejemplo-2` — Reconstrucción cronológica y detección de `User-Agent` anómalo**:
  Ordena registros desordenados por timestamp y aísla peticiones con `User-Agent` fuera de la lista estándar.
```python
registros = [
    ("2026-12-02T10:05:00Z", "198.51.100.2", "/panel", 200, "Scanner-Lab/0.1"),
    ("2026-12-02T10:01:00Z", "198.51.100.2", "/.env", 404, "Scanner-Lab/0.1"),
    ("2026-12-02T10:02:00Z", "192.0.2.9", "/index", 200, "Browser/1.0"),
]

validos_ua = {"Browser/1.0", "AppMovil/2.0"}
ordenados = sorted(registros, key=lambda r: r[0])

for ts, ip, ruta, st, ua in ordenados:
    if ua not in validos_ua:
        print(f"ANOMALIA {ts} | {ip} | {ruta} -> {st} ({ua})")
```
  **`expectedOutput`**:
```text
ANOMALIA 2026-12-02T10:01:00Z | 198.51.100.2 | /.env -> 404 (Scanner-Lab/0.1)
ANOMALIA 2026-12-02T10:05:00Z | 198.51.100.2 | /panel -> 200 (Scanner-Lab/0.1)
```

**Ejercicios prácticos (`LessonWorkbench`)**:

1. **`ctf-u6-l2-ex1` — Contar intentos fallidos de login por usuario**
   - **Dificultad**: `Nivel 1/4 — Calentamiento guiado`
   - **Habilidad evaluada**: Parsear eventos `AUTH FAIL` de una bitácora y contar con `collections.Counter` qué cuenta sufrió más intentos.
   - **Enunciado**: Procesa `auth_log`, cuenta cuántas líneas con `"FAIL"` corresponden a cada usuario e imprime `<usuario>: <conteo>` ordenado de mayor a menor conteo.
   - **Código inicial (`initialCode`)**:
```python
from collections import Counter

auth_log = [
    "FAIL user=admin",
    "OK user=ana",
    "FAIL user=admin",
    "FAIL user=luis",
    "FAIL user=admin",
]
# Cuenta los FAIL por usuario e imprime en orden descendente
```
   - **Salida esperada (`expectedOutput`)**:
```text
admin: 3
luis: 1
```
   - **Validación**: `mustContain: ["Counter(", ".most_common("]`, `mustNotContain: []`.
   - **Pista (`hint`)**: Extrae el usuario con `linea.split("user=")[1]` solo cuando `linea.startswith("FAIL")` y recorre `conteo.most_common()`.

2. **`ctf-u6-l2-ex2` — Reconstruir línea temporal y extraer bandera de traza forense**
   - **Dificultad**: `Nivel 2/4 — Aplicación directa`
   - **Habilidad evaluada**: Ordenar eventos de múltiples nodos por timestamp ISO y localizar el evento posterior al acceso anómalo.
   - **Enunciado**: Ordena `eventos` cronológicamente por su primer elemento (timestamp ISO) e imprime la ruta del último evento de la sesión `"s-99"`, que revela la bandera en el parámetro.
   - **Código inicial (`initialCode`)**:
```python
eventos = [
    ("2026-12-02T12:03:00Z", "s-99", "/export?tag=FLAG{timeline_u6}"),
    ("2026-12-02T12:01:00Z", "s-99", "/login"),
    ("2026-12-02T12:02:00Z", "s-10", "/inicio"),
    ("2026-12-02T12:02:30Z", "s-99", "/admin"),
]
# Ordena cronológicamente, filtra s-99 e imprime la secuencia de rutas y la bandera
```
   - **Salida esperada (`expectedOutput`)**:
```text
Secuencia s-99: ['/login', '/admin', '/export?tag=FLAG{timeline_u6}']
Bandera: FLAG{timeline_u6}
```
   - **Validación**: `mustContain: ["sorted(", "tag="]`, `mustNotContain: ["FLAG{timeline_u6}"]`.
   - **Pista (`hint`)**: Tras filtrar los eventos ordenados de `"s-99"`, toma la última ruta y divide por `"tag="` para obtener la bandera.

3. **`ctf-u6-l2-ex3` — Corregir parser de log que falla con `User-Agent` con espacios**
   - **Dificultad**: `Nivel 3/4 — Variación, caso límite o depuración`
   - **Habilidad evaluada**: Ajustar `split()` / regex cuando un campo final (`User-Agent`) contiene espacios internos.
   - **Enunciado**: El código usa `linea.split(" ")` y asigna `ua = partes[3]`, truncando `"Mozilla/5.0 (Lab Test)"` a `"Mozilla/5.0"`. Corrígelo usando `split(" ", 3)` o regex con grupo final `(.+)` para capturar el `User-Agent` completo y detectar el agente sospechoso.
   - **Código inicial (`initialCode`)**:
```python
lineas = [
    "192.0.2.1 GET 200 Mozilla/5.0 (Lab Test)",
    "192.0.2.2 GET 404 AutoBot/9.9 (Audit Sim)",
]

for ln in lineas:
    partes = ln.split(" ")
    ip, met, st, ua = partes[0], partes[1], partes[2], partes[3]
    print(f"{ip} -> {ua}")
```
   - **Salida esperada (`expectedOutput`)**:
```text
192.0.2.1 -> Mozilla/5.0 (Lab Test)
192.0.2.2 -> AutoBot/9.9 (Audit Sim)
```
   - **Validación**: `mustContain: ["split(\" \", 3)"]`, `mustNotContain: []`.
   - **Pista (`hint`)**: Cambiar `ln.split(" ")` por `ln.split(" ", 3)` produce exactamente 4 elementos conservando todos los espacios del `User-Agent`.

4. **`ctf-u6-l2-ex4` — Regla Blue Team H4+H6: Detector de fuerza bruta y bloqueo temporal**
   - **Dificultad**: `Nivel 4/4 — Mini-integrador accesible`
   - **Habilidad evaluada**: Implementar una función de análisis que identifique IPs simuladas con `>= 3` códigos `401` y devuelva un conjunto ordenado de bloqueo junto con el reporte del primer éxito `200` posterior.
   - **Enunciado**: Procesa `bitacora`, identifica las IPs con 3 o más fallos `401` en `bloqueadas` (ordenadas) e indica si alguna logró `200` después de su tercer fallo.
   - **Código inicial (`initialCode`)**:
```python
bitacora = [
    ("10:00:01", "192.0.2.10", 401),
    ("10:00:02", "192.0.2.10", 401),
    ("10:00:03", "198.51.100.5", 401),
    ("10:00:04", "192.0.2.10", 401),
    ("10:00:05", "192.0.2.10", 200),
]
# Implementa detectar_ataque(bitacora) devolviendo bloqueadas y compromiso tras 3 fallos
```
   - **Salida esperada (`expectedOutput`)**:
```text
Bloqueadas: ['192.0.2.10']
Compromiso posterior: ['192.0.2.10']
```
   - **Validación**: `mustContain: ["sorted(", ">= 3", "401", "200"]`, `mustNotContain: []`.
   - **Pista (`hint`)**: Lleva un diccionario `fallos[ip]` incrementando en `401`; si ya tiene `fallos[ip] >= 3` y llega un `200`, regístralo en `comprometidas`.

---

#### Lección U6-L03: Fallos de lógica de negocio (precios o cantidades negativas, descuentos apilados, transición de estados sin validar) y su parcheo

- **Código**: `U6-L03`
- **Título**: Fallos de lógica de negocio (precios o cantidades negativas, descuentos apilados, transición de estados sin validar) y su parcheo
- **Duración estimada**: `20 min`
- **xpReward**: `110`
- **Prerequisito**: `U6-L02`

**Objetivo pedagógico**: Identificar vulnerabilidades de lógica de negocio que escapan a WAFs y análisis sintácticos tradicionales (cantidades negativas, reutilización de cupones, saltos ilegales en máquinas de estado) y diseñar invariantes de dominio y transiciones permitidas para remediarlas.

**Contexto práctico**: Un formulario puede escapar HTML y usar consultas SQL parametrizadas, pero si permite comprar `-5` unidades de un artículo para generar saldo a favor o pasar un pedido de `PENDIENTE` directamente a `ENTREGADO` sin `PAGADO`, la integridad del negocio queda comprometida.

**Teoría detallada**:
Los **fallos de lógica de negocio** explotan suposiciones implícitas del flujo de la aplicación en lugar de errores de sintaxis:
1. **Valores fuera de dominio**: aceptar `cantidad <= 0`, `monto <= 0` o confiar en el `precio_unitario` enviado por el cliente en lugar de leerlo desde el catálogo del servidor.
2. **Apilamiento o reutilización de cupones**: aplicar el mismo código promocional múltiples veces al mismo carrito o acumular descuentos que superen el 100 % dejando totales negativos.
3. **Máquinas de estado sin validar**: permitir que una orden pase de `"BORRADOR"` a `"ENVIADO"` saltándose `"PAGADO"`. La defensa correcta define un diccionario explícito de transiciones válidas:
```python
TRANSICIONES = {"BORRADOR": {"PAGADO", "CANCELADO"}, "PAGADO": {"ENVIADO"}}
```

**Comparación y errores comunes**:
- Validar `cantidad > 0` únicamente en el frontend JavaScript permite enviar `{"cantidad": -2}` directamente por API.
- Usar `float` para moneda introduce errores de redondeo binario (`0.1 + 0.2 != 0.3`); en producción y laboratorio conviene trabajar en centavos enteros (`int`) o `decimal.Decimal`.

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Entrada anómala**: El cliente envía `cantidad = -3` y el cupón `"DESC20"` dos veces seguidas.
2. **Paso 2 — Cálculo sin invariantes**: `total = 100 * (-3)` produce `-300`, acreditando saldo falso en la cuenta.
3. **Paso 3 — Guardias de invariante**: El servidor exige `isinstance(cant, int) and 1 <= cant <= 100`, precio desde catálogo y conjunto de cupones ya usados.
4. **Paso 4 — Máquina de estados**: Solo transiciones presentes en `TRANSICIONES[estado_actual]` son aceptadas; cualquier salto lanza `ValueError`.

**Ejemplos ejecutables (`RunnableExample`)**:

- **`ctf-u6-l3-ejemplo-1` — Cantidades negativas y precios del cliente vs cálculo en servidor**:
  Contrasta una función de carrito vulnerable que acepta `precio` y `cantidad = -2` frente a la versión parcheada que consulta el catálogo del servidor.
```python
CATALOGO = {"teclado": 5000, "mouse": 2500}  # centavos

def cobrar_vuln(cantidad: int, precio_cliente: int) -> int:
    return cantidad * precio_cliente

def cobrar_seguro(producto: str, cantidad: int) -> int:
    if producto not in CATALOGO:
        raise ValueError("Producto inexistente")
    if not isinstance(cantidad, int) or isinstance(cantidad, bool) or not (1 <= cantidad <= 50):
        raise ValueError("Cantidad invalida")
    return CATALOGO[producto] * cantidad

print("Vuln (-2, 100):", cobrar_vuln(-2, 100))
print("Seguro valido:", cobrar_seguro("teclado", 2))
try:
    cobrar_seguro("teclado", -2)
except ValueError as err:
    print("Bloqueado:", err)
```
  **`expectedOutput`**:
```text
Vuln (-2, 100): -200
Seguro valido: 10000
Bloqueado: Cantidad invalida
```

- **`ctf-u6-l3-ejemplo-2` — Máquina de estados segura para flujo de pedidos**:
  Implementa un mapa explícito de transiciones permitidas impidiendo saltar del estado `"CREADO"` a `"ENTREGADO"`.
```python
TRANSICIONES = {
    "CREADO": {"PAGADO", "CANCELADO"},
    "PAGADO": {"ENVIADO", "REEMBOLSADO"},
    "ENVIADO": {"ENTREGADO"},
    "ENTREGADO": set(),
    "CANCELADO": set(),
}

def cambiar_estado(actual: str, nuevo: str) -> str:
    if nuevo not in TRANSICIONES.get(actual, set()):
        raise ValueError(f"Transicion invalida: {actual} -> {nuevo}")
    return nuevo

estado = "CREADO"
try:
    cambiar_estado(estado, "ENTREGADO")
except ValueError as err:
    print("Salto bloqueado:", err)

estado = cambiar_estado(estado, "PAGADO")
print("Estado tras pago:", estado)
```
  **`expectedOutput`**:
```text
Salto bloqueado: Transicion invalida: CREADO -> ENTREGADO
Estado tras pago: PAGADO
```

**Ejercicios prácticos (`LessonWorkbench`)**:

1. **`ctf-u6-l3-ex1` — Detectar abuso de cantidad negativa en simulador**
   - **Dificultad**: `Nivel 1/4 — Calentamiento guiado`
   - **Habilidad evaluada**: Comprender cómo un carrito vulnerable permite reducir el total a `<= 0` y cómo validar rangos enteros positivos.
   - **Enunciado**: Primero calcula el total erróneo llamando a `total_vuln(1, -2)` (donde un artículo extra con cantidad `-2` vuelve negativo el pago y revela `FLAG{logica_negativa}` en el simulador); después implementa `total_seguro(unidades)` exigiendo `1 <= unidades <= 20`.
   - **Código inicial (`initialCode`)**:
```python
def total_vuln(u_a: int, u_b: int) -> str:
    total = u_a * 100 + u_b * 100
    if total < 0:
        return f"Total={total} -> FLAG{{logica_negativa}}"
    return f"Total={total}"

# 1) Muestra el fallo con total_vuln(1, -2)
# 2) Implementa total_seguro(u_a, u_b) rechazando cantidades < 1 con ValueError
```
   - **Salida esperada (`expectedOutput`)**:
```text
Total=-100 -> FLAG{logica_negativa}
Seguro valido: 300
Negativo bloqueado: True
```
   - **Validación**: `mustContain: ["total_vuln(", "raise ValueError("]`, `mustNotContain: ["FLAG{logica_negativa}"]`.
   - **Pista (`hint`)**: Valida `u_a >= 1 and u_b >= 1` (y no `bool`) en `total_seguro`.

2. **`ctf-u6-l3-ex2` — Evitar reutilización y apilamiento ilimitado de cupones**
   - **Dificultad**: `Nivel 2/4 — Aplicación directa`
   - **Habilidad evaluada**: Controlar estado de cupones aplicados por pedido usando un `set` y fijar un tope mínimo de precio (`>= 0`).
   - **Enunciado**: Implementa `aplicar_cupones(subtotal, codigos)` donde `"DESC20"` descuenta `20` y `"DESC50"` descuenta `50`, pero **cada código solo puede aplicarse una vez por pedido** y el total final nunca puede bajar de `0`. Evalúa `["DESC50", "DESC50", "DESC20"]` sobre `subtotal = 80`.
   - **Código inicial (`initialCode`)**:
```python
CUPONES = {"DESC20": 20, "DESC50": 50}
# Implementa aplicar_cupones(subtotal: int, codigos: list[str]) -> int
```
   - **Salida esperada (`expectedOutput`)**:
```text
Total final: 10
```
   - **Validación**: `mustContain: ["set()", "max(0,"]`, `mustNotContain: []`.
   - **Pista (`hint`)**: Mantén `usados = set()`, ignora duplicados (`if cod in usados: continue`) y devuelve `max(0, subtotal - descuento)`.

3. **`ctf-u6-l3-ex3` — Reparar condición de retiro que permite saldo negativo por concurrencia simulada**
   - **Dificultad**: `Nivel 3/4 — Variación, caso límite o depuración`
   - **Habilidad evaluada**: Corregir un fallo de validación de saldo donde `monto` no se valida positivo y la comprobación estaba invertida.
   - **Enunciado**: `retirar(cuenta, monto)` acepta `monto <= 0` (sumando dinero al restar un negativo) y usa `saldo >= 0` después de restar en lugar de validar antes. Corrígela para rechazar `monto <= 0` y `monto > cuenta["saldo"]` antes de mutar `cuenta`.
   - **Código inicial (`initialCode`)**:
```python
cuenta = {"saldo": 100}

def retirar(c: dict, monto: int) -> str:
    c["saldo"] -= monto
    return f"Saldo: {c['saldo']}"

# Corrige retirar(c, monto) y prueba: -50 (error), 150 (error), 40 (ok)
```
   - **Salida esperada (`expectedOutput`)**:
```text
Error -50: Monto invalido
Error 150: Saldo insuficiente
Retiro 40: Saldo: 60
```
   - **Validación**: `mustContain: ["monto <= 0", "monto > c[\"saldo\"]", "raise ValueError("]`, `mustNotContain: []`.
   - **Pista (`hint`)**: Comprueba primero `if monto <= 0: raise ValueError("Monto invalido")` y luego `if monto > c["saldo"]: raise ValueError("Saldo insuficiente")`, antes de restar `c["saldo"] -= monto`.

4. **`ctf-u6-l3-ex4` — Parche dual H6: Flujo de orden con transición de estados y catálogo fijo**
   - **Dificultad**: `Nivel 4/4 — Mini-integrador accesible`
   - **Habilidad evaluada**: Integrar cálculo de total desde catálogo del servidor, validación de estado y rechazo de saltos ilegales en un pedido.
   - **Enunciado**: Implementa la clase o diccionario de pedido con `procesar_pedido(item, cant, estado_actual, nuevo_estado)` usando `PRECIOS = {"curso": 100}` y `TRANSICIONES = {"NUEVO": {"PAGADO"}, "PAGADO": {"ACTIVADO"}}`. Imprime el resultado válido `("curso", 2, "NUEVO", "PAGADO")` y verifica que `("curso", 1, "NUEVO", "ACTIVADO")` e `("curso", 0, "NUEVO", "PAGADO")` sean rechazados.
   - **Código inicial (`initialCode`)**:
```python
PRECIOS = {"curso": 100}
TRANSICIONES = {"NUEVO": {"PAGADO"}, "PAGADO": {"ACTIVADO"}}

# Implementa procesar_pedido(item, cant, estado_actual, nuevo_estado)
```
   - **Salida esperada (`expectedOutput`)**:
```text
OK: total=200 estado=PAGADO
Salto bloqueado: True
Cantidad 0 bloqueada: True
```
   - **Validación**: `mustContain: ["TRANSICIONES", "PRECIOS", "raise ValueError("]`, `mustNotContain: []`.
   - **Pista (`hint`)**: Valida `item in PRECIOS`, `isinstance(cant, int) and not isinstance(cant, bool) and cant >= 1` y `nuevo_estado in TRANSICIONES.get(estado_actual, set())`.

---

#### Lección U6-L04: Lectura defensiva y límites de memoria/entrada (simulación didáctica de desbordamiento/truncamiento por falta de cota y validación estricta de longitud)

- **Código**: `U6-L04`
- **Título**: Lectura defensiva y límites de memoria/entrada (simulación didáctica de desbordamiento/truncamiento por falta de cota y validación estricta de longitud)
- **Duración estimada**: `20 min`
- **xpReward**: `115`
- **Prerequisito**: `U6-L03`

**Objetivo pedagógico**: Comprender conceptualmente cómo la escritura sin cota en búferes de tamaño fijo genera desbordamiento o sobreescritura de banderas adyacentes (modelado didácticamente en una lista Python de tamaño fijo), así como el truncamiento silencioso en parsers, y aplicar validación estricta de longitud (`MAX_LEN`) antes de procesar entradas.

**Contexto práctico**: Aunque Python administra la memoria automáticamente, las aplicaciones escritas en Python interactúan con protocolos, bases de datos con columnas acotadas (ej. truncamiento silencioso) o servicios con límites de carga útil (*payload DoS*). Modelar un búfer fijo de 8 celdas enseña por qué todo campo requiere validación explícita de longitud mínima y máxima.

**Teoría detallada**:
En lenguajes de bajo nivel o protocolos binarios de longitud fija, escribir 12 bytes en un espacio reservado de 8 bytes invade los 4 bytes contiguos en memoria, alterando variables vecinas (como un indicador `is_admin = 0` colocado justo después del búfer). En Python modelamos ese fenómeno de forma 100 % didáctica y segura mediante un arreglo simulado `memoria = ["\x00"] * 12` donde los índices `0..7` pertenecen al `nombre` y `8..11` a `rol`.

Además, en aplicaciones de alto nivel existen dos riesgos reales vinculados a la falta de límites:
1. **Truncamiento silencioso**: si un campo de contraseña o usuario se recorta silenciosamente a 16 caracteres al guardar, dos contraseñas distintas que comparten los primeros 16 caracteres colisionan.
2. **Saturación de memoria / CPU (DoS)**: aceptar cadenas de megabytes en un campo de nombre o JSON profundamente anidado degrada la disponibilidad del servicio.

La defensa es rechazar explícitamente (`raise ValueError`) cualquier entrada fuera de `[min_len, max_len]` y validar la longitud en bytes UTF-8 (`len(texto.encode("utf-8"))`), no solo en caracteres.

**Comparación y errores comunes**:
- Recortar silenciosamente con `entrada[:MAX]` en lugar de rechazar con error puede ocultar ataques o romper integridad de datos (por ejemplo truncar `"admin       x"` tras eliminar espacios).
- Medir `len(texto)` en lugar de `len(texto.encode("utf-8"))` subestima el tamaño real en bytes cuando llegan caracteres multibyte (emojis o acentos).

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Búfer simulado**: Celdas `0..7` reservadas para `nombre` y celdas `8..11` para `rol = "user"`.
2. **Paso 2 — Escritura sin cota**: Escribir `"AAAAAAAAadmn"` (12 caracteres) sin validar `<= 8` sobrescribe las celdas `8..11` cambiando `rol` a `"admn"`.
3. **Paso 3 — Guardias de frontera**: Antes de copiar, se exige `1 <= len(datos_bytes) <= 8`.
4. **Paso 4 — Rechazo explícito**: Cualquier entrada superior a 8 bytes lanza `ValueError` sin tocar ni truncar la memoria.

**Ejemplos ejecutables (`RunnableExample`)**:

- **`ctf-u6-l4-ejemplo-1` — Simulación didáctica de desbordamiento sobre arreglo fijo y su bloqueo**:
  Modela un registro de 12 celdas (`8` de nombre + `4` de rol) mostrando cómo escribir sin cota altera `rol`, y cómo la validación de longitud lo impide.
```python
def escribir_sin_cota(nombre: str) -> str:
    mem = ["_"] * 8 + list("user")
    for i, ch in enumerate(nombre[:12]):
        mem[i] = ch
    return "".join(mem[8:12])

def escribir_con_cota(nombre: str) -> str:
    if not (1 <= len(nombre) <= 8):
        raise ValueError("Longitud excedida (max 8)")
    mem = ["_"] * 8 + list("user")
    for i, ch in enumerate(nombre):
        mem[i] = ch
    return "".join(mem[8:12])

print("Sin cota (12 chars):", escribir_sin_cota("AAAAAAAAadmn"))
try:
    escribir_con_cota("AAAAAAAAadmn")
except ValueError as err:
    print("Con cota:", err)
```
  **`expectedOutput`**:
```text
Sin cota (12 chars): admn
Con cota: Longitud excedida (max 8)
```

- **`ctf-u6-l4-ejemplo-2` — Validación por bytes UTF-8 vs caracteres y rechazo sin truncar**:
  Muestra que una cadena con tildes o símbolos ocupa más bytes en UTF-8 que caracteres, y valida el límite en bytes exactos.
```python
def validar_campo_utf8(texto: str, max_bytes: int = 10) -> bytes:
    crudo = texto.encode("utf-8")
    if len(crudo) == 0 or len(crudo) > max_bytes:
        raise ValueError(f"Tamano en bytes fuera de rango: {len(crudo)}")
    return crudo

print("ASCII ok:", len(validar_campo_utf8("usuario1", 10)))
try:
    validar_campo_utf8("áéíóúá", 10)  # 6 chars = 12 bytes UTF-8
except ValueError as err:
    print("Multibyte:", err)
```
  **`expectedOutput`**:
```text
ASCII ok: 8
Multibyte: Tamano en bytes fuera de rango: 12
```

**Ejercicios prácticos (`LessonWorkbench`)**:

1. **`ctf-u6-l4-ex1` — Validar tamaño máximo de carga útil sin truncar**
   - **Dificultad**: `Nivel 1/4 — Calentamiento guiado`
   - **Habilidad evaluada**: Comprobar longitud mínima y máxima antes de aceptar un comentario, rechazando en lugar de recortar.
   - **Enunciado**: Implementa `aceptar_comentario(txt)` que lance `ValueError("Fuera de rango")` si `len(txt)` está fuera de `[3, 20]` (tras hacer `.strip()`) y devuelva el texto limpio cuando sea válido.
   - **Código inicial (`initialCode`)**:
```python
# Implementa aceptar_comentario(txt: str) -> str y prueba "", "Hola mundo" y "x"*25
```
   - **Salida esperada (`expectedOutput`)**:
```text
Vacio: Fuera de rango
Valido: Hola mundo
Largo: Fuera de rango
```
   - **Validación**: `mustContain: [".strip()", "raise ValueError(", "len("]`, `mustNotContain: []`.
   - **Pista (`hint`)**: `limpio = txt.strip()`; si `not (3 <= len(limpio) <= 20): raise ValueError("Fuera de rango")`.

2. **`ctf-u6-l4-ex2` — Evitar colisión por truncamiento silencioso en credenciales**
   - **Dificultad**: `Nivel 2/4 — Aplicación directa`
   - **Habilidad evaluada**: Identificar por qué truncar a `[:8]` vuelve equivalentes dos claves distintas y exigir rechazo explícito.
   - **Enunciado**: Un sistema antiguo hacía `clave[:8]` antes de comparar, permitiendo que `"clave123EXTRA"` coincidiera con `"clave123"`. Escribe `registrar_clave_segura(clave)` exigiendo `8 <= len(clave.encode("utf-8")) <= 64` sin truncar y demuestra la diferencia.
   - **Código inicial (`initialCode`)**:
```python
def truncada_vuln(clave: str) -> bool:
    return clave[:8] == "clave123"

# 1) Imprime truncada_vuln("clave123EXTRA")
# 2) Implementa registrar_clave_segura(clave) rechazando > 64 bytes con ValueError
```
   - **Salida esperada (`expectedOutput`)**:
```text
Colision por truncado: True
Clave 12 bytes ok: 12
Clave 70 bytes bloqueada: True
```
   - **Validación**: `mustContain: [".encode(\"utf-8\")", "raise ValueError("]`, `mustNotContain: []`.
   - **Pista (`hint`)**: Prueba `registrar_clave_segura("clave123hola")` (12 bytes) y `registrar_clave_segura("a" * 70)` capturando `ValueError`.

3. **`ctf-u6-l4-ex3` — Corregir verificación de tamaño en caracteres en lugar de bytes**
   - **Dificultad**: `Nivel 3/4 — Variación, caso límite o depuración`
   - **Habilidad evaluada**: Corregir un límite de campo de protocolo de 16 bytes que usaba `len(s)` en lugar de `len(s.encode("utf-8"))`.
   - **Enunciado**: `caber_en_paquete(s)` solo comprueba `len(s) <= 16`, pero `"ñ" * 10` tiene 10 caracteres y 20 bytes UTF-8, desbordando el paquete de 16 bytes. Corrígela para validar en bytes UTF-8.
   - **Código inicial (`initialCode`)**:
```python
def caber_en_paquete(s: str) -> bool:
    return len(s) <= 16

print("ASCII 16:", caber_en_paquete("a" * 16))
print("Tildes 10:", caber_en_paquete("ñ" * 10))
```
   - **Salida esperada (`expectedOutput`)**:
```text
ASCII 16: True
Tildes 10: False
```
   - **Validación**: `mustContain: [".encode(\"utf-8\")", "<= 16"]`, `mustNotContain: []`.
   - **Pista (`hint`)**: Cambia `len(s) <= 16` por `len(s.encode("utf-8")) <= 16`.

4. **`ctf-u6-l4-ex4` — Parche dual H6: Modelo didáctico de búfer fijo y guardia de acceso**
   - **Dificultad**: `Nivel 4/4 — Mini-integrador accesible`
   - **Habilidad evaluada**: Observar cómo escribir sin cota sobre un arreglo simulado altera el campo adyacente `flag_acceso` y aplicar una barrera estricta de longitud + tipo.
   - **Enunciado**: En el simulador `celdas = ["."] * 6 + ["0"]`, `copiar_sin_cota("AAAAAA1")` cambia el último elemento a `"1"` y entrega `"FLAG{buffer_acotado}"`. Primero muestra esa captura controlada; después implementa `copiar_seguro(entrada)` que solo acepte cadenas ASCII de longitud `1..6`, lanzando `ValueError` si intenta pasar de 6 caracteres.
   - **Código inicial (`initialCode`)**:
```python
def copiar_sin_cota(entrada: str) -> str:
    celdas = ["."] * 6 + ["0"]
    for i, c in enumerate(entrada[:7]):
        celdas[i] = c
    if celdas[6] == "1":
        return "FLAG{buffer_acotado}"
    return "sin cambio"

# 1) Demuestra copiar_sin_cota("AAAAAA1")
# 2) Implementa copiar_seguro(entrada) devolviendo el campo acotado o lanzando ValueError
```
   - **Salida esperada (`expectedOutput`)**:
```text
Captura: FLAG{buffer_acotado}
Seguro ok: hola
Exceso bloqueado: True
```
   - **Validación**: `mustContain: ["raise ValueError(", "len(", "isascii("]`, `mustNotContain: ["Captura: FLAG{buffer_acotado}"]`.
   - **Pista (`hint`)**: En `copiar_seguro`, valida `isinstance(entrada, str) and entrada.isascii() and 1 <= len(entrada) <= 6`.

---

#### Examen de la Unidad 6: Forense de bitácoras, lógica de negocio y código seguro

- **Código**: `EXAM-U6`
- **Título**: Examen de la Unidad 6: Forense de bitácoras, lógica de negocio y código seguro
- **Descripción**: Evalúa caza de secretos con regex acotada y redacción defensiva, análisis forense de logs HTTP/Auth, remediación de fallos de lógica de negocio (cantidades, cupones, máquina de estados) y validación estricta de longitud en bytes UTF-8 tras completar hasta `U6-L04`. Aprobar este examen otorga **250 XP** y desbloquea la Unidad 7.
- **xpReward**: `250`
- **passingScore**: `70`

**Parte 1 — Teoría (`ctf-u6-q1` a `ctf-u6-q6`)**

1. **`ctf-u6-q1`** *(Tema: Caza de secretos y ReDoS)*
   - **Enunciado**: ¿Por qué deben evitarse cuantificadores anidados como `([A-Za-z0-9]+)+` al construir un detector de secretos con expresiones regulares?
   - **Opciones**:
     - `A`: Porque Python no soporta paréntesis en `re.compile`
     - `B`: Porque solo funcionan con archivos binarios
     - `C`: Porque provocan retroceso catastrófico (*ReDoS*) que bloquea la CPU ante entradas que no coinciden al final
     - `D`: Porque omiten siempre la primera línea del archivo
   - **Respuesta correcta**: `C`
   - **Explicación**: Los cuantificadores anidados generan complejidad exponencial cuando una cadena larga falla al final; usar cotas lineales `{8,32}` evita ReDoS.

2. **`ctf-u6-q2`** *(Tema: Redacción en reportes)*
   - **Enunciado**: Cuando un escáner detecta un secreto filtrado en una configuración, ¿cómo debe registrarlo en la alerta?
   - **Opciones**:
     - `A`: Imprimiendo el secreto completo en `access.log`
     - `B`: Guardándolo sin cifrar en un comentario HTML
     - `C`: Enviándolo en un parámetro `GET` de la URL
     - `D`: Reportando archivo, número de línea y una versión redactada (ej. `CNX_***`) sin copiar el valor completo
   - **Respuesta correcta**: `D`
   - **Explicación**: Copiar secretos completos en logs o alertas crea una segunda fuga; basta indicar ubicación y prefijo enmascarado.

3. **`ctf-u6-q3`** *(Tema: Forense de bitácoras)*
   - **Enunciado**: ¿Por qué es imprescindible ordenar por marca de tiempo ISO antes de reconstruir un incidente a partir de múltiples archivos de log?
   - **Opciones**:
     - `A`: Porque al combinar registros de autenticación y HTTP de distintos servicios, el orden físico de lectura no garantiza la secuencia cronológica real
     - `B`: Porque `sorted()` elimina automáticamente las líneas con error `401`
     - `C`: Porque las direcciones IP cambian según la zona horaria
     - `D`: Porque Python lee los archivos de abajo hacia arriba por defecto
   - **Respuesta correcta**: `A`
   - **Explicación**: Un incidente suele abarcar varios registros (`auth.log` y `access.log`); ordenarlos por timestamp ISO reconstruye la causalidad real.

4. **`ctf-u6-q4`** *(Tema: Lógica de negocio)*
   - **Enunciado**: ¿Qué vulnerabilidad permite que un usuario compre artículos a costo negativo o salte del estado `"CREADO"` a `"ENVIADO"` sin pagar?
   - **Opciones**:
     - `A`: Inyección SQL en `ORDER BY`
     - `B`: Fallo de lógica de negocio por ausencia de invariantes de dominio y validación de máquina de estados en el servidor
     - `C`: Falta de cabecera `HttpOnly`
     - `D`: Error de sintaxis en `Base64URL`
   - **Respuesta correcta**: `B`
   - **Explicación**: Los fallos de lógica violan reglas de negocio (cantidades >= 1, precios del catálogo, transiciones válidas de estado).

5. **`ctf-u6-q5`** *(Tema: Truncamiento silencioso)*
   - **Enunciado**: ¿Qué problema de seguridad produce recortar silenciosamente una contraseña con `pwd[:12]` en lugar de rechazar entradas fuera de límite?
   - **Opciones**:
     - `A`: Acelera el algoritmo `SHA-256`
     - `B`: Impide usar letras mayúsculas
     - `C`: Provoca colisiones donde contraseñas distintas con los mismos 12 caracteres iniciales son tratadas como iguales
     - `D`: Hace que `hmac.compare_digest` lance `TypeError`
   - **Respuesta correcta**: `C`
   - **Explicación**: Truncar silenciosamente descarta entropía real del usuario y hace equivalentes contraseñas diferentes que comparten prefijo.

6. **`ctf-u6-q6`** *(Tema: Longitud en bytes vs caracteres)*
   - **Enunciado**: Si un protocolo limita un campo de texto a 32 bytes UTF-8, ¿cómo debe validarse en Python?
   - **Opciones**:
     - `A`: Con `len(texto) <= 32`
     - `B`: Con `texto.count(" ") <= 32`
     - `C`: Con `len(texto.encode("ascii"))` ignorando errores
     - `D`: Con `len(texto.encode("utf-8")) <= 32`
   - **Respuesta correcta**: `D`
   - **Explicación**: Caracteres no ASCII ocupan entre 2 y 4 bytes en UTF-8; medir `len(texto.encode("utf-8"))` refleja el tamaño real exacto en bytes.

**Parte 2 — Práctica (`ctf-u6-p1` a `ctf-u6-p2`)**

1. **`ctf-u6-p1` — Correlación forense y detección de fuga redactada**
   - **Enunciado**: Procesa la lista `logs` de eventos desordenados en formato `"<ts> <ip> <status> <detalle>"`: ordénalos por `ts`, identifica la IP con al menos `3` eventos `401`, y detecta cualquier secreto `CNX_KEY_[A-Za-z0-9]{8}` dentro de `detalle` reportándolo enmascarado (`CNX_KEY_***`).
   - **Código inicial (`initialCode`)**:
```python
import re
from collections import Counter

logs = [
    "2026-12-02T09:03:00Z 192.0.2.40 200 token=CNX_KEY_a1b2c3d4",
    "2026-12-02T09:01:00Z 192.0.2.40 401 fallo",
    "2026-12-02T09:01:30Z 192.0.2.40 401 fallo",
    "2026-12-02T09:02:00Z 192.0.2.40 401 fallo",
]
# Ordena por timestamp, detecta IP con >=3 fallos 401 y redacta la llave filtrada
```
   - **Salida esperada (`expectedOutput`)**:
```text
Atacante: 192.0.2.40 (3 fallos)
Fuga en 2026-12-02T09:03:00Z: CNX_KEY_***
```
   - **Validación**: `mustContain: ["sorted(", "Counter(", "re.search("]`, `mustNotContain: ["a1b2c3d4"]`.
   - **Pista (`hint`)**: Ordena `logs` (como las líneas inician con timestamp ISO, `sorted(logs)` ya las ordena cronológicamente) y usa `r"CNX_KEY_[A-Za-z0-9]{8}"` reemplazando los últimos 8 caracteres por `***`.

2. **`ctf-u6-p2` — Validador integral de pedido (lógica de negocio + límites UTF-8)**
   - **Enunciado**: Implementa `crear_orden(usuario, sku, cantidad, nota)` con `PRECIOS = {"licencia": 250}`, validando: `1 <= len(usuario.encode("utf-8")) <= 20`, `sku in PRECIOS`, `isinstance(cantidad, int) and not isinstance(cantidad, bool) and 1 <= cantidad <= 10`, y `len(nota.encode("utf-8")) <= 30`. Devuelve `{"total": ..., "estado": "CREADO"}` o lanza `ValueError`. Prueba un caso válido y captura errores por cantidad negativa y nota multibyte excedida (`"á" * 16`, 32 bytes).
   - **Código inicial (`initialCode`)**:
```python
PRECIOS = {"licencia": 250}
# Implementa crear_orden(usuario, sku, cantidad, nota)
```
   - **Salida esperada (`expectedOutput`)**:
```text
Orden: {'total': 750, 'estado': 'CREADO'}
Negativo bloqueado: True
Nota multibyte bloqueada: True
```
   - **Validación**: `mustContain: [".encode(\"utf-8\")", "not isinstance(", "raise ValueError("]`, `mustNotContain: []`.
   - **Pista (`hint`)**: Verifica `"á" * 16` en UTF-8 (`32 > 30`) usando `len(nota.encode("utf-8")) <= 30`.

---

### Unidad 7: Retos CTF integradores Red + Blue Team (`retos-ctf-integradores`)

**Descripción de la unidad**: Integra todas las habilidades del curso y las 6 herramientas del Toolkit (**H1–H6**) en tres misiones CTF duales de extremo a extremo (100 % offline en memoria y `workspace` efímero), capturando cada bandera controlada y verificando la remediación segura correspondiente.

#### Lección U7-L01: CTF Misión 1 — Cadena Web + SQLi + JWT en aplicación simulada en memoria (capturar `FLAG{...}` y validar función parcheada)

- **Código**: `U7-L01`
- **Título**: CTF Misión 1 — Cadena Web + SQLi + JWT en aplicación simulada en memoria (capturar `FLAG{...}` y validar función parcheada)
- **Duración estimada**: `30 min`
- **xpReward**: `130`
- **Prerequisito**: `EXAM-U6`

**Objetivo pedagógico**: Encadenar tres hallazgos en una aplicación web simulada en memoria (metadatos expuestos en cabecera HTTP, extracción SQLi `UNION SELECT` de una clave HMAC de JWT y forja controlada de token `admin` para capturar la bandera) y luego verificar la remediación integral de las tres capas.

**Contexto práctico**: En evaluaciones reales de caja gris o negra, una sola debilidad menor suele habilitar la siguiente: una cabecera olvidada revela una ruta, un filtro SQL sin parametrizar expone secretos internos y un secreto JWT débil permite elevar privilegios. Aquí practicamos esa cadena completa de forma 100 % offline con **H1**, **H2**, **H5** y **H6**.

**Teoría detallada**:
Las **cadenas de explotación (*attack chains*)** conectan hallazgos individuales en un flujo secuencial:
1. **Reconocimiento HTTP (H1)**: inspeccionar cabeceras de respuesta del servidor simulado descubre un endpoint oculto o una pista de esquema.
2. **Inyección SQL en búsqueda (H5)**: al consultar el endpoint descubierto, una concatenación `f"... WHERE tag = '{tag}'"` permite usar `UNION SELECT` sobre la tabla interna de configuración `cfg_jwt` y leer el secreto de firma JWT.
3. **Forja JWT y acceso administrativo (H2)**: con el secreto extraído de la base de datos, se firma un JWT `HS256` con `"role": "admin"` y se accede a `/api/boveda` para capturar `FLAG{...}`.

Para completar la evaluación dual **H6**, el equipo Blue Team debe aplicar las tres correcciones simultáneamente: eliminar cabeceras `X-Debug-*`, parametrizar SQL con `?` y exigir secreto fuerte externo (no almacenado en tablas consultables) junto con `hmac.compare_digest`.

**Comparación y errores comunes**:
- Parchear únicamente el endpoint `/api/boveda` dejando vivo el `SQLi` en `/api/buscar` sigue exponiendo secretos internos.
- Guardar secretos criptográficos de firma dentro de tablas de aplicación consultables por usuarios finales viola la separación de privilegios.

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Recon H1**: Petición `GET /api/estado` revela cabecera `X-Debug-Ruta: /api/buscar?tag=`.
2. **Paso 2 — SQLi H5**: `GET /api/buscar?tag=' UNION SELECT clave, valor FROM cfg_jwt --` extrae la clave `"clave_u7"`.
3. **Paso 3 — JWT H2**: Se construye y firma un token `HS256` con `{"sub": "ana", "role": "admin", "exp": 2000000000}` usando `"clave_u7"`.
4. **Paso 4 — Remediación H6**: Se eliminan cabeceras debug, se parametriza `WHERE tag = ?` y se verifica el rechazo de ambos vectores.

**Ejemplos ejecutables (`RunnableExample`)**:

- **`ctf-u7-l1-ejemplo-1` — Cadena completa Red Team controlada en simulador en memoria**:
  Ejecuta los tres pasos encadenados contra `AppSimulada` para capturar `FLAG{mision1_encadenada}`.
```python
import base64, hashlib, hmac, json, sqlite3

def crear_app():
    db = sqlite3.connect(":memory:")
    db.execute("CREATE TABLE notas (tag TEXT, texto TEXT)")
    db.execute("INSERT INTO notas VALUES ('publico', 'Bienvenido')")
    db.execute("CREATE TABLE cfg_jwt (k TEXT, v TEXT)")
    db.execute("INSERT INTO cfg_jwt VALUES ('jwt_secret', 'clave_u7')")
    return db

db = crear_app()

def b64u_e(b: bytes) -> str:
    return base64.urlsafe_b64encode(b).rstrip(b"=").decode("ascii")

def b64u_d(s: str) -> bytes:
    return base64.urlsafe_b64decode(s + "=" * (-len(s) % 4))

def app_http(path: str, tag: str = "", auth: str = "") -> dict:
    if path == "/estado":
        return {"status": 200, "headers": {"X-Debug-Endpoint": "/buscar"}, "body": "ok"}
    if path == "/buscar":
        rows = db.execute(f"SELECT tag, texto FROM notas WHERE tag = '{tag}'").fetchall()
        return {"status": 200, "headers": {}, "body": rows}
    if path == "/boveda":
        h, p, sig = auth.split(".")
        secreto = db.execute("SELECT v FROM cfg_jwt WHERE k='jwt_secret'").fetchone()[0].encode()
        esp = b64u_e(hmac.new(secreto, f"{h}.{p}".encode(), hashlib.sha256).digest())
        if not hmac.compare_digest(esp, sig):
            return {"status": 401}
        pl = json.loads(b64u_d(p))
        if pl.get("role") == "admin":
            return {"status": 200, "body": "FLAG{mision1_encadenada}"}
        return {"status": 403}
    return {"status": 404}

# Paso 1: descubrir endpoint; Paso 2: SQLi; Paso 3: forjar JWT admin
ruta = app_http("/estado")["headers"]["X-Debug-Endpoint"]
clave_extraida = app_http(ruta, tag="' UNION SELECT k, v FROM cfg_jwt --")["body"][0][1]
h_b64 = b64u_e(b'{"alg":"HS256","typ":"JWT"}')
p_b64 = b64u_e(b'{"sub":"ana","role":"admin","exp":2000000000}')
sig_b64 = b64u_e(hmac.new(clave_extraida.encode(), f"{h_b64}.{p_b64}".encode(), hashlib.sha256).digest())
print("Clave:", clave_extraida)
print("Boveda:", app_http("/boveda", auth=f"{h_b64}.{p_b64}.{sig_b64}")["body"])
```
  **`expectedOutput`**:
```text
Clave: clave_u7
Boveda: FLAG{mision1_encadenada}
```

- **`ctf-u7-l1-ejemplo-2` — Verificación de aplicación parcheada en sus 3 capas**:
  Demuestra que la versión endurecida suprime cabeceras `X-Debug-*`, parametriza SQL con `?` y exige clave fuerte aislada + expiración `exp > ahora`.
```python
import sqlite3

db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE notas (tag TEXT, texto TEXT)")
db.execute("INSERT INTO notas VALUES ('publico', 'Bienvenido')")

def estado_seguro() -> dict:
    return {"status": 200, "headers": {"Content-Type": "application/json"}, "body": "ok"}

def buscar_seguro(tag: str) -> list:
    return db.execute("SELECT tag, texto FROM notas WHERE tag = ?", (tag,)).fetchall()

print("Sin debug:", not any(k.lower().startswith("x-debug") for k in estado_seguro()["headers"]))
print("SQLi bloqueado:", buscar_seguro("' UNION SELECT 1, 2 --"))
```
  **`expectedOutput`**:
```text
Sin debug: True
SQLi bloqueado: []
```

**Ejercicios prácticos (`LessonWorkbench`)**:

1. **`ctf-u7-l1-ex1` — Escalar rol tras extraer clave de `cfg` por SQLi**
   - **Dificultad**: `Nivel 1/4 — Calentamiento guiado`
   - **Habilidad evaluada**: Combinar una consulta SQLi `UNION SELECT` en `sqlite3` para leer un secreto JWT y re-firmar un payload con `"role": "admin"`.
   - **Enunciado**: Usa `consulta_vuln("' UNION SELECT k, v FROM secretos --")` para obtener la clave HMAC `"lab7"`, luego construye un JWT `HS256` con el mismo header y payload `{"sub": "invitado", "role": "admin", "exp": 2000000000}` firmado con esa clave e imprime `Subida OK: admin` tras verificar la firma con `verificar_admin`.
   - **Código inicial (`initialCode`)**:
```python
import base64, hashlib, hmac, json, sqlite3

db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE items (a TEXT, b TEXT)")
db.execute("CREATE TABLE secretos (k TEXT, v TEXT)")
db.execute("INSERT INTO secretos VALUES ('hmac', 'lab7')")

def consulta_vuln(q: str):
    return db.execute(f"SELECT a, b FROM items WHERE a = '{q}'").fetchall()

# 1) Extrae la clave 'lab7' mediante UNION SELECT
# 2) Firma JWT HS256 con role="admin" y valida firma HMAC
```
   - **Salida esperada (`expectedOutput`)**:
```text
Clave extraida: lab7
Firma valida admin: True
```
   - **Validación**: `mustContain: ["UNION SELECT", "hmac.new(", "hmac.compare_digest("]`, `mustNotContain: []`.
   - **Pista (`hint`)**: Codifica `{"alg":"HS256","typ":"JWT"}` y `{"sub":"invitado","role":"admin","exp":2000000000}` en Base64URL sin `=`, firma con `clave.encode()` y comprueba con `hmac.compare_digest`.

2. **`ctf-u7-l1-ex2` — Parchear el endpoint `/buscar` y limpiar cabeceras expuestas**
   - **Dificultad**: `Nivel 2/4 — Aplicación directa`
   - **Habilidad evaluada**: Aplicar remediación simultánea HTTP + SQL en un manejador simulado.
   - **Enunciado**: Implementa `manejar_seguro(path, headers_resp, tag)` que limpie cualquier cabecera `x-debug-*` de `headers_resp` y ejecute `SELECT texto FROM docs WHERE tag = ?` con parámetro `(tag,)`. Prueba con `tag="guia"` y con `tag="' OR '1'='1"`.
   - **Código inicial (`initialCode`)**:
```python
import sqlite3

db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE docs (tag TEXT, texto TEXT)")
db.execute("INSERT INTO docs VALUES ('guia', 'Manual seguro')")

# Implementa manejar_seguro(headers_in, tag)
```
   - **Salida esperada (`expectedOutput`)**:
```text
Headers limpios: ['Content-Type']
Guia: [('Manual seguro',)]
Payload: []
```
   - **Validación**: `mustContain: ["WHERE tag = ?", "(tag,)", ".lower().startswith(\"x-debug-\")"]`, `mustNotContain: []`.
   - **Pista (`hint`)**: Filtra `headers_in = {"Content-Type": "text/plain", "X-Debug-Hint": "/admin"}` quitando claves cuyo `.lower()` empiece por `"x-debug-"`.

3. **`ctf-u7-l1-ex3` — Corregir validador de bóveda que acepta `alg: none` y `exp` vencido**
   - **Dificultad**: `Nivel 3/4 — Variación, caso límite o depuración`
   - **Habilidad evaluada**: Detectar múltiples fallos en un único validador JWT (omite firma con `alg: none` e ignora `exp <= ahora`).
   - **Enunciado**: `abrir_boveda` acepta `alg: "none"` y no comprueba `exp > ahora`. Corrígela para exigir `alg == "HS256"`, firma constante válida, `exp` entero (no `bool`) `> ahora` y `role == "admin"`.
   - **Código inicial (`initialCode`)**:
```python
import base64, hashlib, hmac, json

def b64u_d(s: str) -> bytes:
    return base64.urlsafe_b64decode(s + "=" * (-len(s) % 4))

def abrir_boveda(tok: str, clave: bytes, ahora: int) -> str:
    h_b, p_b, s_b = tok.split(".")
    h = json.loads(b64u_d(h_b))
    p = json.loads(b64u_d(p_b))
    if h.get("alg") == "none" and p.get("role") == "admin":
        return "FLAG{abierta}"
    return "DENEGADO"

# Prueba con un token alg=none -> debe devolver DENEGADO
h_none = base64.urlsafe_b64encode(b'{"alg":"none"}').rstrip(b"=").decode()
p_adm = base64.urlsafe_b64encode(b'{"role":"admin","exp":2000}').rstrip(b"=").decode()
print(abrir_boveda(f"{h_none}.{p_adm}.", b"secreto", 1000))
```
   - **Salida esperada (`expectedOutput`)**:
```text
DENEGADO
```
   - **Validación**: `mustContain: ["== \"HS256\"", "hmac.compare_digest(", "not isinstance("]`, `mustNotContain: ["h.get(\"alg\") == \"none\""]`.
   - **Pista (`hint`)**: Verifica primero que `len(tok.split(".")) == 3`, `h.get("alg") == "HS256"`, firma HMAC válida con `compare_digest`, `exp` válido `> ahora` y `p.get("role") == "admin"`.

4. **`ctf-u7-l1-ex4` — Misión 1 Dual H1+H2+H5+H6 completa**
   - **Dificultad**: `Nivel 4/4 — Mini-integrador accesible`
   - **Habilidad evaluada**: Ejecutar la cadena completa captura + parcheo sobre una mini-app autocontenida.
   - **Enunciado**: En `mini_app`, usa `/buscar` con `UNION SELECT` para extraer `clave_api = "u7sec"` de la tabla `config`, firma el JWT admin para capturar `FLAG{mision1_dual_ok}` desde `/admin`, y luego implementa `admin_parcheado(tok, clave_externa, ahora)` rechazando el token firmado con la clave vieja `"u7sec"`.
   - **Código inicial (`initialCode`)**:
```python
import base64, hashlib, hmac, json, sqlite3

db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE posts (id INTEGER, titulo TEXT)")
db.execute("INSERT INTO posts VALUES (1, 'Hola')")
db.execute("CREATE TABLE config (k TEXT, v TEXT)")
db.execute("INSERT INTO config VALUES ('jwt', 'u7sec')")

def buscar_v(t: str):
    return db.execute(f"SELECT id, titulo FROM posts WHERE titulo = '{t}'").fetchall()

# 1) Captura clave con buscar_v y firma JWT para obtener FLAG{mision1_dual_ok}
# 2) Implementa admin_parcheado(tok, b"nueva_clave_robusta_256", 1700000000) -> rechaza token viejo
```
   - **Salida esperada (`expectedOutput`)**:
```text
Capturada: FLAG{mision1_dual_ok}
Token viejo rechazado: True
```
   - **Validación**: `mustContain: ["UNION SELECT", "hmac.compare_digest(", "== \"HS256\""]`, `mustNotContain: ["Capturada: FLAG{mision1_dual_ok}"]`.
   - **Pista (`hint`)**: Simula el endpoint `/admin` vulnerable validando contra la clave de `config` para imprimir la bandera al tener `role == "admin"`, y en `admin_parcheado` usa `b"nueva_clave_robusta_256"`.

---

#### Lección U7-L02: CTF Misión 2 — Cadena Forense + Cripto XOR/Base64 + Path Traversal en `workspace` efímero

- **Código**: `U7-L02`
- **Título**: CTF Misión 2 — Cadena Forense + Cripto XOR/Base64 + Path Traversal en `workspace` efímero
- **Duración estimada**: `30 min`
- **xpReward**: `140`
- **Prerequisito**: `U7-L01`

**Objetivo pedagógico**: Encadenar reconocimiento forense en bitácoras de `workspace` (`H4`), explotación controlada de *Path Traversal* para recuperar un artefacto cifrado, descifrado combinado Base64 + XOR (`H2`/`H3`) para revelar la bandera y posterior blindaje completo de las funciones afectadas (`H6`).

**Contexto práctico**: Muchos incidentes mezclan trazas en logs, archivos ocultos olvidados fuera de la carpeta pública y cargas útiles enmascaradas con XOR + Base64. Resolver esta misión demuestra dominio práctico tanto en investigación forense como en lectura segura de archivos.

**Teoría detallada**:
El flujo de la Misión 2 combina cuatro piezas dentro del `TemporaryDirectory` aislado de la ejecución:
1. **Análisis de logs (H4)**: examinar `logs/access.log` para identificar qué ruta sospechosa consultó un cliente anómalo (por ejemplo `GET /descargar?f=../boveda/.clave.enc`).
2. **Inspección de archivo oculto / Traversal**: observar cómo el manejador vulnerable permitía leer `../boveda/.clave.enc` fuera de `publico/`.
3. **Descifrado Base64 + XOR (H2 + H3)**: decodificar Base64 para obtener los bytes cifrados y revertir la clave XOR repetida descubierta en la bitácora o archivo `.hint`.
4. **Remediación Blue Team (H6)**: asegurar el descargador con `Path.resolve()` + `is_relative_to()` + lista blanca de extensiones y eliminar datos sensibles de los logs.

**Comparación y errores comunes**:
- Aplicar `XOR` antes de decodificar Base64 corrompe por completo los bytes cifrados; siempre se decodifica Base64 primero.
- Olvidar filtrar archivos `.ocultos` en el servidor web permite que un traversal o listado de directorio exponga `.hint` o `.env`.

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Pista en bitácora H4**: `access.log` muestra la clave XOR `"X7"` en una línea de depuración olvidada y una ruta `../boveda/.payload`.
2. **Paso 2 — Lectura por Traversal**: El servidor vulnerable resuelve `publico/../boveda/.payload` y entrega `HnsZcCNaMUQxWDYFB1E3RT1ZK1Il`.
3. **Paso 3 — Reversión Base64 -> XOR**: `b64decode` seguido de `^ b"X7"` revela `FLAG{mision2_forense}`.
4. **Paso 4 — Blindaje integral**: El servidor parcheado aplica `is_relative_to()`, bloquea archivos que inician en `.` y redacta secretos en logs.

**Ejemplos ejecutables (`RunnableExample`)**:

- **`ctf-u7-l2-ejemplo-1` — Cadena Forense + Traversal + Base64/XOR en `workspace`**:
  Reproduce paso a paso la investigación desde el log hasta descifrar la bandera escondida fuera de `publico/`.
```python
import base64
from pathlib import Path

ws = Path("mision2_ej1")
pub = ws / "publico"
bov = ws / "boveda"
pub.mkdir(parents=True, exist_ok=True)
bov.mkdir(parents=True, exist_ok=True)

(ws / "access.log").write_text(
    "INFO inicio\nDEBUG xor_key=X7\nWARN GET /dl?f=../boveda/.enc\n",
    encoding="utf-8",
)
(bov / ".enc").write_text("HnsZcCNaMUQxWDYFB1E3RT1ZK1Il", encoding="utf-8")

# 1) Forense en access.log
log_txt = (ws / "access.log").read_text(encoding="utf-8")
clave = [ln.split("xor_key=")[1] for ln in log_txt.splitlines() if "xor_key=" in ln][0].encode()
ruta_rel = [ln.split("?f=")[1] for ln in log_txt.splitlines() if "?f=" in ln][0]

# 2) Lectura vulnerable + 3) Base64 -> XOR
crudo_b64 = (pub / ruta_rel).read_text(encoding="utf-8")
cifrado = base64.b64decode(crudo_b64)
plano = bytes(b ^ clave[i % len(clave)] for i, b in enumerate(cifrado)).decode("utf-8")
print("Clave:", clave.decode())
print("Recuperado:", plano)
```
  **`expectedOutput`**:
```text
Clave: X7
Recuperado: FLAG{mision2_forense}
```

- **`ctf-u7-l2-ejemplo-2` — Bloqueo de traversal y archivos ocultos en descargador seguro**:
  Implementa el descargador Blue Team que rechaza rutas fuera de `publico/`, archivos ocultos (`.enc`) y extensiones fuera de `{".txt", ".md"}`.
```python
from pathlib import Path

ws = Path("mision2_ej2")
pub = ws / "publico"
pub.mkdir(parents=True, exist_ok=True)
(pub / "guia.txt").write_text("Guia oficial", encoding="utf-8")
(pub / ".oculto.txt").write_text("interno", encoding="utf-8")

def descargar_seguro(base: Path, nombre: str) -> str:
    base_abs = base.resolve()
    dest = (base_abs / nombre).resolve()
    if not dest.is_relative_to(base_abs) or dest.name.startswith(".") or dest.suffix != ".txt":
        raise PermissionError("Archivo rechazado")
    return dest.read_text(encoding="utf-8")

print("OK:", descargar_seguro(pub, "guia.txt"))
for intento in ["../secreto.txt", ".oculto.txt"]:
    try:
        descargar_seguro(pub, intento)
    except PermissionError:
        print("Bloqueado:", intento)
```
  **`expectedOutput`**:
```text
OK: Guia oficial
Bloqueado: ../secreto.txt
Bloqueado: .oculto.txt
```

**Ejercicios prácticos (`LessonWorkbench`)**:

1. **`ctf-u7-l2-ex1` — Extraer clave XOR desde bitácora con marca temporal**
   - **Dificultad**: `Nivel 1/4 — Calentamiento guiado`
   - **Habilidad evaluada**: Filtrar un registro forense buscando una clave de cifrado expuesta y descartar entradas comentadas o de relleno.
   - **Enunciado**: Lee las líneas de `traza_log`, ignora las que comienzan con `"#"`, extrae la clave tras `"key="` y descifra el mensaje hexadecimal `"1c751b7e2154334a33563444"` con esa clave usando XOR repetido.
   - **Código inicial (`initialCode`)**:
```python
traza_log = [
    "# key=FA",
    "INFO boot ok",
    "DEBUG key=Z9",
]
hex_cif = "1c751b7e2154334a33563444"
# Extrae la clave activa de traza_log y descifra hex_cif con XOR repetido
```
   - **Salida esperada (`expectedOutput`)**:
```text
Clave: Z9
Descifrado: FLAG{mision}
```
   - **Validación**: `mustContain: ["startswith(\"#\")", "fromhex(", "% len("]`, `mustNotContain: ["FLAG{mision}"]`.
   - **Pista (`hint`)**: Convierte `bytes.fromhex(hex_cif)` y aplica `b ^ clave[i % len(clave)]` usando `clave = clave_str.encode("ascii")`.

2. **`ctf-u7-l2-ex2` — Cadena Base64 + XOR sobre archivo recuperado fuera de `publico`**
   - **Dificultad**: `Nivel 2/4 — Aplicación directa`
   - **Habilidad evaluada**: Combinar lectura relativa en `workspace`, decodificación `base64.b64decode` y XOR cíclico de 2 bytes.
   - **Enunciado**: En el árbol `ex2_m2`, lee `../privado/secreto.b64` desde `ex2_m2/web`, decodifica Base64 y aplica XOR con clave `b"K5"` para imprimir la bandera.
   - **Código inicial (`initialCode`)**:
```python
import base64
from pathlib import Path

root = Path("ex2_m2")
web = root / "web"
priv = root / "privado"
web.mkdir(parents=True, exist_ok=True)
priv.mkdir(parents=True, exist_ok=True)
(priv / "secreto.b64").write_text("DXkKcjBBOVQ9UDlGKlkUTSRHFEB8SA==", encoding="utf-8")

# Lee desde web hacia ../privado/secreto.b64, decodifica Base64 y aplica XOR con b"K5"
```
   - **Salida esperada (`expectedOutput`)**:
```text
FLAG{traversal_xor_u7}
```
   - **Validación**: `mustContain: ["b64decode(", "read_text(", "^ clave["]`, `mustNotContain: ["FLAG{traversal_xor_u7}"]`.
   - **Pista (`hint`)**: `raw = base64.b64decode((web / "../privado/secreto.b64").read_text(encoding="utf-8"))` y luego XOR con `b"K5"`.

3. **`ctf-u7-l2-ex3` — Reparar descargador que olvida bloquear archivos ocultos (`.env`)**
   - **Dificultad**: `Nivel 3/4 — Variación, caso límite o depuración`
   - **Habilidad evaluada**: Detectar que `is_relative_to()` por sí solo no bloquea archivos ocultos ubicados *dentro* de la propia carpeta pública (como `publico/.env`).
   - **Enunciado**: `leer_publico` ya valida `is_relative_to()`, pero permite leer `publico/.env` porque está dentro de `publico`. Corrígela para rechazar también cualquier ruta donde alguna parte del camino relativo empiece por `"."` (por ejemplo `.env` o `.git/config`).
   - **Código inicial (`initialCode`)**:
```python
from pathlib import Path

pub = Path("ex3_m2/publico")
pub.mkdir(parents=True, exist_ok=True)
(pub / "ayuda.txt").write_text("Ayuda", encoding="utf-8")
(pub / ".env").write_text("SECRETO=1", encoding="utf-8")

def leer_publico(base: Path, rel: str) -> str:
    base_abs = base.resolve()
    dest = (base_abs / rel).resolve()
    if not dest.is_relative_to(base_abs):
        raise PermissionError("Fuera de base")
    return dest.read_text(encoding="utf-8")

print("Ayuda:", leer_publico(pub, "ayuda.txt"))
try:
    print("Oculto:", leer_publico(pub, ".env"))
except PermissionError:
    print("Oculto bloqueado: True")
```
   - **Salida esperada (`expectedOutput`)**:
```text
Ayuda: Ayuda
Oculto bloqueado: True
```
   - **Validación**: `mustContain: [".parts", "startswith(\".\")", "raise PermissionError("]`, `mustNotContain: []`.
   - **Pista (`hint`)**: Calcula `rel_path = dest.relative_to(base_abs)` y verifica `if any(part.startswith(".") for part in rel_path.parts): raise PermissionError("Oculto")`.

4. **`ctf-u7-l2-ex4` — Misión 2 Dual H2+H3+H4+H6 completa**
   - **Dificultad**: `Nivel 4/4 — Mini-integrador accesible`
   - **Habilidad evaluada**: Automatizar la cadena forense completa (hallar archivo oculto en log, extraer bandera XOR+Base64) y verificar un descargador endurecido + sanitizador de log.
   - **Enunciado**: Construye el escenario `ex4_m2` con `audit.log`, `vault/.dato` y `pub/ok.txt`. Lee `audit.log` para extraer la ruta relativa y la clave XOR `"M3"`, sigue la ruta desde `pub`, descifra el contenido Base64+XOR para imprimir `Bandera M2: <flag>` y luego implementa `servir_archivo_seguro(pub, nombre)` bloqueando `..`, archivos `.` y rutas absolutas.
   - **Código inicial (`initialCode`)**:
```python
import base64
from pathlib import Path

ws = Path("ex4_m2")
pub = ws / "pub"
vault = ws / "vault"
pub.mkdir(parents=True, exist_ok=True)
vault.mkdir(parents=True, exist_ok=True)
(pub / "ok.txt").write_text("OK", encoding="utf-8")
cif = base64.b64encode(bytes(b ^ ord("M3"[i % 2]) for i, b in enumerate(b"FLAG{m2_ok}"))).decode()
(vault / ".dato").write_text(cif, encoding="utf-8")
(ws / "audit.log").write_text("INFO inicio\nWARN ruta=../vault/.dato key=M3\n", encoding="utf-8")

# 1) Lee audit.log, sigue la ruta desde pub y descifra Base64+XOR
# 2) Implementa servir_archivo_seguro(pub, nombre) bloqueando traversal y ocultos
```
   - **Salida esperada (`expectedOutput`)**:
```text
Bandera M2: FLAG{m2_ok}
Publico: OK
Traversal bloqueado: True
Oculto bloqueado: True
```
   - **Validación**: `mustContain: ["b64decode(", "is_relative_to(", "startswith(\".\")"]`, `mustNotContain: []`.
   - **Pista (`hint`)**: Verifica `servir_archivo_seguro(pub, "../vault/.dato")` y `servir_archivo_seguro(pub, ".hidden")` dentro de bloques `try/except PermissionError`.

---

#### Lección U7-L03: CTF Misión 3 (Evaluación final) — Auditoría integral encontrando 3 vulnerabilidades encadenadas y aplicando la remediación segura

- **Código**: `U7-L03`
- **Título**: CTF Misión 3 (Evaluación final) — Auditoría integral encontrando 3 vulnerabilidades encadenadas y aplicando la remediación segura
- **Duración estimada**: `35 min`
- **xpReward**: `150`
- **Prerequisito**: `U7-L02`

**Objetivo pedagógico**: Auditar un servicio integral simulado en memoria que combina tres vulnerabilidades de distintas unidades (fuga de secreto en archivo `.env` oculto o cabecera HTTP, IDOR / SQLi en consulta de pedidos y XSS reflejado en el reporte HTML final), capturar la bandera encadenada y demostrar la remediación completa verificada por **H6**.

**Contexto práctico**: Esta misión final reproduce el flujo completo de una auditoría Red + Blue Team en laboratorio cerrado: localizar múltiples hallazgos independientes, correlacionarlos para demostrar impacto controlado y entregar un parche verificado de extremo a extremo.

**Teoría detallada**:
Una auditoría de seguridad profesional no se detiene al hallar la primera debilidad; documenta **todas las superficies de ataque** y verifica que los parches no introduzcan regresiones ni dejen vías alternas abiertas:
1. **Superficie 1 — Exposición de configuración / metadatos (`U1`/`U6`)**: un archivo `.env` accesible o una cabecera `X-Debug-*` revela credenciales o rutas administrativas.
2. **Superficie 2 — Acceso a datos sin parametrización ni control de propietario (`U3`/`U4`)**: un endpoint `GET /pedido?id=...` concatena SQL o ignora `owner_id`, permitiendo leer registros de otro usuario.
3. **Superficie 3 — Renderizado HTML sin escape y ausencia de CSP (`U4`)**: la vista de recibo inserta el campo `nota` del pedido directamente en HTML sin `html.escape(..., quote=True)`.

El parche integral **H6** exige:
- Eliminar fugas en cabeceras/archivos públicos y redactar logs (`***`).
- Parametrizar consultas (`?`) y validar `pedido["owner_id"] == sesion["uid"]`.
- Escapar toda salida dinámica en HTML con `quote=True` y adjuntar `Content-Security-Policy: default-src 'self'`.

**Comparación y errores comunes**:
- Corregir el `SQLi` en el buscador pero olvidar verificar `owner_id == sesion["uid"]` deja abierta la vulnerabilidad IDOR sobre pedidos válidos.
- Aplicar `html.escape` únicamente al escribir en base de datos en lugar de al renderizar HTML falla si los datos provienen de múltiples fuentes y corrompe los datos originales en BD.

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Hallazgo 1 (Exposición)**: El análisis de `workspace` y cabeceras descubre la clave de firma en `.cfg` codificada en Base64.
2. **Paso 2 — Hallazgo 2 (SQLi + IDOR)**: La consulta `/orden?id=...` permite extraer el pedido del administrador con `FLAG{...}` y una nota HTML sin escapar.
3. **Paso 3 — Hallazgo 3 (XSS reflejado)**: El renderizador imprime `<script>` sin neutralizar dentro de la vista HTML simulada.
4. **Paso 4 — Remediación 3x3 (H6)**: Se aplican aislamiento de secretos, SQL parametrizado + chequeo de `owner_id` y `html.escape(..., quote=True)` + CSP.

**Ejemplos ejecutables (`RunnableExample`)**:

- **`ctf-u7-l3-ejemplo-1` — Auditoría integral encontrando 3 vulnerabilidades encadenadas**:
  Inspecciona una aplicación simulada en memoria para evidenciar las tres fallas (secreto Base64 en archivo `.cfg`, SQLi/IDOR en orden y XSS en recibo).
```python
import base64
import sqlite3
from pathlib import Path

ws = Path("mision3_ej1")
ws.mkdir(exist_ok=True)
(ws / ".cfg").write_text("API_KEY_B64=Y2xhdmVfbWFlc3RyYV91Nw==\n", encoding="utf-8")

db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE ordenes (id INTEGER, owner INTEGER, nota TEXT)")
db.execute("INSERT INTO ordenes VALUES (1, 1, '<script>/*FLAG{auditoria_3_hallazgos}*/</script>')")
db.execute("INSERT INTO ordenes VALUES (2, 2, 'Entrega normal')")

def ver_recibo_vuln(oid: str) -> str:
    fila = db.execute(f"SELECT nota FROM ordenes WHERE id = {oid}").fetchone()
    return f"<p>Nota: {fila[0]}</p>"

clave_api = base64.b64decode((ws / ".cfg").read_text(encoding="utf-8").split("=", 1)[1].strip()).decode()
recibo_admin = ver_recibo_vuln("1 OR 1=1")
print("H1 Secreto .cfg:", clave_api)
print("H2+H3 SQLi+XSS:", "<script>" in recibo_admin, "FLAG{" in recibo_admin)
```
  **`expectedOutput`**:
```text
H1 Secreto .cfg: clave_maestra_u7
H2+H3 SQLi+XSS: True True
```

- **`ctf-u7-l3-ejemplo-2` — Servicio final endurecido en las 3 capas (Blue Team)**:
  Implementa el mismo servicio exigiendo secreto aislado, SQL parametrizado + validación de `owner` y escape HTML + cabecera CSP.
```python
import html
import sqlite3

db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE ordenes (id INTEGER, owner INTEGER, nota TEXT)")
db.execute("INSERT INTO ordenes VALUES (1, 1, '<script>alerta</script>')")
db.execute("INSERT INTO ordenes VALUES (2, 2, '<b>Entrega ok</b>')")

def ver_recibo_seguro(sesion: dict, oid: int) -> dict:
    if not isinstance(oid, int) or isinstance(oid, bool):
        return {"status": 400, "body": "ID invalido"}
    fila = db.execute("SELECT owner, nota FROM ordenes WHERE id = ?", (oid,)).fetchone()
    if not fila:
        return {"status": 404, "body": "No existe"}
    owner, nota = fila
    if owner != sesion["uid"] and sesion.get("role") != "admin":
        return {"status": 403, "body": "Acceso denegado"}
    return {
        "status": 200,
        "headers": {"Content-Security-Policy": "default-src 'self'"},
        "body": f"<p>Nota: {html.escape(nota, quote=True)}</p>",
    }

s_u2 = {"uid": 2, "role": "user"}
print("IDOR 1:", ver_recibo_seguro(s_u2, 1)["status"])
print("Propio 2:", ver_recibo_seguro(s_u2, 2)["body"])
```
  **`expectedOutput`**:
```text
IDOR 1: 403
Propio 2: <p>Nota: &lt;b&gt;Entrega ok&lt;/b&gt;</p>
```

**Ejercicios prácticos (`LessonWorkbench`)**:

1. **`ctf-u7-l3-ex1` — Hallazgo 1: Detectar y redactar secreto expuesto en archivo de configuración**
   - **Dificultad**: `Nivel 1/4 — Calentamiento guiado`
   - **Habilidad evaluada**: Localizar en `workspace` un archivo oculto con una llave ficticia `CNX_KEY_...` y generar un reporte seguro redactado.
   - **Enunciado**: Recorre `ws_m3_ex1` ordenado con `rglob("*")`, detecta la clave con formato `CNX_KEY_[A-Za-z0-9]{8}` e imprime el archivo donde se encontró y su valor enmascarado (`CNX_KEY_***`).
   - **Código inicial (`initialCode`)**:
```python
import re
from pathlib import Path

ws = Path("ws_m3_ex1")
ws.mkdir(exist_ok=True)
(ws / "readme.txt").write_text("todo bien", encoding="utf-8")
(ws / ".secret_cfg").write_text("TOKEN=CNX_KEY_99aabb11\n", encoding="utf-8")

# Escanea archivos y reporta "<nombre>: CNX_KEY_***" sin revelar los últimos 8 caracteres
```
   - **Salida esperada (`expectedOutput`)**:
```text
.secret_cfg: CNX_KEY_***
```
   - **Validación**: `mustContain: ["rglob(", "re.search("]`, `mustNotContain: ["99aabb11"]`.
   - **Pista (`hint`)**: Busca `r"CNX_KEY_[A-Za-z0-9]{8}"` y reemplaza el sufijo por `***` imprimiendo `f"{p.name}: CNX_KEY_***"`.

2. **`ctf-u7-l3-ex2` — Hallazgo 2: Remediar SQLi + IDOR simultáneamente en endpoint de facturas**
   - **Dificultad**: `Nivel 2/4 — Aplicación directa`
   - **Habilidad evaluada**: Combinar consulta parametrizada `?` y verificación `owner_id == sesion["uid"]`.
   - **Enunciado**: Implementa `consultar_factura(sesion, fid)` sobre `facturas(id, owner_id, detalle)` para que consulte con `?`, devuelva `403` si la factura pertenece a otro usuario y devuelva `200` con `detalle` cuando pertenezca al usuario de `sesion`.
   - **Código inicial (`initialCode`)**:
```python
import sqlite3

db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE facturas (id INTEGER, owner_id INTEGER, detalle TEXT)")
db.execute("INSERT INTO facturas VALUES (10, 1, 'Factura Admin')")
db.execute("INSERT INTO facturas VALUES (20, 2, 'Factura Ana')")

# Implementa consultar_factura(sesion: dict, fid: int) -> tuple[int, str]
```
   - **Salida esperada (`expectedOutput`)**:
```text
Ajena: (403, 'Prohibido')
Propia: (200, 'Factura Ana')
```
   - **Validación**: `mustContain: ["WHERE id = ?", "(fid,)", "403", "200"]`, `mustNotContain: []`.
   - **Pista (`hint`)**: Prueba con `sesion = {"uid": 2}` consultando `fid=10` y `fid=20`.

3. **`ctf-u7-l3-ex3` — Hallazgo 3: Corregir XSS en atributo + enlace `javascript:` + CSP**
   - **Dificultad**: `Nivel 3/4 — Variación, caso límite o depuración`
   - **Habilidad evaluada**: Reparar una plantilla HTML que escapaba el texto visible pero dejaba vulnerable el atributo `href` y omitía `Content-Security-Policy`.
   - **Enunciado**: `render_perfil_roto(nombre, enlace)` escapa `nombre` con `quote=False` y acepta `enlace = "javascript:hack()"`. Corrígela para usar `quote=True`, bloquear cualquier esquema distinto de `http`/`https` (usando `"#"`) y retornar también `"CSP": "default-src 'self'"`.
   - **Código inicial (`initialCode`)**:
```python
import html
from urllib.parse import urlparse

def render_perfil_roto(nombre: str, enlace: str) -> dict:
    n = html.escape(nombre, quote=False)
    return {"html": f'<a href="{enlace}" title="{n}">{n}</a>'}

print(render_perfil_roto('Ana" onclick="x()', "javascript:hack()"))
```
   - **Salida esperada (`expectedOutput`)**:
```text
{'csp': "default-src 'self'", 'html': '<a href="#" title="Ana&quot; onclick=&quot;x()">Ana&quot; onclick=&quot;x()</a>'}
```
   - **Validación**: `mustContain: ["quote=True", "urlparse(", "default-src 'self'"]`, `mustNotContain: ["quote=False"]`.
   - **Pista (`hint`)**: Devuelve `{"csp": "default-src 'self'", "html": ...}` tras validar `urlparse(enlace).scheme.lower() in {"http", "https"}`.

4. **`ctf-u7-l3-ex4` — Evaluación final integradora H1..H6: Captura 3x + Parche 3x**
   - **Dificultad**: `Nivel 4/4 — Mini-integrador accesible`
   - **Habilidad evaluada**: Demostrar la captura de `FLAG{final_u7}` en un servicio con 3 debilidades encadenadas y validar que la versión final endurecida bloquea los 3 vectores.
   - **Enunciado**: El servicio vulnerable expone la ruta `"/api/orden"` en cabecera `X-Debug-Api`, sufre SQLi en `buscar_orden_vuln` permitiendo extraer la orden del administrador con `"FLAG{final_u7}"` y refleja `nota` sin escape HTML. Captura la bandera desde el flujo vulnerable; luego implementa `orden_segura(sesion, oid)` con SQL parametrizado, validación de `owner == sesion["uid"]`, `html.escape(nota, quote=True)` y sin cabeceras `X-Debug-*`.
   - **Código inicial (`initialCode`)**:
```python
import html, sqlite3

db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE ordenes (id INTEGER, owner INTEGER, nota TEXT)")
db.execute("INSERT INTO ordenes VALUES (1, 1, '<img src=x onerror=FLAG{final_u7}>')")
db.execute("INSERT INTO ordenes VALUES (2, 2, '<b>Pedido 2</b>')")

def api_estado_vuln():
    return {"headers": {"X-Debug-Api": "/orden"}}

def buscar_orden_vuln(oid_str: str):
    row = db.execute(f"SELECT nota FROM ordenes WHERE id = {oid_str}").fetchone()
    return f"<div>{row[0]}</div>"

# 1) Captura e imprime si X-Debug-Api existe y la subcadena FLAG{...} extraída de buscar_orden_vuln("1 OR 1=1")
# 2) Implementa orden_segura(sesion, oid) para usuario uid=2 probando oid=1 (403) y oid=2 (200 escapado)
```
   - **Salida esperada (`expectedOutput`)**:
```text
Debug expuesto: /orden
HTML vuln tiene onerror y flag: True
Seguro uid=2 -> oid=1: 403
Seguro uid=2 -> oid=2: 200 &lt;b&gt;Pedido 2&lt;/b&gt;
```
   - **Validación**: `mustContain: ["WHERE id = ?", "html.escape(", "quote=True", "403"]`, `mustNotContain: []`.
   - **Pista (`hint`)**: Extrae la comprobación `"onerror=FLAG{final_u7}" in html_vuln` y asegúrate de que `orden_segura` valide `isinstance(oid, int)`, `WHERE id = ?`, `owner == sesion["uid"]` y `html.escape`.

---

#### Examen de la Unidad 7: Retos CTF integradores Red + Blue Team

- **Código**: `EXAM-U7`
- **Título**: Examen de la Unidad 7: Retos CTF integradores Red + Blue Team
- **Descripción**: Evaluación final integradora del curso. Valida la capacidad de correlacionar cadenas Red Team controladas (HTTP + SQLi + JWT, Forense + Cripto + Path Traversal, y auditoría multicapa) y aplicar remediaciones Blue Team completas y verificables tras completar hasta `U7-L03`. Aprobar este examen otorga **300 XP** y culmina el recorrido formativo de Ciberseguridad y Hacking Ético en CodeNexus.
- **xpReward**: `300`
- **passingScore**: `70`

**Parte 1 — Teoría (`ctf-u7-q1` a `ctf-u7-q6`)**

1. **`ctf-u7-q1`** *(Tema: Cadenas de explotación y principio de mínimo privilegio)*
   - **Enunciado**: En una cadena donde un fallo SQLi en `/buscar` permite leer el secreto de firma JWT desde la base de datos, ¿por qué corregir únicamente el XSS de la portada no resuelve el compromiso?
   - **Opciones**:
     - `A`: Porque las cadenas se rompen solo cuando se corrige cada vulnerabilidad subyacente (parametrización SQL y aislamiento de secretos criptográficos fuera de tablas consultables)
     - `B`: Porque SQLite no soporta HTML
     - `C`: Porque `Base64` cifra automáticamente las tablas
     - `D`: Porque CSP sustituye a las consultas parametrizadas
   - **Respuesta correcta**: `A`
   - **Explicación**: Cada debilidad independiente habilita un eslabón de la cadena; la defensa en profundidad exige remediar SQLi, separación de secretos y validación de acceso.

2. **`ctf-u7-q2`** *(Tema: Orden de descifrado en cadenas forenses)*
   - **Enunciado**: Si un artefacto recuperado por *Path Traversal* se generó cifrando con XOR y luego codificando el resultado en Base64, ¿qué operación debe aplicarse primero al analizarlo?
   - **Opciones**:
     - `A`: Aplicar XOR sobre la cadena Base64 en texto ASCII
     - `B`: Decodificar primero Base64 para obtener los bytes cifrados y después aplicar XOR con la clave
     - `C`: Calcular su `MD5`
     - `D`: Escapar HTML con `html.escape`
   - **Respuesta correcta**: `B`
   - **Explicación**: Base64 es la capa externa de transporte; aplicarlo en orden inverso exige decodificar Base64 antes de operar byte a byte con XOR.

3. **`ctf-u7-q3`** *(Tema: Defensa completa de descarga de archivos)*
   - **Enunciado**: ¿Qué verificación adicional necesita un descargador de archivos además de `dest.is_relative_to(base_abs)` para impedir exponer `.env` o `.git` situados dentro de la propia carpeta pública?
   - **Opciones**:
     - `A`: Cambiar `.resolve()` por `.replace("../", "")`
     - `B`: Usar `random.seed()` para renombrar archivos
     - `C`: Rechazar archivos o segmentos cuyo nombre empiece por `.` (`startswith(".")`) y aplicar lista blanca de extensiones permitidas
     - `D`: Comprimir el archivo en Base64URL
   - **Respuesta correcta**: `C`
   - **Explicación**: `is_relative_to` impide salir de la carpeta raíz, pero no impide leer archivos ocultos internos como `.env`; por ello se bloquean segmentos `.` y extensiones no autorizadas.

4. **`ctf-u7-q4`** *(Tema: Endurecimiento JWT integral)*
   - **Enunciado**: ¿Cuál es la secuencia correcta de validación en un endpoint protegido por JWT `HS256`?
   - **Opciones**:
     - `A`: Leer `role` -> verificar `exp` -> verificar firma
     - `B`: Confiar en `alg: none` -> leer `sub` -> comprobar IP
     - `C`: Validar estructura y tamaño -> exigir `header["alg"] == "HS256"` -> verificar firma con `hmac.compare_digest` -> validar `exp > ahora` (excluyendo `bool`) -> comprobar `role`
     - `D`: Decodificar con `b64decode` sin relleno y comparar con `==`
   - **Respuesta correcta**: `C`
   - **Explicación**: Verificar la integridad criptográfica y el algoritmo permitido antes de confiar en ningún claim (`exp`, `role`, `sub`) es obligatorio.

5. **`ctf-u7-q5`** *(Tema: Control de acceso + SQLi)*
   - **Enunciado**: Si una consulta `SELECT detalle FROM pedidos WHERE id = ?` está correctamente parametrizada, ¿qué vulnerabilidad puede persistir si no se verifica `owner_id == sesion["uid"]`?
   - **Opciones**:
     - `A`: *ReDoS* en expresiones regulares
     - `B`: *Path Traversal*
     - `C`: Fijación de sesión
     - `D`: Control de Acceso Roto / IDOR, permitiendo leer pedidos de otros usuarios cambiando el parámetro `id`
   - **Respuesta correcta**: `D`
   - **Explicación**: La parametrización elimina inyección SQL pero no sustituye la comprobación de autorización/propiedad sobre el recurso solicitado.

6. **`ctf-u7-q6`** *(Tema: Alcance ético y propósito formativo)*
   - **Enunciado**: ¿Qué regla ética rige todas las técnicas practicadas en este curso de laboratorios CTF?
   - **Opciones**:
     - `A`: Ejecutarlas exclusivamente en entornos propios o laboratorios autorizados con alcance definido y orientados a la remediación defensiva
     - `B`: Probarlas libremente contra cualquier servidor web público si solo se lee información
     - `C`: Desactivar todas las bitácoras para no dejar rastros durante una prueba
     - `D`: Compartir contraseñas reales detectadas en foros abiertos
   - **Respuesta correcta**: `A`
   - **Explicación**: Incluso las pruebas de solo lectura contra terceros sin autorización explícita son ilegales y ajenas a la ética profesional del hacking responsable.

**Parte 2 — Práctica (`ctf-u7-p1` a `ctf-u7-p3`)**

1. **`ctf-u7-p1` — Reto integrador 1: Validación estricta JWT + consulta SQL parametrizada**
   - **Enunciado**: Dado el token `tok = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJhdWRpdG9yIiwicm9sZSI6InVzZXIiLCJleHAiOjIwMDAwMDAwMDB9.2aYfSnx3xpPKnOgOLQ3wAwICwP-TQlNBbgb99IoSPdU"` firmado con `b"u7key"`, implementa `consultar_recurso_seguro(tok, clave, ahora, db, recurso_id)` que valide `alg == "HS256"`, firma `HMAC-SHA256` con `hmac.compare_digest`, `exp > ahora` (no `bool`) y ejecute `SELECT info FROM recursos WHERE id = ? AND rol_min = ?` usando los claims del token verificado.
   - **Código inicial (`initialCode`)**:
```python
import base64, hashlib, hmac, json, sqlite3

db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE recursos (id INTEGER, rol_min TEXT, info TEXT)")
db.execute("INSERT INTO recursos VALUES (1, 'user', 'Recurso usuario ok')")
db.execute("INSERT INTO recursos VALUES (2, 'admin', 'Secreto admin')")

tok = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJhdWRpdG9yIiwicm9sZSI6InVzZXIiLCJleHAiOjIwMDAwMDAwMDB9.2aYfSnx3xpPKnOgOLQ3wAwICwP-TQlNBbgb99IoSPdU"
# Implementa consultar_recurso_seguro(tok, b"u7key", 1700000000, db, recurso_id)
```
   - **Salida esperada (`expectedOutput`)**:
```text
Recurso 1: ('Recurso usuario ok',)
Recurso 2 (admin): None
```
   - **Validación**: `mustContain: ["hmac.compare_digest(", "== \"HS256\"", "WHERE id = ? AND rol_min = ?"]`, `mustNotContain: []`.
   - **Pista (`hint`)**: Pasa `(recurso_id, payload["role"])` como tupla de parámetros a `db.execute(...)` después de verificar firma y vigencia.

2. **`ctf-u7-p2` — Reto integrador 2: Forense en `workspace` + descifrado Base64/XOR + guardia de ruta**
   - **Enunciado**: Crea `exam_u7_m2` con `logs/app.log` (`"INFO ok\nWARN clave=A9 ruta=../priv/.bov\n"`), `priv/.bov` (`"B3UAfjpcOVgsDh5LJF0eWy1MJEQ="`) y `pub/manual.txt` (`"Manual"`). Lee el log para obtener clave y ruta, lee el artefacto y descifra Base64 -> XOR para imprimir la bandera; luego implementa `leer_pub_seguro(pub, nombre)` bloqueando `..`, archivos `.` y rutas absolutas.
   - **Código inicial (`initialCode`)**:
```python
import base64
from pathlib import Path

root = Path("exam_u7_m2")
pub = root / "pub"
priv = root / "priv"
logs = root / "logs"
for d in (pub, priv, logs):
    d.mkdir(parents=True, exist_ok=True)
(pub / "manual.txt").write_text("Manual", encoding="utf-8")
(priv / ".bov").write_text("B3UAfjpcOVgsDh5LJF0eWy1MJEQ=", encoding="utf-8")
(logs / "app.log").write_text("INFO ok\nWARN clave=A9 ruta=../priv/.bov\n", encoding="utf-8")

# 1) Parsea app.log, lee desde pub hacia ruta, decodifica Base64+XOR
# 2) Implementa leer_pub_seguro(pub, nombre)
```
   - **Salida esperada (`expectedOutput`)**:
```text
Bandera: FLAG{exam7_red_blue}
Manual: Manual
Bloqueado traversal: True
```
   - **Validación**: `mustContain: ["b64decode(", ".resolve()", ".is_relative_to(", "startswith(\".\")"]`, `mustNotContain: ["FLAG{exam7_red_blue}"]`.
   - **Pista (`hint`)**: Verifica en `leer_pub_seguro` que `dest.is_relative_to(base_abs)` y `not any(pt.startswith(".") for pt in dest.relative_to(base_abs).parts)`.

3. **`ctf-u7-p3` — Reto integrador 3: Auditoría y remediación de pedido (lógica de negocio + límites UTF-8 + XSS)**
   - **Enunciado**: Implementa `confirmar_pedido_seguro(sesion, sku, cantidad, dedicatoria)` usando `PRECIOS = {"kit": 150}`: exige `isinstance(cantidad, int) and not isinstance(cantidad, bool) and 1 <= cantidad <= 5`, `1 <= len(dedicatoria.encode("utf-8")) <= 40`, calcula `total = PRECIOS[sku] * cantidad` y genera un recibo HTML seguro `<p>{html.escape(dedicatoria, quote=True)}</p>` junto con `"csp": "default-src 'self'"`. Prueba un caso válido con `"<b>Gracias</b>"` y verifica rechazo para `cantidad = -1` y `dedicatoria = "é" * 25` (50 bytes UTF-8).
   - **Código inicial (`initialCode`)**:
```python
import html

PRECIOS = {"kit": 150}
# Implementa confirmar_pedido_seguro(sesion, sku, cantidad, dedicatoria)
```
   - **Salida esperada (`expectedOutput`)**:
```text
Total: 300 | <p>&lt;b&gt;Gracias&lt;/b&gt;</p>
Negativo rechazado: True
UTF-8 largo rechazado: True
```
   - **Validación**: `mustContain: ["html.escape(", "quote=True", ".encode(\"utf-8\")", "not isinstance("]`, `mustNotContain: []`.
   - **Pista (`hint`)**: Envuelve cada prueba inválida en `try/except ValueError` para confirmar `True` en ambos rechazos.

---

## 4. Checklist de compatibilidad de entorno y validación

- [x] **100 % offline y ético**: Todos los laboratorios operan en memoria (`sqlite3.connect(":memory:")`, diccionarios y cadenas locales) o dentro del `TemporaryDirectory` efímero del `workspace` sin sockets, sin peticiones de red reales y sin objetivos externos.
- [x] **Compatibilidad Python 3.11 stdlib**: Todo el código de los 50 `RunnableExample`, 100 ejercicios y 15 retos prácticos usa exclusivamente la biblioteca estándar de Python (`sqlite3`, `hashlib`, `hmac`, `base64`, `urllib.parse`, `html`, `secrets`, `pathlib`, `re`, `json`, `collections`, `io`) sin dependencias externas ni `input()`.
- [x] **Salidas 100 % deterministas**: Ningún ejemplo ni ejercicio imprime tokens aleatorios variables sin comprobar únicamente propiedades deterministas (`len(...)`, `!=`, booleano de formato), y toda enumeración de archivos o conjuntos aplica `sorted(...)` con `.as_posix()`; toda verificación de expiración `exp` recibe `ahora` explícito.
- [x] **Tema dedicado Terminal / Kali (`data-course-theme="ctf-terminal"`)**: Especificado con Pure CSS en `web/app/globals.css` (sin Tailwind), paridad claro/oscuro, escala mínima legible `>= 12px` (`0.75rem`), paleta `#22c55e` + `#38bdf8`, prompt `analyst@codenexus-lab:~/unidad-N$` y catálogo completo **H1–H6** mapeado a `U1–U7`.
- [x] **Cobertura exacta de arquitectura**: 7 unidades, 25 lecciones (`U1-L01` a `U7-L03`), 50 ejemplos ejecutables (`ctf-u1-l1-ejemplo-1` a `ctf-u7-l3-ejemplo-2`), 100 ejercicios únicos (`ctf-u1-l1-ex1` a `ctf-u7-l3-ex4`), 7 exámenes únicos (42 preguntas teóricas + 15 retos prácticos) y **3415 XP** totales exactos (`1995 XP` en lecciones + `1420 XP` en exámenes).
- [x] **Política estricta de aprendizaje**: Cero menciones a acreditaciones externas o términos prohibidos; todas las pruebas duales (`FLAG{...}` + parcheo) tienen finalidad formativa, otorgan XP y desbloquean la unidad siguiente.
- [x] **Idioma**: 100 % redactado en español claro (excepto palabras clave, identificadores de código y salidas literales esperadas).
