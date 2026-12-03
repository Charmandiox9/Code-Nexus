import type { CurriculumTranslationSeed } from '../types';
import { unit1 } from '../../sql/unit-1';
import { unit2 } from '../../sql/unit-2';
import { unit3 } from '../../sql/unit-3';
import { unit4 } from '../../sql/unit-4';
import { unit5 } from '../../sql/unit-5';
import { unit6 } from '../../sql/unit-6';
import { unit7 } from '../../sql/unit-7';
import type { LanguageSeed } from '../../types';

type LessonCopy = {
  title: string;
  context: string;
  theory: string;
  comparison: string;
  instructions: string;
  examples: Array<{ title: string; explanation: string }>;
  exercises: Array<{ title: string; prompt: string; hint: string }>;
};
type QuestionCopy = { prompt: string; options: string[]; explanation: string };
type PracticalCopy = { title: string; prompt: string; hint: string };

const sectionSeeds = [unit1, unit2, unit3, unit4, unit5, unit6, unit7] as unknown as LanguageSeed['sections'];

const sectionCopy = [
  { title: 'SQL query fundamentals', description: 'Read data, choose columns, and filter rows in a relational database.', examTitle: 'Query fundamentals exam', examDescription: 'Check your ability to select, filter, and order Pagila data, then write queries that combine projections, predicates, and aliases.' },
  { title: 'Ordering, pagination, text, and nulls', description: 'Sort results predictably, page through records, search text, and handle missing values.', examTitle: 'Ordering and text exam', examDescription: 'Apply deterministic sorting and pagination, pattern matching, null-safe expressions, regular expressions, and date boundaries.' },
  { title: 'Data transformation and expressions', description: 'Transform values with conditional logic, numeric and text functions, dates, arrays, and JSONB.', examTitle: 'Data transformation exam', examDescription: 'Demonstrate how to classify values, calculate numeric results, transform text and dates, and query arrays and JSONB.' },
  { title: 'Relationships and joins', description: 'Connect related tables while preserving or finding unmatched records.', examTitle: 'Relationships and joins exam', examDescription: 'Choose the right join type, follow foreign keys and bridge tables, find unmatched records, and form unique self-join pairs.' },
  { title: 'Aggregations and group analytics', description: 'Summarize records, filter groups, and calculate conditional and multidimensional aggregates.', examTitle: 'Aggregation and group analytics exam', examDescription: 'Calculate global and grouped summaries, distinguish row filters from group filters, and interpret conditional aggregates and subtotal levels.' },
  { title: 'Subqueries, CTEs, and set operations', description: 'Compose queries with nested statements, common table expressions, and set operations.', examTitle: 'Subqueries and CTEs exam', examDescription: 'Select scalar and correlated subqueries, use existence checks safely, compose CTEs, and combine compatible result sets.' },
  { title: 'Window analytics and SQL architecture', description: 'Rank rows, calculate running values, and understand database structures and query plans.', examTitle: 'Window analytics and SQL architecture exam', examDescription: 'Use window frames and ranking functions, calculate neighboring and running values, and explain core database structures and query plans.' },
];

const lessonCopies: LessonCopy[][] = [
  [
    {
      title: 'Anatomy of `SELECT`, `FROM`, and aliases (`AS`)',
      context: 'Build predictable result tables from Pagila by choosing only the columns an application or report needs.',
      theory: 'SQL is declarative: describe the result you want instead of how to scan the storage. `FROM` names the source table, while the `SELECT` list chooses columns or calculated expressions for the result. A simple `SELECT` can also run without `FROM` to evaluate constants or arithmetic. Use `AS alias` to give a result column a readable heading; this changes the query output, not the stored table schema. In CSV output, aliases become the header names. Add `ORDER BY` and `LIMIT` when you need a compact, repeatable sample.',
      comparison: '`SELECT *` can return unnecessary columns and make report contracts fragile when a schema changes. A comma separates selected expressions; without it, SQL may interpret the next word as an alias. Use a simple identifier such as `tarifa_doble` for an alias instead of an unquoted name containing spaces.',
      instructions: "Write a query without `FROM` that returns the text `'SQL'` under alias `lenguaje` and the number `15` under alias `version`.",
      examples: [
        { title: 'Literal expressions without a table and stable headers', explanation: 'Return constant values directly and use aliases to define the CSV column names.' },
        { title: 'Select aliased `film` columns in primary-key order', explanation: 'Project only the requested columns, assign a readable alias, and sort by the primary key.' },
      ],
      exercises: [
        { title: 'A direct query with aliases', prompt: "Write a query without `FROM` that returns the text `'SQL'` as `lenguaje` and the number `15` as `version`.", hint: 'Write string literals in single quotes and integers without quotes.' },
        { title: 'Show actors with Spanish output aliases', prompt: 'Read `actor` and show `first_name` as `nombre` and `last_name` as `apellido` for the first three actors ordered by `actor_id ASC`.', hint: 'Use `first_name AS nombre, last_name AS apellido` after `SELECT`.' },
        { title: 'Fix an overly broad projection and its headers', prompt: 'Replace the `film` query that returns every column. Show only `film_id`, `title AS titulo`, and `release_year AS anio`, ordered by `film_id ASC` with `LIMIT 4`.', hint: 'Replace `*` with `film_id, title AS titulo, release_year AS anio`.' },
        { title: 'Calculate a per-row expression', prompt: 'For the first three rows of `film` ordered by `film_id ASC`, show `film_id`, `title`, and `rental_rate * 2` as `tarifa_doble`.', hint: 'Add `rental_rate * 2 AS tarifa_doble` to the `SELECT` list.' },
      ],
    },
    {
      title: 'Remove duplicates with `DISTINCT`',
      context: 'Build unique filter options, such as the ratings or rental periods available in a movie catalog.',
      theory: 'A plain `SELECT` keeps every source row, even when the projected values repeat. Put `DISTINCT` immediately after `SELECT` to remove duplicate combinations from the entire projection. With one selected column, it returns that column’s unique values; with several columns, it removes rows only when every selected value matches. Add an `ORDER BY` on projected columns when the result must appear in a predictable order.',
      comparison: 'Including a primary key such as `film_id` makes each row unique and defeats deduplication. `DISTINCT` must follow `SELECT`; it cannot appear after the column list. PostgreSQL also requires `ORDER BY` expressions in a `SELECT DISTINCT` query to appear in the projection.',
      instructions: 'List the distinct values of `rental_duration` in `film`, ordered from lowest to highest.',
      examples: [
        { title: 'Unique ratings in `film`', explanation: 'Return each rating once and sort the available values.' },
        { title: 'Unique rental-duration and rating pairs', explanation: 'Deduplicate complete pairs rather than each column independently.' },
      ],
      exercises: [
        { title: 'Available rental periods', prompt: 'List each distinct `rental_duration` in `film`, ordered from lowest to highest.', hint: 'Place `DISTINCT` between `SELECT` and `rental_duration`.' },
        { title: 'The first release years in the catalog', prompt: 'Return the first five distinct `release_year` values from `film` in ascending order.', hint: 'Start with `SELECT DISTINCT release_year`.' },
        { title: 'Remove the column that prevents deduplication', prompt: 'The query returns 1,000 rows because it includes `film_id`. Return only distinct `rental_rate` values and sort them ascending.', hint: 'Remove `film_id` from both `SELECT` and `ORDER BY`.' },
        { title: 'Unique store and active combinations', prompt: 'Show every distinct combination of `store_id` and `active` in `customer`, ordered by `store_id ASC, active ASC`.', hint: 'Project `store_id, active` and order by both columns.' },
      ],
    },
    {
      title: 'Precise filtering with `WHERE` and comparison operators',
      context: 'Find a specific record or narrow a catalog to a required rating, price, or duration.',
      theory: 'Place `WHERE` after `FROM` and before `ORDER BY`. PostgreSQL evaluates its predicate for each candidate row and keeps rows for which the result is `TRUE`. Equality uses `=`, inequality uses `<>` (or `!=`), and numeric comparisons use `>`, `>=`, `<`, and `<=`. Put text values in single quotes; numeric literals do not need quotes. Text comparisons are case-sensitive by default.',
      comparison: '`length > 180` excludes a movie that is exactly 180 minutes, while `length >= 180` includes it. SQL equality uses one `=`, not the `==` operator from languages such as JavaScript or Python. A `WHERE` clause after `ORDER BY` is a syntax error.',
      instructions: 'Select `first_name` and `last_name` from `actor` for the row whose `actor_id` is `10`.',
      examples: [
        { title: 'Look up one row by its primary key', explanation: 'Use equality to find a specific actor record.' },
        { title: 'Filter movie duration with a numeric threshold', explanation: 'Keep only movies longer than the chosen threshold, then order a small sample.' },
      ],
      exercises: [
        { title: 'Look up one actor', prompt: 'Select `first_name` and `last_name` from `actor` where `actor_id = 10`.', hint: 'Complete the predicate with `actor_id = 10`.' },
        { title: 'Filter by a text rating', prompt: "Show `film_id`, `title`, and `rating` for the first four `film` rows rated `'G'`, ordered by `film_id ASC`.", hint: "Put the rating literal in single quotes: `rating = 'G'`." },
        { title: 'Use an inclusive `<=` boundary', prompt: 'The query filters with `rental_duration < 3`, which returns no rows. Include rental periods of three days or less for films with `film_id <= 10`, ordered by `film_id ASC`.', hint: 'Change `<` to `<=` in `rental_duration <= 3`.' },
        { title: 'Exclude a rating with `<>`', prompt: "List `film_id`, `title`, and `rating` for films with `film_id <= 6` whose rating is not `'PG'`, ordered by `film_id ASC`.", hint: "Use `rating <> 'PG'` (or `rating != 'PG'`)." },
      ],
    },
    {
      title: 'Boolean logic, parentheses, `IN`, and `BETWEEN`',
      context: 'Combine multiple constraints to select exactly the records that match a catalog or reporting rule.',
      theory: '`AND` requires both conditions to be true, `OR` accepts either condition, and `NOT` reverses a Boolean result. PostgreSQL evaluates `NOT` before `AND`, and `AND` before `OR`, so add parentheses whenever mixed logic should be explicit. `column IN (a, b)` is a compact list of equality alternatives. `BETWEEN low AND high` checks a closed interval and includes both endpoints.',
      comparison: 'Without parentheses, `A OR B AND C` means `A OR (B AND C)`, not `(A OR B) AND C`. `BETWEEN 3 AND 5` includes 4 as well as 3 and 5; `IN (3, 5)` matches only 3 or 5.',
      instructions: "Select `film_id` and `title` from `film` for movies rated `'G'` with `rental_rate = 0.99`, ordered by `film_id ASC` with `LIMIT 4`.",
      examples: [
        { title: 'Make `OR` and `AND` precedence explicit', explanation: 'Use parentheses to group alternatives before applying the shared price filter.' },
        { title: 'Expressive filters with `IN` and `BETWEEN`', explanation: 'Match a set of values and an inclusive range in the same query.' },
      ],
      exercises: [
        { title: 'Combine conditions with `AND`', prompt: "Select `film_id` and `title` from `film` where the rating is `'G'` and `rental_rate = 0.99`. Order by `film_id ASC` and limit the result to four rows.", hint: "Use `WHERE rating = 'G' AND rental_rate = 0.99`." },
        { title: 'Match a list with `IN`', prompt: 'Show `category_id` and `name` for the `Action`, `Comedy`, and `Drama` rows in `category`, ordered by `category_id ASC`.', hint: "Use `WHERE name IN ('Action', 'Comedy', 'Drama')`." },
        { title: 'Fix precedence between `OR` and `AND`', prompt: "Return films rated `'G'` or `'PG'` that cost exactly `4.99`, with `film_id <= 15`. Add parentheses so the price applies to both ratings.", hint: "Group the alternatives: `(rating = 'G' OR rating = 'PG') AND rental_rate = 4.99 AND film_id <= 15`." },
        { title: 'Use a closed range with `BETWEEN` and `NOT`', prompt: "Select `film_id`, `title`, `rating`, and `length` for films from 50 through 60 minutes inclusive, excluding rating `'NC-17'`. Order by `film_id ASC` and limit to four rows.", hint: "Use `length BETWEEN 50 AND 60 AND NOT (rating = 'NC-17')`." },
      ],
    },
  ],
  [
    {
      title: 'Deterministic sorting and pagination',
      context: 'Return catalog pages in a stable order so records do not jump between requests.',
      theory: 'Relational tables have no guaranteed physical order. Use `ORDER BY column [ASC | DESC]` to request a sequence; PostgreSQL uses `ASC` when no direction is stated. If sort values can repeat, add a second criterion such as the primary key to break ties deterministically. Use `LIMIT` to set the page size and `OFFSET` to skip earlier rows. For page P with size T, the offset is `(P - 1) * T`.',
      comparison: 'Sorting by a non-unique value alone leaves tied rows unordered. `LIMIT` chooses a number of rows; it does not identify which page to return without an `OFFSET`.',
      instructions: 'Show `actor_id` and `first_name` for the three actors with the highest IDs, ordered from highest to lowest.',
      examples: [
        { title: 'Sort by several columns and break ties with a primary key', explanation: 'The final `film_id` criterion makes rows with the same duration appear in a repeatable order.' },
        { title: 'Fetch a second page of three actors', explanation: 'Use a stable sort with `LIMIT` and skip the first three rows with `OFFSET`.' },
      ],
      exercises: [
        { title: 'The latest actor records', prompt: 'Show `actor_id` and `first_name` for the three actors with the highest `actor_id`, ordered descending.', hint: 'Use `ORDER BY actor_id DESC`.' },
        { title: 'Reverse alphabetical order across two columns', prompt: 'Select `actor_id`, `first_name`, and `last_name` from `actor`. Sort by `first_name DESC`, then `last_name DESC`, then `actor_id ASC`. Limit to three rows.', hint: 'Write `DESC` after the first two columns and use the ID to break ties.' },
        { title: 'Fix a nondeterministic duration tie', prompt: 'Ten movies share the maximum duration of 185 minutes. Add `film_id ASC` as a tie-breaker to the sort and return the first four rows.', hint: 'Use `ORDER BY length DESC, film_id ASC`.' },
        { title: 'Fetch page three of the category catalog', prompt: 'Sort `category` by `name ASC, category_id ASC`, with three rows per page. Return only page three with `category_id` and `name`.', hint: 'Page three skips `(3 - 1) * 3 = 6` rows.' },
      ],
    },
    {
      title: 'Pattern searches with `LIKE` and `ILIKE`',
      context: 'Find catalog entries by prefix, fixed character positions, or a substring without scanning results manually.',
      theory: '`LIKE` compares text with a pattern: `%` matches any sequence of characters and `_` matches exactly one character. PostgreSQL’s `ILIKE` performs the same pattern match without case sensitivity. Escape wildcard characters when they should be literal. A leading `%` often prevents a regular B-tree index from helping with the search.',
      comparison: "`LIKE 'AC%'` matches a case-sensitive prefix, while `ILIKE '%love%'` finds a substring regardless of letter case. `_` represents one character; it does not mean any number of characters.",
      instructions: "Select `film_id` and `title` from `film` for every movie whose title starts with `'AC'`, ordered by `film_id ASC`.",
      examples: [
        { title: 'Match a movie-title prefix with `LIKE` and `%`', explanation: 'A trailing wildcard allows any remaining characters after the requested prefix.' },
        { title: 'Match a fixed length with `_` and case-insensitive `ILIKE`', explanation: 'Use one underscore for each character position and ignore case with `ILIKE`.' },
      ],
      exercises: [
        { title: "Titles beginning with `'AC'`", prompt: "Select `film_id` and `title` from `film` for movies whose title starts with `'AC'`, ordered by `film_id ASC`.", hint: "Use `WHERE title LIKE 'AC%'`." },
        { title: 'Four-letter first names beginning with J', prompt: "Find `actor_id`, `first_name`, and `last_name` where `first_name` has exactly four letters and starts with `'J'`. Order by `actor_id ASC` and limit to five rows.", hint: "Use the pattern `'J___'`: J followed by three underscores." },
        { title: 'Make a name search case-insensitive', prompt: "The pattern `first_name LIKE 'penelope'` returns no rows because names are uppercase. Replace the operator so the search ignores letter case.", hint: 'Change `LIKE` to `ILIKE`.' },
        { title: 'Find a substring and filter by rating', prompt: "Find the first four films whose title contains `'love'`, regardless of case, and whose rating is `'PG'`. Return `film_id`, `title`, and `rating`, ordered by `film_id ASC`.", hint: "Use `WHERE title ILIKE '%love%' AND rating = 'PG'`." },
      ],
    },
    {
      title: 'Handle real nulls with `COALESCE`',
      context: 'Distinguish unfinished rentals and missing address details from ordinary stored values.',
      theory: '`NULL` means missing or unknown data, not a regular value. Test for it with `IS NULL` and `IS NOT NULL`; `= NULL` and `<> NULL` evaluate to unknown. `COALESCE(a, b, ...)` returns the first non-null argument and is useful for a display fallback. Outer joins also produce nulls for unmatched rows, so interpret the source of a null carefully.',
      comparison: "An empty string is a real string value, not `NULL`. `COALESCE('', 'fallback')` therefore returns the empty string. Use `IS NULL` for null checks rather than equality operators.",
      instructions: 'List `rental_id` and `inventory_id` for the first four rentals whose `return_date` is null, ordered by `rental_id ASC`.',
      examples: [
        { title: 'Find rentals that have not been returned', explanation: 'Use `IS NULL` to locate pending rentals.' },
        { title: 'Replace missing `address2` with a fallback using `COALESCE`', explanation: 'Choose the first available value without changing the stored address.' },
      ],
      exercises: [
        { title: 'Inventory still checked out', prompt: 'List `rental_id` and `inventory_id` for the first four rentals where `return_date` is null, ordered by `rental_id ASC`.', hint: 'Filter with `return_date IS NULL`.' },
        { title: 'Addresses with a present second line', prompt: 'Select `address_id`, `address`, and `postal_code` from `address` where `address2` is not null and `address_id <= 5`, ordered by `address_id ASC`.', hint: 'Use `address2 IS NOT NULL`.' },
        { title: 'Fix a failed comparison against `NULL`', prompt: 'Find the first four rentals with `rental_id > 15000` and no recorded return date. The current query uses `= NULL`; correct it and sort by `rental_id ASC`.', hint: 'Replace `return_date = NULL` with `return_date IS NULL`.' },
        { title: 'Choose an effective language ID with `COALESCE`', prompt: 'For the first four films, show `film_id`, `title`, and `original_language_id` when present, otherwise `language_id`, as `idioma_efectivo`. Sort by `film_id ASC`.', hint: 'Use `COALESCE(original_language_id, language_id) AS idioma_efectivo`.' },
      ],
    },
    {
      title: 'PostgreSQL regular expressions (`~`, `~*`, and text functions)',
      context: 'Validate text formats and extract or mask parts of catalog values with PostgreSQL’s regular-expression tools.',
      theory: 'PostgreSQL’s `~` operator performs a case-sensitive regular-expression match, while `~*` ignores case. Use `^` and `$` to anchor a pattern to the beginning or end of a value. `regexp_matches` extracts a matching group, and `regexp_replace` replaces matched text. PostgreSQL uses POSIX regular-expression rules, including `\\y` for word boundaries.',
      comparison: '`LIKE` supports only `%` and `_` wildcards; a regular expression supports groups, character classes, and repetition. Use `~*` for case-insensitive regex matching rather than `LIKE` when the pattern needs those features.',
      instructions: "Query `film` for `film_id` and `title` for the first five movies whose title starts with `'AL'` or `'AR'`, using `~` and ordering by `film_id ASC`.",
      examples: [
        { title: 'Filter titles starting with GOLD or FIRE using `~`', explanation: 'Use an anchored alternative pattern to match either prefix.' },
        { title: 'Capture a title suffix and mask vowels with regex functions', explanation: 'Extract a matching group with `regexp_matches` and replace characters with `regexp_replace`.' },
      ],
      exercises: [
        { title: 'Titles beginning with AL or AR', prompt: "Return the first five `film_id` and `title` values whose titles begin with `'AL'` or `'AR'`, using `~` and sorting by `film_id ASC`.", hint: "Place the pattern `'^A[LR]'` after `~`." },
        { title: 'Find postal codes outside the required format', prompt: "For addresses where `address_id <= 20`, find `postal_code` values that are not exactly five digits using `!~`. Show `address_id`, `district`, and `postal_code` in ID order.", hint: "Use `!~ '^[0-9]{5}$'`." },
        { title: 'Match a whole word with `\\y`', prompt: "Search titles case-insensitively for the complete word `'cat'`; exclude partial matches such as `CATCH` or `VACATION`. Use PostgreSQL word boundaries and order by `film_id ASC`.", hint: "Use the pattern `'\\ycat\\y'` with `~*`." },
        { title: 'Extract a word and clean a rating', prompt: 'For the first four films (`film_id <= 4`), select `film_id`, capture the final word of `title` with `regexp_matches(title, \' ([A-Z]+)$\') AS segunda_palabra`, and remove hyphens from `rating` with `regexp_replace` as `rating_limpio`.', hint: 'Use `regexp_matches` with ` ([A-Z]+)$` and `regexp_replace(rating::text, \'-\', \'\', \'g\')`.' },
      ],
    },
  ],
];

