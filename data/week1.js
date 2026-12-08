/* Week 1: foundations and SQL. Content strings may contain simple HTML. */

window.WEEK1 = [
  {
    id: 1,
    week: 1,
    title: "What a Data Engineer Actually Does (and Why You're Ready)",
    short: "What the job is",
    tag: "Orientation",
    minutes: 60,
    goal: "Understand the job in plain English, install your tools, and end today with a public repo and one query in it.",
    bridge: "You have spent years inside systems where a wrong number becomes a wrong decision. You already know that 'the data' is not clean, that definitions are political, and that the 7am report has to be right. That instinct is the hard part of this job.",
    sections: [
      {
        h: "The job in one sentence",
        p: [
          "A data engineer moves data from the place it is created to the place it is used — reliably, on a schedule, with definitions everyone agrees on.",
          "Think about a hospital. The lab creates results. The EHR stores them. The quality team reports them. The board sees one number. Somebody has to make sure that number is the same everywhere, arrives on time, and does not quietly change meaning six months from now. <strong>That somebody is the data engineer.</strong>"
        ],
        list: [
          "<strong>Data analyst</strong> — answers a question today: \"how many patients came back within 30 days?\"",
          "<strong>Data engineer</strong> — builds the roads that make that answer repeatable tomorrow, for every department, without a human assembling it by hand.",
          "<strong>Analytics engineer</strong> — sits between the two: owns the curated tables and the metric definitions (this is often the easiest entry point for career changers).",
          "<strong>Data scientist</strong> — builds models that predict what happens next, using the roads the engineer built."
        ]
      },
      {
        h: "What the work actually feels like",
        p: [
          "Less glamorous than the internet suggests. You read logs, fix a broken 6am load, explain why last month's total changed, and add a test so it cannot silently happen again. The wins are quiet: a dashboard people finally trust.",
          "That is very close to clinical work — checklists, handoffs, double-checks, and the endless question of whether two teams mean the same thing by the same word."
        ]
      },
      {
        h: "The tools you will meet (only these, for now)",
        p: ["Every stack is some version of this. Learn the ideas, not the logos — the ideas transfer, the logos do not."],
        list: [
          "<strong>SQL</strong> — the language of tables. About 80% of the job.",
          "<strong>Python</strong> — for files, APIs, and glue. About 15%.",
          "<strong>Git + GitHub</strong> — version control, and your public portfolio.",
          "<strong>A warehouse</strong> — DuckDB on your laptop here; BigQuery, Snowflake or Databricks in a job.",
          "<strong>dbt</strong> — SQL transforms with tests built in.",
          "<strong>Airflow or GitHub Actions</strong> — running things on a schedule without you."
        ],
        note: "<strong>You do not need to learn all of these this week.</strong> Week 1 is SQL and thinking. Week 2 adds the rest."
      },
      {
        h: "Setup: one sitting, about 45 minutes",
        p: ["Get these four things working and you are set up for the whole two weeks."],
        list: [
          "A free <strong>GitHub</strong> account, and a <strong>public</strong> repo called <code>de-bootcamp</code>. Public matters: it is the portfolio.",
          "<strong>VS Code</strong> (free editor). Install it once, use it all fortnight.",
          "<strong>Python 3.12</strong> — on Windows, tick <em>Add Python to PATH</em> during install.",
          "<strong>DuckDB</strong> — a tiny database that lives in a file: <code>pip install duckdb</code>."
        ],
        code: {
          lang: "bash",
          text: "python --version          # should print 3.12.x\npip install duckdb\n\nmkdir de-bootcamp && cd de-bootcamp\ngit init\ngit remote add origin https://github.com/YOUR-USERNAME/de-bootcamp.git"
        },
        note: "If a command fails, copy the <em>exact</em> error into a search engine. Reading errors is 30% of this job, and nobody is born knowing what <code>command not found</code> means."
      },
      {
        h: "How to be a beginner without losing weeks",
        list: [
          "<strong>Do not watch a 12-hour video course first.</strong> You will feel productive and retain nothing. Do the lab, then go back for the video if you are stuck.",
          "<strong>Type code, do not copy it.</strong> Your fingers remember syntax better than your eyes do.",
          "<strong>Commit something every day,</strong> even if it is small. Recruiters can see the green squares and the file history.",
          "<strong>Write in your own words.</strong> If you cannot explain it in two sentences, you have not learned it yet — and that is normal on day one."
        ]
      }
    ],
    lab: {
      title: "Your first query and your first commit",
      steps: [
        "Create <code>data/encounters.csv</code> with five fake rows and these headers: <code>encounter_id,patient_id,department,los_days</code>. Invent the numbers. Never put real patient data in a public repo.",
        "Open a terminal in the project folder, run <code>duckdb</code>, then paste: <code>SELECT department, AVG(los_days) AS avg_los FROM 'data/encounters.csv' GROUP BY department ORDER BY avg_los DESC;</code>",
        "Save that query in <code>sql/day01.sql</code> with one comment line explaining what it answers.",
        "Write a <code>README.md</code> with three lines: who you are, what you are learning, and where you are going.",
        "Commit and push: <code>git add .</code> then <code>git commit -m 'Day 1: first query and repo setup'</code> then <code>git push -u origin main</code>."
      ],
      deliverable: "A public GitHub repo containing <code>sql/day01.sql</code>, a short README, and at least one commit from today."
    },
    quiz: [
      {
        q: "Which sentence best describes a data engineer's job?",
        options: [
          "Build reliable plumbing that moves and reshapes data for other people to use",
          "Build machine-learning models that predict patient outcomes",
          "Design the screens clinicians click in the EHR",
          "Write one-off Excel reports for leadership"
        ],
        correct: 0,
        why: "The engineer owns movement, reliability and definitions. Analysts answer today's question; scientists model; software engineers build the products."
      },
      {
        q: "A pipeline is 'idempotent'. What does that mean?",
        options: [
          "Running it twice leaves the same result as running it once",
          "It runs faster the second time",
          "It can only run once per day",
          "It deletes the source data after loading"
        ],
        correct: 0,
        why: "Idempotency is the difference between a tool and a hazard. Re-running yesterday's load must not double your patient count."
      }
    ],
    resources: [
      { label: "GitHub: Hello World", url: "https://docs.github.com/en/get-started/start-your-journey/hello-world", why: "create a repo, commit a file, in 15 minutes" },
      { label: "DuckDB: getting started", url: "https://duckdb.org/docs/stable/", why: "the database you just installed" },
      { label: "SQLBolt", url: "https://sqlbolt.com/", why: "free interactive SQL basics, useful all week" }
    ]
  },

  {
    id: 2,
    week: 1,
    title: "The Map: How Hospital Data Actually Flows",
    short: "How data flows",
    tag: "Architecture",
    minutes: 75,
    goal: "Draw the path from source system to report, and learn the vocabulary that makes you sound like you belong in the room.",
    bridge: "You already know the difference between the bedside chart and the monthly quality report. That is exactly the difference between a transactional system and an analytics warehouse — you just have not used those words yet.",
    sections: [
      {
        h: "Two kinds of database, and why the difference matters",
        p: [
          "A system that runs the hospital is built for <strong>many tiny writes</strong>: admit this patient, update this order, record this vitals row. That is <strong>OLTP</strong> (online transaction processing). It is fussy about speed and correctness for one patient at a time.",
          "A system that answers questions is built for <strong>few huge reads</strong>: average length of stay by department by month. That is <strong>OLAP</strong> (online analytical processing). It is fussy about scanning millions of rows and summing them.",
          "You do not run a 20-table join against the system that keeps the ICU running. You copy the data somewhere safe and analyse it there. That copy is the whole reason this job exists."
        ]
      },
      {
        h: "The journey, in hospital terms",
        list: [
          "<strong>Sources</strong> — EHR, scheduling, billing, the lab system, a spreadsheet someone swears by.",
          "<strong>Raw / landing</strong> — an exact copy, untouched. If anything goes wrong downstream, this is your evidence.",
          "<strong>Staging / clean</strong> — types fixed, duplicates removed, code sets standardised, dates parsed.",
          "<strong>Marts</strong> — small, friendly, modelled tables for specific consumers: finance, quality, ops.",
          "<strong>Consumption</strong> — dashboards, reports, exports, and the analyst who answers the CEO's question at 4pm."
        ],
        note: "<strong>Bronze / silver / gold</strong> is the same idea with fancier words: raw → cleaned → business-ready. If an interviewer says 'medallion architecture', they mean these three layers."
      },
      {
        h: "ETL vs ELT: one letter, big difference",
        p: [
          "Old world: <strong>E</strong>xtract, <strong>T</strong>ransform on a separate server, then <strong>L</strong>oad. New world: <strong>E</strong>xtract, <strong>L</strong>oad into a cheap powerful warehouse, then <strong>T</strong>ransform with SQL inside it.",
          "ELT won because warehouses got cheap and SQL got good. Practically: copy everything raw first, then build clean tables with SQL you can read and test. That is the pattern you will use in the capstone."
        ]
      },
      {
        h: "Batch vs streaming — you can relax",
        p: [
          "Most hospital reporting is <strong>batch</strong>: run hourly, nightly, or daily. That is fine. Nobody needs readmission rates in real time.",
          "Streaming matters for alarms, live bed capacity, and fraud checks. It is also five times harder. Learn batch properly first; a bootcamp that starts with Kafka is selling you a fantasy."
        ]
      },
      {
        h: "The phrase that gets you hired: single source of truth",
        p: [
          "Two dashboards disagreeing about length of stay is not a technical bug, it is an organisational one. The fix is a curated table plus one written definition that every consumer uses.",
          "In your capstone, that means <code>mart_readmissions</code> is the only place the readmission number comes from, and <code>docs/metrics.md</code> says exactly how it is calculated."
        ]
      }
    ],
    lab: {
      title: "Map a flow you already know",
      steps: [
        "Create <code>docs/data_flow.md</code>.",
        "Draw, in text or a pasted sketch, one real clinical flow you know well: admission → orders → labs → discharge → billing → quality reporting. Label which step is the source system, which is raw, which is clean, which is a report.",
        "List <strong>five questions</strong> leaders actually asked in your clinical world. Example: 'Which department has the longest average stay for heart failure?'",
        "For each question, write which table it would need and whether an existing report answers it today.",
        "Commit it. This document becomes part of your portfolio story."
      ],
      deliverable: "<code>docs/data_flow.md</code> with a labelled flow and five real questions."
    },
    quiz: [
      {
        q: "Why copy data out of the EHR before analysing it?",
        options: [
          "Analytical queries would slow down the system that clinical care depends on",
          "The EHR cannot store numbers",
          "Copying makes the data automatically correct",
          "Because SQL only works on CSV files"
        ],
        correct: 0,
        why: "Isolation protects clinical operations. The copy also gives you history, a safe place to experiment, and one defined version of the truth."
      },
      {
        q: "Which is ELT?",
        options: [
          "Load raw data into the warehouse, then transform it with SQL there",
          "Transform in a separate tool, then load the clean rows",
          "Extract, then immediately delete the source",
          "A nightly full backup of the EHR"
        ],
        correct: 0,
        why: "Extract → Load → Transform. You keep the raw copy and build clean tables inside the warehouse."
      }
    ],
    resources: [
      { label: "Data Engineering Zoomcamp (free)", url: "https://github.com/DataTalksClub/data-engineering-zoomcamp", why: "the best free full course; use it after this bootcamp" },
      { label: "dbt: what is ELT?", url: "https://docs.getdbt.com/terms/elt", why: "a clear explanation with diagrams" },
      { label: "DuckDB: why analytical databases are different", url: "https://duckdb.org/why_duckdb", why: "OLAP explained by the people who built one" }
    ]
  },

  {
    id: 3,
    week: 1,
    title: "SQL Part 1: Asking a Table a Question",
    short: "SQL basics",
    tag: "SQL",
    minutes: 90,
    goal: "Read and write the five clauses that cover most real queries: SELECT, WHERE, GROUP BY, HAVING, ORDER BY.",
    bridge: "Think of SQL as a request to the medical records clerk. Vague requests get vague charts. Precise requests — which patients, which dates, sorted how — get exactly what you need. That precision is a clinical habit you already have.",
    sections: [
      {
        h: "SQL is a request, not a program",
        p: [
          "You describe the result you want and the database figures out how to get it. You are not writing a loop. You are writing a specification.",
          "The order of the clauses is fixed, and reading a query out loud in that order is the fastest way to understand someone else's work."
        ],
        code: {
          lang: "sql",
          text: "-- SELECT what you want\n-- FROM where it lives\n-- WHERE which rows count\n-- GROUP BY what a row means\n-- HAVING which groups survive\n-- ORDER BY how to sort\n\nSELECT department,\n       COUNT(*) AS encounters,\n       ROUND(AVG(los_days), 1) AS avg_los\nFROM encounters\nWHERE admit_date >= '2025-02-01'\nGROUP BY department\nHAVING COUNT(*) >= 2\nORDER BY avg_los DESC;"
        },
        note: "<strong>Order of execution is not the order you write it.</strong> The database filters (WHERE) before it groups, and filters groups (HAVING) after. That is why you cannot use a SELECT alias inside WHERE."
      },
      {
        h: "The clauses you will use every single day",
        list: [
          "<code>SELECT</code> — the columns, and any calculations. <code>AS</code> names them.",
          "<code>WHERE</code> — row-level filters. <code>=</code>, <code>&gt;</code>, <code>BETWEEN</code>, <code>IN</code>, <code>LIKE</code>, <code>IS NULL</code>.",
          "<code>GROUP BY</code> — collapses rows into one per group. Every non-aggregated column must appear here.",
          "<code>HAVING</code> — filters <em>groups</em>, not rows. 'Departments with at least 10 stays.'",
          "<code>ORDER BY</code> — sorts. Add a tiebreaker so results are stable: <code>ORDER BY encounters DESC, department</code>.",
          "<code>LIMIT</code> — peek at the top few while exploring. Never rely on it for a real answer."
        ]
      },
      {
        h: "Aggregates: turning rows into answers",
        p: ["<code>COUNT</code>, <code>SUM</code>, <code>AVG</code>, <code>MIN</code>, <code>MAX</code> are how you get from 22 encounter rows to a sentence a manager can use."],
        list: [
          "<code>COUNT(*)</code> counts rows; <code>COUNT(column)</code> skips NULLs in that column. This bites everyone at least once.",
          "<code>AVG</code> ignores NULLs by default. If NULL should count as zero, say so explicitly — never assume.",
          "<code>ROUND(AVG(x), 1)</code> keeps your output readable. Nobody wants 4.3636363636 days."
        ],
        code: {
          lang: "sql",
          text: "-- Which departments had the longest average stay?\nSELECT department,\n       COUNT(*) AS encounters,\n       ROUND(AVG(los_days), 1) AS avg_los\nFROM encounters\nGROUP BY department\nORDER BY avg_los DESC;"
        }
      },
      {
        h: "NULL is not zero and it is not blank",
        p: [
          "<code>NULL</code> means unknown. It does not equal anything, including itself. Use <code>IS NULL</code> and <code>IS NOT NULL</code>.",
          "This matters clinically: a missing discharge date usually means the patient is still admitted, not that they left on day zero. In the lab table, a missing potassium is not a normal potassium."
        ],
        code: {
          lang: "sql",
          text: "SELECT encounter_id\nFROM encounters\nWHERE discharge_date IS NULL;   -- still open"
        }
      },
      {
        h: "The habit that makes your SQL readable",
        list: [
          "One column per line, uppercase keywords, lowercase names. Future-you will thank present-you.",
          "Name every calculation: <code>ROUND(AVG(los_days), 1) AS avg_los</code>, not a mystery column called <code>round</code>.",
          "Add a one-line comment at the top saying what question the query answers. Not how — what.",
          "Explore with <code>SELECT * ... LIMIT 20</code>; deliver with explicit columns."
        ]
      }
    ],
    lab: {
      title: "Your first four graded queries",
      steps: [
        "Open the <a href='#/sandbox'>SQL Lab</a> and solve <strong>Springfield patients</strong>, <strong>Encounters by department</strong>, <strong>Long stays</strong>, and <strong>Average stay, credible departments</strong>.",
        "For each one, read the error message if it fails before changing anything. SQL errors are unusually specific.",
        "Save your four working queries in <code>sql/day03_basics.sql</code>, each with a comment stating the question.",
        "Write one sentence in <code>docs/week1-notes.md</code>: what HAVING does that WHERE cannot.",
        "Commit and push."
      ],
      deliverable: "<code>sql/day03_basics.sql</code> with four commented, working queries."
    },
    quiz: [
      {
        q: "You want departments whose average stay is over 4 days. Where does that filter go?",
        options: [
          "HAVING, because it filters groups after aggregation",
          "WHERE, because it is a filter",
          "ORDER BY, because it sorts the averages",
          "It cannot be done in SQL"
        ],
        correct: 0,
        why: "WHERE runs before grouping, so it cannot see AVG(). HAVING runs after GROUP BY and can filter on aggregates."
      },
      {
        q: "A patient has no discharge_date recorded. What does that most likely mean?",
        options: [
          "They are still admitted — NULL means unknown, not zero",
          "They were discharged on day 0",
          "The length of stay is 1",
          "The row should be deleted"
        ],
        correct: 0,
        why: "This is a real modelling decision, and getting it wrong silently inflates or deflates length of stay. Ask the clinical owner."
      }
    ],
    resources: [
      { label: "SQLBolt (interactive)", url: "https://sqlbolt.com/", why: "do lessons 1–6 today if SQL is brand new" },
      { label: "Mode SQL tutorial", url: "https://mode.com/sql-tutorial/", why: "excellent on aggregation and joins" },
      { label: "DuckDB SQL introduction", url: "https://duckdb.org/docs/stable/sql/introduction", why: "the exact dialect you are using locally" }
    ]
  },

  {
    id: 4,
    week: 1,
    title: "SQL Part 2: Joins, the Real Superpower",
    short: "Joins",
    tag: "SQL",
    minutes: 90,
    goal: "Combine tables confidently, understand grain and row multiplication, and spot a join that is quietly wrong.",
    bridge: "Joining is matching a chart to a wristband. The wristband — patient_id — is what stops you attaching the wrong labs to the wrong person. In data, the same identifier is your only protection.",
    sections: [
      {
        h: "Keys are wristbands",
        p: [
          "A <strong>primary key</strong> uniquely identifies one row: <code>patients.patient_id</code>, <code>encounters.encounter_id</code>. A <strong>foreign key</strong> points at one: <code>encounters.patient_id</code>.",
          "When the key is right, joins are boring. When it is wrong or non-unique, you get the data equivalent of putting someone else's results in a chart — and it looks perfectly normal."
        ]
      },
      {
        h: "The four joins, in one picture",
        code: {
          lang: "sql",
          text: "-- INNER: only rows that match on both sides\nSELECT p.name, e.encounter_id\nFROM patients p\nJOIN encounters e ON e.patient_id = p.patient_id;\n\n-- LEFT: every patient, plus their encounters if any\nSELECT p.name, e.encounter_id\nFROM patients p\nLEFT JOIN encounters e ON e.patient_id = p.patient_id;\n\n-- Anti-join: patients with NO encounters (a real work task)\nSELECT p.name\nFROM patients p\nLEFT JOIN encounters e ON e.patient_id = p.patient_id\nWHERE e.encounter_id IS NULL;"
        },
        list: [
          "<strong>LEFT JOIN</strong> is the workhorse. Keep all the rows on the left, attach what you have on the right.",
          "<strong>Anti-join</strong> = LEFT JOIN plus <code>WHERE right.key IS NULL</code>. This is how you find 'missing' — patients never seen, orders never billed.",
          "<strong>INNER JOIN</strong> silently drops non-matches. Sometimes that is what you want. Often it is how a total quietly shrinks."
        ]
      },
      {
        h: "Grain: the question that prevents disasters",
        p: [
          "<strong>Grain</strong> is what one row represents. 'One row per encounter' and 'one row per patient' are different datasets, and mixing them makes averages meaningless.",
          "Join one encounter to five diagnoses and you now have five rows for that encounter. Sum the length of stay and you have counted the same bed five times. This is called <strong>fan-out</strong>, and it is the most common serious bug in analyst SQL."
        ],
        note: "<strong>Habit:</strong> before any join, ask 'how many rows per key on each side?' If the right side can have many, aggregate it first or accept the multiplication deliberately."
      },
      {
        h: "Joining more than two tables, and staying sane",
        code: {
          lang: "sql",
          text: "SELECT p.name,\n       e.department,\n       d.description AS primary_diagnosis\nFROM encounters e\nJOIN patients  p ON p.patient_id  = e.patient_id\nJOIN diagnoses d ON d.encounter_id = e.encounter_id\n                AND d.is_primary = 1\nWHERE e.admit_date BETWEEN '2025-01-01' AND '2025-03-31';"
        },
        list: [
          "Put the join condition on the <code>ON</code> clause, not in <code>WHERE</code>, when it belongs to the relationship. With LEFT JOINs this changes the results.",
          "Check row counts before and after each join. If the count jumps more than you expect, stop and find out why.",
          "When a table has several rows per key, ask whether you wanted a filter, an aggregate, or a window function."
        ]
      }
    ],
    lab: {
      title: "Join a patient to their care",
      steps: [
        "In the SQL Lab, solve <strong>Who was in bed 1005?</strong> and <strong>Flag high potassium</strong>.",
        "Write a query (not graded) that lists patients with <strong>no encounters at all</strong>, then verify by eye that the answer is plausible.",
        "Write a second query that returns, per department, the number of <strong>distinct</strong> patients seen. Note why <code>COUNT(DISTINCT patient_id)</code> differs from <code>COUNT(*)</code>.",
        "Save all four queries in <code>sql/day04_joins.sql</code>, with a comment on each explaining the grain of the result.",
        "Commit."
      ],
      deliverable: "<code>sql/day04_joins.sql</code> with the two graded queries, an anti-join, and a distinct-count query."
    },
    quiz: [
      {
        q: "You join one encounter to five diagnosis rows. Summing los_days now...",
        options: [
          "Over-counts the stay five times because the encounter row was duplicated",
          "Still gives the correct total, because SQL is smart",
          "Returns NULL",
          "Only counts the primary diagnosis"
        ],
        correct: 0,
        why: "Fan-out. Aggregate the many-side first, or filter to one row per key, before summing facts."
      },
      {
        q: "Which join finds patients who have never had an encounter?",
        options: [
          "LEFT JOIN from patients, then WHERE encounters.encounter_id IS NULL",
          "INNER JOIN between patients and encounters",
          "RIGHT JOIN from encounters",
          "CROSS JOIN"
        ],
        correct: 0,
        why: "The anti-join pattern. It is asked in interviews constantly and used in real data-quality checks even more."
      }
    ],
    resources: [
      { label: "Mode: SQL joins", url: "https://mode.com/sql-tutorial/sql-joins/", why: "visual explanations of every join type" },
      { label: "PostgreSQL exercises", url: "https://pgexercises.com/", why: "join drills with instant feedback" },
      { label: "DuckDB: joins", url: "https://duckdb.org/docs/stable/sql/query_syntax/from", why: "syntax reference for what you are running" }
    ]
  },

  {
    id: 5,
    week: 1,
    title: "SQL Part 3: CTEs and Window Functions (Cohorts, Readmissions)",
    short: "CTEs & windows",
    tag: "SQL",
    minutes: 120,
    goal: "Break a hard question into named steps with CTEs, and use window functions to compare a row to its neighbours.",
    bridge: "A 30-day readmission is a clinical concept you already understand: the same patient, back again, soon. Today you turn that definition into something a computer can reproduce without arguing.",
    sections: [
      {
        h: "A CTE is a named step, not a trick",
        p: [
          "A <strong>common table expression</strong> (<code>WITH name AS (...)</code>) is a temporary result you can reuse and read top to bottom. It replaces a pyramid of nested subqueries with something a colleague can review.",
          "Rule of thumb: if a query needs a comment to explain the middle, it probably needs a CTE."
        ],
        code: {
          lang: "sql",
          text: "WITH stays AS (\n  SELECT encounter_id, patient_id, admit_date, discharge_date, los_days\n  FROM encounters\n  WHERE discharge_date IS NOT NULL\n),\nlong_stays AS (\n  SELECT * FROM stays WHERE los_days >= 5\n)\nSELECT department, COUNT(*) AS long_stays\nFROM long_stays l\nJOIN encounters e ON e.encounter_id = l.encounter_id\nGROUP BY department\nORDER BY long_stays DESC;"
        }
      },
      {
        h: "GROUP BY collapses; a window does not",
        p: [
          "An aggregate returns one row per group and throws the individual rows away. A <strong>window function</strong> keeps every row and adds a calculation across a related set.",
          "That difference is what makes windows right for 'this encounter vs that patient's other encounters', running totals, and rankings."
        ],
        code: {
          lang: "sql",
          text: "SELECT patient_id,\n       encounter_id,\n       admit_date,\n       ROW_NUMBER() OVER (\n         PARTITION BY patient_id ORDER BY admit_date\n       ) AS visit_number\nFROM encounters\nORDER BY patient_id, admit_date;"
        },
        note: "<code>PARTITION BY</code> is 'restart the calculation for each patient'. <code>ORDER BY</code> inside the window is 'what counts as before'. Miss the ORDER BY and the numbering is meaningless."
      },
      {
        h: "LAG: how you compare a row to the one before it",
        p: [
          "<code>LAG(column) OVER (...)</code> reaches back to the previous row in the window. For readmissions, that previous row is the patient's last discharge — exactly the value you need."
        ],
        code: {
          lang: "sql",
          text: "WITH ordered AS (\n  SELECT encounter_id,\n         patient_id,\n         admit_date,\n         discharge_date,\n         LAG(discharge_date) OVER (\n           PARTITION BY patient_id ORDER BY admit_date\n         ) AS prior_discharge\n  FROM encounters\n)\nSELECT encounter_id, patient_id, admit_date, prior_discharge,\n       CAST(julianday(admit_date) - julianday(prior_discharge) AS INTEGER) AS days_since\nFROM ordered\nWHERE prior_discharge IS NOT NULL;"
        }
      },
      {
        h: "The readmission definition is the hard part",
        p: [
          "There is no universal 'readmission'. Real programs define it precisely, and the definition changes the number. Before writing SQL, write the sentence:",
          "<em>\"A 30-day readmission is an inpatient encounter whose admit date falls within 30 days of the same patient's previous discharge date.\"</em>"
        ],
        list: [
          "Do we count the <strong>index</strong> stay (the first one) as a readmission? No — only the return visit.",
          "Do we count a transfer between units? Usually no: that is one episode of care.",
          "Do we count planned returns, like a scheduled chemotherapy admission? Real programs exclude them.",
          "Is 'within 30 days' <code>&lt;= 30</code> or <code>&lt; 30</code>? Pick one, write it down, and never change it silently."
        ],
        note: "<strong>This is the interview answer that separates you from a bootcamp graduate who only knows syntax:</strong> 'The SQL is easy; the definition is the work. Here is the definition I chose, why, and how it changed the number.'"
      }
    ],
    lab: {
      title: "Build the readmission query from scratch",
      steps: [
        "In the SQL Lab, solve <strong>30-day readmissions</strong> and <strong>Visit number per patient</strong>.",
        "Write the definition sentence at the top of <code>sql/readmissions.sql</code> as a comment, including your choice of <code>&lt;= 30</code>.",
        "Add a second query in the same file: the readmission <strong>rate</strong> — readmissions divided by index discharges, as a percentage, rounded to 1 decimal.",
        "Sanity-check by hand: patients 1 and 5 should each have one readmission. If your query disagrees, find out why before moving on.",
        "Write three lines in <code>docs/metrics.md</code> describing what the metric includes and excludes.",
        "Commit."
      ],
      deliverable: "<code>sql/readmissions.sql</code> with a written definition, the readmission list, and a rate query."
    },
    quiz: [
      {
        q: "What does PARTITION BY patient_id do in a window function?",
        options: [
          "Restarts the calculation for each patient's rows",
          "Filters the output to one patient",
          "Sorts the whole result by patient",
          "Splits the table into separate files"
        ],
        correct: 0,
        why: "Partitioning defines the window. Ordering within it defines 'previous'. Together they produce per-patient sequences."
      },
      {
        q: "Why is a written readmission definition more important than the SQL?",
        options: [
          "Different definitions produce different numbers, so the metric must be agreed and documented",
          "SQL cannot compute rates without one",
          "Because databases require comments",
          "It is not — the SQL matters more"
        ],
        correct: 0,
        why: "The same data can honestly produce 8% or 15% depending on exclusions, windows, and what counts as an index stay. Document the choice."
      }
    ],
    resources: [
      { label: "Mode: window functions", url: "https://mode.com/sql-tutorial/sql-window-functions/", why: "clear walkthrough of ROW_NUMBER, RANK, LAG" },
      { label: "PostgreSQL window function docs", url: "https://www.postgresql.org/docs/current/tutorial-window.html", why: "the reference explanation, still the clearest" },
      { label: "DuckDB: window functions", url: "https://duckdb.org/docs/stable/sql/functions/window_functions", why: "syntax for the local engine" }
    ]
  },

  {
    id: 6,
    week: 1,
    title: "Data Modeling: Star Schemas and the Grain of Truth",
    short: "Data modelling",
    tag: "Modelling",
    minutes: 100,
    goal: "Design a small star schema for hospital encounters, with an explicit grain and dimensions that answer real questions.",
    bridge: "Hospital reporting already uses this shape without the jargon: the visit is the event, and everything else — patient, unit, payer, date — is context you attach to it.",
    sections: [
      {
        h: "Start with the grain, always",
        p: [
          "Before columns, before names, answer one question: <strong>what does one row represent?</strong>",
          "For the capstone: <em>one row per inpatient encounter</em>. Not per patient, not per day, not per diagnosis. Write that sentence at the top of your model document and never let a column break it."
        ],
        note: "If one row is an encounter, then a patient with four visits appears four times. That is correct — and it is why you never average patient-level columns across an encounter-level table."
      },
      {
        h: "Facts and dimensions",
        list: [
          "<strong>Fact table</strong> — the events and the numbers you measure: <code>fact_encounters</code> with length of stay, one row per encounter, foreign keys to context.",
          "<strong>Dimension tables</strong> — the who, where, when, and who paid: <code>dim_patient</code>, <code>dim_department</code>, <code>dim_date</code>, <code>dim_payer</code>.",
          "Facts are tall and narrow; dimensions are short and wide. Facts change constantly; dimensions change slowly."
        ],
        code: {
          lang: "text",
          text: "            dim_date\n               |\n dim_patient — fact_encounters — dim_department\n               |\n           dim_payer\n\nfact_encounters (one row per encounter)\n  encounter_key   surrogate key\n  patient_key     -> dim_patient\n  department_key  -> dim_department\n  admit_date_key  -> dim_date\n  payer_key       -> dim_payer\n  los_days        measure\n  is_readmission_30d  measure/flag"
        }
      },
      {
        h: "Why surrogate keys, when you already have IDs",
        p: [
          "Source IDs are not always stable, unique, or safe to expose. A <strong>surrogate key</strong> is a new integer you generate in the warehouse (often a hash of the natural key) that you control.",
          "It also lets you keep history: the same patient can have several versions in the dimension, each with its own key, so old facts still point at the version that was true when they happened."
        ]
      },
      {
        h: "Slowly changing dimensions, without the fear",
        list: [
          "<strong>Type 1</strong> — overwrite the old value. Simple, loses history. Fine for fixing a typo.",
          "<strong>Type 2</strong> — add a new row with <code>valid_from</code> and <code>valid_to</code>. Keeps history, more complex. Use it when 'which unit was she in at the time?' matters.",
          "In a two-week capstone, Type 1 is acceptable — but say in your README that you chose it and what you gave up."
        ]
      },
      {
        h: "Star vs snowflake vs one big table",
        p: [
          "A <strong>star</strong> keeps dimensions denormalised (one table per concept). A <strong>snowflake</strong> normalises further (department → division → region). A <strong>one big table</strong> joins everything into one wide table.",
          "For analytics, star is the default: easy to understand, fast enough, and it survives staff turnover. Start there; only change for a measured reason."
        ],
        list: [
          "Name things once, consistently: <code>dim_patient</code>, <code>fact_encounters</code>, <code>mart_readmissions</code>.",
          "Every key column ends in <code>_key</code>; every date in <code>_date</code>; every flag starts with <code>is_</code>.",
          "Add a <code>docs/model.md</code> with the grain statement, the table list, and one example question each table answers."
        ]
      }
    ],
    lab: {
      title: "Design the capstone model on paper",
      steps: [
        "Create <code>docs/model.md</code>.",
        "Write the grain statement for <code>fact_encounters</code> in one sentence.",
        "List the columns of <code>fact_encounters</code>, <code>dim_patient</code>, <code>dim_department</code>, <code>dim_date</code>. Mark keys and measures.",
        "Draw the star in text (ASCII is fine) and paste it in.",
        "Add three questions the model can answer and one it cannot. Naming the limitation is a senior move, not a weakness.",
        "Commit."
      ],
      deliverable: "<code>docs/model.md</code> with a grain statement, a star diagram, and column lists."
    },
    quiz: [
      {
        q: "What is the grain of a table with one row per encounter?",
        options: [
          "One inpatient visit, so a patient with four visits appears four times",
          "One patient, deduplicated",
          "One day of the year",
          "One department"
        ],
        correct: 0,
        why: "Grain is what a single row represents. Every measure and join must respect it."
      },
      {
        q: "A slowly changing dimension Type 2 is used when...",
        options: [
          "You need to know what a patient's attributes were at the time of an event",
          "You want to delete old rows",
          "You need faster queries only",
          "You have no primary key"
        ],
        correct: 0,
        why: "Type 2 keeps versioned rows with valid_from/valid_to, so historical facts join to the version that was true then."
      }
    ],
    resources: [
      { label: "Kimball: dimensional modelling techniques", url: "https://www.kimballgroup.com/data-warehouse-business-intelligence-resources/kimball-techniques/dimensional-modeling-techniques/", why: "the original source, surprisingly readable" },
      { label: "dbt: how we structure our dbt projects", url: "https://docs.getdbt.com/best-practices/how-we-structure/1-guide-overview", why: "staging → intermediate → marts, in practice" },
      { label: "DuckDB: star schema example", url: "https://duckdb.org/docs/stable/data/parquet/overview", why: "reading Parquet marts without a server" }
    ]
  },

  {
    id: 7,
    week: 1,
    title: "Checkpoint: Review, Clean Up, Show Your Work",
    short: "Week 1 review",
    tag: "Checkpoint",
    minutes: 75,
    goal: "Consolidate the week, fix your repo's rough edges, and prove to yourself that you can now do things you could not do on Monday.",
    bridge: "Nurses do this at every handoff: summarise, flag what is uncertain, and hand over something the next person can act on. Today you hand over to Week 2 you.",
    sections: [
      {
        h: "What you can do now (read this slowly)",
        list: [
          "Write SELECT / WHERE / GROUP BY / HAVING / ORDER BY queries without copying from a tutorial.",
          "Join three tables and explain the grain of the result.",
          "Use a LEFT JOIN anti-join to find missing data.",
          "Write a CTE so a hard query reads like a procedure.",
          "Use ROW_NUMBER and LAG to compare an encounter to the patient's previous one.",
          "Define a metric in writing before writing SQL for it.",
          "Design a small star schema with an explicit grain.",
          "Keep a public repo with commented SQL."
        ],
        note: "One week ago most of those sentences were noise. That is the whole point of a bootcamp: not mastery, but a map and enough reps to keep going."
      },
      {
        h: "Repo hygiene: the 20 minutes that pays for itself",
        list: [
          "Folder structure: <code>sql/</code>, <code>docs/</code>, <code>data/</code> (synthetic only), and later <code>pipeline/</code>.",
          "README answers three questions: what is this, how do I run it, what did you learn. Add a progress table of the 14 days.",
          "Commit messages say what changed and why: 'Add 30-day readmission query with documented exclusions'.",
          "No secrets, no real patient data, no <code>.venv</code> or <code>node_modules</code> in the repo. Add a <code>.gitignore</code>.",
          "Every SQL file starts with a comment stating the question it answers."
        ],
        code: {
          lang: "bash",
          text: "git status\ngit log --oneline\n# a .gitignore that saves you later:\nprintf '.venv/\\n__pycache__/\\n*.duckdb\\nbuild/\\n.DS_Store\\n' > .gitignore\ngit add . && git commit -m 'Day 7: repo cleanup and week 1 review'"
        }
      },
      {
        h: "The 20% of SQL that covers 80% of the job",
        p: [
          "Joins, GROUP BY, CASE, CTEs, window functions, and NULL handling. That is most of it. You have now touched all six.",
          "The rest — recursive CTEs, pivots, weird date functions — you look up when you need them. Every working engineer does."
        ]
      },
      {
        h: "What Week 2 expects from you",
        p: [
          "Week 2 assumes your SQL is roughly conversational, not fluent. You will write Python, build a pipeline, schedule it, test it, and publish a dashboard.",
          "If Week 1 felt shaky, do not repeat it. Continue, and use the SQL Lab challenges as warm-ups each morning — spaced repetition beats re-reading."
        ]
      }
    ],
    lab: {
      title: "Self-assessment and cleanup",
      steps: [
        "Score yourself 1–5 on each skill in 'What you can do now', in <code>docs/week1-reflection.md</code>. Any 1 or 2 becomes a warm-up topic next week.",
        "Add a progress table to your README: Day | Topic | Deliverable | Status.",
        "Add <code>.gitignore</code> and confirm with <code>git status</code> that no junk is staged.",
        "Re-solve two SQL Lab challenges from memory, without looking at your saved files. Note which felt hard.",
        "Write three sentences: what surprised you, what was harder than expected, what you want to be able to do by Day 14.",
        "Commit and push."
      ],
      deliverable: "A clean repo with a README progress table and <code>docs/week1-reflection.md</code>."
    },
    quiz: [
      {
        q: "Which skill is most likely to be tested in a data engineering interview?",
        options: [
          "Joining tables and aggregating correctly at a stated grain",
          "Memorising every SQL function",
          "Knowing one vendor's UI",
          "Writing recursive queries from memory"
        ],
        correct: 0,
        why: "Interviews are mostly joins + aggregation + a window function, explained out loud. Depth on the basics beats trivia."
      },
      {
        q: "Your repo has a folder of real, identifiable patient data. What do you do?",
        options: [
          "Remove it, rewrite history if needed, and use synthetic data instead",
          "Make the repo private and keep it",
          "Rename the columns",
          "Zip the folder"
        ],
        correct: 0,
        why: "Deleting a file does not remove it from git history. Never put PHI in a repo; use synthetic or properly de-identified data."
      }
    ],
    resources: [
      { label: "GitHub: writing a good README", url: "https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-readmes", why: "the file recruiters actually open" },
      { label: "Oh Shit, Git!?!", url: "https://ohshitgit.com/", why: "honest fixes for common git mistakes" },
      { label: "SQL Murder Mystery", url: "https://mystery.knightlab.com/", why: "a fun weekend rep for joins and subqueries" }
    ]
  }
];
