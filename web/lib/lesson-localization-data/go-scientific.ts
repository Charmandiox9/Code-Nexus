/** English prose overlays for Go and scientific Python lessons after their starter lessons. */
export type GoScientificLessonCopy = {
  sourceTitle: string;
  title: string;
  theory: string;
  instructions: string;
};

export const goScientificLessonCopy: Record<string, GoScientificLessonCopy[]> = {
  go: [
    {
      sourceTitle: "El bucle único `for` (clásico, condición, infinito y `range`)",
      title: "Go's single `for` loop: classic, condition, infinite, and `range` forms",
      theory: "Go uses `for` for counted loops, condition-based loops, and loops that run until an explicit `break`. A `range` clause iterates over arrays, slices, maps, strings, and channels. Its index and value are declared per iteration; use `_` for a value you do not need. Update loop state on every path so the loop can finish.",
      instructions: "Use the requested `for` form to process the provided values and print the expected result.",
    },
    {
      sourceTitle: "Funciones, múltiples retornos y parámetros variádicos (`...int`)",
      title: "Functions, multiple return values, and variadic parameters (`...int`)",
      theory: "A function signature declares parameter and return types. Go functions can return several values, often pairing a result with a status or error. A variadic parameter such as `...int` receives zero or more integers as a slice; pass an existing slice with `...` to expand it into arguments.",
      instructions: "Define the requested function, return the required values, and call it with the provided arguments.",
    },
    {
      sourceTitle: "`defer` (orden LIFO) y funciones anónimas / closures",
      title: "`defer` (LIFO order), anonymous functions, and closures",
      theory: "A deferred call runs when the surrounding function returns. Deferred calls run in last-in, first-out order, and their arguments are evaluated when the `defer` statement executes. An anonymous function can capture variables from its surrounding scope, forming a closure; be clear about whether the closure observes a later value or a value copied into an argument.",
      instructions: "Use `defer` and a closure to produce the requested sequence or captured-value result.",
    },
    {
      sourceTitle: "Arreglos fijos vs `slices` dinámicos (`len`, `cap`, `append`, `make`)",
      title: "Fixed arrays and dynamic slices (`len`, `cap`, `append`, `make`)",
      theory: "An array has a fixed length that is part of its type. A slice describes a view over an underlying array and tracks its length and capacity. `make` creates a slice with chosen length and capacity, while `append` returns the updated slice and may allocate a new backing array. Always keep the value returned by `append`.",
      instructions: "Build and update the requested array or slice, then report its values, length, or capacity.",
    },
    {
      sourceTitle: "Operaciones seguras con `copy` y paquete estándar `slices`",
      title: "Safe copying with `copy` and the standard `slices` package",
      theory: "The built-in `copy` transfers up to the length of the shorter slice and returns the number of elements copied. The `slices` package provides operations such as `Clone`, `Sort`, `Contains`, `Index`, and `Equal`. Clone before editing when the original slice must remain independent, and remember that `copy` cannot grow its destination.",
      instructions: "Use `copy` or the appropriate `slices` helper to produce the requested independent, ordered, or filtered result.",
    },
    {
      sourceTitle: "Mapas (`map[K]V`), idioma *comma ok*, `delete` e iteración determinista",
      title: "Maps (`map[K]V`), the comma-ok idiom, `delete`, and deterministic iteration",
      theory: "A map stores values under comparable keys. A lookup can return `(value, ok)` to distinguish a missing key from a key holding a zero value. `delete` safely removes a key, including when it is absent. Map iteration order is unspecified, so sort keys before producing output that must be deterministic.",
      instructions: "Read and update the map safely, then sort its keys before printing the requested report.",
    },
    {
      sourceTitle: "`rune` vs `byte` en cadenas UTF-8 y `strings.Builder`",
      title: "`rune` versus `byte` in UTF-8 strings, and `strings.Builder`",
      theory: "A Go string contains bytes, so `len(s)` counts bytes rather than Unicode code points. A `rune` represents a code point; convert to `[]rune` or use `utf8.RuneCountInString` when working with characters. `strings.Builder` efficiently assembles text without repeatedly copying a growing string.",
      instructions: "Handle the provided UTF-8 text by counting or reversing runes as requested, and use `strings.Builder` for assembled output.",
    },
    {
      sourceTitle: "`struct`, inicialización con campos nombrados y composición mediante *struct embedding*",
      title: "`struct` values, named-field initialization, and composition with struct embedding",
      theory: "A struct groups named fields into one value. Named-field literals make initialization clear and remain resilient when field order changes. Embedding a struct promotes its fields and methods for convenient access, but it is composition rather than inheritance; use explicit field names when promotion could be ambiguous.",
      instructions: "Define and initialize the requested structs, then use embedding to access the composed data.",
    },
    {
      sourceTitle: "Punteros seguros en Go (`&`, `*`, `nil` y paso por puntero)",
      title: "Safe pointers in Go (`&`, `*`, `nil`, and pointer parameters)",
      theory: "`&value` obtains an address and `*pointer` accesses the value at that address. A pointer parameter lets a function update the caller's value; ordinary arguments are otherwise passed as values. Check pointers that may be nil before dereferencing them. Go manages memory, so pointers do not require manual allocation and release.",
      instructions: "Pass and check pointers safely to update the requested value without losing changes or dereferencing `nil`.",
    },
    {
      sourceTitle: "Métodos con receptores por valor vs por puntero y funciones constructoras (`New...`)",
      title: "Value and pointer receiver methods, and constructor functions (`New...`)",
      theory: "A value receiver works with a copy and is suitable when a method does not need to mutate the receiver. A pointer receiver can change the original value and avoids copying larger structs. Go can take addresses in many method calls automatically, but the receiver type still determines which interface method sets are satisfied. Constructor functions such as `NewRecord` can establish valid initial state.",
      instructions: "Choose the correct receiver and constructor so the object retains the requested state after the method call.",
    },
    {
      sourceTitle: "Organización modular en Go: paquetes, visibilidad por mayúscula inicial e invariantes encapsulados",
      title: "Go packages, capitalization-based visibility, and encapsulated invariants",
      theory: "A package organizes related declarations. Names beginning with an uppercase letter are exported; lowercase names are package-private. Keep fields private when callers must not bypass a rule, and expose methods that preserve the type's invariants. Return copies of internal collections when callers should not mutate the stored state.",
      instructions: "Design the type's exported methods and private fields so callers can use it without violating its invariant.",
    },
    {
      sourceTitle: "Interfaces implícitas, `fmt.Stringer` y contratos pequeños (`io.Reader` / `io.Writer`)",
      title: "Implicit interfaces, `fmt.Stringer`, and small contracts (`io.Reader` / `io.Writer`)",
      theory: "A Go type implements an interface implicitly by providing its methods; no declaration is required. Small interfaces make components easier to combine. `fmt.Stringer` customizes text formatting through `String() string`, while `io.Reader` and `io.Writer` describe byte-oriented input and output. Accept interfaces when a function needs behavior, and return concrete types when practical.",
      instructions: "Implement or consume the small interface needed to format the value or transfer data through the supplied reader and writer.",
    },
    {
      sourceTitle: "Errores como valores (`error`, `errors.New`, `fmt.Errorf` con `%w`)",
      title: "Errors as values (`error`, `errors.New`, and `fmt.Errorf` with `%w`)",
      theory: "Go represents ordinary failures as values implementing the `error` interface. Check returned errors explicitly and return early when an operation fails. Add useful context with `fmt.Errorf`; the `%w` verb wraps an underlying error so callers can inspect the chain later. Avoid discarding an error unless the behavior is deliberate.",
      instructions: "Validate the input, return an error for invalid data, and wrap or handle errors while preserving the required output.",
    },
    {
      sourceTitle: "Errores centinela, tipos de error propios e inspección con `errors.Is` / `errors.As`",
      title: "Sentinel errors, custom error types, and inspection with `errors.Is` / `errors.As`",
      theory: "A sentinel error is a package-level value callers can recognize with `errors.Is`, even after wrapping. A custom error type can carry structured details and can be retrieved with `errors.As`. Wrapping with `%w` preserves the chain; direct equality is not a reliable substitute after wrapping.",
      instructions: "Wrap the relevant error and classify it with `errors.Is` or extract its typed details with `errors.As`.",
    },
    {
      sourceTitle: "*Type assertions*, *type switch* y recuperación acotada con `panic`/`recover`",
      title: "Type assertions, type switches, and bounded `panic` / `recover` handling",
      theory: "A type assertion extracts a concrete value from an interface. The comma-ok form reports whether the assertion succeeded without panicking. A type switch handles several possible dynamic types. `recover` only intercepts a panic when called directly by a deferred function in the same goroutine; use it at a deliberate boundary and convert unexpected failures into a clear error where appropriate.",
      instructions: "Inspect the interface value safely with a type assertion or type switch, and keep any recovery inside a deferred boundary.",
    },
    {
      sourceTitle: "Funciones y tipos genéricos (`[T any]`, restricciones y `cmp.Ordered`)",
      title: "Generic functions and types (`[T any]`, constraints, and `cmp.Ordered`)",
      theory: "Type parameters let a function or type work with multiple concrete types while preserving compile-time checks. A constraint defines the operations permitted for a type parameter: `any` permits all types, while `cmp.Ordered` supports ordering comparisons. The `~` term can include types whose underlying type matches the specified type. Choose the narrowest constraint that supports the operation.",
      instructions: "Implement the generic function or type with a constraint that supports the requested operation, then call it with the provided values.",
    },
    {
      sourceTitle: "Lectura y escritura de archivos en workspace temporal (`os`, `bufio.Scanner`, `filepath`)",
      title: "Reading and writing files in a temporary workspace (`os`, `bufio.Scanner`, `filepath`)",
      theory: "Build portable paths with `filepath.Join` instead of hard-coded separators. Create parent directories when needed, check errors from file operations, and close opened files with `defer`. `bufio.Scanner` processes input line by line; check `Scanner.Err()` after scanning. Keep file access inside the provided workspace.",
      instructions: "Create or read the requested workspace file, handle each error, and process its lines with a scanner when needed.",
    },
    {
      sourceTitle: "Serialización JSON (`encoding/json` con struct tags) y expresiones regulares (`regexp`)",
      title: "JSON serialization (`encoding/json` struct tags) and regular expressions (`regexp`)",
      theory: "The `encoding/json` package maps exported struct fields to JSON, and struct tags control names and options such as `omitempty`. Unexported fields are not serialized. `json.Unmarshal` usually needs a pointer to the destination. Compile a regular expression once when it will be reused, and validate the expected match before accessing capture groups.",
      instructions: "Serialize or decode the provided struct, then validate and extract the requested text with a regular expression.",
    },
    {
      sourceTitle: "Goroutines, `sync.WaitGroup` y exclusión mutua segura con `sync.Mutex`",
      title: "Goroutines, `sync.WaitGroup`, and safe mutual exclusion with `sync.Mutex`",
      theory: "A goroutine runs a function concurrently. Use `sync.WaitGroup` to wait for a known set of tasks: call `Add` before starting them, then call `Done` when each finishes. Protect shared mutable state with a mutex, locking before access and unlocking on every path (often with `defer`). Sort collected results when output order must be deterministic.",
      instructions: "Start the requested goroutines, synchronize their completion, protect shared state, and print results in a stable order.",
    },
    {
      sourceTitle: "Canales (`chan`), búferes, `close`, `range`, `select` y *worker pool* acotado",
      title: "Channels (`chan`), buffers, `close`, `range`, `select`, and bounded worker pools",
      theory: "Channels communicate values between goroutines. An unbuffered send waits for a receiver; a buffered channel can hold a limited number of values. The sender closes a channel when no more values will arrive, allowing a receiver to finish a `range`. `select` waits on multiple channel operations. A worker pool bounds concurrency by sharing jobs among a fixed number of workers.",
      instructions: "Coordinate the producer and workers with channels, close the channel at the right point, and aggregate the requested results deterministically.",
    },
    {
      sourceTitle: "`context.WithTimeout`, pruebas deterministas en `main()` y mini-pipeline final",
      title: "`context.WithTimeout`, deterministic checks in `main()`, and a final mini-pipeline",
      theory: "A context carries cancellation and deadlines across a call chain. `context.WithTimeout` creates a deadline; always call its cancel function to release resources. Concurrent work should check `ctx.Done()` and stop cooperatively. Table-driven checks can run deterministically from `main`, while a pipeline combines stages that pass data through channels.",
      instructions: "Apply a deadline or cancellation signal to the pipeline, release context resources, and verify its output with deterministic checks.",
    },
  ],
  "python-cientifico": [
    {
      sourceTitle: "Matrices, transpuesta, determinante e inversa",
      title: "Matrices, transpose, determinant, and inverse",
      theory: "A matrix is a two-dimensional NumPy array. Transposition swaps its axes, while determinant and inverse are square-matrix operations. A matrix is singular when its determinant is zero (or numerically close to zero), so solving a linear system is often more stable than explicitly computing an inverse. Check shapes before combining matrices.",
      instructions: "Construct the requested matrix, inspect its transpose or determinant, and use the appropriate linear algebra operation for the result.",
    },
    {
      sourceTitle: "Sistemas lineales, autovalores y SVD",
      title: "Linear systems, eigenvalues, and singular value decomposition",
      theory: "A linear system `Ax = b` can be solved with `numpy.linalg.solve` when `A` is square and nonsingular. Eigenvalues describe directions scaled by a linear transformation. Singular value decomposition factors a matrix into orthogonal transformations and singular values, which reveal its rank and dominant directions. Numerical results can include small rounding errors.",
      instructions: "Use NumPy linear algebra to solve the system or inspect the requested eigenvalues or singular values.",
    },
    {
      sourceTitle: "Series, DataFrame e índices",
      title: "Series, DataFrames, and indexes",
      theory: "A Pandas `Series` is a labeled one-dimensional array, and a `DataFrame` is a table with labeled rows and columns. An index identifies rows and can align values during operations. Select columns with brackets and use `.loc` for label-based selection or `.iloc` for position-based selection. Inspect the resulting shape and labels when alignment matters.",
      instructions: "Create the requested Series or DataFrame, select rows or columns with the correct indexing method, and display the requested values.",
    },
    {
      sourceTitle: "Filtros, columnas calculadas y ordenamiento",
      title: "Filtering, calculated columns, and sorting",
      theory: "A boolean condition on a DataFrame creates a row mask that can filter observations. Calculate a new column from existing columns using vectorized expressions. `sort_values` orders by one or more columns; specify ascending behavior and reset or preserve the index according to the task. Avoid row-by-row loops for operations that Pandas can perform across a column.",
      instructions: "Filter the table by the stated condition, calculate the requested column, and sort the resulting rows as specified.",
    },
    {
      sourceTitle: "Limpieza: nulos, tipos y duplicados",
      title: "Cleaning missing values, data types, and duplicates",
      theory: "Use `isna` to locate missing values, then decide whether to remove or fill them based on the analysis. Convert columns with `astype` or `to_numeric` when their values have a consistent meaning, handling invalid entries explicitly. `duplicated` identifies repeated rows and `drop_duplicates` removes them. Preserve the original data or document transformations when reproducibility matters.",
      instructions: "Clean the provided table by handling missing values, converting the requested type, and removing duplicates as specified.",
    },
    {
      sourceTitle: "Agrupaciones, pivotes y combinación de tablas",
      title: "Grouping, pivot tables, and combining tables",
      theory: "`groupby` splits rows into groups and applies reductions such as `mean`, `sum`, or `count`. A pivot table summarizes values across row and column categories. `merge` joins tables using key columns, while `concat` stacks compatible tables. Check join keys and resulting row counts to catch accidental many-to-many matches.",
      instructions: "Group or reshape the measurements and combine the tables using the requested keys and aggregation.",
    },
    {
      sourceTitle: "Figure, Axes y exportación en backend Agg",
      title: "Figure, Axes, and export with the Agg backend",
      theory: "Matplotlib separates a `Figure` (the full canvas) from its `Axes` (the plotting area). Creating them explicitly makes labels, layout, and export reproducible. The noninteractive Agg backend can render images without a display. Save the figure with a deliberate format and close it when finished to release resources.",
      instructions: "Create a Figure and Axes with the Agg backend, add the required labels, and save the figure to the specified workspace path.",
    },
    {
      sourceTitle: "Líneas, dispersión, leyendas y color accesible",
      title: "Line and scatter plots, legends, and accessible color",
      theory: "A line plot shows trends across ordered x values; a scatter plot shows individual paired observations. Labels and legends explain series, while accessible palettes and distinct markers help viewers distinguish data without relying only on color. Keep units in axis labels and choose limits that do not hide relevant variation.",
      instructions: "Plot the requested series, label both axes, add a clear legend, and use a palette or markers that keep the data distinguishable.",
    },
    {
      sourceTitle: "Barras, histogramas y cajas con métricas",
      title: "Bar charts, histograms, and box plots with summary metrics",
      theory: "Bar charts compare categories, histograms show the distribution of continuous measurements, and box plots summarize quartiles and potential outliers. These chart types answer different questions; choose one that matches the data. State units and category names, and use explicit binning when histogram comparisons need consistent intervals.",
      instructions: "Choose the requested chart type, calculate or show its summary metric, and label categories, axes, and units clearly.",
    },
    {
      sourceTitle: "Paneles, escalas y anotaciones",
      title: "Subplots, scales, and annotations",
      theory: "Subplots place related Axes in a shared Figure so comparisons are easy to read. Shared axes help compare values directly; separate scales can clarify data with different ranges but must be labeled clearly. Annotations call attention to a meaningful point or threshold. Use a constrained layout or adjust spacing to prevent labels from overlapping.",
      instructions: "Arrange the requested panels, choose appropriate scales, and annotate the specified point or threshold without obscuring the data.",
    },
    {
      sourceTitle: "Generadores reproducibles y Monte Carlo",
      title: "Reproducible random generators and Monte Carlo simulation",
      theory: "A seeded random generator produces a repeatable sequence, which makes simulations easier to debug and compare. NumPy's `default_rng` provides an independent generator. A Monte Carlo estimate approximates a quantity by repeatedly sampling and summarizing outcomes; its uncertainty generally shrinks as the number of samples grows, though not linearly.",
      instructions: "Create a seeded generator, run the specified simulation, and report the requested estimate in a reproducible way.",
    },
    {
      sourceTitle: "Distribuciones con `scipy.stats`",
      title: "Probability distributions with `scipy.stats`",
      theory: "`scipy.stats` provides probability distributions with methods for density or mass, cumulative probability, quantiles, and random sampling. Select a distribution that matches the variable and use its parameters explicitly. A probability density is not itself the probability at a single continuous value; integrate over an interval or use the cumulative distribution function.",
      instructions: "Use the specified distribution to calculate the requested probability, quantile, or reproducible sample summary.",
    },
    {
      sourceTitle: "Correlación, intervalos y contrastes",
      title: "Correlation, confidence intervals, and hypothesis tests",
      theory: "Correlation summarizes association between variables but does not establish causation. A confidence interval describes uncertainty in an estimated quantity under the method's assumptions. A hypothesis test compares observed evidence with a null model and reports a statistic and p-value; it does not measure the probability that the null hypothesis is true. Check assumptions and report effect size alongside significance when possible.",
      instructions: "Calculate the requested association, interval, or test statistic and interpret it using the supplied data and stated assumptions.",
    },
    {
      sourceTitle: "Interpolación 1D con NumPy y SciPy",
      title: "One-dimensional interpolation with NumPy and SciPy",
      theory: "One-dimensional interpolation estimates values between known sample points. `numpy.interp` performs piecewise linear interpolation for ordered x coordinates. SciPy interpolators offer additional methods but may behave differently outside the sampled domain. Sort and validate coordinates, avoid extrapolation unless justified, and preserve the measurement units.",
      instructions: "Interpolate the requested values from the provided ordered measurements and report them with the expected precision.",
    },
    {
      sourceTitle: "Ajuste polinomial y mínimos cuadrados no lineales",
      title: "Polynomial fitting and nonlinear least squares",
      theory: "Polynomial fitting estimates coefficients that minimize squared residuals. Center or scale inputs when high polynomial degree causes numerical instability, and avoid fitting a degree that the data cannot support. Nonlinear least squares uses an initial parameter estimate and can converge to a local solution. Inspect residuals and parameter meaning rather than judging a fit only by its curve.",
      instructions: "Fit the specified model to the observations, calculate the requested predictions or residuals, and present the result clearly.",
    },
    {
      sourceTitle: "Búsqueda de raíces y minimización",
      title: "Root finding and minimization",
      theory: "A root finder seeks an input where a function is zero. Bracketing methods such as `brentq` require a sign change over an interval and are robust when a valid bracket is known. Minimizers search for a local low value and may depend on their initial point and bounds. Check the solver's success status and validate the returned value in the original function.",
      instructions: "Use the requested SciPy solver with suitable bounds or an initial value, then verify and report the root or minimum.",
    },
    {
      sourceTitle: "Integración numérica y ecuaciones diferenciales",
      title: "Numerical integration and differential equations",
      theory: "Numerical quadrature approximates a definite integral from function evaluations. `scipy.integrate.solve_ivp` solves an initial-value problem over a specified interval, using tolerances to control estimated error. Provide the derivative function with the expected signature, set initial conditions and evaluation times deliberately, and inspect the solver's success flag before using its solution.",
      instructions: "Integrate the requested function or solve the initial-value system, then report the result at the specified points.",
    },
    {
      sourceTitle: "Lectura y escritura CSV/JSON en el workspace",
      title: "Reading and writing CSV/JSON in the workspace",
      theory: "CSV stores rows and columns as text, while JSON represents nested values such as objects and arrays. Use Python's standard `csv` and `json` modules with explicit encodings and controlled workspace paths. Validate parsed values before analysis, and use a context manager so files close even if processing fails. Keep serialization deterministic when stable output is required.",
      instructions: "Read the provided CSV or JSON from the workspace, validate the records, and write the requested output file.",
    },
    {
      sourceTitle: "Series temporales, ventanas móviles y variaciones",
      title: "Time series, rolling windows, and changes",
      theory: "A time series pairs observations with ordered timestamps. Parse timestamps consistently and sort them before calculating changes or rolling statistics. A rolling window summarizes a fixed span of observations; its early values may be missing until the window is full. Percentage changes are undefined when the prior value is zero, so handle that case explicitly.",
      instructions: "Order the time series, calculate the requested rolling statistic or change, and handle incomplete windows or zero denominators.",
    },
    {
      sourceTitle: "Proyecto integrador: limpiar, modelar y comunicar",
      title: "Capstone project: clean, model, and communicate",
      theory: "A reproducible analysis makes each step explicit: validate and clean inputs, explore the data, fit a model suited to the question, and communicate results with a well-labeled figure. Keep transformations traceable and separate observations from conclusions. Report uncertainty or limitations so readers can judge how far the evidence supports the claim.",
      instructions: "Complete the analysis workflow by cleaning the provided data, fitting the requested model, and presenting a concise, reproducible summary and figure.",
    },
  ],
};