const questionCopies: QuestionCopy[][] = [
  [
    { prompt: "In `SELECT title AS titulo, rental_rate * 2 AS doble FROM film;`, what does `AS titulo` change?", options: ['It permanently renames the `title` column in `film`.', 'It names the column `titulo` only in this query result.', 'It duplicates every title in the stored table.', 'It filters out invalid titles.'], explanation: 'An alias names a result column; it does not change the stored schema.' },
    { prompt: 'What does `SELECT DISTINCT film_id, rating FROM film;` return?', options: ['Only five rows, one for each rating.', 'An error because `film_id` is an integer.', 'Every film row, because each `film_id` makes the pair unique.', 'The query automatically removes `film_id`.'], explanation: '`DISTINCT` compares the full set of projected columns. A unique primary key makes each pair unique.' },
    { prompt: 'Which condition includes movies that are exactly 180 minutes long as well as longer movies?', options: ['`WHERE length >= 180`', '`WHERE length > 180`', '`WHERE length <> 180`', '`WHERE length < 180`'], explanation: '`>=` includes the boundary value 180; `>` would exclude it.' },
    { prompt: "How does PostgreSQL evaluate `rating = 'G' OR rating = 'PG' AND rental_rate = 0.99` without parentheses?", options: ["`(rating = 'G' OR rating = 'PG') AND rental_rate = 0.99`", 'Strictly from left to right.', 'As a syntax ambiguity error.', "`rating = 'G' OR (rating = 'PG' AND rental_rate = 0.99)`"], explanation: '`AND` has higher precedence than `OR`, so it groups with the condition to its right.' },
    { prompt: 'How do `rental_duration IN (3, 5)` and `rental_duration BETWEEN 3 AND 5` differ?', options: ['They are exactly equivalent.', '`IN (3, 5)` excludes the endpoints, while `BETWEEN` includes them.', '`BETWEEN 3 AND 5` also accepts 4, while `IN (3, 5)` accepts only 3 and 5.', '`BETWEEN` works only with dates.'], explanation: '`BETWEEN` checks a closed interval from 3 to 5, including the intermediate value 4.' },
  ],
  [
    { prompt: 'In `SELECT film_id, title FROM film ORDER BY rental_rate DESC, film_id ASC LIMIT 10;`, when does `film_id ASC` apply?', options: ['Only between movies with the same `rental_rate`.', 'Always before `rental_rate DESC`.', 'Only when `LIMIT` is greater than 100.', 'Never, because `rental_rate` comes first.'], explanation: 'Sort criteria are hierarchical: later criteria break ties in earlier criteria.' },
    { prompt: 'If each page contains 10 movies, which clause returns exactly page four?', options: ['`LIMIT 4 OFFSET 10`', '`LIMIT 10 OFFSET 40`', '`LIMIT 10 OFFSET 30`', '`LIMIT 30 OFFSET 10`'], explanation: 'Pages one through three contain 30 earlier rows, so page four uses `OFFSET 30` and `LIMIT 10`.' },
    { prompt: "How does `title ILIKE '_A%'` differ from `title LIKE '_A%'` in PostgreSQL?", options: ["`ILIKE` accepts lowercase `'a'` or uppercase `'A'` in the second position; `LIKE` requires uppercase `A`.", '`ILIKE` reverses the meaning of `_` and `%`.', '`LIKE` ignores case by default.', '`ILIKE` works only with patterns that do not contain `%`.'], explanation: '`ILIKE` is PostgreSQL’s case-insensitive form of `LIKE`; `_` still matches one character and `%` matches zero or more.' },
    { prompt: 'What does `WHERE return_date <> NULL` return from `rental`?', options: ['Every row with a return date.', 'Every row without a return date.', 'A division-by-zero error.', 'No rows, because comparison with `NULL` evaluates to `UNKNOWN`.'], explanation: 'Relational comparisons with `NULL` evaluate to `UNKNOWN`; use `IS NULL` or `IS NOT NULL`.' },
    { prompt: "What is the result of `COALESCE(NULL, '', 'Alternative')`?", options: ['`NULL`', "`''` (the empty string), because an empty string is not `NULL`.", "`'Alternative'`, because PostgreSQL treats `''` as `NULL`.", 'A type error.'], explanation: '`COALESCE` returns the first non-null argument; an empty string is a valid non-null value in PostgreSQL.' },
    { prompt: "Which PostgreSQL pattern and operator find `title` values containing the whole word `'cat'` without case sensitivity, excluding `CATCH` and `VACATION`?", options: ["`title ~ 'cat'`", "`title LIKE '%cat%'`", "`title !~* '\\bcat\\b'`", "`title ~* '\\ycat\\y'`"], explanation: '`~*` performs a case-insensitive regex match. PostgreSQL’s POSIX `\\y` marks a word boundary; `\\b` is a backspace character.' },
  ],
  [
    { prompt: "In `CASE WHEN x >= 10 THEN 'A' WHEN x >= 50 THEN 'B' ELSE 'C' END`, what is returned when `x = 80`?", options: ["`'B'`", "`'A'`, because `CASE` returns the first matching branch.", "`'C'`", 'An error because the conditions overlap.'], explanation: '`CASE` checks branches from top to bottom. Since `80 >= 10`, it returns A without checking the next branch.' },
    { prompt: 'What value does `SELECT 86 / 60 AS horas;` return in PostgreSQL?', options: ['`1.433333`', '`1.43`', '`2`', '`1`, because dividing two integers truncates the fractional part.'], explanation: 'When both operands are integers, `/` performs integer division. Cast an operand to `numeric` to retain decimals.' },
    { prompt: "In Pagila, `language.name` is `character(20)`. What does `SELECT LENGTH(name) FROM language WHERE language_id = 1;` return for `'English'`?", options: ['`20`, because fixed-width text is padded with spaces; `TRIM(name)` is needed to get 7.', '`7`', '`0`', '`NULL`'], explanation: '`character(N)` pads values with spaces to length N, so use `LENGTH(TRIM(name))` to get 7.' },
    { prompt: 'What is the practical difference between `address || address2` and `CONCAT(address, address2)` when `address2` is `NULL`?', options: ['There is no difference.', '`CONCAT` turns the entire row into `NULL`.', '`address || address2` returns `NULL`, while `CONCAT` ignores null arguments and keeps `address`.', '`||` works only with numbers.'], explanation: 'The `||` operator propagates `NULL`, while `CONCAT()` treats a null argument as an empty string.' },
    { prompt: "Why filter a full month with `payment_date >= '2022-05-01' AND payment_date < '2022-06-01'` instead of `BETWEEN '2022-05-01' AND '2022-05-31'`?", options: ['`BETWEEN` does not work with `timestamptz`.', "`'2022-05-31'` means midnight, excluding later payments on May 31.", '`<` is slower than `BETWEEN`.', '`BETWEEN` excludes May 1.'], explanation: 'A date literal becomes midnight. The half-open upper bound at June 1 includes all of May 31.' },
    { prompt: "Which combination checks whether `special_features` contains `'Trailers'` and extracts a `JSONB` value as unquoted text?", options: ["`'Trailers' = ANY(special_features)` and `->>`.", "`special_features = 'Trailers'` and `->`.", "`'Trailers' IN (special_features)` and `@>`.", '`unnest(special_features) = NULL` and `||`.'], explanation: 'Use `value = ANY(array)` to test membership and `->>` to extract a JSON value as plain text.' },
  ],
  [
    { prompt: 'What is the key difference between `INNER JOIN` and `LEFT JOIN`?', options: ['`LEFT JOIN` keeps every row from its left input, including unmatched rows with nulls on the right.', '`INNER JOIN` always returns more rows.', '`LEFT JOIN` removes null values before matching.', 'They are interchangeable.'], explanation: 'A left join preserves every left-side row; unmatched right-side columns are filled with `NULL`.' },
    { prompt: 'Where should a right-table condition go when unmatched left rows must remain?', options: ['In `WHERE`, because it runs before the join.', 'In the left table definition.', 'In the join `ON` condition, so unmatched left rows are still preserved.', 'In `ORDER BY`.'], explanation: 'A right-side condition in `WHERE` rejects null-extended rows; put match constraints in `ON` to preserve them.' },
    { prompt: 'How can a query find rows with no matching record after a `LEFT JOIN`?', options: ['Filter the right-side primary key with `IS NULL`.', 'Use `= NULL` on the left key.', 'Change the join to `CROSS JOIN`.', 'Use `COUNT(*) = NULL`.'], explanation: 'A missing match produces nulls for right-side columns, so test a non-nullable right key with `IS NULL`.' },
    { prompt: 'Which table connects films and actors in Pagila?', options: ['`film_actor` is the bridge table between `film` and `actor`.', '`rental` connects them directly.', '`language` connects them.', '`address` is the bridge.'], explanation: '`film_actor` stores both foreign keys and represents the many-to-many relationship.' },
    { prompt: 'Why qualify a shared column such as `film_id` after joining tables?', options: ['To identify which table the column comes from and avoid ambiguous references.', 'To make the column a primary key.', 'To turn an outer join into an inner join.', 'PostgreSQL requires every column to have an alias.'], explanation: 'When multiple joined tables have a column with the same name, table qualification resolves ambiguity.' },
    { prompt: 'How do you avoid duplicate reversed pairs in a self join?', options: ['Use a strict ordering such as `a1.id < a2.id`.', 'Use `a1.id = a2.id`.', 'Remove the join condition.', 'Sort only by a name.'], explanation: 'The strict inequality excludes matching a row to itself and keeps only one direction of each pair.' },
  ],
  [
    { prompt: 'Which aggregate counts rows whose `return_date` is null?', options: ['`COUNT(*)` counts all rows; `COUNT(return_date)` omits nulls.', '`COUNT(return_date)` counts only null values.', '`COUNT(DISTINCT return_date)` counts every row.', 'All three return the same count.'], explanation: 'The star counts rows regardless of nulls; a column argument counts only non-null values.' },
    { prompt: 'What is the logical role of `HAVING`?', options: ['Filter groups after aggregation.', 'Filter source rows before `GROUP BY`.', 'Sort aggregate results.', 'Rename grouped columns.'], explanation: '`HAVING` applies a condition to aggregate groups after grouping.' },
    { prompt: 'Why can a `SELECT` alias generally not be used in `HAVING`?', options: ['`HAVING` is evaluated before the output alias is created.', 'Aliases are valid only in table names.', '`HAVING` accepts no expressions.', 'PostgreSQL expands the alias into a subquery.'], explanation: 'The `SELECT` list is evaluated after `HAVING`; write the aggregate expression in the condition.' },
    { prompt: 'What is the problem with `COUNT(CASE WHEN condition THEN 1 ELSE 0 END)`?', options: ['`COUNT` counts both 1 and 0 because neither is null.', '`COUNT` ignores both values.', '`CASE` cannot be used with aggregates.', 'It counts only false conditions.'], explanation: 'Use `COUNT(*) FILTER (WHERE condition)` or `SUM(CASE WHEN condition THEN 1 ELSE 0 END)`.' },
    { prompt: 'What does `GROUPING(column) = 1` indicate in a `ROLLUP` result?', options: ['The column was omitted for a subtotal row.', 'The stored value is definitely null.', 'The query has no `GROUP BY`.', 'The column is a primary key.'], explanation: '`GROUPING` distinguishes a subtotal placeholder null from a null value present in the source data.' },
    { prompt: 'Which grouping construct generates every combination of the listed dimensions?', options: ['`CUBE`.', '`ROLLUP` only.', '`WHERE`.', '`UNION ALL`.'], explanation: '`CUBE` generates groupings for all combinations of its dimensions.' },
  ],
  [
    { prompt: 'How many columns and rows may a scalar subquery return?', options: ['At most one column and one row.', 'Any number of columns and rows.', 'Exactly two columns.', 'One column and at least two rows.'], explanation: 'A scalar subquery used as a value must return a single column and no more than one row.' },
    { prompt: 'When is `EXISTS` true?', options: ['When its subquery returns at least one row.', 'Only when the subquery returns one null.', 'When the subquery returns no rows.', 'Only when the outer query has an aggregate.'], explanation: '`EXISTS` tests whether the subquery produces any row.' },
    { prompt: 'Why can `NOT IN` behave unexpectedly when its subquery contains `NULL`?', options: ['The comparison may become unknown; `NOT EXISTS` avoids this null trap.', '`NOT IN` always includes null rows.', 'It changes the column type.', 'It turns the query into a recursive CTE.'], explanation: 'A null in the set can make a non-match evaluate to unknown, so a correlated `NOT EXISTS` is often safer.' },
    { prompt: 'What is true about a CTE declared with `WITH`?', options: ['It is available to the statement that follows it.', 'It permanently creates a table.', 'It can be referenced by every future database session.', 'It automatically indexes its output.'], explanation: 'A common table expression names an intermediate result for one statement.' },
    { prompt: 'What does `UNION` do compared with `UNION ALL`?', options: ['`UNION` removes duplicate rows; `UNION ALL` preserves them.', '`UNION ALL` removes duplicates.', 'Both always preserve duplicates.', 'Both require identical table names.'], explanation: '`UNION` performs duplicate elimination, while `UNION ALL` concatenates results as-is.' },
    { prompt: 'What two parts does a recursive CTE need?', options: ['An anchor query and a recursive term with a stopping condition.', 'Two `ORDER BY` clauses.', 'A table and an index.', 'A `DELETE` and a `COMMIT`.'], explanation: 'The anchor starts the result; the recursive term expands it and must stop at a defined boundary.' },
  ],
  [
    { prompt: 'How does a window average differ from a grouped average?', options: ['The window calculation keeps each source row; `GROUP BY` collapses rows into groups.', 'Both always return one row.', 'A window average ignores `PARTITION BY`.', '`GROUP BY` preserves every detail row.'], explanation: 'Window functions add a calculation to each row without changing the result granularity.' },
    { prompt: 'Which ranking function leaves gaps after ties?', options: ['`RANK()` leaves gaps; `DENSE_RANK()` does not.', '`ROW_NUMBER()` leaves no unique sequence.', '`DENSE_RANK()` leaves gaps, but `RANK()` does not.', 'All ranking functions behave identically.'], explanation: 'Tied rows share a rank; `RANK` skips subsequent numbers, while `DENSE_RANK` uses consecutive ranks.' },
    { prompt: 'What does `LAG(value)` return on the first row of a partition by default?', options: ['`NULL`, because there is no preceding row.', 'The last row in the partition.', 'Zero.', 'An error.'], explanation: '`LAG` returns null when the requested preceding row does not exist unless a default is provided.' },
    { prompt: 'Why include a unique tie-breaker in a window `ORDER BY`?', options: ['To make row numbering and rank ordering deterministic.', 'To remove all duplicate source rows.', 'To make the query recursive.', 'To enable `COUNT(*)`.'], explanation: 'A unique tie-breaker fixes a predictable order among rows with equal sort values.' },
    { prompt: 'What does a foreign key enforce?', options: ['Referential integrity between related tables.', 'A particular sort order.', 'Automatic deduplication of every query.', 'Read-only access to a table.'], explanation: 'A foreign key requires a referenced value to exist in the parent key.' },
    { prompt: 'What does a materialized view store?', options: ['The query result, which must be refreshed to reflect changes.', 'Only the view definition, like a standard view.', 'A copy of every database index.', 'No data and no query.'], explanation: 'A materialized view persists calculated rows and is updated by a refresh operation.' },
    { prompt: 'What does a sequential scan do?', options: ['Reads table rows sequentially rather than locating them through an index.', 'Uses only a B-tree index.', 'Updates every row.', 'Displays the SQL source.'], explanation: 'A sequential scan walks the table; an index scan uses an index to locate matching rows.' },
    { prompt: 'Which ACID property means a transaction is all-or-nothing?', options: ['Atomicity.', 'Isolation.', 'Consistency.', 'Durability.'], explanation: 'Atomicity ensures a transaction commits all its changes or rolls them all back.' },
  ],
];

