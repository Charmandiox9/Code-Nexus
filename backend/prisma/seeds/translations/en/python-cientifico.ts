import type { CurriculumTranslationSeed, LanguageSeed } from '../../types';
import { unit1 } from '../../python-cientifico/unit-1';
import { unit2 } from '../../python-cientifico/unit-2';
import { unit3 } from '../../python-cientifico/unit-3';
import { unit4 } from '../../python-cientifico/unit-4';
import { unit5 } from '../../python-cientifico/unit-5';
import { unit6 } from '../../python-cientifico/unit-6';
import { unit7 } from '../../python-cientifico/unit-7';

type LessonCopy = { title: string; context: string; theory: string; comparison: string; instructions: string };
type ExerciseCopy = [string, string, string]; // English title, prompt, hint

const sectionCopy: Record<string, { title: string; description: string }> = {
  'numpy-cientifico': { title: 'Scientific NumPy and vectorized computing', description: 'Create typed arrays, filter measurements, apply vectorized operations, and summarize signals by axis.' },
  'algebra-lineal-numerica': { title: 'Numerical linear algebra', description: 'Represent vectors and matrices, solve linear systems, and inspect numerical properties.' },
  'analisis-con-pandas': { title: 'Tabular analysis with pandas', description: 'Clean, transform, join, and summarize scientific tables with pandas.' },
  'visualizacion-matplotlib': { title: 'Scientific visualization with Matplotlib', description: 'Build clear, reproducible figures and export plots without a display.' },
  'probabilidad-y-estadistica': { title: 'Probability, simulation, and statistics', description: 'Run reproducible simulations and interpret statistical estimates and tests.' },
  'metodos-numericos-scipy': { title: 'Numerical methods with SciPy', description: 'Interpolate data, fit models, find roots, optimize functions, and solve numerical systems.' },
  'flujo-cientifico-reproducible': { title: 'Reproducible scientific workflow', description: 'Load and validate data, analyze time series, and communicate reproducible results.' },
};

