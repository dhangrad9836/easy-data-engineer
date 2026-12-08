/* SQL lab challenges.
   Each challenge stores a reference solution. The app runs BOTH the learner's
   query and the reference query against the same database and compares result
   sets, so answers never drift out of sync with the data. */

window.CHALLENGES = [
  {
    id: "warmup-filter",
    title: "Springfield patients",
    level: "Warm-up",
    prompt: "Return the <strong>name</strong> and <strong>city</strong> of every patient who lives in Springfield, sorted A→Z by name.",
    cols: ["name", "city"],
    hint: "Filter rows with WHERE, then order them with ORDER BY. Text values need single quotes: city = 'Springfield'.",
    starter: "SELECT\n  name,\n  city\nFROM patients\nWHERE \nORDER BY ;",
    solution: "SELECT name, city FROM patients WHERE city = 'Springfield' ORDER BY name;"
  },
  {
    id: "group-count",
    title: "Encounters by department",
    level: "Warm-up",
    prompt: "Count encounters per <strong>department</strong>. Return <strong>department</strong> and a column called <strong>encounters</strong>, busiest first. Break ties alphabetically.",
    cols: ["department", "encounters"],
    hint: "GROUP BY department, count rows with COUNT(*), then ORDER BY encounters DESC, department.",
    starter: "SELECT\n  department,\n  COUNT(*) AS encounters\nFROM encounters\nGROUP BY \nORDER BY ;",
    solution: "SELECT department, COUNT(*) AS encounters FROM encounters GROUP BY department ORDER BY encounters DESC, department;"
  },
  {
    id: "filter-number",
    title: "Long stays",
    level: "Easy",
    prompt: "List encounters where the patient stayed <strong>5 nights or more</strong>. Return <strong>encounter_id</strong>, <strong>department</strong>, <strong>los_days</strong>, longest stay first.",
    cols: ["encounter_id", "department", "los_days"],
    hint: "Numeric comparisons need no quotes: WHERE los_days >= 5.",
    starter: "SELECT encounter_id, department, los_days\nFROM encounters\nWHERE \nORDER BY los_days DESC, encounter_id;",
    solution: "SELECT encounter_id, department, los_days FROM encounters WHERE los_days >= 5 ORDER BY los_days DESC, encounter_id;"
  },
  {
    id: "having-avg",
    title: "Average stay, credible departments",
    level: "Medium",
    prompt: "For departments with <strong>at least 2 encounters</strong>, return <strong>department</strong> and <strong>avg_los</strong> (average length of stay rounded to 1 decimal), highest average first.",
    cols: ["department", "avg_los"],
    hint: "Filter groups AFTER grouping with HAVING COUNT(*) >= 2. ROUND(AVG(los_days), 1) gives one decimal.",
    starter: "SELECT\n  department,\n  ROUND(AVG(los_days), 1) AS avg_los\nFROM encounters\nGROUP BY department\nHAVING \nORDER BY avg_los DESC, department;",
    solution: "SELECT department, ROUND(AVG(los_days), 1) AS avg_los FROM encounters GROUP BY department HAVING COUNT(*) >= 2 ORDER BY avg_los DESC, department;"
  },
  {
    id: "join-primary",
    title: "Who was in bed 1005?",
    level: "Medium",
    prompt: "For encounter <strong>1005</strong>, return the patient's <strong>name</strong> and their <strong>primary diagnosis description</strong> (column name <strong>description</strong>).",
    cols: ["name", "description"],
    hint: "Join encounters → patients on patient_id, and encounters → diagnoses on encounter_id. Filter diagnoses with is_primary = 1.",
    starter: "SELECT p.name, d.description\nFROM encounters e\nJOIN patients p ON p.patient_id = e.patient_id\nJOIN diagnoses d ON d.encounter_id = e.encounter_id\nWHERE e.encounter_id = 1005 AND d.is_primary = 1;",
    solution: "SELECT p.name, d.description FROM encounters e JOIN patients p ON p.patient_id = e.patient_id JOIN diagnoses d ON d.encounter_id = e.encounter_id WHERE e.encounter_id = 1005 AND d.is_primary = 1;"
  },
  {
    id: "case-flag",
    title: "Flag high potassium",
    level: "Medium",
    prompt: "For every <strong>Potassium</strong> lab, return patient <strong>name</strong>, the <strong>value</strong>, and a column <strong>flag</strong> that says <strong>HIGH</strong> when the value is 5.5 or more, otherwise <strong>OK</strong>. Sort by name.",
    cols: ["name", "value", "flag"],
    hint: "CASE WHEN value >= 5.5 THEN 'HIGH' ELSE 'OK' END AS flag. Join labs → encounters → patients to get names.",
    starter: "SELECT\n  p.name,\n  l.value,\n  CASE WHEN ... THEN 'HIGH' ELSE 'OK' END AS flag\nFROM labs l\nJOIN encounters e ON e.encounter_id = l.encounter_id\nJOIN patients p ON p.patient_id = e.patient_id\nWHERE l.test = 'Potassium'\nORDER BY p.name;",
    solution: "SELECT p.name, l.value, CASE WHEN l.value >= 5.5 THEN 'HIGH' ELSE 'OK' END AS flag FROM labs l JOIN encounters e ON e.encounter_id = l.encounter_id JOIN patients p ON p.patient_id = e.patient_id WHERE l.test = 'Potassium' ORDER BY p.name;"
  },
  {
    id: "readmissions",
    title: "30-day readmissions",
    level: "Hard",
    prompt: "Return <strong>encounter_id</strong> and <strong>patient_id</strong> for encounters that started <strong>within 30 days of that same patient's previous discharge</strong>. Sort by encounter_id.",
    cols: ["encounter_id", "patient_id"],
    hint: "Use a CTE with LAG(discharge_date) OVER (PARTITION BY patient_id ORDER BY admit_date) to get the previous discharge, then compare dates with julianday().",
    starter: "WITH ordered AS (\n  SELECT\n    encounter_id,\n    patient_id,\n    admit_date,\n    LAG(discharge_date) OVER (\n      PARTITION BY patient_id ORDER BY admit_date\n    ) AS prior_discharge\n  FROM encounters\n)\nSELECT encounter_id, patient_id\nFROM ordered\nWHERE \nORDER BY encounter_id;",
    solution: "WITH ordered AS (SELECT encounter_id, patient_id, admit_date, LAG(discharge_date) OVER (PARTITION BY patient_id ORDER BY admit_date) AS prior_discharge FROM encounters) SELECT encounter_id, patient_id FROM ordered WHERE prior_discharge IS NOT NULL AND CAST(julianday(admit_date) - julianday(prior_discharge) AS INTEGER) <= 30 ORDER BY encounter_id;"
  },
  {
    id: "row-number",
    title: "Visit number per patient",
    level: "Hard",
    prompt: "Number each patient's encounters chronologically. Return <strong>patient_id</strong>, <strong>encounter_id</strong>, <strong>admit_date</strong>, and <strong>encounter_number</strong> (1 for the first visit, 2 for the second…). Order by patient_id, then admit_date.",
    cols: ["patient_id", "encounter_id", "admit_date", "encounter_number"],
    hint: "ROW_NUMBER() OVER (PARTITION BY patient_id ORDER BY admit_date) AS encounter_number.",
    starter: "SELECT\n  patient_id,\n  encounter_id,\n  admit_date,\n  ROW_NUMBER() OVER (PARTITION BY patient_id ORDER BY admit_date) AS encounter_number\nFROM encounters\nORDER BY patient_id, admit_date;",
    solution: "SELECT patient_id, encounter_id, admit_date, ROW_NUMBER() OVER (PARTITION BY patient_id ORDER BY admit_date) AS encounter_number FROM encounters ORDER BY patient_id, admit_date;"
  }
];