const practicalCopies: PracticalCopy[][] = [
  [
    { title: 'Short films with contract aliases', prompt: "Query `film` for `film_id`, `title AS titulo`, and `rental_rate AS tarifa` where `rating` is in `('G', 'PG')` and `length <= 60`. Order by `film_id ASC` and limit to four rows.", hint: "Project the requested columns and filter with `rating IN ('G', 'PG') AND length <= 60`." },
    { title: 'Unique combinations of premium rates', prompt: "Return distinct `rating` and `rental_duration` pairs from `film` where `rental_rate = 4.99` and `rating <> 'R'`. Order by both columns and limit to five rows.", hint: 'Use `SELECT DISTINCT rating, rental_duration` with both `WHERE` conditions.' },
  ],
  [
    { title: 'Paginated search for GOLD titles', prompt: "Find films whose title contains `'gold'` regardless of case. Sort by `rental_rate DESC, film_id ASC`, skip one row, and return the next three with `film_id`, `title`, and `rental_rate`.", hint: "Use `title ILIKE '%gold%'`, then `ORDER BY rental_rate DESC, film_id ASC LIMIT 3 OFFSET 1`." },
    { title: 'Readable report of unreturned rentals', prompt: "For the first four rows with `return_date IS NULL`, show `rental_id`, `customer_id`, and `fecha_devolucion` as `COALESCE((return_date AT TIME ZONE 'UTC')::date::text, 'Pending')`. Sort by `rental_id ASC`.", hint: "Use `'Pending'` as the fallback in `COALESCE` and filter with `return_date IS NULL`." },
    { title: 'Find repeated letters and mask vowels in actor names', prompt: "Find the first four actors whose `first_name` contains two consecutive identical letters with `first_name ~ '(.)\\1'`. Show `actor_id`, `first_name`, and `regexp_replace(last_name, '[AEIOU]', '_', 'g') AS apellido_patron`, ordered by ID.", hint: "Use `regexp_replace` in the projection and the `'(.)\\1'` pattern after `first_name ~`." },
  ],
  [
    { title: 'Calculated movie pricing card', prompt: "For the first four films ordered by `film_id ASC`, show `film_id`, `UPPER(title) AS titulo`, `ROUND(rental_rate / rental_duration::numeric, 2) AS tarifa_diaria`, and `gama` as `'Alta'` when `rental_rate >= 4.99` or `'Regular'` otherwise.", hint: "Use `ROUND(rental_rate / rental_duration::numeric, 2)` and `CASE WHEN rental_rate >= 4.99 THEN 'Alta' ELSE 'Regular' END`." },
    { title: 'Elapsed days and start month for returned rentals', prompt: "For returned rentals with IDs 1 through 4, show `rental_id`, the UTC month start as `mes_inicio`, and elapsed whole days as `dias`, ordered by `rental_id ASC`.", hint: "Use `DATE_TRUNC('month', rental_date AT TIME ZONE 'UTC')::date` and `EXTRACT(DAY FROM (return_date - rental_date))::int`." },
    { title: 'Array containment and an extracted `JSONB` field', prompt: "For films with `film_id <= 25` whose `special_features` contains both `'Trailers'` and `'Commentaries'`, show `film_id`, a `JSONB` object named `ficha`, and its `titulo` extracted as plain text. Sort by ID.", hint: "Build the object with `jsonb_build_object` and extract with `->>`; filter using `@> ARRAY['Trailers', 'Commentaries']`." },
  ],
  [
    { title: 'Categories for Pagila’s first rental', prompt: 'For rental `r.rental_id = 1`, show the rental ID, `f.title`, and `c.name AS categoria`, joining from `rental` through `category`, ordered by category ID.', hint: 'Join `film_category` on film ID and `category` on category ID.' },
    { title: 'Language of films with no inventory', prompt: 'List the film ID, title, and trimmed language name for the first four films with no copies in `inventory`, ordered by film ID.', hint: 'Left join `inventory` and filter with `i.inventory_id IS NULL`.' },
  ],
  [
    { title: 'Ratings with many medium- or high-rate movies', prompt: 'For films with `rental_rate >= 2.99`, group by rating and keep groups with at least 130 movies. Show rating, total movies, and the count of long movies (`length >= 150`), ordered by rating.', hint: 'Use `COUNT(*) FILTER (WHERE length >= 150)`, filter the rate in `WHERE`, and apply `HAVING COUNT(*) >= 130`.' },
    { title: 'Customers with the highest lifetime spending', prompt: 'Group `payment` by customer and show customer ID, payment count, and total spending for customers whose total is at least 190; sort by spending descending and customer ID ascending.', hint: 'Group by `customer_id` and filter with `HAVING SUM(amount) >= 190`.' },
    { title: 'Customer summary by store and status with `GROUPING SETS`', prompt: 'Query `customer` using `GROUPING SETS ((store_id), (active), ())`; show store, active status, customer count, and grouping flags, ordered by the flags and dimensions.', hint: 'Use `GROUPING(store_id)`, `GROUPING(active)`, and the specified grouping sets.' },
  ],
  [
    { title: 'Films without inventory above their rating average', prompt: 'Create a `promedio_rating` CTE with each rating’s average film length. Join it to films and return the first five films longer than their rating average that have no inventory, ordered by film ID.', hint: 'Use `NOT EXISTS (SELECT 1 FROM inventory i WHERE i.film_id = f.film_id)`.' },
    { title: 'Union of featured customers without duplicates', prompt: 'Use `UNION` to get customer IDs with at least 40 rentals or total payments of at least 190. Sort by ID and limit to six rows.', hint: 'Use `UNION` without `ALL` to remove customers present in both sets.' },
    { title: 'Gap-free daily count for July 2022 with `WITH RECURSIVE`', prompt: 'Recursively generate dates from July 24 through July 28, 2022. Left join rentals by their UTC rental date, show each date and its rental count, and order by date.', hint: 'Advance with `fecha + 1`, stop before July 28 in the recursive term, and count `r.rental_id`.' },
  ],
  [
    { title: 'Top two longest movies rated G and R', prompt: 'Rank films rated G or R by length descending and film ID ascending in a `top_pelis` CTE; return the first two per rating with their IDs, titles, and lengths.', hint: 'Use `ROW_NUMBER() OVER (PARTITION BY rating ORDER BY length DESC, film_id ASC)` and filter `puesto <= 2` outside the CTE.' },
    { title: 'Monthly change and running total for the first four months of 2022', prompt: 'Group payments into UTC months 1–4 in a `mensual` CTE, then show each month’s revenue, change from the prior month with `LAG`, and running total.', hint: 'Use `LAG(ingresos) OVER (ORDER BY mes ASC)` and a `ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW` frame.' },
    { title: 'Revenue tertiles and longest movie by rating with `NTILE` and `LAST_VALUE`', prompt: 'For G and PG films with IDs up to 30, show a tertile by rating and the longest title in that rating using a full-frame `LAST_VALUE` window.', hint: 'Use `NTILE(3)` partitioned by rating and the full `ROWS` frame in `LAST_VALUE`.' },
  ],
];