const lessons: Record<string, LessonCopy> = {
  'Creación de arreglos científicos y tipos NumPy': {
    title: 'Creating scientific arrays and NumPy data types', context: 'Temperature signals and calibration matrices need explicit shapes and types before analysis begins.',
    theory: 'A NumPy `ndarray` stores homogeneous values and exposes its dimensions through `shape` and its element type through `dtype`. `linspace` creates an exact number of evenly spaced points and includes the endpoint by default; `arange` advances by a step and generally excludes the endpoint. `zeros`, `ones`, and `eye` create useful arrays. Convert arrays with `.tolist()` and NumPy scalars with `int` or `float` when stable output is needed.',
    comparison: '`linspace(0, 1, 5)` returns five points including 1; `arange(0, 1, .25)` advances by a step instead. Use arrays for batch numerical operations rather than Python lists.',
    instructions: 'Create the requested NumPy arrays, then display the values, shape, or data type asked for in each task.',
  },
  'Indexación booleana, máscaras y `np.where`': {
    title: 'Boolean indexing, masks, and `np.where`', context: 'Flag measurements outside operating limits across a batch without inspecting each value one at a time.',
    theory: 'A vectorized comparison such as `temperature > 20` creates a boolean mask with the same shape as the array. Indexing with that mask selects the true positions. `np.where(condition, a, b)` chooses a value at each position and preserves the shape. Combine conditions with `&` or `|`, placing each comparison in parentheses; Python `and` and `or` expect single booleans.',
    comparison: 'Boolean indexing filters elements and changes their count; `where` classifies every position and retains the original shape. Include interval endpoints explicitly when the domain requires them.',
    instructions: 'Build the required boolean mask and use it to select or classify the measurements.',
  },
  'Broadcasting y funciones universales': {
    title: 'Broadcasting and universal functions', context: 'Correct measurements from multiple sensors with a separate calibration offset for each channel in one vectorized operation.',
    theory: 'Broadcasting aligns dimensions from the right. Two dimensions are compatible when they are equal or one is 1, so a measurement matrix shaped `(samples, channels)` can be combined with an offset shaped `(channels,)`. Universal functions such as `sin`, `exp`, `log`, and `sqrt` apply optimized elementwise operations. Check units and valid domains before dividing or taking logarithms.',
    comparison: 'A Python loop can process each channel, while broadcasting expresses the operation over the whole array. `np.vectorize` adapts a Python function but does not make its execution a fast compiled ufunc.',
    instructions: 'Use broadcasting and the specified NumPy ufunc to compute each array element.',
  },
  '`reshape`, apilamiento y estadística descriptiva': {
    title: '`reshape`, stacking, and descriptive statistics', context: 'Organize a flat set of sensor readings by channel before comparing averages and percentiles.',
    theory: '`reshape` changes dimensions without changing element order and requires the same total number of elements. `vstack` stacks rows and `hstack` joins columns. Reductions such as `mean`, `std`, `median`, and `percentile` accept an `axis`: `axis=0` summarizes columns, while `axis=1` summarizes rows. Set `ddof=0` explicitly for population standard deviation.',
    comparison: 'Reshaping does not reorder observations; it changes how dimensions describe them. An axis is the direction removed by a reduction, so verify it with a small array before processing a larger dataset.',
    instructions: 'Reshape or stack the measurements and calculate the requested summary statistic along the correct axis.',
  },
  'Vectores, normas, producto punto y similitud coseno': {
    title: 'Vectors, norms, dot products, and cosine similarity', context: 'Compare sensor profiles by their magnitude and direction before choosing a calibration.',
    theory: 'A vector norm measures magnitude, a dot product combines corresponding components, and cosine similarity compares direction independently of scale. NumPy provides vectorized operations for each. The cosine formula divides the dot product by both vector norms, so zero vectors need special handling.',
    comparison: 'Euclidean distance measures separation, while cosine similarity measures directional alignment. A large dot product can reflect magnitude as well as direction.',
    instructions: 'Use NumPy to calculate the requested norm, dot product, distance, or cosine similarity.',
  },
  'Matrices, transpuesta, determinante e inversa': {
    title: 'Matrices, transpose, determinant, and inverse', context: 'Use matrix operations to transform and validate a small calibration system.',
    theory: 'A matrix is a two-dimensional array. Transposition swaps its axes; determinant and inverse are defined for square matrices. A matrix with a zero or numerically tiny determinant is singular or ill-conditioned. For solving `Ax = b`, prefer `numpy.linalg.solve` over explicitly calculating an inverse, and check shapes before multiplying.',
    comparison: 'The transpose rearranges axes without solving a system. An inverse can be useful for theory, but `solve` is generally more stable and direct for finding `x`.',
    instructions: 'Construct the requested matrix and calculate its transpose, determinant, rank, or matrix product.',
  },
  'Sistemas lineales, autovalores y SVD': {
    title: 'Linear systems, eigenvalues, and SVD', context: 'Solve a set of sensor balance equations and inspect the transformation represented by a matrix.',
    theory: 'Solve `Ax = b` with `numpy.linalg.solve` when `A` is square and nonsingular. Eigenvalues describe directions scaled by a linear transformation. Singular value decomposition factors a matrix into orthogonal transformations and singular values, revealing its rank and dominant directions. Floating-point calculations can produce small rounding errors.',
    comparison: '`solve` finds a solution directly; SVD decomposes a matrix into interpretable components and can support rank analysis or least-squares methods.',
    instructions: 'Use NumPy linear algebra to solve the system or inspect the requested eigenvalues, rank, or singular values.',
  },
  'Series, DataFrame e índices': {
    title: 'Series, DataFrames, and indexes', context: 'Organize observations and their labels before inspecting a scientific table.',
    theory: 'A pandas `Series` is a labeled one-dimensional array; a `DataFrame` is a table with labeled rows and columns. Indexes identify rows and align values during operations. Use `.loc` for label-based selection and `.iloc` for position-based selection. Check the shape and labels when alignment matters.',
    comparison: '`.loc` uses labels, while `.iloc` uses integer positions. A label can differ from its row position.',
    instructions: 'Create or inspect the requested Series or DataFrame, then select values by label or position.',
  },
  'Filtros, columnas calculadas y ordenamiento': {
    title: 'Filtering, calculated columns, and sorting', context: 'Isolate valid sensor readings and add derived measurements to a table.',
    theory: 'A boolean condition creates a row mask for filtering a DataFrame. Calculate columns with vectorized expressions, and use `sort_values` to order rows by one or more columns. Use parentheses when combining masks with `&` or `|`. Specify sort direction when the task requires it.',
    comparison: 'Filtering selects rows that meet a condition; calculating a column transforms or derives a value for each row. Sorting changes row order without changing the measurements.',
    instructions: 'Filter the table, calculate the requested column, and sort the resulting rows as specified.',
  },
  'Limpieza: nulos, tipos y duplicados': {
    title: 'Cleaning missing values, data types, and duplicates', context: 'Prepare imported measurements by identifying incomplete, mis-typed, and repeated records.',
    theory: 'Use `isna` to locate missing values, then remove or fill them based on the analysis. Convert columns with `astype` or `to_numeric`, handling invalid values deliberately. `duplicated` identifies repeated rows and `drop_duplicates` removes them. Record transformations so the analysis remains reproducible.',
    comparison: 'Filling a missing value preserves a row but introduces an assumption; dropping it removes that observation. Type conversion changes representation, while duplicate removal changes row count.',
    instructions: 'Handle missing values, convert the requested data type, and remove repeated values or rows.',
  },
  'Agrupaciones, pivotes y combinación de tablas': {
    title: 'Grouping, pivot tables, and combining tables', context: 'Summarize grouped measurements and connect sensor readings with their metadata.',
    theory: '`groupby` splits rows into groups and applies reductions such as `mean`, `sum`, or `count`. A pivot table summarizes values across row and column categories. `merge` joins tables by keys, while `concat` stacks compatible tables. Check key uniqueness and the resulting row count to catch accidental many-to-many joins.',
    comparison: '`merge` matches rows through keys; `concat` appends along an axis. A pivot table reshapes and aggregates records.',
    instructions: 'Group or reshape the data and join tables using the requested keys and aggregation.',
  },
  'Figure, Axes y exportación en backend Agg': {
    title: 'Figure, Axes, and export with the Agg backend', context: 'Create a plot that can be generated and checked in a headless scientific workspace.',
    theory: 'A Matplotlib `Figure` is the full canvas and its `Axes` is a plotting area. Creating them explicitly makes labels, layout, and export reproducible. The noninteractive Agg backend renders images without a display. Save using a deliberate format and close figures when finished to release resources.',
    comparison: '`Figure` owns the complete image and may contain several `Axes`; an `Axes` holds the data and labels for one plot.',
    instructions: 'Create a Figure and Axes, set the requested properties, save the PNG to the workspace, and close the figure.',
  },
  'Líneas, dispersión, leyendas y color accesible': {
    title: 'Line and scatter plots, legends, and accessible color', context: 'Present repeated measurements and individual observations so their patterns are easy to compare.',
    theory: 'A line plot shows trends across ordered x values; a scatter plot shows paired observations. Labels and legends identify each series. Use accessible colors and distinct markers so the data do not depend on color alone. Include units in axis labels and choose limits that preserve relevant variation.',
    comparison: 'Connect observations with a line when order or continuity matters; use scatter for independent pairs. A legend explains series but does not replace axis labels.',
    instructions: 'Draw the requested series, label both axes, and add a clear legend or accessible marker choices.',
  },
  'Barras, histogramas y cajas con métricas': {
    title: 'Bar charts, histograms, and box plots with summary metrics', context: 'Choose a chart that clearly communicates a treatment comparison or measurement distribution.',
    theory: 'Bar charts compare categories, histograms show distributions of continuous measurements, and box plots summarize quartiles and potential outliers. These charts answer different questions. Label categories and units, and use consistent bins when comparing histograms.',
    comparison: 'A bar chart represents category values; a histogram groups numeric observations into intervals. A box plot summarizes a distribution without showing every observation.',
    instructions: 'Create the requested chart, label its data clearly, and calculate the requested count or summary metric.',
  },
  'Paneles, escalas y anotaciones': {
    title: 'Subplots, scales, and annotations', context: 'Compare related signals in a single figure while making important thresholds visible.',
    theory: 'Subplots arrange related Axes in one Figure. Shared axes support direct comparisons; separate scales can clarify ranges but must be labeled. Annotations call attention to a point or threshold. Use constrained layout or adjust spacing to prevent labels from overlapping.',
    comparison: 'Shared scales make magnitudes directly comparable. Independent scales use more of each panel but can mislead unless clearly labeled.',
    instructions: 'Arrange the requested panels, choose appropriate scales, and annotate the specified point or threshold.',
  },
  'Generadores reproducibles y Monte Carlo': {
    title: 'Reproducible random generators and Monte Carlo simulation', context: 'Estimate a measurement or probability with repeated samples that can be reproduced later.',
    theory: 'A seeded random generator produces a repeatable sequence for debugging and comparison. NumPy `default_rng` creates an independent generator. A Monte Carlo estimate approximates a quantity by sampling and summarizing outcomes; uncertainty usually shrinks as the sample count grows.',
    comparison: 'A fixed seed makes a pseudo-random experiment repeatable, not the sampled outcomes representative by itself. Report the sample size alongside an estimate.',
    instructions: 'Create a seeded random generator, run the specified simulation, and report its requested estimate.',
  },
  'Distribuciones con `scipy.stats`': {
    title: 'Probability distributions with `scipy.stats`', context: 'Calculate probabilities and quantiles for a model of experimental outcomes.',
    theory: '`scipy.stats` distributions provide probability mass or density, cumulative probability, quantiles, and random sampling. Choose a distribution and specify its parameters. A density is not the probability at one point for a continuous variable; use a cumulative probability or an interval.',
    comparison: '`pmf` gives a discrete probability at a value; `cdf` accumulates probability up to a value; `ppf` maps a probability to its quantile.',
    instructions: 'Use the specified distribution to calculate the requested probability, quantile, or sample summary.',
  },
  'Correlación, intervalos y contrastes': {
    title: 'Correlation, confidence intervals, and hypothesis tests', context: 'Quantify relationships and uncertainty before drawing conclusions from measured groups.',
    theory: 'Correlation summarizes association but does not establish causation. A confidence interval describes uncertainty in an estimate under a method’s assumptions. A hypothesis test compares evidence with a null model and reports a statistic and p-value; the p-value is not the probability that the null hypothesis is true. Check assumptions and report effect size when possible.',
    comparison: 'Pearson measures linear association; Spearman measures monotonic rank association. Statistical significance alone does not describe practical importance.',
    instructions: 'Calculate the requested correlation or test statistic and interpret it using the data and stated assumptions.',
  },
  'Interpolación 1D con NumPy y SciPy': {
    title: 'One-dimensional interpolation with NumPy and SciPy', context: 'Estimate values between measured points on a calibration curve.',
    theory: 'One-dimensional interpolation estimates values between known samples. `numpy.interp` performs piecewise linear interpolation for ordered x coordinates. SciPy interpolators offer other methods and may behave differently outside the sampled domain. Sort and validate coordinates; extrapolate only when justified.',
    comparison: 'Interpolation estimates within the sampled domain; extrapolation extends beyond known measurements and is less constrained by evidence.',
    instructions: 'Interpolate the requested values from the measurements and report them at the required precision.',
  },
  'Ajuste polinomial y mínimos cuadrados no lineales': {
    title: 'Polynomial fitting and nonlinear least squares', context: 'Fit a model to calibration observations and assess how closely it represents the measurements.',
    theory: 'Polynomial fitting estimates coefficients that minimize squared residuals. Center or scale inputs when high degrees cause numerical instability. Nonlinear least squares starts from an initial parameter estimate and may converge to a local solution. Inspect residuals and parameter meaning instead of judging only by the fitted curve.',
    comparison: 'A polynomial fit solves for coefficients in a chosen basis; nonlinear least squares estimates parameters for a specified function, often with an iterative solver.',
    instructions: 'Fit the specified model, calculate the requested prediction or residual, and report the result clearly.',
  },
  'Búsqueda de raíces y minimización': {
    title: 'Root finding and minimization', context: 'Find where a calibration function reaches a target and where an error function is smallest.',
    theory: 'A root finder seeks an input where a function equals zero. Bracketing methods such as `brentq` need an interval with a sign change. Minimizers seek a local low value and can depend on the starting point and bounds. Check the solver success status and validate the result in the original function.',
    comparison: 'Root finding solves `f(x) = 0`; minimization searches for an input that makes `f(x)` small. The two objectives are related only for particular functions.',
    instructions: 'Use the requested SciPy solver with valid bounds or an initial value, then verify the returned root or minimum.',
  },
  'Integración numérica y ecuaciones diferenciales': {
    title: 'Numerical integration and differential equations', context: 'Calculate accumulated response and model how a signal changes over time.',
    theory: 'Numerical quadrature approximates a definite integral from function evaluations. `solve_ivp` solves an initial-value problem over an interval and controls estimated error with tolerances. Define the derivative with the expected signature, provide initial conditions, and check the solver success flag before using its result.',
    comparison: 'Quadrature integrates a function over an interval; an initial-value solver follows a system of derivatives through time.',
    instructions: 'Integrate the requested function or solve the initial-value system, then report the result at the specified points.',
  },
  'Lectura y escritura CSV/JSON en el workspace': {
    title: 'Reading and writing CSV/JSON in the workspace', context: 'Persist a small scientific report so a later analysis step can reload it consistently.',
    theory: 'CSV stores rows and columns as text; JSON represents nested objects and arrays. Use Python’s `csv` and `json` modules or pandas with explicit encodings and workspace-relative paths. Validate parsed values, and use context managers so files close even if processing fails. Keep output deterministic when stable comparisons matter.',
    comparison: 'CSV is convenient for rectangular tables; JSON preserves nested structures and named values. Both formats require a clear schema for reliable reuse.',
    instructions: 'Read the requested file, validate its records, and write the specified CSV or JSON output in the workspace.',
  },
  'Series temporales, ventanas móviles y variaciones': {
    title: 'Time series, rolling windows, and changes', context: 'Order sensor observations by date before calculating rolling summaries and period-to-period change.',
    theory: 'A time series pairs observations with ordered timestamps. Parse timestamps consistently and sort before calculating changes or rolling statistics. A rolling window summarizes a fixed number of observations; early values may be missing until the window is full. Percentage change is undefined when its previous value is zero, so handle that case explicitly.',
    comparison: 'A rolling mean smooths a local window; percentage change expresses each observation relative to the preceding one. Sorting is essential before either calculation.',
    instructions: 'Sort the time series, calculate the requested rolling statistic or percentage change, and handle incomplete windows.',
  },
  'Proyecto integrador: limpiar, modelar y comunicar': {
    title: 'Capstone project: clean, model, and communicate', context: 'Combine data preparation, model fitting, visualization, and file output in one reproducible analysis.',
    theory: 'A reproducible analysis validates and cleans its inputs, explores the data, fits a model suited to the question, and communicates results with a labeled figure. Keep transformations traceable and distinguish observations from conclusions. Report uncertainty and limitations so readers can judge how far the evidence supports the claim.',
    comparison: 'A model summarizes or predicts patterns; it does not replace data validation or establish causation. A figure should support a conclusion with labeled evidence.',
    instructions: 'Complete the workflow by cleaning the data, fitting the requested model, exporting the figure or summary, and reporting the result.',
  },
};

