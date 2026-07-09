-- GyanSetu Supabase PostgreSQL Schema (Production & Pilot Ready)
-- Enables Row Level Security (RLS), pgvector for RAG doubt solving, and BKT mastery state tables.

CREATE EXTENSION IF NOT EXISTS pgcrypto;
CREATE EXTENSION IF NOT EXISTS vector;

-- Classes Table
CREATE TABLE IF NOT EXISTS classes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  school_code TEXT NOT NULL,
  grade INT NOT NULL,
  board TEXT NOT NULL,
  teacher_id UUID
);

-- Students Table (Anonymized Alias + Language Preferences)
CREATE TABLE IF NOT EXISTS students (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  alias TEXT NOT NULL,
  class_id UUID REFERENCES classes(id) ON DELETE SET NULL,
  preferred_language TEXT NOT NULL DEFAULT 'en',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Prerequisite STEM Skills Table (Graph structure)
CREATE TABLE IF NOT EXISTS skills (
  id TEXT PRIMARY KEY,
  subject TEXT NOT NULL,
  unit TEXT NOT NULL,
  grade INT NOT NULL DEFAULT 9,
  name JSONB NOT NULL,
  prerequisite_skill_ids TEXT[] DEFAULT '{}',
  p_l0 NUMERIC(4,3) DEFAULT 0.300,
  p_t  NUMERIC(4,3) DEFAULT 0.150,
  p_g  NUMERIC(4,3) DEFAULT 0.250,
  p_s  NUMERIC(4,3) DEFAULT 0.100
);

-- Micro-Modules Table
CREATE TABLE IF NOT EXISTS modules (
  id TEXT PRIMARY KEY,
  skill_id TEXT REFERENCES skills(id) ON DELETE CASCADE,
  difficulty INT NOT NULL CHECK (difficulty BETWEEN 1 AND 3),
  item_type TEXT NOT NULL,
  simulation TEXT,
  base_language TEXT NOT NULL DEFAULT 'en'
);

-- Multilingual Curriculum Localization Table (i18n)
CREATE TABLE IF NOT EXISTS module_i18n (
  module_id TEXT REFERENCES modules(id) ON DELETE CASCADE,
  language_code TEXT NOT NULL,
  title TEXT NOT NULL,
  explainer_text TEXT NOT NULL,
  prompt TEXT,
  hints JSONB,
  audio_url TEXT,
  glossary JSONB,
  PRIMARY KEY (module_id, language_code)
);

-- Logged Student Attempts
CREATE TABLE IF NOT EXISTS attempts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  student_id UUID REFERENCES students(id) ON DELETE CASCADE,
  module_id TEXT REFERENCES modules(id) ON DELETE CASCADE,
  correct BOOLEAN NOT NULL,
  latency_ms INT,
  hints_used INT DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Real-time Student Bayesian Mastery State
CREATE TABLE IF NOT EXISTS mastery_state (
  student_id UUID REFERENCES students(id) ON DELETE CASCADE,
  skill_id TEXT REFERENCES skills(id) ON DELETE CASCADE,
  p_mastery NUMERIC(4,3) NOT NULL DEFAULT 0.300,
  attempts_count INT DEFAULT 0,
  last_updated TIMESTAMPTZ DEFAULT NOW(),
  PRIMARY KEY (student_id, skill_id)
);

-- Spaced Repetition Schedule (FSRS / SM-2 Retention Engine)
CREATE TABLE IF NOT EXISTS srs_schedule (
  student_id UUID REFERENCES students(id) ON DELETE CASCADE,
  skill_id TEXT REFERENCES skills(id) ON DELETE CASCADE,
  next_review_at TIMESTAMPTZ,
  stability NUMERIC(6,3),
  PRIMARY KEY (student_id, skill_id)
);

-- Enable Row Level Security (RLS)
ALTER TABLE students ENABLE ROW LEVEL SECURITY;
ALTER TABLE attempts ENABLE ROW LEVEL SECURITY;
ALTER TABLE mastery_state ENABLE ROW LEVEL SECURITY;
ALTER TABLE srs_schedule ENABLE ROW LEVEL SECURITY;

-- Sample Seed Data for Pilot Demonstration
INSERT INTO classes (id, school_code, grade, board)
VALUES ('11111111-1111-1111-1111-111111111111', 'AHM-GOV-104', 9, 'NCERT')
ON CONFLICT DO NOTHING;

INSERT INTO skills (id, subject, unit, grade, name, prerequisite_skill_ids, p_l0, p_t, p_g, p_s)
VALUES
('phy-newton2-01', 'physics', 'Newton''s Laws of Motion', 9,
 '{"en": "Newton''s Second Law (F = ma)", "hi": "न्यूटन का गति का दूसरा नियम (F = ma)", "gu": "ન્યૂટનનો ગતિનો બીજો નિયમ (F = ma)", "ta": "நியூட்டனின் இரண்டாம் விதி (F = ma)"}'::jsonb,
 '{}', 0.30, 0.18, 0.25, 0.10),
('phy-ohm-01', 'physics', 'Electricity & Circuits', 10,
 '{"en": "Ohm''s Law (V = IR)", "hi": "ओम का नियम (V = IR)", "gu": "ઓહ્મનો નિયમ (V = IR)", "ta": "ஓம் விதி (V = IR)"}'::jsonb,
 '{}', 0.28, 0.16, 0.20, 0.12),
('math-frac-01', 'math', 'Fractions & Ratios', 7,
 '{"en": "Visual Fraction Partitioning & Ratios", "hi": "भिन्न विभाजन और अनुपात", "gu": "અપૂર્ણાંક વિભાજન અને ગુણોત્તર", "ta": "பின்னங்கள் மற்றும் விகிதங்கள்"}'::jsonb,
 '{}', 0.35, 0.20, 0.25, 0.08)
ON CONFLICT DO NOTHING;
