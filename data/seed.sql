-- Synthetic hospital data for the in-browser SQL lab.
-- Every name, date and value here is invented. Never load real patient data
-- into a public repository or a browser demo.

CREATE TABLE patients (
  patient_id INTEGER PRIMARY KEY,
  name       TEXT NOT NULL,
  sex        TEXT,
  birth_date TEXT,
  city       TEXT,
  insurance  TEXT
);

CREATE TABLE encounters (
  encounter_id INTEGER PRIMARY KEY,
  patient_id   INTEGER NOT NULL,
  admit_date   TEXT NOT NULL,
  discharge_date TEXT,
  department   TEXT,
  drg          TEXT,
  los_days     INTEGER
);

CREATE TABLE diagnoses (
  encounter_id INTEGER NOT NULL,
  icd10_code   TEXT NOT NULL,
  description  TEXT,
  is_primary   INTEGER
);

CREATE TABLE labs (
  lab_id       INTEGER PRIMARY KEY,
  encounter_id INTEGER NOT NULL,
  test         TEXT,
  value        REAL,
  unit         TEXT,
  collected_at TEXT
);

INSERT INTO patients (patient_id, name, sex, birth_date, city, insurance) VALUES
  (1,  'Ada Okafor',     'F', '1958-03-12', 'Springfield', 'Medicare'),
  (2,  'Ben Alvarez',    'M', '1971-07-04', 'Riverton',    'Medicaid'),
  (3,  'Chen Wei',       'F', '1985-11-23', 'Springfield', 'Commercial'),
  (4,  'Dana Whitfield', 'F', '1990-01-09', 'Lakeview',    'Commercial'),
  (5,  'Eli Ramos',      'M', '1949-05-30', 'Riverton',    'Medicare'),
  (6,  'Farah Nasser',   'F', '2001-09-17', 'Springfield', 'Medicaid'),
  (7,  'Gus Lindqvist',  'M', '1963-12-02', 'Lakeview',    'Commercial'),
  (8,  'Hana Sato',      'F', '1977-02-14', 'Westbrook',   'Commercial'),
  (9,  'Ivan Petrov',    'M', '1955-08-08', 'Westbrook',   'Medicare'),
  (10, 'Jo Mensah',      'F', '1993-06-21', 'Riverton',    'Medicaid'),
  (11, 'Kai Nakamura',   'M', '2018-04-06', 'Springfield', 'Medicaid'),
  (12, 'Lena Brooks',    'F', '1968-10-15', 'Lakeview',    'Medicare');

INSERT INTO encounters (encounter_id, patient_id, admit_date, discharge_date, department, drg, los_days) VALUES
  (1001, 1,  '2025-01-04', '2025-01-09', 'Cardiology',  '291', 5),
  (1002, 2,  '2025-01-07', '2025-01-10', 'Emergency',   '871', 3),
  (1003, 3,  '2025-01-12', '2025-01-14', 'Surgery',     '330', 2),
  (1004, 4,  '2025-01-15', '2025-01-22', 'Obstetrics',  '775', 7),
  (1005, 1,  '2025-01-25', '2025-01-29', 'Cardiology',  '291', 4),
  (1006, 5,  '2025-02-01', '2025-02-06', 'Cardiology',  '291', 5),
  (1007, 6,  '2025-02-03', '2025-02-04', 'Emergency',   '871', 1),
  (1008, 7,  '2025-02-10', '2025-02-15', 'Surgery',     '330', 5),
  (1009, 8,  '2025-02-12', '2025-02-13', 'Oncology',    '840', 1),
  (1010, 5,  '2025-02-20', '2025-02-25', 'Cardiology',  '291', 5),
  (1011, 9,  '2025-03-01', '2025-03-04', 'Emergency',   '871', 3),
  (1012, 1,  '2025-03-05', '2025-03-08', 'Cardiology',  '291', 3),
  (1013, 10, '2025-03-09', '2025-03-11', 'Obstetrics',  '775', 2),
  (1014, 3,  '2025-03-12', '2025-03-19', 'Surgery',     '331', 7),
  (1015, 11, '2025-03-15', '2025-03-17', 'Pediatrics',  '640', 2),
  (1016, 8,  '2025-03-20', '2025-03-22', 'Oncology',    '840', 2),
  (1017, 12, '2025-03-25', '2025-04-01', 'Orthopedics', '470', 7),
  (1018, 2,  '2025-04-02', '2025-04-05', 'Emergency',   '871', 3),
  (1019, 4,  '2025-04-08', '2025-04-09', 'Obstetrics',  '775', 1),
  (1020, 6,  '2025-04-10', '2025-04-12', 'Emergency',   '871', 2),
  (1021, 5,  '2025-04-14', '2025-04-18', 'Cardiology',  '291', 4),
  (1022, 9,  '2025-04-20', '2025-04-27', 'Cardiology',  '291', 7);