const tasks: Record<string, ExerciseCopy[]> = {
  'Creación de arreglos científicos y tipos NumPy': [
    ['Calibration grid', 'Generate five evenly spaced points from 0 to 1 and print them as a Python list.', 'Use `np.linspace` and `.tolist()`.'],
    ['Discrete counter', 'Create the integers 2, 4, 6, and 8 with `arange` and display them as a list.', 'The upper limit of `arange` is excluded.'],
    ['Identity matrix', 'Create a 3×3 integer identity matrix and print its second row.', 'Use `np.eye(3, dtype=int)` and select row 1.'],
    ['Array type and shape', 'Create a 2×3 zero array with type `float64`, then display its type and shape.', 'Inspect `.dtype` and `.shape`.'],
  ],
  'Indexación booleana, máscaras y `np.where`': [
    ['Filter above the threshold', 'From `[12, 18, 25, 31]`, display readings greater than 20.', 'Convert the list to an array and use a boolean comparison.'],
    ['Combine range limits', 'Select values from 10 through 25, including both endpoints, from `[8, 10, 17, 25, 30]`.', 'Combine parenthesized conditions with `&`.'],
    ['Classify with `where`', 'Classify `[4, 9, 12]` as `"high"` from 10 onward and `"normal"` otherwise.', 'Use `np.where(x >= 10, ..., ...)`.'],
    ['Count anomalies', 'Count readings of at least 8 in `[1, 2, 9, 3, 8]`.', 'Sum the boolean mask and convert the result to `int`.'],
  ],
  'Broadcasting y funciones universales': [
    ['Apply a channel offset', 'Add `[1, 2]` to each row of `[[10, 20], [30, 40]]` and print the matrix.', 'A vector matching the column count broadcasts across rows.'],
    ['Normalize columns', 'Divide `[[2, 4], [6, 8]]` by `[2, 4]` using broadcasting.', 'The divisor vector matches the columns.'],
    ['Evaluate an exponential', 'Calculate `exp(0)` and `exp(1)`, round to three decimals, and display a list.', 'Apply `np.exp`, then `round(float(value), 3)`.'],
    ['Apply a trigonometric ufunc', 'Calculate the sine of `[0, π/2]` and display values rounded to two decimals.', 'Use `np.sin` and convert each scalar to `float`.'],
  ],
  '`reshape`, apilamiento y estadística descriptiva': [
    ['Reshape measurements', 'Turn `[1, 2, 3, 4, 5, 6]` into a 2×3 matrix and display it as lists.', 'Use `.reshape(2, 3)` and `.tolist()`.'],
    ['Average by sensor', 'Calculate column averages of `[[2, 4], [6, 8]]` and round to one decimal place.', 'Use `mean(axis=0)`.'],
    ['Signal percentile', 'Calculate the median of `[3, 7, 9, 11, 20]` as a `float`.', 'The median is the 50th percentile.'],
    ['Combine replicates', 'Stack `[1, 2]` and `[3, 4]` vertically and display the shape.', 'Convert both rows to 2D arrays before `vstack`.'],
  ],
  'Vectores, normas, producto punto y similitud coseno': [
    ['Vector norm', 'Calculate the Euclidean norm of `[3, 4]` and display it as a `float`.', 'Use `np.linalg.norm`.'],
    ['Dot product', 'Calculate the dot product of `[1, 2, 3]` and `[4, 0, -1]`.', 'Use `np.dot` or the `@` operator.'],
    ['Cosine between vectors', 'Calculate the cosine similarity of `[1, 0]` and `[1, 1]`, rounded to three decimals.', 'Divide the dot product by both vector norms.'],
    ['Distance between measurements', 'Calculate the Euclidean distance between `[2, 3]` and `[5, 7]`.', 'Calculate the norm of their difference.'],
  ],
  'Matrices, transpuesta, determinante e inversa': [
    ['Transpose a matrix', 'Display the transpose of `[[1, 2, 3], [4, 5, 6]]` as lists.', 'Inspect `.T`.'],
    ['Matrix product', 'Multiply `[[1, 2], [3, 4]]` by `[2, 1]` and display the result as a list.', 'Use `@` for matrix-vector multiplication.'],
    ['Calibration determinant', 'Calculate the determinant of `[[2, 1], [1, 2]]`, rounded to one decimal place.', 'Use `np.linalg.det` and `round`.'],
    ['Matrix rank', 'Calculate the rank of `[[1, 2], [2, 4]]`.', 'The rows are linearly dependent.'],
  ],
  'Sistemas lineales, autovalores y SVD': [
    ['Solve a balance system', 'Solve `2x + y = 5` and `x + 3y = 6`; display both values rounded to two decimals.', 'Represent the equations as `A` and `b`, then call `solve`.'],
    ['Eigenvalues of a diagonal matrix', 'Find and sort the eigenvalues of `diag(2, 5)`.', 'Use `eigvals` and sort after converting to `float`.'],
    ['Rank from a matrix', 'Calculate the rank of `[[1, 2], [2, 4]]`.', 'The second row is twice the first.'],
    ['Verify a solution', 'Solve `x + y = 4`, `2x - y = 2`, then display `A @ solution`.', 'Call `solve`, then multiply the matrix by the solution vector.'],
  ],
  'Series, DataFrame e índices': [
    ['Create a Series', 'Create a Series from `[2, 4, 6]` and display its sum.', 'Use `pd.Series` and `.sum()`.'],
    ['Inspect table shape', 'Create a DataFrame with temperatures `[18, 20, 22]` and stations `A`, `B`, `C`; display its shape.', 'Pass a dictionary to `pd.DataFrame`.'],
    ['Select by label', 'With index labels `south` and `north` and values `[12, 25]`, select `north` with `.loc`.', 'Set the index when creating the Series.'],
    ['Select by position', 'Create a two-row table and display its second row using `.iloc` as a list.', 'Select `iloc[1]` and convert the NumPy scalar to a native `int`.'],
  ],
  'Filtros, columnas calculadas y ordenamiento': [
    ['Filter valid readings', 'From readings `[8, 15, 22]`, display only values above 10.', 'Use the mask `df[df["reading"] > 10]`.'],
    ['Combine bounds', 'Select values from 5 through 12, inclusive, in `[3, 5, 9, 12, 16]`.', 'Combine masks with parentheses.'],
    ['Calculate a column', 'Convert millimeters `[10, 20]` to centimeters in a `cm` column and display the list.', 'Divide by 10.'],
    ['Sort a table', 'Sort sensors `B`, `A` with values `[2, 1]` by `sensor`, then display the sorted sensor column.', 'Use `sort_values("sensor")`.'],
  ],
  'Limpieza: nulos, tipos y duplicados': [
    ['Count missing values', 'Count missing values in `result` from `[1.0, None, 3.0]`.', 'Use `isna().sum()`.'],
    ['Impute a reading', 'Fill the missing value in `[2.0, None, 6.0]` with the median and display the list.', 'The median of the available values is 4.'],
    ['Convert numeric types', 'Convert `"12"` and `"15"` to integers and display their sum.', 'Use `.astype(int)`.'],
    ['Remove duplicates', 'Remove duplicate labels from `["A", "A", "B"]` and display the unique labels.', 'Use `drop_duplicates()`.'],
  ],
  'Agrupaciones, pivotes y combinación de tablas': [
    ['Average by group', 'Find the average value by zone for north `[2, 4]` and south `[6]`.', 'Use `groupby("zone")["value"].mean()` and sort the index.'],
    ['Aggregate multiple metrics', 'For `[2, 4, 6]`, display the count and maximum of a `reading` column.', 'Use `.agg(["count", "max"])`.'],
    ['Join metadata', 'Join readings for sensors `A`, `B` with areas `A: north`, `B: south`; display the areas.', 'Merge on the `sensor` column.'],
    ['Create a pivot table', 'Calculate totals by station for `A: 2, 3` and `B: 4` with `pivot_table`.', 'Set `index`, `values`, and `aggfunc="sum"`.'],
  ],
  'Figure, Axes y exportación en backend Agg': [
    ['First reproducible figure', 'Create a figure, add an Axes titled `Calibration`, save `plot.png`, print the title, and close the figure.', 'Use `fig, ax = plt.subplots()` and `fig.savefig`.'],
    ['One line on an Axes', 'Plot `[1, 3, 2]`, save the PNG, and display the number of lines.', 'Use `ax.plot` and `len(ax.lines)`.'],
    ['Experiment labels', 'Set the title to `Signal` and the x-axis label to `Time`; save the figure and print both labels.', 'Read them with `get_title` and `get_xlabel`.'],
    ['Controlled figure size', 'Create a 6×4 inch figure, save it, and display its size rounded to a whole number.', 'Inspect `fig.get_size_inches().tolist()`.'],
  ],
  'Líneas, dispersión, leyendas y color accesible': [
    ['Plot a series', 'Plot time `[0, 1, 2]` against signal `[2, 4, 3]`, save the PNG, and print the point count.', 'Use the `Line2D` returned by `plot`.'],
    ['Compare replicates', 'Draw two series labeled `A` and `B`, enable the legend, and display their line labels.', 'Read `line.get_label()` for each line.'],
    ['Experimental scatter plot', 'Create a scatter plot with three pairs, save it, and display the number of offsets.', 'Use `ax.scatter` and inspect `get_offsets()`.'],
    ['Axes with units', 'Label x as `Time (s)` and y as `Voltage (V)`, then display both labels.', 'Use `set_xlabel` and `set_ylabel`.'],
  ],
  'Barras, histogramas y cajas con métricas': [
    ['Bars by treatment', 'Draw bars for `A: 3` and `B: 5`, save the figure, and display the number of bars.', 'Inspect the patches returned by `ax.bar`.'],
    ['Replicate histogram', 'Place `[1, 1, 2, 3]` into two bins and display the total observation count.', 'Sum the counts returned by `ax.hist`.'],
    ['Box plot summary', 'Draw a box plot of `[1, 2, 3, 4, 100]` and display the NumPy median.', 'The middle value is 3.'],
    ['Fixed histogram bins', 'Plot `[0, 1, 2, 3]` in three bins from 0 to 3, then display the counts.', 'Set `range=(0, 3)`.'],
  ],
  'Paneles, escalas y anotaciones': [
    ['Create two panels', 'Create a 1×2 figure, title each Axes, and display the number of Axes.', 'Convert the Axes collection to a list if needed.'],
    ['Share a time axis', 'Create two panels with `sharex=True` and check whether they share the x-axis.', 'Use `get_shared_x_axes().joined(...)`.'],
    ['Annotate a threshold', 'Annotate coordinate `(1, 2)` with `limit` and display the annotation text.', 'Use `ax.annotate`.'],
    ['Export at an explicit dpi', 'Save the figure with `dpi=120` and display the configured figure dpi.', 'Pass the argument to `savefig` and inspect `fig.dpi`.'],
  ],
  'Generadores reproducibles y Monte Carlo': [
    ['Reproducible samples', 'Create a generator with seed 42, draw three integers from 0 to 9, and display the list.', 'Use `rng.integers(0, 10, size=3)`.'],
    ['Proportion of heads', 'Simulate ten binary draws with seed 7 and display the proportion of ones rounded to two decimals.', 'Use `rng.integers(0, 2, size=10).mean()`.'],
    ['Estimate an area', 'With 1,000 trials, estimate the probability that a uniform point in the unit square falls below `y=x`.', 'Use a boolean mask and a fixed seed.'],
    ['Bounded normal sample', 'Draw 1,000 normal values with seed 5 and display the mean rounded to two decimals.', 'Create the generator once with `default_rng(5)`.'],
  ],
  'Distribuciones con `scipy.stats`': [
    ['Normal cumulative probability', 'Display `norm.cdf(0)` rounded to two decimals.', 'Import `norm` from `scipy.stats`.'],
    ['Binomial probability', 'Calculate the probability of two successes in three trials with `p=0.5`, rounded to three decimals.', 'Use `binom.pmf(2, 3, 0.5)`.'],
    ['Standard normal quantile', 'Find the 50th percentile of `norm` and display it rounded to one decimal place.', 'Use `norm.ppf(0.5)`.'],
    ['Poisson probability', 'Calculate the probability of zero events for a Poisson distribution with mean 2.', 'Use `poisson.pmf(0, 2)`.'],
  ],
  'Correlación, intervalos y contrastes': [
    ['Pearson correlation', 'Calculate Pearson correlation for `[1, 2, 3]` and `[2, 4, 6]`, rounded to two decimals.', 'Read the first value from `pearsonr`.'],
    ['Rank correlation', 'Calculate Spearman correlation for `[1, 2, 3]` and `[10, 20, 30]`.', 'Read `.statistic`.'],
    ['Compare two groups', 'Run an independent t-test on `[1, 2, 3]` and `[4, 5, 6]`; report whether p is below 0.05.', 'Use `ttest_ind` and compare `pvalue`.'],
    ['Categorical test', 'Run chi-square on `[[10, 0], [0, 10]]`; report whether p is below 0.05.', 'Use `chi2_contingency`.'],
  ],
  'Interpolación 1D con NumPy y SciPy': [
    ['Interpolate a midpoint', 'Interpolate the midpoint between the supplied sample coordinates and display the value.', 'Use `np.interp` with ordered x coordinates.'],
    ['Reusable interpolation function', 'Create a linear interpolator through `(0, 0)` and `(2, 8)`, then evaluate x=1.', 'Build a function with `interp1d`.'],
    ['Control an endpoint', 'Use `np.interp` to evaluate x=3 for x points `[0, 2]` and y values `[5, 9]`.', 'By default, `np.interp` returns the endpoint value outside the range.'],
    ['Interpolate measurements', 'Evaluate the requested values between the provided measurements.', 'Keep x coordinates ordered and use the matching interpolation API.'],
  ],
  'Ajuste polinomial y mínimos cuadrados no lineales': [
    ['Linear fit', 'Fit a line to `(0,1)`, `(1,3)`, `(2,5)` and display the slope.', 'The model is `y = 2x + 1`.'],
    ['Evaluate a polynomial', 'Evaluate `2x + 1` at x=3 using `polyval`.', 'List coefficients from highest to lowest degree.'],
    ['Fit a linear curve with SciPy', 'Fit `a*x+b` to x `[1, 3, 5]` and y `[3, 7, 11]`; display rounded parameters.', 'Use `curve_fit` with a linear lambda function.'],
    ['Inspect residuals', 'Fit `y=2x+1` and display the largest absolute residual rounded to four decimals.', 'Compare `np.polyval` predictions with observations.'],
  ],
  'Búsqueda de raíces y minimización': [
    ['Root by bracketing', 'Find the root of `x-3` in `[0, 5]` and display it.', 'Use `root_scalar` with a sign-changing bracket.'],
    ['Minimize a parabola', 'Minimize `(x-2)**2` and display the solution rounded to two decimals.', 'Use `minimize_scalar`.'],
    ['Check the minimum value', 'For `(x+1)**2`, display the minimum function value rounded to six decimals.', 'Evaluate the function at `r.x`.'],
    ['Solve with `minimize`', 'Minimize `(x[0]-3)**2` from initial vector `[0]` and display the coordinate.', 'Use `scipy.optimize.minimize`.'],
  ],
  'Integración numérica y ecuaciones diferenciales': [
    ['Integrate a constant', 'Integrate `f(x)=2` from 0 to 3 and display the result.', 'Use `quad` and take the first returned value.'],
    ['Area by trapezoids', 'Integrate heights `[0, 2, 0]` at x positions `[0, 1, 2]` using the trapezoid rule.', 'Use `np.trapezoid(y, x)`.'],
    ['Solve exponential decay', 'Solve `y\'=-y`, `y(0)=1` through t=1 and display the final value rounded to two decimals.', 'Use `solve_ivp` with `t_eval=[0, 1]`.'],
    ['Check convergence', 'Integrate `x**2` from 0 to 1 with `quad` and display three decimals.', 'The exact integral is one third.'],
  ],
  'Lectura y escritura CSV/JSON en el workspace': [
    ['Save a CSV table', 'Write sensor rows A and B with values 2 and 5 to `data.csv` without an index, reload it, and print the total.', 'Use `to_csv` and `read_csv`.'],
    ['Serialize a JSON summary', 'Save `{"samples": 3, "unit": "C"}` to `summary.json`, reload it, and display the unit.', 'Use `json.dump` and `json.load`.'],
    ['Export without an index column', 'Write and reload a two-column table, then display its column names as a list.', 'Set `index=False` in `to_csv`.'],
    ['Save numeric values', 'Write `[1, 2, 3]` to `values.csv`, reload the file, and display the mean.', 'Create a DataFrame and use `read_csv`.'],
  ],
  'Series temporales, ventanas móviles y variaciones': [
    ['Convert dates', 'Convert two ISO dates to datetime and display each year-month.', 'Apply `.dt.strftime("%Y-%m")`.'],
    ['Two-day rolling mean', 'For `[2, 4, 6]`, calculate a rolling mean with window 2 and replace the first result with zero.', 'Use `rolling(2).mean().fillna(0)`.'],
    ['Percentage change', 'Calculate percentage changes for `[10, 15, 30]`, replace the first missing result with zero, and display them.', 'Multiply by 100 and use `fillna(0)`.'],
    ['Sort before time-series calculations', 'Sort dates `2026-02-01`, `2026-01-01` and display their months chronologically.', 'Convert to datetime and use `sort_values`.'],
  ],
  'Proyecto integrador: limpiar, modelar y comunicar': [
    ['Clean before fitting', 'Drop the missing value from `[1, None, 3]` and display the cleaned mean.', 'Use `dropna()`.'],
    ['Fit a line', 'Fit a line to x `[1, 3, 5]` and y `[2, 6, 10]`; display slope and intercept.', 'Use `curve_fit` with the model `a*x+b`.'],
    ['Plot the fit', 'Plot observations `[1,3,5]` with values `[2,6,10]` and the line `y=2x`; save `plot.png` and print the number of lines.', 'Use scatter for points and plot for the fitted line.'],
    ['Save a scientific summary', 'Save a JSON object with slope 2.0 and `n=3`, reload it, and display `n`.', 'Use `json.dump` and `json.load`.'],
  ],
};

