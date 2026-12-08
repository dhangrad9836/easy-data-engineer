/* Week 2: pipelines, quality, delivery, portfolio. */

window.WEEK2 = [
  {
    id: 8,
    week: 2,
    title: "Python for People Who Chart",
    short: "Python basics",
    tag: "Python",
    minutes: 100,
    goal: "Write a small, readable Python script that reads a CSV, checks it, and writes Parquet — the first real component of your pipeline.",
    bridge: "A nursing flowsheet is a template that makes sure the same observations are captured the same way every shift. A script is the same idea for a computer: the steps are written down, so they happen identically every time.",
    sections: [
      {
        h: "Why Python at all, when SQL is the main event",
        p: [
          "SQL is unbeatable inside a database. Python is what you use to <em>get data into</em> the database, call an API, move files, or send a Slack message when a load fails.",
          "You do not need to be a software engineer. You need scripts that a colleague can read, run, and trust. That is a much smaller skill set than people pretend."
        ]
      },
      {
        h: "Environments: one folder, one set of packages",
        p: [
          "A virtual environment stops one project's packages from breaking another. Create it once per project."
        ],
        code: {
          lang: "bash",
          text: "python -m venv .venv\n# Windows: .venv\\Scripts\\activate\n# Mac/Linux: source .venv/bin/activate\npip install duckdb pandas pyarrow\npip freeze > requirements.txt"
        },
        note: "<strong>Commit <code>requirements.txt</code>, never <code>.venv/</code>.</strong> That file is how anyone (including future you) rebuilds the environment."
      },
      {
        h: "The ten percent of Python you actually need",
        list: [
          "Variables, strings, numbers, f-strings: <code>f\"Loaded {n} rows\"</code>",
          "Lists and dictionaries: ordered collections and key→value lookups",
          "Loops and comprehensions: doing something to every row or file",
          "Functions: <code>def check_row_count(...)</code> with a clear name and one job",
          "<code>try/except</code>: handle a missing file without a wall of red text",
          "<code>pathlib</code>: file paths that work on every operating system"
        ],
        code: {
          lang: "python",
          text: "from pathlib import Path\nimport duckdb\n\ndef count_rows(path: Path) -> int:\n    result = duckdb.sql(f\"SELECT COUNT(*) FROM '{path}'\").fetchone()\n    return int(result[0])\n\ncsv_path = Path(\"data/encounters.csv\")\nif not csv_path.exists():\n    raise SystemExit(f\"Missing input: {csv_path}\")\n\nn = count_rows(csv_path)\nprint(f\"encounters.csv has {n} rows\")\n\n# Convert to Parquet — smaller, typed, and fast to query\nduckdb.sql(f\"COPY (SELECT * FROM '{csv_path}') TO 'build/encounters.parquet' (FORMAT PARQUET)\")"
        }
      },
      {
        h: "Errors you will meet today, and what they mean",
        list: [
          "<code>ModuleNotFoundError</code> — the package is not installed in the active environment. Activate the venv, then pip install.",
          "<code>FileNotFoundError</code> — the path is relative to where you <em>ran</em> the script, not where the script lives. Print <code>Path.cwd()</code>.",
          "<code>SyntaxError</code> — a missing colon, quote, or bracket. Read the caret line; it points at the spot.",
          "A column of numbers arriving as text — that is a data type problem, and it is exactly what the staging layer exists to fix."
        ]
      },
      {
        h: "One rule: make it boring",
        p: [
          "Clear names, small functions, printed row counts, and an obvious entry point. Clever code is a liability in a pipeline that someone else has to fix at 6am."
        ]
      }
    ],
    lab: {
      title: "Extract: CSV in, Parquet out",
      steps: [
        "Create and activate <code>.venv</code>, then <code>pip install duckdb pyarrow</code> and save <code>requirements.txt</code>.",
        "Create <code>data/encounters.csv</code> with at least 10 synthetic rows: encounter_id, patient_id, department, admit_date, discharge_date, los_days.",
        "Write <code>pipeline/extract.py</code> that: checks the file exists, prints row count, prints the first 3 rows, writes <code>build/encounters.parquet</code>.",
        "Run it twice. The output must be identical both times — same rows, no duplicates.",
        "Add <code>build/</code> to <code>.gitignore</code>, commit the script and requirements, and add a two-line 'How to run' to the README."
      ],
      deliverable: "<code>pipeline/extract.py</code> + <code>requirements.txt</code>, and a README line that runs it."
    },
    quiz: [
      {
        q: "Why write Parquet instead of keeping everything as CSV?",
        options: [
          "It stores data types, is far smaller, and is much faster to query",
          "It is human-readable in a text editor",
          "It is the only format DuckDB understands",
          "It automatically removes duplicates"
        ],
        correct: 0,
        why: "CSV is a text file pretending to be a table. Parquet is a real columnar table with types and compression."
      },
      {
        q: "Your script raises ModuleNotFoundError after you installed the package. Most likely cause?",
        options: [
          "You installed it in a different environment than the one running the script",
          "Python is broken",
          "The package does not exist",
          "You need to restart your computer"
        ],
        correct: 0,
        why: "Check which Python is active (pip -V and python -V should point at the same place), then install again inside the venv."
      }
    ],
    resources: [
      { label: "Python tutorial (official)", url: "https://docs.python.org/3/tutorial/", why: "sections 3–5 are all you need today" },
      { label: "DuckDB Python API", url: "https://duckdb.org/docs/stable/clients/python/overview", why: "read CSV and write Parquet in one line" },
      { label: "Apache Parquet", url: "https://parquet.apache.org/docs/overview/", why: "what the format actually is" }
    ]
  },

  {
    id: 9,
    week: 2,
    title: "Build the Pipeline: Extract, Load, Transform",
    short: "Build the pipeline",
    tag: "Pipelines",
    minutes: 120,
    goal: "Turn loose scripts into a layered, re-runnable pipeline where raw data is preserved and every clean table has a stated job.",
    bridge: "This is medication reconciliation: same inputs, same checks, same order, every shift, so nothing is given twice or missed. A pipeline that behaves differently each run is a medication error waiting to happen.",
    sections: [
      {
        h: "Three layers, three jobs",
        list: [
          "<strong>Raw</strong> — an exact copy of the source, never edited. Your evidence when a number is questioned.",
          "<strong>Staging</strong> — one clean model per source table: types cast, duplicates removed, columns renamed consistently.",
          "<strong>Marts</strong> — business-facing tables: <code>mart_readmissions</code>, <code>mart_department_summary</code>. Small, tested, documented."
        ],
        code: {
          lang: "text",
          text: "pipeline/\n  extract.py          # source -> build/raw/*.parquet\n  run_pipeline.py     # raw -> staging -> marts\n  sql/\n    stg_encounters.sql\n    stg_patients.sql\n    dim_patient.sql\n    fact_encounters.sql\n    mart_readmissions.sql\ntests/\n  01_no_duplicate_encounters.sql\n  02_readmission_rate_in_range.sql"
        }
      },
      {
        h: "Idempotency: the one property that makes you trusted",
        p: [
          "A pipeline is <strong>idempotent</strong> when running it twice produces the same result as running it once. In practice that means every model either <code>CREATE OR REPLACE</code>s its output or deletes-and-inserts a defined partition.",
          "Test it out loud: run the pipeline twice, then <code>SELECT COUNT(*)</code> on each mart. The number must not double."
        ],
        code: {
          lang: "python",
          text: "# run_pipeline.py (simplified)\nfrom pathlib import Path\nimport duckdb\n\nLAYERS = [\n    (\"sql/stg_patients.sql\",      \"staging.stg_patients\"),\n    (\"sql/stg_encounters.sql\",    \"staging.stg_encounters\"),\n    (\"sql/fact_encounters.sql\",   \"marts.fact_encounters\"),\n    (\"sql/mart_readmissions.sql\", \"marts.mart_readmissions\"),\n]\n\ncon = duckdb.connect(\"de.duckdb\")\ncon.execute(\"CREATE SCHEMA IF NOT EXISTS staging\")\ncon.execute(\"CREATE SCHEMA IF NOT EXISTS marts\")\n\nfor sql_file, _ in LAYERS:\n    con.execute(Path(sql_file).read_text())\n    print(f\"built {sql_file}\")\n\nprint(\"row counts:\", con.execute(\"SELECT COUNT(*) FROM marts.fact_encounters\").fetchone())"
        },
        note: "Each SQL file should start with <code>CREATE OR REPLACE TABLE ... AS SELECT ...</code>. Simple, idempotent, and easy for a reviewer to follow."
      },
      {
        h: "Full refresh first, incremental later",
        p: [
          "Full refresh rebuilds the whole table every run. For 22 rows, or even 2 million, that is completely fine and much easier to reason about.",
          "<strong>Incremental</strong> loads only process new or changed rows, using a watermark (<code>WHERE updated_at &gt; (SELECT MAX(loaded_at) FROM ...)</code>). It is faster and harder: late-arriving data, updates, and backfills all become problems.",
          "Say this in an interview and you sound senior: 'I started with a full refresh for simplicity and correctness; I would move to incremental once volume or cost justified the extra complexity.'"
        ]
      },
      {
        h: "Secrets and configuration never live in code",
        list: [
          "Connection strings, passwords and API keys go in environment variables or a secret store — never in a committed file.",
          "Commit a <code>.env.example</code> with empty values so the next person knows what to set.",
          "Add <code>.env</code> and <code>*.duckdb</code> to <code>.gitignore</code> before your first commit, not after.",
          "Anything that changes between environments (paths, dates, limits) belongs in config, not scattered through SQL."
        ]
      }
    ],
    lab: {
      title: "A pipeline you can run twice",
      steps: [
        "Create <code>pipeline/sql/</code> with <code>stg_patients.sql</code> and <code>stg_encounters.sql</code>, each casting types, trimming text, and using <code>CREATE OR REPLACE TABLE</code>.",
        "Add <code>fact_encounters.sql</code>: derived <code>los_days</code>, a date key, and a surrogate <code>encounter_key</code>.",
        "Add <code>mart_readmissions.sql</code> using the readmission definition you wrote on Day 5.",
        "Write <code>pipeline/run_pipeline.py</code> to run the files in order and print a row count per table.",
        "Run it twice. Paste both row counts into <code>docs/pipeline.md</code> as proof of idempotency, and explain in one sentence why the counts matched.",
        "Commit."
      ],
      deliverable: "<code>pipeline/</code> that builds staging and marts, runs twice safely, and row counts logged in <code>docs/pipeline.md</code>."
    },
    quiz: [
      {
        q: "What makes a pipeline idempotent?",
        options: [
          "Re-running it produces the same output, not duplicates",
          "It runs quickly",
          "It uses Python",
          "It deletes the raw data"
        ],
        correct: 0,
        why: "Create-or-replace, or a defined delete-and-insert window. The test is: run twice, count rows."
      },
      {
        q: "Where should the warehouse password live?",
        options: [
          "In an environment variable or secret store, never committed",
          "In the SQL file, above the query",
          "In the README so the team can find it",
          "In a comment in run_pipeline.py"
        ],
        correct: 0,
        why: "Secrets in git are permanent. Use environment variables locally and repository secrets in CI."
      }
    ],
    resources: [
      { label: "dbt: staging models", url: "https://docs.getdbt.com/best-practices/how-we-structure/2-staging", why: "why staging exists, from the people who popularised it" },
      { label: "DuckDB: CREATE TABLE", url: "https://duckdb.org/docs/stable/sql/statements/create_table", why: "create-or-replace syntax" },
      { label: "The Twelve-Factor App: config", url: "https://12factor.net/config", why: "the classic argument for environment variables" }
    ]
  },

  {
    id: 10,
    week: 2,
    title: "Make It Run Without You: Orchestration",
    short: "Scheduling",
    tag: "Orchestration",
    minutes: 100,
    goal: "Schedule your pipeline with GitHub Actions, trigger it manually, and understand what a real orchestrator adds.",
    bridge: "A hospital does not rely on someone remembering to check the crash cart every morning. It is scheduled, logged, and signed. A pipeline that runs when someone remembers is not a pipeline; it is a hope.",
    sections: [
      {
        h: "What scheduling actually buys you",
        list: [
          "<strong>Timing</strong> — runs at 06:00 whether or not you are awake.",
          "<strong>Logs</strong> — every run has a record of what happened, so 'did it run?' has an answer.",
          "<strong>Failure visibility</strong> — a red run is better than a quietly stale dashboard.",
          "<strong>Retries</strong> — transient network problems stop being your problem.",
          "<strong>History</strong> — you can see that last Tuesday's run took four times as long."
        ]
      },
      {
        h: "GitHub Actions in five pieces",
        p: [
          "A workflow is a YAML file in <code>.github/workflows/</code>. It has a trigger, a job, a machine, and steps. That is genuinely all you need to start."
        ],
        code: {
          lang: "yaml",
          text: "name: daily-pipeline\n\non:\n  workflow_dispatch:        # a manual Run button\n  schedule:\n    - cron: \"0 6 * * *\"      # 06:00 UTC every day\n\npermissions:\n  contents: read\n\njobs:\n  build:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v4\n      - uses: actions/setup-python@v5\n        with:\n          python-version: \"3.12\"\n      - run: pip install -r requirements.txt\n      - run: python pipeline/run_pipeline.py\n      - run: python tests/run_tests.py"
        },
        note: "<strong>cron is UTC.</strong> '0 6 * * *' is 06:00 UTC — 1am in New York during winter. Say the timezone out loud in your README so nobody has to guess."
      },
      {
        h: "When GitHub Actions is not enough",
        list: [
          "<strong>Airflow / Dagster / Prefect</strong> — real orchestrators: dependencies between tasks, backfills, retries per task, a UI of runs.",
          "<strong>dbt Cloud / your warehouse scheduler</strong> — SQL transforms with scheduling and tests built in.",
          "Signs you have outgrown Actions: dozens of interdependent pipelines, SLA alerts, per-task retries, or a team that needs a shared view.",
          "For a portfolio project, Actions is ideal: free, visible, and it proves you understand triggers and logs without pretending to run production infrastructure."
        ]
      },
      {
        h: "Airflow vocabulary you can learn in three minutes",
        list: [
          "<strong>DAG</strong> — a directed acyclic graph: tasks with dependencies and no loops. 'Load, then stage, then test.'",
          "<strong>Task</strong> — one unit of work, e.g. <code>load_encounters</code>.",
          "<strong>Operator</strong> — the template a task is built from (Python, SQL, HTTP).",
          "<strong>Sensor</strong> — waits for something, like a file arriving.",
          "<strong>Backfill</strong> — run the same logic for past dates. The reason idempotency matters."
        ]
      }
    ],
    lab: {
      title: "Ship a scheduled workflow",
      steps: [
        "Add <code>.github/workflows/pipeline.yml</code> with both <code>workflow_dispatch</code> and a daily <code>schedule</code>.",
        "Push, open the Actions tab, click <strong>Run workflow</strong>, and watch it start.",
        "Read the log like a professional: find the step that ran, the row counts printed, and the total duration.",
        "Break something on purpose (rename an input file), push, run again, and read the failure. Screenshot the red run — this is evidence of understanding, not shame.",
        "Fix it, get a green run, and paste the run link into <code>docs/pipeline.md</code> with the cron expression and its timezone.",
        "Commit."
      ],
      deliverable: "A green GitHub Actions run link in <code>docs/pipeline.md</code>, plus one sentence on what the schedule means in local time."
    },
    quiz: [
      {
        q: "Your workflow says cron: '0 6 * * *'. When does it run?",
        options: [
          "06:00 UTC — convert to your local timezone",
          "06:00 in your laptop's timezone",
          "Every 6 hours",
          "Six minutes after midnight"
        ],
        correct: 0,
        why: "GitHub Actions schedules in UTC. Misreading this is why 'the dashboard was late' happens."
      },
      {
        q: "What is a DAG in orchestration?",
        options: [
          "A set of tasks with dependencies and no cycles",
          "A type of database index",
          "A file format for Parquet",
          "A SQL window function"
        ],
        correct: 0,
        why: "Directed, acyclic graph. Order matters, loops are forbidden — otherwise runs would never end."
      }
    ],
    resources: [
      { label: "GitHub Actions: quickstart", url: "https://docs.github.com/en/actions/writing-workflows/quickstart", why: "the workflow file explained from scratch" },
      { label: "GitHub Actions: schedule events", url: "https://docs.github.com/en/actions/writing-workflows/choosing-when-your-workflow-runs/events-that-trigger-workflows#schedule", why: "cron syntax and UTC caveat" },
      { label: "Apache Airflow: core concepts", url: "https://airflow.apache.org/docs/apache-airflow/stable/core-concepts/index.html", why: "the vocabulary for interviews" }
    ]
  },

  {
    id: 11,
    week: 2,
    title: "Trust: Data Quality, Tests, and Privacy",
    short: "Quality & privacy",
    tag: "Data quality",
    minutes: 110,
    goal: "Add tests that catch the failures that matter, and handle data with the care a clinical background has already taught you.",
    bridge: "You have done medication error reporting and hand-hygiene audits. You know that you do not hope for quality — you measure it, with checks that fail loudly. Data quality is the same discipline pointed at tables.",
    sections: [
      {
        h: "Five tests catch most real failures",
        list: [
          "<strong>Not null</strong> — the key columns must be present. A null patient_id is a broken join waiting to happen.",
          "<strong>Unique</strong> — one row per expected grain. Duplicates double your totals.",
          "<strong>Accepted values</strong> — department is one of a known list; a typo becomes a phantom department in the report.",
          "<strong>Referential integrity</strong> — every encounter's patient exists in the patient table.",
          "<strong>Freshness / row count</strong> — today's load arrived and is not suspiciously small. A silent zero-row load is the worst failure because everything still 'works'."
        ],
        code: {
          lang: "sql",
          text: "-- A test is a query that returns the BAD rows.\n-- Healthy result: zero rows.\n\n-- 1. duplicate encounters\nSELECT encounter_id, COUNT(*) AS n\nFROM staging.stg_encounters\nGROUP BY encounter_id\nHAVING COUNT(*) > 1;\n\n-- 2. encounters with no patient\nSELECT e.encounter_id\nFROM staging.stg_encounters e\nLEFT JOIN staging.stg_patients p ON p.patient_id = e.patient_id\nWHERE p.patient_id IS NULL;\n\n-- 3. impossible values\nSELECT encounter_id, los_days\nFROM staging.stg_encounters\nWHERE los_days < 0 OR los_days > 365;"
        },
        note: "<strong>Write the test as 'return the bad rows',</strong> then assert the result is empty. It is the easiest convention to learn and the easiest for a reviewer to verify."
      },
      {
        h: "Reconciliation: the test that saves your reputation",
        p: [
          "Row counts and totals should match their source within a documented tolerance. If last night's load had 4,812 encounters in the source and 4,790 in staging, you need to know why before the CFO does.",
          "Reconciliation is not glamorous. It is the single most requested skill in healthcare data work."
        ],
        code: {
          lang: "sql",
          text: "SELECT\n  (SELECT COUNT(*) FROM raw.encounters)      AS source_rows,\n  (SELECT COUNT(*) FROM staging.stg_encounters) AS staged_rows,\n  (SELECT COUNT(*) FROM raw.encounters)\n    - (SELECT COUNT(*) FROM staging.stg_encounters) AS dropped;"
        }
      },
      {
        h: "Fail loudly, fail early",
        list: [
          "Tests run <strong>before</strong> marts are published. A dashboard built on failed data is worse than no dashboard.",
          "Non-zero exit code from the test runner fails the CI job — that is what makes the red X appear.",
          "Route failures to a human channel (email, Slack) with the test name and a link to the run.",
          "Distinguish <strong>errors</strong> (stop the pipeline) from <strong>warnings</strong> (publish, but flag). A sudden 3% row drop is a warning; a duplicate primary key is an error."
        ]
      },
      {
        h: "PHI, PII, and the minimum necessary rule",
        list: [
          "<strong>PHI</strong> — health information tied to a person. <strong>PII</strong> — anything that identifies them (name, MRN, address, dates in combination).",
          "<strong>Minimum necessary</strong> — use and expose only the fields the question requires. Your dashboard needs department and length of stay, not names.",
          "<strong>De-identification</strong> — remove direct identifiers and be careful with quasi-identifiers (age + ZIP + admission date can re-identify people).",
          "<strong>HIPAA</strong> in the US governs this; GDPR and local law apply elsewhere. You are not the compliance officer, but you must know when to ask one.",
          "Practical: synthetic data in public repos, secrets in environment variables, access limited to those who need it, and audit logs on who queried what."
        ],
        note: "A capstone that openly says 'this uses synthetic data because real PHI must never sit in a public repo' signals maturity. Hiring managers notice."
      }
    ],
    lab: {
      title: "Six tests and one honest document",
      steps: [
        "Create <code>tests/</code> with at least six <code>.sql</code> files, each returning bad rows: duplicates, null keys, orphan encounters, invalid department, negative length of stay, and a fresh-load row-count check.",
        "Write <code>tests/run_tests.py</code>: run each file, fail with a non-zero exit code if any returns rows, print a pass/fail line per test.",
        "Run it in the GitHub Actions workflow <em>before</em> the dashboard build step.",
        "Prove one test works: temporarily insert a duplicate row, watch the test fail, then remove it.",
        "Write <code>docs/privacy.md</code>: what data you use (synthetic), what you would need to change for real PHI, and who would approve access.",
        "Commit."
      ],
      deliverable: "<code>tests/</code> with six real checks, a runner that fails CI, and <code>docs/privacy.md</code>."
    },
    quiz: [
      {
        q: "How should a data quality test be written?",
        options: [
          "As a query that returns the bad rows; zero rows means healthy",
          "As a query that returns the good rows; any rows means healthy",
          "As a Python print statement",
          "As a comment in the SQL file"
        ],
        correct: 0,
        why: "Returning the bad rows makes failures self-explanatory: the output is literally the problem."
      },
      {
        q: "Why is a zero-row load more dangerous than a failing load?",
        options: [
          "Everything downstream 'succeeds' and publishes empty or stale results silently",
          "It uses more memory",
          "It always breaks the database",
          "It cannot be tested"
        ],
        correct: 0,
        why: "A failure page gets attention. An empty success looks normal until someone presents the number."
      }
    ],
    resources: [
      { label: "dbt: data tests", url: "https://docs.getdbt.com/docs/build/data-tests", why: "the standard vocabulary for not-null, unique, relationships" },
      { label: "Great Expectations", url: "https://greatexpectations.io/", why: "what a mature quality framework looks like" },
      { label: "HHS: de-identification guidance", url: "https://www.hhs.gov/hipaa/for-professionals/special-topics/de-identification/index.html", why: "the actual rule, not a blog summary" }
    ]
  },

  {
    id: 12,
    week: 2,
    title: "Serve It: Marts, Metrics, and a Dashboard People Trust",
    short: "Dashboard",
    tag: "Delivery",
    minutes: 110,
    goal: "Publish a small, honest dashboard built from your marts, with metric definitions written down beside it.",
    bridge: "You have sat in meetings where two reports disagreed and the conversation stopped being about patients. You are now the person who prevents that — by owning one definition and one table.",
    sections: [
      {
        h: "A dashboard is an argument, not a decoration",
        p: [
          "Every chart should answer a decision someone actually makes: where to put staff, which unit needs a review, whether a programme is working.",
          "If a chart does not change a decision, delete it. Six honest numbers beat thirty that nobody reads."
        ]
      },
      {
        h: "One metric, one definition, one place",
        p: [
          "A <strong>metric layer</strong> is a fancy name for a simple rule: the readmission rate is calculated in <code>mart_readmissions</code>, documented in <code>docs/metrics.md</code>, and every dashboard reads it from there.",
          "The moment a second query computes the same metric differently, you have two truths and a future argument."
        ],
        code: {
          lang: "markdown",
          text: "## 30-day readmission rate\n\nDefinition: percentage of index inpatient discharges followed by\nanother inpatient admission for the same patient within 30 days.\n\nNumerator: readmission encounters in mart_readmissions\nDenominator: index discharges (encounters with a discharge date,\nexcluding the readmissions themselves)\nExcludes: transfers between units, same-day returns (optional)\nWindow: <= 30 days, inclusive\nSource: marts.fact_encounters\nOwner: you\nLast reviewed: today"
        }
      },
      {
        h: "Make numbers legible",
        list: [
          "Round to one decimal. '4.4 days' is a decision; '4.3636' is a distraction.",
          "Always show the denominator or the comparison. '12 readmissions' means nothing without 'of 22 discharges'.",
          "Label units and dates. A number without a period is a rumour.",
          "Sort bars by value, not alphabetically, unless the order itself carries meaning.",
          "Put the definition or a link to it directly on the page."
        ]
      },
      {
        h: "Publish without a server",
        p: [
          "Your marts are small files. Export them to JSON in the pipeline, then let a static HTML page read that JSON. GitHub Pages serves it for free, and there is no backend to break.",
          "This is a legitimate architecture for internal reporting on modest data, not a toy: a build step, a versioned artefact, and a static front end."
        ],
        code: {
          lang: "python",
          text: "# in the pipeline, after marts are built\nimport json, duckdb\n\ncon = duckdb.connect(\"de.duckdb\")\nrows = con.execute(\"\"\"\n  SELECT department, encounters, readmission_rate_pct\n  FROM marts.mart_department_summary\n  ORDER BY readmission_rate_pct DESC\n\"\"\").fetchall()\n\npayload = [\n    {\"department\": r[0], \"encounters\": r[1], \"rate\": float(r[2])}\n    for r in rows\n]\nopen(\"dashboard/data.json\", \"w\").write(json.dumps(payload, indent=2))"
        },
        note: "Commit the generated JSON so the page works on GitHub Pages. The pipeline regenerating it is what keeps it honest."
      }
    ],
    lab: {
      title: "Build and publish the dashboard",
      steps: [
        "Create <code>mart_department_summary.sql</code>: department, encounter count, average length of stay, readmission count and rate.",
        "Export it to <code>dashboard/data.json</code> from the pipeline.",
        "Build <code>dashboard/index.html</code>: a title, the period covered, three KPI cards (encounters, avg LOS, readmission rate), and a bar list by department. Plain HTML/CSS/JS is enough — no framework.",
        "Put a one-line definition under the readmission rate, linking to <code>docs/metrics.md</code>.",
        "Enable GitHub Pages (Settings → Pages → deploy from <code>main</code>, root) and confirm the dashboard loads at your public URL.",
        "Add the live link to your README, at the top."
      ],
      deliverable: "A live dashboard URL on GitHub Pages, linked from your README, built from your marts."
    },
    quiz: [
      {
        q: "What makes a dashboard metric trustworthy?",
        options: [
          "One documented definition, computed in one place, used by every consumer",
          "A colourful chart",
          "Being refreshed every minute",
          "Having many filters"
        ],
        correct: 0,
        why: "Trust comes from a single definition and a tested source, not from visual polish."
      },
      {
        q: "Why export marts to JSON for a static dashboard?",
        options: [
          "It removes the need for a server while keeping the numbers generated by the pipeline",
          "JSON is faster than SQL",
          "It encrypts the data",
          "GitHub Pages can run Python"
        ],
        correct: 0,
        why: "Static hosting plus a generated data file is a real, low-cost reporting pattern. The pipeline remains the only writer."
      }
    ],
    resources: [
      { label: "GitHub Pages: publishing from a branch", url: "https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site", why: "the exact steps to go live" },
      { label: "dbt: metrics overview", url: "https://docs.getdbt.com/docs/build/build-metrics-intro", why: "how teams formalise definitions" },
      { label: "Storytelling with Data (blog)", url: "https://www.storytellingwithdata.com/blog", why: "chart choices that survive a meeting" }
    ]
  },

  {
    id: 13,
    week: 2,
    title: "Scale, Cost, and Interview Day",
    short: "Scale & interviews",
    tag: "Career",
    minutes: 100,
    goal: "Understand what changes at scale, and prepare answers that turn your clinical background into a hiring advantage.",
    bridge: "You have explained a complex clinical situation to a worried family in plain language. That is the same skill as explaining a pipeline to a product manager — and it is rarer in engineering than SQL is.",
    sections: [
      {
        h: "What actually changes when data gets big",
        list: [
          "<strong>File format</strong> — CSV reads every column. Parquet is columnar and compressed: reading two columns of a hundred costs a fraction of the I/O.",
          "<strong>Partitioning</strong> — split by date (<code>year=2025/month=04/</code>) so a query for April reads only April. This is the single biggest cost lever in most warehouses.",
          "<strong>Column pruning and predicate pushdown</strong> — select only what you need, filter early, and let the engine skip files.",
          "<strong>Joins at scale</strong> — broadcast the small table, partition on the join key, and avoid joining two huge tables on a non-key expression.",
          "<strong>Cost</strong> — in BigQuery/Snowflake you pay for bytes scanned or compute time. A careless <code>SELECT *</code> on a decade of data is a real invoice."
        ],
        note: "You do not need to operate a petabyte cluster to answer these questions well. You need to know why the choices exist."
      },
      {
        h: "Batch, streaming, and honest trade-offs",
        p: [
          "Batch is simpler, cheaper, and easier to test. Streaming is fresher, more complex, and harder to reason about when something arrives late or twice.",
          "A good interview answer names the requirement first: 'If the alarm must fire in seconds, stream. If the number is reviewed daily, batch — and spend the saved effort on tests.'"
        ]
      },
      {
        h: "The interview bank",
        p: ["Answer these out loud, in your own words, with your project as the example. Two sentences each is enough."],
        list: [
          "<strong>What is the difference between a data lake and a warehouse?</strong> — Lake: cheap files, flexible, needs discipline. Warehouse: structured, fast SQL, governed. Lakehouse blends them.",
          "<strong>Explain ETL vs ELT.</strong> — Where the transform happens. ELT keeps raw data and transforms in the warehouse with SQL.",
          "<strong>What is a star schema?</strong> — A fact table of events surrounded by dimensions of context; designed for analytical reads.",
          "<strong>How do you handle duplicate records?</strong> — Define the grain, dedupe deterministically (<code>ROW_NUMBER</code> by a timestamp), test uniqueness, and make the load idempotent.",
          "<strong>What is an idempotent pipeline and why does it matter?</strong> — Re-running gives the same result; it makes retries and backfills safe.",
          "<strong>How do you test data quality?</strong> — Not-null, unique, accepted values, referential integrity, freshness, reconciliation; tests return bad rows and fail the run.",
          "<strong>What is a window function?</strong> — A calculation across related rows that keeps each row, e.g. <code>ROW_NUMBER()</code>, <code>LAG()</code>.",
          "<strong>How would you debug a pipeline that produced wrong totals?</strong> — Check row counts at each layer, look for fan-out in joins, verify the metric definition, then trace the specific rows.",
          "<strong>Batch or streaming for this use case?</strong> — Name the latency requirement, then the trade-off in cost and complexity.",
          "<strong>How do you handle PHI?</strong> — Minimum necessary, de-identification, access control, audit logging, and never real PHI in a public repo.",
          "<strong>What happens if the source schema changes?</strong> — Tests and contracts catch it; fail loudly, version the change, notify consumers.",
          "<strong>Tell me about a data problem you solved.</strong> — Your capstone: the definition you chose, the bug you found, the test you added."
        ]
      },
      {
        h: "Turning 'I was a clinician' into an advantage",
        list: [
          "Do not apologise for the career change. Lead with what it gives you: domain context, data literacy, and the habit of verifying.",
          "<strong>Say:</strong> 'I spent years as the person who needed these numbers to be right, so I design for the consumer, not just the schema.'",
          "<strong>Say:</strong> 'I have worked inside systems where a definition error becomes a clinical error, so I document metrics and test data before publishing.'",
          "Bring one artefact, not adjectives: a live dashboard and a repo with tests beats a certificate.",
          "Be honest about level. Junior or analytics-engineer roles are the realistic entry point; the capstone plus clinical domain can justify more."
        ]
      }
    ],
    lab: {
      title: "Answer the bank, in writing",
      steps: [
        "Create <code>docs/interview-notes.md</code> and answer all twelve questions in two or three sentences each — your words, your project as the example.",
        "Write three STAR stories (Situation, Task, Action, Result), 150 words each: a data quality catch, a definition disagreement, and a deadline you protected.",
        "Record yourself answering three of them. Do not script it — the goal is to hear yourself be clear.",
        "Add a 'Trade-offs I made' section to your README: full refresh vs incremental, Type 1 vs Type 2 dimensions, batch vs streaming.",
        "Commit."
      ],
      deliverable: "<code>docs/interview-notes.md</code> with twelve answers and three STAR stories, plus a trade-offs section in the README."
    },
    quiz: [
      {
        q: "Which lever usually reduces warehouse query cost the most?",
        options: [
          "Partitioning tables by date and selecting only needed columns",
          "Adding more indexes to every column",
          "Storing data as CSV",
          "Joining more tables together"
        ],
        correct: 0,
        why: "Fewer bytes scanned is the dominant factor in columnar warehouses. Partitioning plus column pruning is the core technique."
      },
      {
        q: "Best answer to 'why did you move from clinical work into data?'",
        options: [
          "Connect your domain knowledge to a concrete artefact you built and can show",
          "Say you wanted a higher salary",
          "Say healthcare was too stressful",
          "Avoid the question and talk about SQL"
        ],
        correct: 0,
        why: "A short, specific bridge from context to evidence is far stronger than a justification or an apology."
      }
    ],
    resources: [
      { label: "Data Engineering Zoomcamp", url: "https://github.com/DataTalksClub/data-engineering-zoomcamp", why: "go deeper on batch, streaming and orchestration" },
      { label: "DuckDB: Parquet overview", url: "https://duckdb.org/docs/stable/data/parquet/overview", why: "columnar formats in practice" },
      { label: "BigQuery: partitioning and clustering", url: "https://cloud.google.com/bigquery/docs/partitioned-tables", why: "the cost lesson, from a vendor that bills by bytes" }
    ]
  },

  {
    id: 14,
    week: 2,
    title: "Ship It: Case Study, Portfolio, and the Next 30 Days",
    short: "Ship the portfolio",
    tag: "Launch",
    minutes: 120,
    goal: "Finish the capstone, write the case study, publish it, and leave with a repeating weekly plan instead of a finished course.",
    bridge: "At discharge you do not hand over a pile of observations. You write a summary someone can act on: what happened, what changed, what to watch. Your case study is that discharge summary for your career change.",
    sections: [
      {
        h: "The case study is the product",
        p: [
          "Hiring managers spend two minutes on a repo. They read the top of the README, look for a live link, skim the architecture, and check whether there are tests. Everything else is optional.",
          "Structure it as: problem → data → design → quality → result → trade-offs → what I would do next. Six hundred words is plenty."
        ]
      },
      {
        h: "What gets you shortlisted",
        list: [
          "A <strong>live link</strong> that works without a login.",
          "<strong>One screenshot</strong> of the dashboard in the README — people decide visually.",
          "A <strong>diagram</strong> of the pipeline: source → raw → staging → marts → dashboard.",
          "Evidence of <strong>tests</strong> and a green scheduled run.",
          "A <strong>definition</strong> of the metric, with the exclusions named.",
          "Honest <strong>trade-offs</strong>: what you simplified and what you would change with more time.",
          "Clean commits with readable messages. Not a hundred 'update' commits."
        ]
      },
      {
        h: "The two-minute walkthrough",
        list: [
          "0:00 — the question: 'Can we identify 30-day readmissions and see which departments carry the highest rate?'",
          "0:20 — the data and the definition, including exclusions.",
          "0:50 — the pipeline, layer by layer, one sentence each.",
          "1:15 — the dashboard, one real number read aloud.",
          "1:35 — the test that caught a real bug (tell the story).",
          "1:50 — the trade-off and what you would do next.",
          "Practise twice. This is also your interview answer."
        ]
      },
      {
        h: "After the bootcamp: 30 more days",
        list: [
          "Week 1: rebuild the readmission metric in BigQuery's free tier or Snowflake trial. Same logic, new engine.",
          "Week 2: learn dbt (free) and convert your SQL files into models with tests. This is the most in-demand adjacent skill.",
          "Week 3: do a second, smaller project on a public dataset you care about. Two projects is a portfolio; one is an anecdote.",
          "Week 4: apply to 10 roles a week — analytics engineer, data analyst (SQL-heavy), junior data engineer, clinical data analyst. Track responses and adjust the README, not your personality.",
          "Every week: one SQL Lab challenge, one interview question out loud, one commit. Small and relentless beats a burst followed by silence."
        ]
      }
    ],
    lab: {
      title: "Publish the case study",
      steps: [
        "Rewrite your README using the template on the Capstone page: problem, data, design, quality, result, trade-offs, how to run.",
        "Add a dashboard screenshot and a pipeline diagram (a text diagram is acceptable, a picture is better).",
        "Confirm the live GitHub Pages link works in a private browser window, with no login.",
        "Record the two-minute walkthrough on your phone and upload it (unlisted link is fine).",
        "Add the project and link to your LinkedIn and resume under a 'Projects' section, with two honest bullets.",
        "Post it somewhere public — LinkedIn, a community Slack, a subreddit — and ask for one piece of feedback. Feedback is the next lesson."
      ],
      deliverable: "A public case study with a live dashboard, a screenshot, a diagram, tests, and a two-minute walkthrough."
    },
    quiz: [
      {
        q: "What do hiring managers look for first in a portfolio repo?",
        options: [
          "A clear README with a working live link and evidence of tests",
          "The number of files",
          "Advanced algorithms",
          "A perfect commit history with no mistakes"
        ],
        correct: 0,
        why: "They are deciding whether you can communicate and whether the work is real. The README and live link answer both in seconds."
      },
      {
        q: "What is the most useful next skill after this bootcamp?",
        options: [
          "dbt — SQL models with built-in tests, widely used in analytics teams",
          "A second programming language",
          "Kubernetes",
          "Deep learning"
        ],
        correct: 0,
        why: "It is the shortest distance from what you just built to what analytics engineering jobs actually use."
      }
    ],
    resources: [
      { label: "dbt Learn (free)", url: "https://learn.getdbt.com/", why: "the natural next step from Day 9" },
      { label: "GitHub Pages documentation", url: "https://docs.github.com/en/pages", why: "custom domains, troubleshooting, actions deploys" },
      { label: "Data Engineering Zoomcamp", url: "https://github.com/DataTalksClub/data-engineering-zoomcamp", why: "the free full course to continue with" }
    ]
  }
];