const nestedCopies: Array<Array<Pick<LessonCopy, 'examples' | 'exercises'>>> = [
  [],
  [],
  [
    {
      examples: [
        { title: 'Classify movies into three duration bands', explanation: 'Use ordered `CASE` branches to place each movie into the first matching duration range.' },
        { title: 'Handle null rental return dates safely with `CASE`', explanation: 'Return a clear status for rentals whose return date is still missing.' },
      ],
      exercises: [
        { title: 'Binary duration label', prompt: "Select `film_id`, `title`, and `categoria_duracion`, returning `'Corta'` when `length < 60` and `'Estandar'` otherwise, for the first four films ordered by `film_id ASC`.", hint: 'Use `length < 60` in the `WHEN` condition.' },
        { title: 'Three-level rental-rate scale', prompt: "Classify the first five films by `film_id ASC`; show `film_id`, `rental_rate`, and `nivel_tarifa`: `'Economica'` at `<= 0.99`, `'Media'` at `<= 2.99`, and `'Premium'` otherwise.", hint: "Add `WHEN rental_rate <= 2.99 THEN 'Media'` as the second branch." },
        { title: 'Fix overlapping condition order', prompt: "The query labels films with `length >= 120` as `'Larga'`, those with `length >= 60` as `'Media'`, and the rest as `'Corta'`. The current order labels a 130-minute film as `'Media'`. Reorder the branches.", hint: "Check `WHEN length >= 120 THEN 'Larga'` before `WHEN length >= 60 THEN 'Media'`." },
        { title: 'Replacement-cost risk matrix', prompt: "Show `film_id`, `rating`, `replacement_cost`, and a `riesgo` column using `CASE`: `'Alto'` when cost is at least 25, `'Medio'` when at least 15, and `'Bajo'` otherwise. Sort by ID and limit to five rows.", hint: "Use the two thresholds in descending order, followed by `ELSE 'Bajo'`." },
      ],
    },
    {
      examples: [
        { title: 'Exact daily rate with `::numeric` and `ROUND(..., 2)`', explanation: 'Cast before division to preserve fractional values, then round to two decimal places.' },
        { title: 'Compare `CEIL` and `FLOOR` for replacement costs', explanation: 'The functions round the same numeric value in opposite directions.' },
      ],
      exercises: [
        { title: 'Round, ceiling, and floor duration in hours', prompt: 'For the first three films (`film_id <= 3`), convert `length` to hours and show `film_id`, `length`, `ROUND(...) AS redondeado`, `CEIL(...) AS techo`, and `FLOOR(...) AS piso`, ordered by ID.', hint: 'Fill the expressions in order with `ROUND`, `CEIL`, and `FLOOR`.' },
        { title: 'Daily rate per movie', prompt: 'Show `film_id`, `rental_rate`, `rental_duration`, and `tarifa_diaria` calculated with `ROUND(rental_rate / rental_duration::numeric, 2)` for the first four films ordered by ID.', hint: 'Use `ROUND(rental_rate / rental_duration::numeric, 2)`.' },
        { title: 'Fix integer-division truncation', prompt: 'The query returns `1.00`, `0.00`, `0.00`, and `1.00` hours because `length / 60` is integer division before rounding. Fix the calculation to get actual hours to two decimals.', hint: 'Cast `length` to `numeric` before dividing by 60.' },
        { title: 'Margin and break-even point with `FLOOR`', prompt: 'For the first four films ordered by ID, show `film_id`, `replacement_cost - rental_rate AS margen`, and `FLOOR(replacement_cost / rental_rate) AS alquileres_reposicion`.', hint: 'Both columns are numeric, so subtract and divide directly inside `FLOOR(...)`.' },
      ],
    },
    {
      examples: [
        { title: 'Concatenate actor surnames and measure their length', explanation: 'Combine text columns and calculate the character count of the result.' },
        { title: 'Trim `character(20)` values and extract codes with `SUBSTRING`', explanation: 'Remove padded spaces before measuring a fixed-width value, then extract a short code.' },
      ],
      exercises: [
        { title: 'Normalize email addresses', prompt: 'Select `customer_id` and `email` converted to lowercase as `correo` for the first three customers ordered by ID.', hint: 'Use `LOWER(email) AS correo`.' },
        { title: 'Build a full name with `CONCAT` and `LENGTH`', prompt: "For the first four actors ordered by ID, show `actor_id`, `CONCAT(first_name, ' ', last_name) AS nombre_completo`, and the character length of that full name as `largo`.", hint: "Calculate `LENGTH(CONCAT(first_name, ' ', last_name))`." },
        { title: 'Remove padding spaces from `character(20)`', prompt: 'Every `language.name` appears to have length 20 because it is `character(20)`. Apply `TRIM(name)` to both `idioma` and its `LENGTH(...)` for all six rows ordered by `language_id`.', hint: 'Replace `name` with `TRIM(name)` in both expressions.' },
        { title: 'Generate category codes with `SUBSTRING`', prompt: 'For the first five categories ordered by ID, create `codigo` by joining the first three uppercase letters of `name`, a hyphen, and `category_id` (for example, `ACT-1`).', hint: "Use `UPPER(SUBSTRING(name, 1, 3)) || '-' || category_id`." },
      ],
    },
    {
      examples: [
        { title: 'Extract the UTC year and month from `payment`', explanation: 'Convert the timestamp to UTC before extracting calendar fields.' },
        { title: 'Truncate a rental date to the month and calculate elapsed days', explanation: 'Use `DATE_TRUNC` for a month boundary and subtract timestamps to measure elapsed time.' },
      ],
      exercises: [
        { title: 'Year and month for the first rentals', prompt: 'For rentals with `rental_id <= 3`, show `rental_id`, the UTC year as `anio`, and month as `mes`, both cast to integers, ordered by ID.', hint: 'Use `EXTRACT(YEAR ...)` and `EXTRACT(MONTH ...)`.' },
        { title: 'Payment month start with `DATE_TRUNC`', prompt: "For payments with IDs from 16050 through 16053, show `payment_id` and the UTC month start using `DATE_TRUNC('month', payment_date AT TIME ZONE 'UTC')::date AS mes_inicio`, ordered by ID.", hint: "The first argument to `DATE_TRUNC` is `'month'`." },
        { title: 'Full days between rental and return timestamps', prompt: 'For returned rentals with `rental_id <= 5`, show complete elapsed days as `EXTRACT(DAY FROM (return_date - rental_date))::int AS dias`, ordered by ID.', hint: 'Subtract `rental_date` from `return_date`.' },
        { title: 'Use a half-open filter for a full month', prompt: 'For the first four payments made in February 2022 UTC, show `payment_id`, `amount`, and the UTC month as `mes`. Use an inclusive February 1 lower bound and an exclusive March 1 upper bound.', hint: "Use `< TIMESTAMPTZ '2022-03-01 00:00:00+00'` as the exclusive upper boundary." },
      ],
    },
    {
      examples: [
        { title: 'Filter `special_features` with `= ANY`, `@>`, and `cardinality`', explanation: 'Test array membership and containment, then report the number of array elements.' },
        { title: 'Build a `JSONB` object and extract a text field with `->>`', explanation: 'Create a JSON object from a row and extract one value as plain text.' },
      ],
      exercises: [
        { title: 'Membership in `special_features` with `= ANY`', prompt: "For films with `film_id <= 15`, select `film_id`, `title`, and `cardinality(special_features) AS extras` when the array contains `'Commentaries'`; sort by ID.", hint: "Put `'Commentaries'` on the left side of `= ANY(special_features)`." },
        { title: 'Contain multiple array values with `@>`', prompt: "List `film_id`, `title`, and `special_features` for films with `film_id <= 20` whose array contains both `'Trailers'` and `'Behind the Scenes'`, ordered by ID.", hint: "Use `ARRAY['Trailers', 'Behind the Scenes']` with `@>`." },
        { title: 'Expand array features with `unnest` and count them', prompt: 'Expand each `special_features` array into rows with `CROSS JOIN LATERAL unnest(special_features) AS extra`; count films per feature as `peliculas` and order by count descending, then feature.', hint: 'Replace the blank with `unnest(special_features)`.' },
        { title: 'Aggregate titles into arrays and summarize with `JSONB`', prompt: "For films with `film_id <= 10`, group by `rating`. Show `rating`, `array_agg(title ORDER BY film_id ASC) AS titulos`, and a `jsonb_build_object` with the rating and film count as `resumen`.", hint: "Use `array_agg(title ORDER BY film_id ASC)` and `jsonb_build_object('rating', rating::text, 'peliculas', COUNT(*))`." },
      ],
    },
  ],
  [
    {
      examples: [
        { title: 'Join `film` to `language` and trim fixed-width names', explanation: 'Connect each film to its language and remove padding from the fixed-width name.' },
        { title: 'Find Japanese cities by joining `city` and `country`', explanation: 'Follow the country key to filter the cities by country name.' },
      ],
      exercises: [
        { title: 'Language for selected films', prompt: 'Join `film` (`f`) to `language` (`l`) and show `f.film_id`, `f.title`, and `TRIM(l.name) AS idioma` for films with IDs 3 through 6, ordered by ID.', hint: 'Join on `f.language_id = l.language_id`.' },
        { title: 'Cities in Canada', prompt: "Join `city` (`ci`) and `country` (`co`) to list `city_id`, city name, and country for every city in `'Canada'`, ordered by `city_id ASC`.", hint: 'Use `INNER JOIN country co ON ci.country_id = co.country_id`.' },
        { title: 'Fix ambiguous column references', prompt: 'Qualify the `city_id` column in the join between `address` (`a`) and `city` (`ci`), and qualify `city` in the projection. Return the first four addresses ordered by `a.address_id ASC`.', hint: 'Use `a.address_id, a.address, ci.city` and `ON a.city_id = ci.city_id`.' },
        { title: 'Show high payments with the customer name', prompt: 'Join `payment` (`p`) to `customer` (`c`) on `customer_id`; show `payment_id`, the customer first and last names, and `amount` for the first four payments of at least 11, ordered by payment ID.', hint: 'Use `INNER JOIN customer c ON p.customer_id = c.customer_id`.' },
      ],
    },
    {
      examples: [
        { title: 'Find films without inventory using an anti-join', explanation: 'A left join followed by a null check locates films with no matching inventory row.' },
        { title: 'Left join using nullable `original_language_id`', explanation: 'A left join keeps films even when their optional original-language key is null.' },
      ],
      exercises: [
        { title: 'Keep films with and without inventory', prompt: 'Left join `film` (`f`) to `inventory` (`i`) for `film_id IN (13, 14)`. Show the film ID, title, and inventory ID; order by film ID then inventory ID and limit to six rows.', hint: 'Use `LEFT JOIN`.' },
        { title: 'The first five films with no stock', prompt: 'List the first five films that have no matching inventory copy, showing `film_id` and `title`, ordered by `film_id ASC`.', hint: 'Filter with `i.inventory_id IS NULL`.' },
        { title: 'Move a store filter so the left join keeps unmatched films', prompt: 'Check which of films 1 and 2 has no copy in store 1. Move `i.store_id = 1` from `WHERE` into `ON` so the missing inventory row is preserved.', hint: 'Use `ON f.film_id = i.film_id AND i.store_id = 1`; keep the film IDs and null check in `WHERE`.' },
        { title: 'Find inventory copies that were never rented', prompt: 'Show the first five physical copies in `inventory` that have no matching `rental`, with `inventory_id`, `film_id`, and `store_id`, ordered by inventory ID.', hint: 'Left join on `inventory_id` and filter `r.rental_id IS NULL`.' },
      ],
    },
    {
      examples: [
        { title: 'Find a film’s categories through `film_category`', explanation: 'Follow the bridge table to connect a film with its category records.' },
        { title: 'Join four tables to connect a customer, city, and country', explanation: 'Follow foreign keys across the customer address and geographic tables.' },
      ],
      exercises: [
        { title: 'An actor’s filmography', prompt: 'Join `actor` (`a`), `film_actor` (`fa`), and `film` (`f`) to list the first four film titles for actor 1, ordered by `film_id ASC`.', hint: 'Join `film f ON fa.film_id = f.film_id`.' },
        { title: 'Categories for ACE GOLDFINGER', prompt: 'For film ID 2, show `film_id`, title, and category name by joining `film`, `film_category`, and `category`, ordered by category ID.', hint: 'Join `film_category` on film ID, then `category` on category ID.' },
        { title: 'Fix a crossed foreign key in a geographic join', prompt: 'The second join incorrectly uses `a.address_id = ci.city_id`, producing the wrong countries for customers 5 through 8. Use the real foreign key `a.city_id` instead.', hint: 'Replace `a.address_id = ci.city_id` with `a.city_id = ci.city_id`.' },
        { title: 'Trace a rental through its film and customer', prompt: 'For rentals with `rental_id <= 4`, show rental ID, film title, and customer last name by connecting `rental`, `inventory`, `film`, and `customer`.', hint: 'Join inventory to film by `film_id` and rental to customer by `customer_id`.' },
      ],
    },
    {
      examples: [
        { title: 'Unique pairs of 46-minute films with the same rating', explanation: 'Compare two aliases of `film` and keep one ordered representation of each pair.' },
        { title: 'Find distinct actors with the surname GUINESS', explanation: 'A self join matches rows in the same table using separate aliases.' },
      ],
      exercises: [
        { title: 'Actors who share a last name', prompt: 'Find the first four unique pairs of different actors with the same `last_name`. Show both actor IDs and first names plus the shared last name, ordered by both IDs.', hint: 'Match last names and require `a1.actor_id < a2.actor_id`.' },
        { title: 'Pair 46-minute films with the same rental period', prompt: 'Pair distinct films that are exactly 46 minutes long and share both `length` and `rental_duration`. Show both film IDs and the rental duration, ordered by both IDs.', hint: 'Match both fields and require `f1.film_id < f2.film_id`.' },
        { title: 'Remove duplicate symmetric pairs', prompt: "The query pairs `'G'` movies of length 48 but returns both `(2, 575)` and `(575, 2)`. Change the condition so each pair appears once.", hint: 'Replace `f1.film_id <> f2.film_id` with `f1.film_id < f2.film_id`.' },
        { title: 'Compare films with double duration in the same rating', prompt: "Within rating `'G'` and film IDs below 100, find pairs where the first film is exactly twice as long as the second. Show both titles and durations, ordered by both IDs, limit four rows.", hint: 'The duration relationship is asymmetric, so a film ID tie-breaker is not needed to distinguish the pair direction.' },
      ],
    },
  ],
  [
    {
      examples: [
        { title: 'Compare `COUNT(*)`, `COUNT(column)`, and `COUNT(DISTINCT column)`', explanation: 'Compare row counts with counts that skip nulls and remove duplicate values.' },
        { title: 'Statistical summary of film length', explanation: 'Summarize the number, average, shortest, and longest movie durations.' },
      ],
      exercises: [
        { title: 'Global movie and actor counts', prompt: 'Return one row with the total number of movies (`total_peliculas`) and actors (`total_actores`) using `COUNT(*)` in scalar `SELECT` subqueries.', hint: 'Write `COUNT(*)` in both subqueries.' },
        { title: 'Total rentals versus returned rentals', prompt: 'Query `rental` to show `COUNT(*) AS total_alquileres` and `COUNT(return_date) AS con_devolucion`.', hint: 'Use `COUNT(return_date) AS con_devolucion`.' },
        { title: 'Count distinct countries represented in `city`', prompt: 'The current query returns `600` (one per city) instead of the number of distinct countries in `city`. Correct it using `DISTINCT` under the alias `paises_en_ciudades`.', hint: 'Add `DISTINCT` inside `COUNT(DISTINCT country_id)`.' },
        { title: 'Financial summary of `payment`', prompt: 'For `payment`, calculate in one row: `pagos` (`COUNT(*)`), `total_recaudado` (`SUM(amount)`), `ticket_medio` (`ROUND(AVG(amount), 2)`), `minimo` (`MIN(amount)`), and `maximo` (`MAX(amount)`).', hint: 'Use `SUM(amount)`, `ROUND(AVG(amount), 2)`, `MIN(amount)`, and `MAX(amount)`.' },
      ],
    },
    {
      examples: [
        { title: 'Movie count and average length by rating', explanation: 'Group movies by rating and calculate the number and average duration in each group.' },
        { title: 'Top five categories by associated movie count', explanation: 'Join category records, group by category, and sort by the number of linked movies.' },
      ],
      exercises: [
        { title: 'Catalog inventory by rating', prompt: 'Count movies in `film` for each `rating`, showing `rating` and `COUNT(*) AS total`, ordered by `rating ASC`.', hint: 'Group by `rating`.' },
        { title: 'Active and inactive customers by store', prompt: 'In `customer`, show `store_id`, `active`, and `COUNT(*) AS clientes`, grouped by `store_id` and `active`, ordered by both columns ascending.', hint: 'List both columns in `GROUP BY store_id, active`.' },
        { title: 'Fix an incomplete `GROUP BY` with a join', prompt: 'The query selects `c.category_id`, `c.name`, and `COUNT(fc.film_id) AS total`, but fails because `c.name` is missing from `GROUP BY` (or because the sort lacks a tie-breaker). Group by both columns and order by `total DESC, c.category_id ASC` (`LIMIT 5`).', hint: 'Include `c.category_id, c.name` in `GROUP BY` and sort by `total DESC, c.category_id ASC`.' },
        { title: 'Monthly payment series for 2022', prompt: 'Summarize `payment` by UTC calendar month (`EXTRACT(MONTH FROM payment_date AT TIME ZONE \'UTC\')::int AS mes`), showing `mes`, `COUNT(*) AS pagos`, and `SUM(amount) AS ingresos`, ordered by month ascending.', hint: 'Repeat the month expression in `GROUP BY` or use its alias `mes` in PostgreSQL.' },
      ],
    },
    {
      examples: [
        { title: 'Ratings with more than 200 movies (`HAVING`)', explanation: 'Keep only rating groups whose aggregate movie count exceeds the threshold.' },
        { title: 'Combine `WHERE` (rows) and `HAVING` (groups)', explanation: 'Filter individual payments first, then retain groups that meet an aggregate condition.' },
      ],
      exercises: [
        { title: 'Rating with an exact count', prompt: 'Select `rating` and `COUNT(*) AS total` from `film`, grouped by rating, keeping only the group with exactly `178` movies, ordered by rating.', hint: 'Add `HAVING COUNT(*) = 178`.' },
        { title: 'Most frequent customers', prompt: 'In `rental`, show `customer_id` and `COUNT(*) AS alquileres` for customers with at least `42` rentals, ordered by count descending and ID ascending.', hint: 'Use `HAVING COUNT(*) >= 42` and `ORDER BY alquileres DESC, customer_id ASC`.' },
        { title: 'Move an illegal aggregate filter from `WHERE` to `HAVING`', prompt: 'The query puts `COUNT(*) > 130` in `WHERE` and uses the invalid alias `total`. Filter `rental_rate >= 2.99` in `WHERE`, group by `rating`, and require `COUNT(*) > 130` in `HAVING`; order by rating.', hint: 'Keep only `WHERE rental_rate >= 2.99` before grouping and put `HAVING COUNT(*) > 130` after `GROUP BY rating`.' },
        { title: 'Top customers by payments over $5', prompt: 'Consider only `payment` rows with `amount > 5`, group by customer, and keep customers whose sum of those payments exceeds `80`. Show customer ID, `COUNT(*) AS pagos_altos`, and `SUM(amount) AS total_alto`, ordered by total descending and customer ID ascending (`LIMIT 5`).', hint: 'Filter `amount > 5` in `WHERE` and `SUM(amount) > 80` in `HAVING`.' },
      ],
    },
    {
      examples: [
        { title: 'Parallel movie counts by rate with `FILTER`', explanation: 'Calculate counts for two rental rates in separate filtered aggregates.' },
        { title: 'Portable customer pivot with `SUM(CASE ...)` by store', explanation: 'Turn active and inactive conditions into separate numeric totals.' },
      ],
      exercises: [
        { title: 'Parallel rate metrics with `FILTER`', prompt: 'In one query on `film`, count movies with `rental_rate = 0.99` (`economicas`) and those with `rental_rate = 4.99` (`premium`).', hint: 'Put each rate condition inside its `FILTER (WHERE ...)`.' },
        { title: 'Active and inactive customers by store with `FILTER`', prompt: 'Group `customer` by `store_id` and show the store, active customers (`active = 1`), and inactive customers (`active = 0`) using `FILTER (WHERE ...)`, ordered by store.', hint: 'Use `COUNT(*) FILTER (WHERE active = 1)` and `COUNT(*) FILTER (WHERE active = 0)`.' },
        { title: 'Fix the `COUNT(CASE ... ELSE 0 END)` trap', prompt: 'Both result columns currently return the full count for each rating because `COUNT` also counts `0`. Change both `COUNT` calls to `SUM` to count short (`length < 60`) and non-short (`length >= 60`) movies per rating.', hint: 'Replace `COUNT(` with `SUM(` and keep `THEN 1 ELSE 0 END`.' },
        { title: 'Compare Q1 and Q2 revenue by staff member', prompt: 'Group `payment` by `staff_id` and calculate `ingresos_q1` (UTC months 1 through 3) and `ingresos_q2` (UTC months 4 through 6) in parallel.', hint: 'Complete the filters with `BETWEEN 1 AND 3` and `BETWEEN 4 AND 6`.' },
      ],
    },
    {
      examples: [
        { title: 'Hierarchical customer subtotals by store and status with `ROLLUP`', explanation: 'Generate detail groups and their higher-level subtotals, labeling each level with `GROUPING()`.' },
        { title: 'Full `CUBE` of movies by rating and rental rate', explanation: 'Produce every combination of rating and rental-rate totals, including subtotals.' },
      ],
      exercises: [
        { title: 'Rating and rate subtotals with `ROLLUP`', prompt: 'For movies where `rating IN (\'G\', \'PG\')`, calculate rating, rental rate, and `COUNT(*) AS peliculas` using `ROLLUP(rating, rental_rate)`. Order using `GROUPING` and put subtotal nulls last.', hint: 'Complete `GROUP BY` with `ROLLUP(rating, rental_rate)`.' },
        { title: 'Revenue cube by staff and month', prompt: 'For `payment` rows in UTC months 1 and 2, group with `CUBE(staff_id, EXTRACT(MONTH FROM payment_date AT TIME ZONE \'UTC\')::int)` and return staff, month, and total revenue. Sort using `GROUPING(...)` and `NULLS LAST`.', hint: 'Use the specified `CUBE(...)` expression in `GROUP BY`.' },
        { title: 'Distinguish real `NULL` from a subtotal null with `GROUPING()`', prompt: 'For rental IDs 1, 2, 11496, and 11541 (two are not returned), group with `ROLLUP(staff_id, (return_date AT TIME ZONE \'UTC\')::date)`. Show the return date, count, and `GROUPING(...) AS es_subtotal_fecha`; order so real missing returns appear before the subtotal.', hint: 'Set `es_subtotal_fecha` to `GROUPING((return_date AT TIME ZONE \'UTC\')::date)`.' },
        { title: 'Custom groupings with `GROUPING SETS`', prompt: 'In `film`, calculate totals by rating, by rental rate, and a grand total in one query without rating/rate combinations, using `GROUPING SETS ((rating), (rental_rate), ())`. Include both `GROUPING` flags and order by them.', hint: 'Write `GROUPING SETS ((rating), (rental_rate), ())` after `GROUP BY`.' },
      ],
    },
  ],
  [
    {
      examples: [
        { title: 'Movies matching the globally shortest duration', explanation: 'Compare each film duration with a scalar subquery that finds the minimum duration.' },
        { title: 'Movies priced above the average replacement cost', explanation: 'Use a scalar aggregate subquery to compare each movie with a table-wide benchmark.' },
      ],
      exercises: [
        { title: 'All movies with the shortest duration', prompt: 'Select `film_id`, `title`, and `length` for every movie whose duration equals the global minimum in `film`, ordered by `film_id ASC`.', hint: 'Place `SELECT MIN(length) FROM film` inside the parentheses.' },
        { title: 'Movies above the average replacement cost', prompt: 'List `film_id`, `title`, and `replacement_cost` for the first five films whose replacement cost is strictly greater than the average across `film`, ordered by film ID.', hint: 'The scalar subquery is `SELECT AVG(replacement_cost) FROM film`.' },
        { title: 'Fix `=` before a multi-row subquery', prompt: "The query counts unique movies in the `'Action'` or `'Comedy'` categories, but fails because `category_id = (...)` receives two rows (`1` and `5`). Change the operator to accept the returned list.", hint: 'Change `category_id = (` to `category_id IN (`.' },
        { title: 'Deviation from the global average in `SELECT`', prompt: 'For films with `film_id <= 4`, show `film_id`, `length`, and `diff_promedio`, the difference between length and the global average rounded to two decimals.', hint: 'Put `SELECT ROUND(AVG(length), 2) FROM film` inside the parentheses after `length -`.' },
      ],
    },
    {
      examples: [
        { title: 'Categories containing an NC-17 movie', explanation: 'A correlated `EXISTS` checks for a matching film in each category.' },
        { title: 'Find inventory copies that were never rented with `NOT EXISTS`', explanation: 'An anti-existence check keeps inventory rows with no corresponding rental.' },
      ],
      exercises: [
        { title: 'Categories containing an NC-17 movie', prompt: "List `c.category_id` and `c.name` for the first five categories, ordered by ID, where at least one linked film has `rating = 'NC-17'`.", hint: 'Complete the predicate with `EXISTS`.' },
        { title: 'Page two of films with no inventory using `NOT EXISTS`', prompt: 'Return `f.film_id` and `f.title` for films with no copies in inventory, ordered by film ID; skip five rows and return the next five.', hint: 'Use `NOT EXISTS` with `i.film_id = f.film_id`.' },
        { title: 'Replace risky `NOT IN` with `NOT EXISTS`', prompt: "List the first five `'PG-13'` films that are not in inventory. The current query incorrectly uses `NOT IN (SELECT original_language_id ...)` and returns no rows because of nulls; rewrite the inventory check with `NOT EXISTS`.", hint: 'Use `AND NOT EXISTS (SELECT 1 FROM inventory i WHERE i.film_id = f.film_id)`.' },
        { title: 'Correlated subquery bounded by ID', prompt: 'Select `f.film_id`, `f.title`, `f.rating`, and `f.length` for films with IDs up to 12 whose length exceeds the average length of films with the same rating, ordered by film ID.', hint: 'Use `SELECT AVG(f2.length) FROM film f2 WHERE f2.rating = f.rating`.' },
      ],
    },
    {
      examples: [
        { title: 'Epic movies grouped by rating in a CTE', explanation: 'Name an intermediate grouped result and select from it in the main query.' },
        { title: 'Find films missing from inventory with `EXCEPT`', explanation: 'Subtract the set of inventoried film IDs from the complete set.' },
      ],
      exercises: [
        { title: 'Epic-movie CTE grouped by rating', prompt: 'Define a CTE named `peliculas_largas` with `film_id` and `rating` from films where `length >= 180`. Query it to show each rating and `COUNT(*) AS cantidad`, ordered by rating.', hint: 'Put `length >= 180` in the CTE and use `FROM peliculas_largas` in the final query.' },
        { title: 'Page through films missing from inventory with `EXCEPT`', prompt: 'Use `EXCEPT` between the film IDs in `film` and those in `inventory`. Sort by film ID, skip the first five rows, and return the next five.', hint: 'Use `EXCEPT` between the two queries.' },
        { title: 'Fix the intersection of frequent and high-spend customers', prompt: 'Return customer IDs meeting both conditions: at least 42 rentals and at least 190 in payment spending. The current query fails because its second branch selects two columns; make both branches return only `customer_id` and sort ascending.', hint: 'Remove `, SUM(amount)` from the second `SELECT` list.' },
        { title: 'Elite customers with two chained CTEs', prompt: 'Create `gasto` with customer ID and total payment amount, then `umbral` with `AVG(total_gastado) * 1.8` from `gasto`. Return customers whose total is at least the threshold, ordered by spending descending and customer ID ascending (`LIMIT 5`).', hint: 'Calculate `AVG(total_gastado) * 1.8` in `umbral` and filter with `g.total_gastado >= u.meta`.' },
      ],
    },
    {
      examples: [
        { title: 'Recursive rental-duration scale from 1 through 7', explanation: 'Start with one value and recursively add the next until reaching the upper bound.' },
        { title: 'Generate every date in May 2022', explanation: 'Use a recursive date CTE to produce a complete calendar without gaps.' },
      ],
      exercises: [
        { title: 'Complete rental-duration scale (1–7)', prompt: 'Although no film has `rental_duration` 1 or 2, recursively generate values 1 through 7 as `dias_alquiler`; left join films and show each duration with its film count, ordered ascending.', hint: 'Use `dias_alquiler + 1` in the recursive select and `dias_alquiler < 7` in its `WHERE`.' },
        { title: 'May 2022 calendar with no missing days', prompt: 'Recursively generate dates from May 22 through May 26, 2022. Left join rentals by UTC rental date and show each date with `COUNT(r.rental_id) AS alquileres`, ordered by date.', hint: 'Stop recursion with `fecha < DATE \'2022-05-26\'`.' },
        { title: 'Count rentals per day without counting empty days as one', prompt: 'The query counts rentals from June 12 through June 15, 2022, but reports 1 on days 12 and 13 with no rentals because it uses `COUNT(*)`. Fix it by counting the nullable rental ID instead.', hint: 'Replace `COUNT(*)` with `COUNT(r.rental_id)`.' },
        { title: 'Complete monthly history for customer 2', prompt: 'Customer 2 made no payment in July (`month = 7`). Recursively generate months 1 through 7, left join customer 2 payments by UTC month, and show month, payment count, and total paid with zero for missing totals.', hint: 'Use `COALESCE(SUM(p.amount), 0.00)` and put `AND p.customer_id = 2` in the left join condition.' },
      ],
    },
  ],
  [
    {
      examples: [
        { title: 'Average movie length by rating without collapsing rows', explanation: 'Use a partitioned window average while retaining every film row.' },
        { title: 'Revenue rank within each staff member', explanation: 'Rank payment rows inside staff partitions using a stable ordering.' },
      ],
      exercises: [
        { title: 'Total sample beside each payment with `OVER ()`', prompt: 'For payments with `payment_id <= 16053`, ordered by ID, show payment ID, amount, and the total of the four filtered payments as `total_muestra` using `OVER ()`.', hint: 'Leave the parentheses in `OVER ()` empty so the window covers all four filtered rows.' },
        { title: 'Maximum within a partition', prompt: 'For films with `film_id <= 5`, ordered by ID, show film ID, rating, length, and the maximum length for its rating calculated across the five filtered rows.', hint: 'Write `PARTITION BY rating` inside `OVER (...)`.' },
        { title: 'Fix an illegal window-function filter with a CTE', prompt: 'For films with IDs up to 10, find rows longer than their rating average across the full catalog. Move the window calculation into a `con_media` CTE and apply the filter in the outer query, ordered by film ID.', hint: 'Calculate `AVG(length) OVER (PARTITION BY rating) AS media_rating` over all films inside the CTE, then filter outside.' },
        { title: 'Percentage share of each payment for customer 1', prompt: 'For customer 1’s first five payments, ordered by date and payment ID, show payment ID, amount, and the payment’s share of the customer total as `pct_cliente`, rounded to two decimals.', hint: 'Use `SUM(amount) OVER (PARTITION BY customer_id)` as the denominator.' },
      ],
    },
    {
      examples: [
        { title: 'Deterministic ranking with `ROW_NUMBER`, `RANK`, and `DENSE_RANK`', explanation: 'Compare ranking functions on tied film lengths and include the primary key as a tie-breaker where needed.' },
        { title: 'Top two movies per rating', explanation: 'Number films within each rating, then filter the numbered rows in an outer query.' },
      ],
      exercises: [
        { title: 'Deterministically number the global top five', prompt: 'Number the five longest films, showing film ID, title, length, and `ROW_NUMBER() OVER (ORDER BY length DESC, film_id ASC) AS fila`, ordered by row number.', hint: 'Write `ROW_NUMBER()` before `OVER`.' },
        { title: 'Compare `RANK` and `DENSE_RANK` for short durations', prompt: 'For films with `length BETWEEN 46 AND 47`, show film ID, length, rank, and dense rank ordered by length and ID; return eight rows.', hint: 'Use both `RANK() OVER (ORDER BY length ASC)` and `DENSE_RANK() OVER (ORDER BY length ASC)`.' },
        { title: 'Add a unique tie-breaker to a partitioned ranking', prompt: 'The query seeks the shortest movie in each rating, but `ORDER BY length ASC` does not break ties among 46-minute films. Add film ID to the window ordering and sort by rating.', hint: 'Change the window ordering to `ORDER BY length ASC, film_id ASC`.' },
        { title: 'Top two replacement costs in G and PG', prompt: 'For G and PG films, select the two highest replacement costs per rating, breaking ties by film ID. Show rating, position, film ID, title, and replacement cost.', hint: 'Use `ROW_NUMBER() OVER (PARTITION BY rating ORDER BY replacement_cost DESC, film_id ASC)` and filter `puesto <= 2`.' },
      ],
    },
    {
      examples: [
        { title: 'Previous payment and running total with `LAG`', explanation: 'Compare each payment with its predecessor and calculate a cumulative sum.' },
        { title: 'Monthly revenue change with `LAG` and a running window sum', explanation: 'Compare adjacent months and accumulate revenue in chronological order.' },
      ],
      exercises: [
        { title: 'Look at the immediately preceding payment with `LAG`', prompt: 'For customer 1’s first four payments ordered by payment date and ID, show payment ID, amount, and the previous payment amount as `pago_anterior`.', hint: 'Write `LAG(amount)` before `OVER`.' },
        { title: 'Look ahead to the next payment with `LEAD`', prompt: 'For customer 2’s first four payments ordered by date and ID, show payment ID, amount, and the next amount using `LEAD(amount)`.', hint: 'Complete with `LEAD(amount) OVER (ORDER BY payment_date ASC, payment_id ASC)`.' },
        { title: 'Running total of customer 1 payments', prompt: 'The query calculates a running total for customer 1’s first five payments, but needs an explicit `ROWS` frame to accumulate one row at a time. Add the frame inside `OVER (...)`.', hint: 'Add `ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW` inside `OVER (...)`.' },
        { title: 'Monthly dashboard with CTE, `LAG`, and running total', prompt: 'Starting from a `mensual` CTE that sums payment amounts by UTC month, show month, revenue, prior-month revenue with `LAG`, and a running total, ordered by month.', hint: 'Use `LAG(ingresos) OVER (ORDER BY mes ASC)` and the stated running `ROWS` frame.' },
      ],
    },
    {
      examples: [
        { title: 'Four-quartile movie segmentation with `NTILE(4)`', explanation: 'Divide a deterministically ordered set into four nearly equal buckets.' },
        { title: '`FIRST_VALUE` and `LAST_VALUE` with an explicit full frame', explanation: 'Return the first and final values across the entire partition.' },
      ],
      exercises: [
        { title: 'Deterministic quartiles with `NTILE(4)`', prompt: 'Classify NC-17 films with IDs up to 35 into four quartiles using length ascending and film ID as a tie-breaker; show film ID, title, length, and quartile.', hint: 'Complete the expression with `NTILE(4)` before `OVER`.' },
        { title: 'Cheapest movie in each rating with `FIRST_VALUE`', prompt: 'For films with IDs up to 10, show rating, film ID, title, rental rate, and the cheapest title in that rating, ordered by rate and film ID.', hint: 'Use `FIRST_VALUE(title) OVER (PARTITION BY rating ORDER BY rental_rate ASC, film_id ASC)`.' },
        { title: 'Fix the `LAST_VALUE` full-frame trap', prompt: "Show the longest title (`AGENT TRUMAN`) on every qualifying PG film with ID up to 25. Add the full frame because without it `LAST_VALUE` returns each current row's title.", hint: 'Add `ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING` below the window `ORDER BY`.' },
        { title: 'Customer spending quartiles and leader with a CTE', prompt: 'In a `gasto_clientes` CTE, sum payments for customers with IDs up to 8. Then show each total, spending quartile, and highest total using `NTILE(4)` and `FIRST_VALUE`, ordered by total descending and customer ID ascending.', hint: 'Order both windows by `total_gastado DESC, customer_id ASC`.' },
      ],
    },
  ],
];