type QuestionCopy = { prompt: string; options: string[]; explanation: string };
type PracticalCopy = [string, string, string];
const examQuestions: Record<number, QuestionCopy[]> = {
  1: [
    { prompt: 'What does `np.linspace(0, 1, 5)` preserve?', options: ['Five points including 1', 'Five points excluding 1', 'A step size of 5', 'An identity matrix'], explanation: '`linspace` creates an exact number of points and includes the endpoint by default.' },
    { prompt: 'What does `x[x > 10]` return?', options: ['A mask of the same size', 'The elements that meet the condition', 'An identity matrix', 'The index of the maximum'], explanation: 'Boolean indexing selects only positions whose mask is true.' },
    { prompt: 'How do you combine two elementwise NumPy comparisons?', options: ['Use `and` without parentheses', 'Use `&` with each comparison in parentheses', 'Use `&&`', 'Use `||`'], explanation: 'NumPy uses vectorized `&` or `|` with grouped conditions.' },
    { prompt: 'When can two dimensions be broadcast together?', options: ['Only when they are equal', 'When they match or one dimension is 1', 'When both are powers of two', 'Only when the matrix is square'], explanation: 'Dimensions are compatible when they match or one of them equals one.' },
    { prompt: 'What does `axis=0` summarize in a matrix reduction?', options: ['Each row', 'Each column', 'Nothing is reduced', 'It sorts the matrix'], explanation: 'Reducing axis 0 combines rows and leaves one result per column.' },
    { prompt: 'What must be true for `reshape(2, 3)` to work?', options: ['The array has 5 values', 'The array has 6 values', 'Every value is a float', 'The array is symmetric'], explanation: 'The element count must stay constant: shape 2×3 requires six values.' },
  ],
  2: [
    { prompt: 'What does `np.linalg.norm(v)` calculate by default for a real vector?', options: ['The Euclidean norm', 'The determinant', 'The rank', 'The dot product without a square root'], explanation: 'The default vector norm is the Euclidean (L2) length.' },
    { prompt: 'What operation does `A @ x` express?', options: ['Elementwise multiplication', 'Matrix multiplication', 'Transposition', 'Inversion'], explanation: 'The `@` operator performs matrix multiplication.' },
    { prompt: 'Which function is recommended to solve `A @ x = b`?', options: ['`np.linalg.solve(A, b)`', '`np.linalg.inv(A) @ b` in every case', '`np.linalg.det(A, b)`', '`np.dot(A, b, inverse=True)`'], explanation: '`solve` avoids explicitly constructing a matrix inverse.' },
    { prompt: 'What does a zero determinant indicate for a square matrix?', options: ['It is singular', 'It is an identity matrix', 'Every entry is zero', 'It has no rows'], explanation: 'A zero determinant means the matrix is not invertible.' },
    { prompt: 'What does the SVD decompose?', options: ['A matrix into orthogonal factors and singular values', 'A time series into dates', 'A vector into strings', 'A table into pandas columns'], explanation: 'SVD separates the directions and scales that characterize a matrix.' },
  ],
  3: [
    { prompt: 'What does `.loc` select by?', options: ['Labels', 'Integer position only', 'Data type', 'Maximum value'], explanation: '`.loc` selects using index labels or column names.' },
    { prompt: 'Which operator combines pandas boolean masks?', options: ['`and`', '`&` with grouped conditions', '`&&`', 'Always `xor`'], explanation: 'Combine masks with bitwise operators and parentheses.' },
    { prompt: 'What does `dropna()` do by default on a DataFrame?', options: ['Remove rows with missing data', 'Replace missing values with zero', 'Duplicate rows', 'Convert text to numbers'], explanation: 'By default, the operation removes rows with missing values.' },
    { prompt: 'What is the main difference between `merge` and `concat`?', options: ['`merge` joins on keys; `concat` stacks along an axis', 'They are exactly the same', '`concat` only groups numbers', '`merge` sorts columns'], explanation: '`merge` combines using keys; `concat` joins along rows or columns.' },
    { prompt: 'What must a `pivot_table` define to summarize values?', options: ['An aggregation', 'A compiler', 'A file path', 'A random index'], explanation: 'A pivot table needs an aggregation function for its values.' },
    { prompt: 'Why check for duplicate keys before a `merge`?', options: ['They can multiply rows in the result', 'They automatically change the dtype', 'They remove columns', 'They prevent DataFrames from being created'], explanation: 'Repeated keys can create multiple matches and expand the joined table.' },
  ],
  4: [
    { prompt: 'What does a `Figure` represent?', options: ['The complete canvas', 'Only a label', 'A pandas table', 'A NumPy array'], explanation: 'A Figure contains the Axes and elements of the complete figure.' },
    { prompt: 'Which option provides a noninteractive backend for rendering images?', options: ['`matplotlib.use("Agg")`', '`plt.show(block=True)`', '`input()`', '`np.eye()`'], explanation: 'Agg renders figures without opening a graphical window.' },
    { prompt: 'When is `scatter` usually appropriate?', options: ['For independent observations', 'To always connect time-series data', 'To create tables', 'To calculate determinants'], explanation: 'Scatter displays points without implying continuity.' },
    { prompt: 'What does a histogram summarize?', options: ['A distribution of values grouped into bins', 'One row per exact category', 'The shape of a matrix', 'Only the median'], explanation: 'A histogram counts observations within intervals.' },
    { prompt: 'Why close a figure with `plt.close(fig)`?', options: ['To release memory', 'To save an SVG automatically', 'To change the random seed', 'To clear a DataFrame'], explanation: 'Closing figures prevents resources from accumulating across runs.' },
    { prompt: 'What is useful to report alongside a chart?', options: ['Summary metrics and units', 'Color only', 'A process random number', 'The operating system name'], explanation: 'Metrics and units make results interpretable without relying on color.' },
  ],
  5: [
    { prompt: 'What does `np.random.default_rng(42)` create?', options: ['A local generator with a fixed seed', 'Python global state', 'A DataFrame', 'A figure'], explanation: 'A local generator keeps its own reproducible state.' },
    { prompt: 'What does `binom.pmf(k, n, p)` calculate?', options: ['The probability of exactly k successes', 'Cumulative probability through k', 'A quantile', 'The observed mean'], explanation: '`pmf` returns the probability mass at a discrete count.' },
    { prompt: 'What does `cdf(x)` return?', options: ['Cumulative probability through x', 'The maximum', 'The standard deviation', 'The random seed'], explanation: 'The cumulative distribution function sums or integrates probability through the stated point.' },
    { prompt: 'What does a Pearson coefficient near 1 indicate?', options: ['Strong positive linear association in the data', 'Proven causation', 'Independence', 'Equal variances'], explanation: 'The coefficient describes association, not causation.' },
    { prompt: 'What does an independent t-test compare?', options: ['Means of two independent groups', 'Two table labels', 'Two images', 'Two pandas indexes'], explanation: 'An independent t-test compares the means of two independent groups.' },
  ],
  6: [
    { prompt: 'What does `np.interp` assume between sample points?', options: ['Linear interpolation', 'A degree-10 polynomial fit', 'A normal distribution', 'An ODE'], explanation: '`np.interp` connects known points with straight segments.' },
    { prompt: 'What does `curve_fit` minimize?', options: ['The model residual sum of squares', 'The number of columns', 'The number of bins', 'The figure size'], explanation: '`curve_fit` estimates parameters with nonlinear least squares.' },
    { prompt: 'What must happen to endpoint signs for bisection?', options: ['The function changes sign', 'The function is always zero', 'The interval is negative', 'No bounds are needed'], explanation: 'Bracketed methods need a sign change across interval endpoints.' },
    { prompt: 'What does `quad` return along with an integral estimate?', options: ['An estimate of absolute error', 'A matrix inverse', 'A chart', 'An exact confidence interval'], explanation: '`quad` returns both an estimated value and an estimated error.' },
    { prompt: 'What problem does `solve_ivp` solve?', options: ['An initial-value differential equation', 'A pivot table', 'A static linear system', 'A CSV file'], explanation: '`solve_ivp` integrates initial-value problems for ordinary differential equations.' },
    { prompt: 'Why inspect an optimizer’s `success` flag?', options: ['Convergence is not guaranteed for every problem', 'It is always false', 'It changes the data', 'It avoids random seeds'], explanation: 'The flag indicates whether the algorithm met its stopping condition.' },
  ],
  7: [
    { prompt: 'Why is `index=False` often used when exporting CSV?', options: ['To avoid an unwanted index column', 'To delete the DataFrame', 'To sort rows', 'To convert text to JSON'], explanation: 'Export the index only when it is part of the intended file format.' },
    { prompt: 'What does `pd.to_datetime` return?', options: ['Time values pandas can interpret', 'An image', 'A matrix inverse', 'A random seed'], explanation: 'Conversion enables date sorting and calendar extraction.' },
    { prompt: 'When does the first NaN appear for a rolling window?', options: ['Before enough observations fill the window', 'Always at the end', 'In every row', 'Never'], explanation: 'A full window is unavailable until enough observations have accumulated.' },
    { prompt: 'What does `pct_change` compare?', options: ['Each value with the previous period', 'Each date with year zero', 'Only maximum values', 'Column labels'], explanation: 'Percentage change uses the prior value as its reference.' },
    { prompt: 'What does fixing a seed add to a scientific workflow?', options: ['Reproducible simulation results', 'Proof that data are true', 'Freedom from all errors', 'Higher sensor accuracy'], explanation: 'A fixed seed lets the pseudo-random computation be repeated.' },
    { prompt: 'Which practices help make a visualization reproducible?', options: ['Agg backend, relative path, metadata, and closing figures', 'An arbitrary absolute path', 'Leaving figures open', 'Depending on a display'], explanation: 'Agg and workspace outputs avoid GUI dependence and support artifact checks.' },
  ],
};