INSERT INTO diagnoses (encounter_id, icd10_code, description, is_primary) VALUES
  (1001, 'I50.9',   'Heart failure, unspecified',        1),
  (1001, 'E11.9',   'Type 2 diabetes mellitus',          0),
  (1002, 'R07.9',   'Chest pain, unspecified',           1),
  (1003, 'K35.80',  'Acute appendicitis',                1),
  (1004, 'O80',     'Encounter for full-term delivery',  1),
  (1005, 'I50.9',   'Heart failure, unspecified',        1),
  (1006, 'I50.9',   'Heart failure, unspecified',        1),
  (1007, 'R07.9',   'Chest pain, unspecified',           1),
  (1008, 'K40.90',  'Inguinal hernia, unilateral',       1),
  (1009, 'C34.90',  'Lung cancer, unspecified',          1),
  (1010, 'I50.9',   'Heart failure, unspecified',        1),
  (1011, 'R07.9',   'Chest pain, unspecified',           1),
  (1012, 'I50.9',   'Heart failure, unspecified',        1),
  (1013, 'O80',     'Encounter for full-term delivery',  1),
  (1014, 'K40.90',  'Inguinal hernia, unilateral',       1),
  (1015, 'J45.901', 'Unspecified asthma with exacerbation', 1),
  (1016, 'C34.90',  'Lung cancer, unspecified',          1),
  (1017, 'S72.001A','Fracture of right femur, initial',  1),
  (1018, 'R07.9',   'Chest pain, unspecified',           1),
  (1019, 'O80',     'Encounter for full-term delivery',  1),
  (1020, 'R07.9',   'Chest pain, unspecified',           1),
  (1021, 'I50.9',   'Heart failure, unspecified',        1),
  (1022, 'I50.9',   'Heart failure, unspecified',        1);

INSERT INTO labs (lab_id, encounter_id, test, value, unit, collected_at) VALUES
  (1,  1001, 'Sodium',     136,   'mmol/L', '2025-01-04 08:10'),
  (2,  1001, 'Potassium',  5.6,   'mmol/L', '2025-01-04 08:10'),
  (3,  1001, 'Creatinine', 1.8,   'mg/dL',  '2025-01-04 08:15'),
  (4,  1005, 'Sodium',     134,   'mmol/L', '2025-01-25 09:00'),
  (5,  1005, 'Potassium',  5.2,   'mmol/L', '2025-01-25 09:00'),
  (6,  1005, 'Creatinine', 2.1,   'mg/dL',  '2025-01-25 09:05'),
  (7,  1006, 'Potassium',  5.9,   'mmol/L', '2025-02-01 07:40'),
  (8,  1006, 'Creatinine', 1.5,   'mg/dL',  '2025-02-01 07:45'),
  (9,  1010, 'Sodium',     131,   'mmol/L', '2025-02-20 10:20'),
  (10, 1010, 'Creatinine', 2.4,   'mg/dL',  '2025-02-20 10:25'),
  (11, 1002, 'Troponin',   0.02,  'ng/mL',  '2025-01-07 14:00'),
  (12, 1002, 'Sodium',     140,   'mmol/L', '2025-01-07 14:00'),
  (13, 1011, 'Troponin',   0.01,  'ng/mL',  '2025-03-01 11:30'),
  (14, 1018, 'Troponin',   0.03,  'ng/mL',  '2025-04-02 12:10'),
  (15, 1007, 'Troponin',   0.01,  'ng/mL',  '2025-02-03 16:45'),
  (16, 1009, 'Hemoglobin', 9.8,   'g/dL',   '2025-02-12 08:00'),
  (17, 1016, 'Hemoglobin', 9.1,   'g/dL',   '2025-03-20 08:30'),
  (18, 1017, 'Hemoglobin', 11.2,  'g/dL',   '2025-03-25 09:15'),
  (19, 1022, 'Creatinine', 1.9,   'mg/dL',  '2025-04-20 13:00'),
  (20, 1022, 'Potassium',  5.1,   'mmol/L', '2025-04-20 13:00');