const proseCopies: Array<Array<{ context: string; comparison: string }>> = [
  [],
  [],
  [
    { context: 'Assign readable labels to movie rows based on duration, price, or other business rules.', comparison: 'SQL `CASE` returns the result of the first true branch, so test the highest or most specific threshold first.' },
    { context: 'Calculate rates and durations for reports while controlling precision and rounding.', comparison: 'Integer division discards the fractional part before a later `ROUND`; cast to `numeric` before dividing when decimals matter.' },
    { context: 'Normalize customer and actor text for reports, search, and compact identifiers.', comparison: '`LOWER` changes case, `TRIM` removes surrounding spaces, and `SUBSTRING` selects characters; each returns a value without changing the stored row.' },
    { context: 'Group rental and payment records by calendar time and calculate elapsed intervals.', comparison: '`timestamp` values can depend on a time zone; convert to UTC before extracting calendar components for consistent reports.' },
    { context: 'Query Pagila arrays and produce JSON values that can be returned by an application API.', comparison: '`= ANY(array)` tests a value’s membership, `@>` checks containment, and `->>` returns a JSON field as text rather than JSON.' },
  ],
  [
    { context: 'Combine a film, language, or customer with related records stored in other tables.', comparison: 'An `INNER JOIN` returns only matching pairs. Qualify shared column names with table aliases to avoid ambiguous references.' },
    { context: 'Keep the left-side catalog rows while locating missing inventory or rental matches.', comparison: 'Filters on the right-hand table in `WHERE` can discard null-extended rows; put match restrictions in `ON` when unmatched rows must remain.' },
    { context: 'Follow bridge tables to connect many-to-many relationships such as films and actors.', comparison: 'Each join needs the foreign key that relates the two current tables; a wrong key may still return rows, but they will describe unrelated records.' },
    { context: 'Compare two records from the same table, such as actors with a shared surname or films with matching attributes.', comparison: 'A self join needs two aliases. Use an ordering predicate such as `a1.id < a2.id` to exclude self-pairs and duplicate reversed pairs.' },
  ],
  [
    { context: 'Calculate one-row summaries for an entire table, such as totals, averages, minimums, and maximums.', comparison: '`COUNT(*)` counts rows, while `COUNT(column)` ignores nulls; `COUNT(DISTINCT column)` also removes duplicate non-null values.' },
    { context: 'Summarize records by one or more dimensions, such as film rating, store, or calendar month.', comparison: 'Every selected expression must be aggregated or included in `GROUP BY`; grouped results have one row per distinct grouping key.' },
    { context: 'Filter source rows before grouping and keep only aggregate groups that meet a threshold.', comparison: '`WHERE` runs before grouping and cannot use aggregate results; `HAVING` filters groups after aggregation.' },
    { context: 'Compute several related metrics in one grouped query, such as counts or revenue for separate categories.', comparison: '`FILTER (WHERE ...)` scopes one aggregate; `SUM(CASE ...)` is a portable alternative. `COUNT` counts zero values too.' },
    { context: 'Produce detail groups and subtotals at several levels in one result set.', comparison: '`ROLLUP` creates hierarchical subtotals, `CUBE` creates combinations, and `GROUPING SETS` names the exact groupings; use `GROUPING()` to distinguish subtotal nulls from data nulls.' },
  ],
  [
    { context: 'Use a query result as a value or a dynamically computed set inside another query.', comparison: 'A scalar subquery must return at most one row and one column; `IN` compares against a set and `EXISTS` tests whether any matching row exists.' },
    { context: 'Test related rows without multiplying the outer result, for example customers with matching rentals.', comparison: 'A correlated subquery references the current outer row; `EXISTS` can stop once it finds a match, while `NOT EXISTS` safely expresses an anti-join with nullable values.' },
    { context: 'Break a complex query into named steps and combine compatible result sets.', comparison: 'A CTE exists for one statement. `UNION` removes duplicates, `UNION ALL` preserves them, and each side must return compatible columns.' },
    { context: 'Generate a sequence of related rows by repeatedly applying a query to the preceding result.', comparison: 'A recursive CTE has an anchor and a recursive term joined with `UNION ALL`; include a stopping condition to prevent unbounded recursion.' },
  ],
  [
    { context: 'Calculate values over a related set of rows while keeping each original row in the output.', comparison: 'Unlike `GROUP BY`, a window function preserves row granularity; `PARTITION BY` resets its calculation for each group.' },
    { context: 'Assign reproducible positions and ranks to rows, including ties.', comparison: '`ROW_NUMBER` always increments, `RANK` leaves gaps after ties, and `DENSE_RANK` does not; add a unique key to make ordering deterministic.' },
    { context: 'Compare a row with adjacent rows and calculate cumulative metrics over an ordered series.', comparison: '`LAG` and `LEAD` access neighboring rows; define a `ROWS` frame for a row-by-row running total when sort values tie.' },
    { context: 'Divide ordered records into buckets, retrieve boundary values, and inspect database query structures.', comparison: 'Specify a full window frame for `LAST_VALUE` when the partition end is needed. Views store query definitions; materialized views store results, and `EXPLAIN` displays a plan.' },
  ],
];