const practicalTasks: Record<number, PracticalCopy[]> = {
  1: [
    ['Sensor report', 'Create `[[10, 15], [20, 25], [30, 35]]`, add column offset `[1, -1]`, and display each column average rounded to one decimal place.', 'Use broadcasting, then `mean(axis=0)`.'],
    ['Threshold detector', 'Count readings in `[4, 8, 12, 16, 20]` within the inclusive range 8–16 and label the others `"outside"`.', 'Combine masks with `&` and classify with `np.where`.'],
    ['Experiment summary', 'Reshape `[2, 4, 6, 8, 10, 12]` to 3×2 and print the column medians and shape.', 'Use `reshape`, `np.median(axis=0)`, and `shape`.'],
  ],
  2: [
    ['Calibrate a system', 'Solve `2x + y = 7` and `x + 2y = 5`; print x and y rounded to two decimals.', 'Use `np.linalg.solve`.'],
    ['Compare measurement profiles', 'Calculate cosine similarity between `[1, 2, 2]` and `[2, 1, 2]`, rounded to three decimals.', 'Normalize the dot product by the product of the vector norms.'],
  ],
  3: [
    ['Station summary', 'For stations `B, A, A` with readings `8, 2, 4`, calculate the mean by station and display a sorted dictionary.', 'Use `groupby` and `.mean()`.'],
    ['Clean and join samples', 'Drop the missing value from `[2, None, 6]`, join the remaining sensor rows with metadata, and display the cleaned row count.', 'Apply `dropna` before joining.'],
  ],
  4: [
    ['Signal report', 'Plot time `[0, 1, 2]` against voltage `[1, 3, 2]`, title it `Sensor response`, save `plot.png`, and print the point count.', 'Save a workspace-relative PNG and close the figure.'],
    ['Compare distributions', 'Represent two groups as box plots, save the PNG, and display how many groups are compared.', 'Pass a list containing two lists to `boxplot`.'],
    ['Calibration panels', 'Create two panels, plot `[1, 2]` in the first and `[3, 4]` in the second, save the PNG, and display the Axes count.', 'Use `subplots(1, 2)`.'],
  ],
  5: [
    ['Control simulation', 'With seed 42, simulate 5,000 Bernoulli trials with probability 0.3 and print the success frequency to two decimals.', 'Use `rng.binomial(1, 0.3, size=5000)`.'],
    ['Evidence report', 'Calculate Spearman correlation for `[1,2,3,4]` and `[4,3,2,1]`; print the coefficient and whether p is below 0.05.', 'The rank association is perfectly negative.'],
  ],
  6: [
    ['Fit a calibration curve', 'Fit a line to x `[0,1,2]` and y `[2,5,8]`, evaluate x=3, and display the rounded prediction.', 'Fit with `polyfit` and predict with `polyval`.'],
    ['Area under a response', 'Integrate `2*x` from 0 to 2 with `quad` and report the value to two decimals.', 'The exact integral is 4.'],
  ],
  7: [
    ['Reproduce a calibration fit', 'Fit `y=3x+1` for x `[0,1,2]`, save a plot of observations and model to `plot.png`, and print rounded coefficients.', 'Use `polyfit`, `plot`, and a relative `savefig` path.'],
    ['Export a time series', 'Sort dates `2026-03-01`, `2026-01-01`, `2026-02-01`; calculate a two-observation rolling mean for `[6,2,4]` and replace the first missing value with zero.', 'Sort rows before applying `rolling(2).mean()`.'],
  ],
};