const legacyLessonCopies: Record<string, { title: string; theory: string; instructions: string }> = {
  "Búsqueda de patrones con `LIKE` e `ILIKE`": {
    "title": "Pattern searches with `LIKE` and `ILIKE`",
    "theory": "`LIKE` compares text against a pattern: `%` matches any sequence, while `_` matches one character. PostgreSQL's `ILIKE` performs a case-insensitive pattern match. Escape wildcard characters when they should be treated literally, and use a leading or trailing wildcard only when the desired search requires it; a leading wildcard can prevent an ordinary B-tree index from helping.",
    "instructions": "Select `film_id` and `title` from `film` for every movie whose title begins with `'AC'`, ordered by `film_id ASC`."
  },
  "Manejo de nulos reales y `COALESCE`": {
    "title": "Handling actual nulls and `COALESCE`",
    "theory": "`NULL` represents missing or unknown data, not an ordinary value. Test it with `IS NULL` or `IS NOT NULL`; `= NULL` does not match it because the comparison is unknown. `COALESCE(a, b, ...)` returns the first non-null argument and is useful for presenting a fallback. In an outer join, unmatched rows also produce nulls for columns from the missing side, so distinguish those from stored null values when interpreting results.",
    "instructions": "List `rental_id` and `inventory_id` from `rental` for the first 4 rentals whose return date (`return_date`) is null, ordered by `rental_id ASC`."
  },
  "Expresiones regulares en PostgreSQL (`~`, `~*`, `regexp_matches`, `regexp_replace`)": {
    "title": "Regular expressions in PostgreSQL (`~`, `~*`, `regexp_matches`, `regexp_replace`)",
    "theory": "PostgreSQL provides regular-expression operators and functions for richer text matching than `LIKE`. `~` performs a case-sensitive match and `~*` ignores case. `regexp_matches` extracts matching text, while `regexp_replace` replaces text matching a pattern. Anchor patterns with `^` or `$` when matching a prefix or suffix, and remember that regular-expression metacharacters have special meanings.",
    "instructions": "Query `film` for `film_id` and `title` for the first 5 movies whose title begins with `'AL'` or `'AR'`, using `~`, ordered by `film_id ASC`."
  },
  "Lógica condicional con `CASE WHEN`": {
    "title": "Conditional logic with `CASE WHEN`",
    "theory": "`CASE WHEN` evaluates conditions in order and returns the value for the first true branch. Add `ELSE` to define the fallback, then end the expression with `END`. A `CASE` expression can produce a derived column in `SELECT`, and all result branches should have compatible types. It can also be used inside expressions and aggregates.",
    "instructions": "Select `film_id`, `title`, and a `categoria_duracion` column that returns `'Corta'` when `length < 60` and `'Estandar'` otherwise, for the first 4 movies ordered by `film_id ASC`."
  },
  "Funciones numéricas y conversión de tipos": {
    "title": "Numeric functions and type conversion",
    "theory": "PostgreSQL provides numeric functions such as `ROUND`, `CEIL`, and `FLOOR`. Cast values when an operation requires a specific type; for example, integer division can discard a fractional part, while `length::numeric / 60` preserves decimal precision. `ROUND(value)` rounds to the nearest whole value, while `CEIL` rounds upward and `FLOOR` downward. Use an explicit scale with `ROUND(value, digits)` when you need a chosen number of decimal places.",
    "instructions": "For the first 3 movies (`film_id <= 3`), calculate duration in hours (`length::numeric / 60`), showing `film_id`, `length`, `ROUND(length::numeric / 60) AS redondeado`, `CEIL(length::numeric / 60) AS techo`, and `FLOOR(length::numeric / 60) AS piso`, ordered by `film_id ASC`."
  },
  "Funciones de texto en PostgreSQL": {
    "title": "Text functions in PostgreSQL",
    "theory": "PostgreSQL text functions transform or inspect strings. Common examples include `LOWER` and `UPPER` for case conversion, `LENGTH` for character length, `TRIM` for surrounding whitespace, and `SUBSTRING` for extracting part of a string. Function calls can be selected under an alias, leaving the stored value unchanged.",
    "instructions": "Select `customer_id` and the email converted to lowercase under alias `correo` for the first 3 customers in `customer`, ordered by `customer_id ASC`."
  },
  "Fechas, marcas temporales e intervalos": {
    "title": "Dates, timestamps, and intervals",
    "theory": "PostgreSQL distinguishes `date`, `timestamp`, and `timestamptz` values. Extract parts with `EXTRACT` or `date_part`, and use intervals to express durations or shift dates. Be mindful of time zones when interpreting timestamps; an explicit UTC conversion makes results consistent. Cast extracted numeric parts when the expected output requires integers.",
    "instructions": "For rentals with `rental_id <= 3`, ordered by `rental_id ASC`, show `rental_id`, the year as `anio`, and the month as `mes` in UTC (`::int`)."
  },
  "Arrays nativos (`special_features`: `ANY`, `@>`, `unnest`, `array_agg`) y `JSONB`": {
    "title": "Native arrays (`special_features`: `ANY`, `@>`, `unnest`, `array_agg`) and `JSONB`",
    "theory": "PostgreSQL arrays store multiple values in one column. Use `= ANY(array)` to test membership, `@>` to test containment, `unnest` to expand an array into rows, and `array_agg` to collect values. `JSONB` stores structured JSON in a form that supports operators and indexing. Arrays and JSONB are useful when the data is genuinely multi-valued or flexible, but relational tables remain preferable for many relationships and constraints.",
    "instructions": "Select `film_id`, `title`, and `cardinality(special_features) AS extras` from `film` for movies with `film_id <= 15` that include `'Commentaries'` in `special_features`, ordered by `film_id ASC`."
  },
  "Claves e `INNER JOIN` entre tablas": {
    "title": "Keys and `INNER JOIN` across tables",
    "theory": "A relational key identifies rows and lets tables express relationships. `INNER JOIN` combines rows when the join condition matches; rows without a match are omitted. Use qualified column names or aliases when tables share column names, and join primary keys to their corresponding foreign keys to avoid accidental row multiplication or incorrect matches.",
    "instructions": "Join `film` (`f`) with `language` (`l`) to show `f.film_id`, `f.title`, and `TRIM(l.name) AS idioma` for movies where `f.film_id BETWEEN 3 AND 6`, ordered by `f.film_id ASC`."
  },
  "`LEFT JOIN` y detección de ausencias": {
    "title": "`LEFT JOIN` and finding missing matches",
    "theory": "`LEFT JOIN` keeps every row from its left table and fills right-side columns with `NULL` when there is no match. This makes it useful for finding missing related records by filtering for a null right-side key. Conditions placed in `ON` control which right-side rows match; putting a right-side condition in `WHERE` can remove unmatched rows and make the result behave like an inner join.",
    "instructions": "Use a `LEFT JOIN` from `film` (`f`) to `inventory` (`i`) for `f.film_id IN (13, 14)`. Show `f.film_id`, `f.title`, and `i.inventory_id`, ordered by `f.film_id ASC, i.inventory_id ASC` with `LIMIT 6`."
  },
  "Múltiples `JOIN` encadenados y tablas puente": {
    "title": "Multiple chained `JOIN`s and bridge tables",
    "theory": "Many-to-many relationships are represented with a bridge table containing foreign keys to each related table. Chain joins through that table to connect the entities, using aliases and qualified keys to show each relationship clearly. Filter and order the final rows explicitly; joining across a many-to-many relation can produce multiple rows for one entity.",
    "instructions": "Join `actor` (`a`), `film_actor` (`fa`), and `film` (`f`) to list `a.first_name`, `a.last_name`, and `f.title` for the first 4 movies of actor `a.actor_id = 1`, ordered by `f.film_id ASC`."
  },
  "`SELF JOIN` y cruce dentro de la misma tabla": {
    "title": "`SELF JOIN` and matching rows within one table",
    "theory": "A self join uses two aliases for the same table to compare or relate its rows. Give each occurrence a distinct alias and qualify every column. To avoid matching a row with itself or returning each pair twice, use a strict key comparison such as `a1.actor_id < a2.actor_id`; add ordering for deterministic results.",
    "instructions": "Find the first 4 unique pairs of distinct actors with the same `last_name`. Show `a1.actor_id AS id_1`, `a1.first_name AS first_1`, `a2.actor_id AS id_2`, `a2.first_name AS first_2`, and `a1.last_name`, ordered by `a1.actor_id ASC, a2.actor_id ASC`."
  },
  "Funciones de agregación globales": {
    "title": "Global aggregate functions",
    "theory": "Aggregate functions calculate one value from a set of rows. `COUNT(*)` counts rows, while `COUNT(column)` excludes null values; `SUM`, `AVG`, `MIN`, and `MAX` summarize numeric, text, or date values. Without `GROUP BY`, an aggregate query returns one row, including for an empty input (`COUNT(*)` returns 0). Use scalar subqueries in `SELECT` to combine independent totals into one output row.",
    "instructions": "Return one row with the total movies (`total_peliculas`) and total actors (`total_actores`), using `COUNT(*)` in scalar subqueries in `SELECT`."
  },
  "Agrupación con `GROUP BY`": {
    "title": "Grouping with `GROUP BY`",
    "theory": "`GROUP BY col1, col2` groups rows that share the same values for those columns and evaluates aggregates independently in each group. In PostgreSQL, every selected column outside an aggregate must appear in `GROUP BY`, unless it functionally depends on a grouped primary key. When ordering by an aggregate, add a grouped column as a tie-breaker so tied results remain deterministic.",
    "instructions": "Count the movies in `film` for each `rating`, showing `rating` and `COUNT(*) AS total`, ordered by `rating ASC`."
  },
  "Filtrado de filas (`WHERE`) vs grupos (`HAVING`)": {
    "title": "Filtering rows (`WHERE`) vs. groups (`HAVING`)",
    "theory": "SQL's written clause order differs from its logical evaluation order: `FROM`/`JOIN` builds source rows; `WHERE` filters individual rows; `GROUP BY` forms groups; `HAVING` filters complete groups using aggregates; `SELECT` projects results; then `ORDER BY` and `LIMIT` sort and trim them. At the `WHERE` stage, groups and `SELECT` aliases do not exist, so `WHERE COUNT(*) > 200` is invalid. Put simple row conditions such as `rating = 'G'` in `WHERE` to reduce rows before grouping, and use `HAVING` for aggregate conditions.",
    "instructions": "Select `rating` and `COUNT(*) AS total` from `film`, grouping by `rating` and keeping only the group with exactly `178` movies, ordered by `rating ASC`."
  },
  "Agregación condicional con `FILTER` y `CASE`": {
    "title": "Conditional aggregation with `FILTER` and `CASE`",
    "theory": "A condition in the global `WHERE` removes rows from every result column. To count different subsets side by side, PostgreSQL's `FILTER (WHERE ...)` can be applied to any aggregate, such as `COUNT`, `SUM`, or `AVG`. A portable alternative uses `SUM(CASE WHEN condition THEN 1 ELSE 0 END)`. Avoid `COUNT(CASE WHEN condition THEN 1 ELSE 0 END)`: because zero is not null, it counts both matching and nonmatching rows. With `COUNT(CASE ...)`, omit `ELSE 0`, or prefer `SUM(CASE ...)` or `COUNT(*) FILTER`.",
    "instructions": "In one query on `film`, calculate how many movies have `rental_rate = 0.99` (`economicas`) and how many have `rental_rate = 4.99` (`premium`)."
  },
  "Agrupación multidimensional: `ROLLUP`, `CUBE`, `GROUPING SETS` y `GROUPING()`": {
    "title": "Multidimensional grouping: `ROLLUP`, `CUBE`, `GROUPING SETS`, and `GROUPING()`",
    "theory": "A standard `GROUP BY a, b` returns only the detailed `(a, b)` level. PostgreSQL adds three analytical grouping forms: `ROLLUP(a, b)` creates hierarchical subtotals `(a, b)`, `(a)`, and `()`; `CUBE(a, b)` creates every combination; and `GROUPING SETS ((a), (b), ())` explicitly chooses the grouping levels. Columns omitted from subtotal rows appear as `NULL`. Use `GROUPING(col)` to tell a generated subtotal null from a real data null: it returns 0 when the column participates in the grouping and 1 when it was rolled up. PostgreSQL accepts multiple columns in `GROUPING(a, b)` as a bit mask. For deterministic, readable CSV output, order by `GROUPING(col) ASC` and then `col ASC NULLS LAST`.",
    "instructions": "For movies in `film` with `rating IN ('G', 'PG')`, calculate `rating`, `rental_rate`, and `COUNT(*) AS peliculas` using `ROLLUP(rating, rental_rate)`. Order by `GROUPING(rating) ASC, rating ASC NULLS LAST, GROUPING(rental_rate) ASC, rental_rate ASC NULLS LAST`."
  },
  "Subconsultas escalares e `IN` dinámico": {
    "title": "Scalar subqueries and dynamic `IN`",
    "theory": "A subquery is a parenthesized `SELECT` inside another query. A scalar subquery returns one row and one column, so it can be used with comparison operators in `WHERE` or as a calculated column in `SELECT`. For example, comparing `length` with `(SELECT MAX(length) FROM film)` retains every movie tied for the maximum, unlike `ORDER BY length DESC LIMIT 1`. A one-column subquery returning many rows can be used with `IN`. An uncorrelated inner query runs independently and supplies its result to the outer query.",
    "instructions": "Select `film_id`, `title`, and `length` for every movie whose duration equals the global minimum in `film`, ordered by `film_id ASC`."
  },
  "Subconsultas correlacionadas y `EXISTS`": {
    "title": "Correlated subqueries and `EXISTS`",
    "theory": "A correlated subquery refers to a column from its outer query. For example, a movie can be compared with the average length for its own rating. `EXISTS (subquery)` becomes true as soon as a matching row is found; `NOT EXISTS` is true when none is found. Unlike `NOT IN`, `NOT EXISTS` is safe with nulls: if a `NOT IN` subquery returns even one `NULL`, comparisons can become unknown and produce no rows.",
    "instructions": "List `c.category_id` and `c.name` for the first 5 categories, ordered by `c.category_id ASC`, where at least one movie has `rating = 'NC-17'`."
  },
  "CTEs encadenadas y operaciones de conjuntos": {
    "title": "Chained CTEs and set operations",
    "theory": "A common table expression (CTE) is introduced with `WITH name AS (SELECT ...)` and acts like a temporary table for one statement. You can chain CTEs with commas; each later stage can query earlier ones, avoiding deeply nested subqueries. Set operations combine rows vertically from compatible `SELECT` queries with the same number of columns and compatible types in each position. `UNION` removes duplicates, `UNION ALL` keeps them, `INTERSECT` returns rows in both sets, and `EXCEPT` returns rows from the first set that are absent from the second.",
    "instructions": "Define a CTE named `peliculas_largas` with `film_id` and `rating` from `film` where `length >= 180`. Then query the CTE, grouping by `rating` to show `rating` and `COUNT(*) AS cantidad`, ordered by `rating ASC`."
  },
  "CTEs recursivas (`WITH RECURSIVE`) para series, calendarios y conteo sin huecos": {
    "title": "Recursive CTEs (`WITH RECURSIVE`) for series, calendars, and gap-free counts",
    "theory": "A recursive CTE can refer to itself step by step and has three required parts: a base case that produces the first row, `UNION ALL` (or `UNION`) between the base and iterative steps, and a recursive step with a stopping condition that reads the CTE and advances its value. After generating a series, use `LEFT JOIN` with transactional data to retain dates or levels with no matches. Use `COUNT(r.rental_id)`, not `COUNT(*)`, and `COALESCE(SUM(p.amount), 0.00)` so unmatched rows show zero rather than one or null. Put filters on the right-side table in `ON`, not the outer `WHERE`. In PostgreSQL, adding an integer to a `date` returns a `date`, so the recursive types remain compatible.",
    "instructions": "Although no movie in `film` has `rental_duration` equal to 1 or 2, generate a recursive `duraciones` series with `dias_alquiler` from 1 through 7 and use `LEFT JOIN film f ON f.rental_duration = d.dias_alquiler` to show `d.dias_alquiler` and `COUNT(f.film_id) AS peliculas`, ordered by `d.dias_alquiler ASC`."
  },
  "Funciones de ventana: `OVER ()` y `PARTITION BY`": {
    "title": "Window functions: `OVER ()` and `PARTITION BY`",
    "theory": "Unlike `GROUP BY`, which collapses each group into one summary row, a window function calculates an aggregate over related rows while returning one row for every original record. The basic syntax is `function(...) OVER ([PARTITION BY col] [ORDER BY ...])`. `OVER ()` uses all rows that passed `WHERE` as one global window; `OVER (PARTITION BY rating)` splits rows by rating and restarts the calculation in each partition. Window functions run after `WHERE` and `GROUP BY`, but before `ORDER BY` and `LIMIT`. To calculate over the full population and then filter displayed rows, calculate the window in a CTE and filter outside it. Window functions cannot appear in `WHERE` or `HAVING`; use a CTE or subquery to filter their results.",
    "instructions": "For rows in `payment` with `payment_id <= 16053`, ordered by `payment_id ASC`, show `payment_id`, `amount`, and the total of those 4 payments as `total_muestra` using `OVER ()`."
  },
  "Ranking determinista: `ROW_NUMBER`, `RANK`, `DENSE_RANK`": {
    "title": "Deterministic ranking: `ROW_NUMBER`, `RANK`, `DENSE_RANK`",
    "theory": "PostgreSQL provides three window ranking functions whose ordering is defined inside `OVER ([PARTITION BY ...] ORDER BY ...)`. `ROW_NUMBER()` assigns unique consecutive integers even to ties; include a primary key as the last ordering criterion to make ties reproducible. `RANK()` gives tied rows the same rank and leaves gaps afterward, while `DENSE_RANK()` gives ties the same rank without gaps. To get the top N rows per group, calculate `ROW_NUMBER() OVER (PARTITION BY group ORDER BY metric DESC, primary_key ASC)` in a CTE, then filter `WHERE row_number <= N` outside it.",
    "instructions": "Number the 5 longest movies in `film`, showing `film_id`, `title`, `length`, and `ROW_NUMBER() OVER (ORDER BY length DESC, film_id ASC) AS fila`, ordered by `fila ASC` (`LIMIT 5`)."
  },
  "`LAG`, `LEAD`, acumulados y arquitectura SQL": {
    "title": "`LAG`, `LEAD`, running totals, and SQL architecture",
    "theory": "`LAG(expr)` reads the preceding row according to a window's `ORDER BY` and returns `NULL` on the first row; `LEAD(expr)` reads the next row and returns `NULL` on the last. A running total uses `SUM(expr) OVER (ORDER BY ... ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW)`. Specify the `ROWS` frame to accumulate one row at a time instead of allowing the default `RANGE` frame to combine tied rows. The read-only sandbox accepts `SELECT` and `WITH ... SELECT`; DDL and DML are studied conceptually. DDL defines schema and constraints (`CREATE TABLE`, `ALTER TABLE`, `DROP TABLE`); DML changes data (`INSERT`, `UPDATE`, `DELETE`), and updates/deletes need precise `WHERE` clauses. B-tree indexes speed equality, range, and prefix searches at a write and storage cost. Normalization organizes atomic values and removes partial and transitive dependencies (1NF, 2NF, 3NF). ACID transactions provide atomicity, consistency, isolation, and durability, using `BEGIN`, `COMMIT`, or `ROLLBACK`.",
    "instructions": "For the first 4 payments for customer `customer_id = 1`, ordered by `payment_date ASC, payment_id ASC`, show `payment_id`, `amount`, and the previous payment amount under alias `pago_anterior`."
  },
  "Ventanas avanzadas (`NTILE`, `FIRST_VALUE`, `LAST_VALUE`), Vistas y diagnóstico `EXPLAIN`": {
    "title": "Advanced windows (`NTILE`, `FIRST_VALUE`, `LAST_VALUE`), views, and `EXPLAIN` diagnostics",
    "theory": "`NTILE(n) OVER (ORDER BY ...)` divides ordered rows into n nearly even groups; when the row count is not divisible by n, earlier groups receive an extra row, so include a unique tie-breaker in the ordering. `FIRST_VALUE(expr)` returns the expression from the first row in the current window frame. With `ORDER BY` and no explicit frame, the default frame ends at the current row and its peers, so `LAST_VALUE` often returns the current row; specify `ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING` to reach the partition's end. A standard view stores a named query and reflects current data when read; a materialized view stores its result until refreshed. `EXPLAIN (COSTS OFF)` shows the planner's strategy: a sequential scan reads the table, while index scans use an available B-tree index. In the read-only sandbox, view creation, refresh, and currently `EXPLAIN` are conceptual topics rather than executable statements.",
    "instructions": "Classify movies in `film` with `rating = 'NC-17'` and `film_id <= 35` into 4 quartiles (`cuartil`) using `NTILE(4) OVER (ORDER BY length ASC, film_id ASC)`. Show `film_id`, `title`, `length`, and `cuartil`, ordered by `length ASC, film_id ASC`."
  }
};