const examTitles: Record<number, [string, string]> = {
  1: ['Unit 1 exam: NumPy and vectorized computing', 'Apply array construction, boolean masks, broadcasting, and descriptive summaries to measurement data.'],
  2: ['Unit 2 exam: numerical linear algebra', 'Use vector and matrix operations to solve and inspect numerical systems.'],
  3: ['Unit 3 exam: tabular analysis with pandas', 'Clean, select, group, and combine scientific tables.'],
  4: ['Unit 4 exam: scientific visualization', 'Build and export readable figures that communicate measurement data.'],
  5: ['Unit 5 exam: probability and statistics', 'Run repeatable simulations and interpret distributions, associations, and tests.'],
  6: ['Unit 6 exam: numerical methods', 'Interpolate, fit, optimize, and integrate numerical models.'],
  7: ['Unit 7 exam: reproducible scientific workflow', 'Persist data, analyze time series, and communicate a reproducible model and figure.'],
};

const sections = [unit1, unit2, unit3, unit4, unit5, unit6, unit7] as unknown as LanguageSeed['sections'];

export const englishTranslation: CurriculumTranslationSeed = {
  language: { name: 'Scientific Programming with Python' },
  sections: Object.fromEntries(sections.map(({ concept, lessons: seededLessons, exam }, sectionIndex) => {
    const unit = sectionIndex + 1;
    const [examTitle, examDescription] = examTitles[unit];
    return [concept.slug, {
      ...sectionCopy[concept.slug],
      lessons: Object.fromEntries(seededLessons.map((lesson, lessonIndex) => {
        const copy = lessons[lesson.title];
        const exerciseCopies = tasks[lesson.title] ?? [];
        const lessonNumber = lessonIndex + 1;
        const exercises = Object.fromEntries((lesson.content.exercises ?? []).map((exercise, exerciseIndex) => {
          const [title, prompt, hint] = exerciseCopies[exerciseIndex] ?? ['Scientific computing practice', 'Complete the requested analysis using the provided values and produce the expected result.', 'Use the method described in the lesson and check the result against the expected output.'];
          return [exercise.id, { title, prompt, hint }];
        }));
        const examples = Object.fromEntries((lesson.content.examples ?? []).map((example, exampleIndex) => {
          const [title, prompt] = exerciseCopies[exampleIndex] ?? ['Worked scientific example', 'Follow the example to apply the method and inspect its result.'];
          return [example.id, { title, explanation: prompt }];
        }));
        return [lesson.title, {
          title: copy.title,
          content: {
            context: copy.context,
            theory: copy.theory,
            comparison: copy.comparison,
            instructions: copy.instructions,
            examples,
            exercises,
          },
        }];
      })),
      ...(exam ? {
        exam: {
          title: examTitle,
          description: examDescription,
          theoryQuestions: Object.fromEntries(exam.theoryQuestions.map((question, index) => {
            const copy = examQuestions[unit][index];
            return [question.id, copy];
          })),
          practicalTasks: Object.fromEntries(exam.practicalTasks.map((task, index) => {
            const copy = practicalTasks[unit][index] ?? ['Scientific analysis', 'Complete the requested scientific analysis and display the specified result.', 'Apply the appropriate method from this unit and verify the output.'];
            return [task.id, { title: copy[0], prompt: copy[1], hint: copy[2] }];
          })),
        },
      } : {}),
    }];
  })),
};