export const englishTranslation: CurriculumTranslationSeed = {
  language: { name: 'SQL' },
  sections: Object.fromEntries(sectionSeeds.map((section, sectionIndex) => {
    const sectionTranslation = sectionCopy[sectionIndex];
    const lessonCopiesForSection = lessonCopies[sectionIndex] ?? [];
    const questions = questionCopies[sectionIndex] ?? [];
    const tasks = practicalCopies[sectionIndex] ?? [];
    return [section.concept.slug, {
      title: sectionTranslation.title,
      description: sectionTranslation.description,
      lessons: Object.fromEntries(section.lessons.map((lesson, lessonIndex) => {
        const copy = lessonCopiesForSection[lessonIndex];
        const nested = nestedCopies[sectionIndex]?.[lessonIndex];
        const prose = proseCopies[sectionIndex]?.[lessonIndex];
        const overlay = legacyLessonCopies[lesson.title];
        const exampleCopies = copy?.examples ?? nested?.examples;
        const exerciseCopies = copy?.exercises ?? nested?.exercises;
        const examples = exampleCopies
          ? Object.fromEntries((lesson.content.examples ?? []).map((example, index) => [example.id, exampleCopies[index]]))
          : undefined;
        const exercises = exerciseCopies
          ? Object.fromEntries((lesson.content.exercises ?? []).map((exercise, index) => [exercise.id, exerciseCopies[index]]))
          : undefined;
        return [lesson.title, {
          ...(copy?.title || overlay?.title ? { title: copy?.title ?? overlay?.title } : {}),
          content: {
            ...(copy?.theory || overlay?.theory ? { theory: copy?.theory ?? overlay?.theory } : {}),
            ...(copy?.context || prose?.context ? { context: copy?.context ?? prose?.context } : {}),
            ...(copy?.comparison || prose?.comparison ? { comparison: copy?.comparison ?? prose?.comparison } : {}),
            ...(copy?.instructions || overlay?.instructions ? { instructions: copy?.instructions ?? overlay?.instructions } : {}),
            ...(examples ? { examples } : {}),
            ...(exercises ? { exercises } : {}),
          },
        }];
      })),
      ...(section.exam ? {
        exam: {
          title: sectionTranslation.examTitle,
          description: sectionTranslation.examDescription,
          ...(questions.length ? {
            theoryQuestions: Object.fromEntries(section.exam.theoryQuestions.map((question, index) => [question.id, questions[index]])),
          } : {}),
          ...(tasks.length ? {
            practicalTasks: Object.fromEntries(section.exam.practicalTasks.map((task, index) => [task.id, tasks[index]])),
          } : {}),
        },
      } : {}),
    }];
  })),
};
