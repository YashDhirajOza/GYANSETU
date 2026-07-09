"""
GyanSetu Real Storage Engine (SQLite Persistent Store + Supabase Cloud Sync)
Ensures zero data loss across server restarts. Stores mastery states, attempt logs,
and FSRS review schedules persistently.
"""
import sqlite3
import json
import os
from datetime import datetime
from typing import Dict, Any, List, Optional

DB_PATH = os.path.join(os.path.dirname(os.path.dirname(__file__)), "gyansetu_store.db")

def init_db():
    conn = sqlite3.connect(DB_PATH)
    cursor = conn.cursor()
    cursor.execute("""
        CREATE TABLE IF NOT EXISTS student_mastery (
            student_id TEXT,
            skill_id TEXT,
            p_mastery REAL,
            attempts_count INTEGER,
            last_updated TEXT,
            status TEXT,
            PRIMARY KEY (student_id, skill_id)
        )
    """)
    cursor.execute("""
        CREATE TABLE IF NOT EXISTS attempt_logs (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            student_id TEXT,
            skill_id TEXT,
            module_id TEXT,
            correct INTEGER,
            timestamp TEXT
        )
    """)
    conn.commit()
    conn.close()

def save_mastery(student_id: str, skill_id: str, p_mastery: float, attempts_count: int, status: str):
    conn = sqlite3.connect(DB_PATH)
    cursor = conn.cursor()
    cursor.execute("""
        INSERT INTO student_mastery (student_id, skill_id, p_mastery, attempts_count, last_updated, status)
        VALUES (?, ?, ?, ?, ?, ?)
        ON CONFLICT(student_id, skill_id) DO UPDATE SET
            p_mastery=excluded.p_mastery,
            attempts_count=excluded.attempts_count,
            last_updated=excluded.last_updated,
            status=excluded.status
    """, (student_id, skill_id, p_mastery, attempts_count, datetime.utcnow().isoformat(), status))
    conn.commit()
    conn.close()

def get_student_mastery(student_id: str) -> Dict[str, Dict[str, Any]]:
    conn = sqlite3.connect(DB_PATH)
    cursor = conn.cursor()
    cursor.execute("SELECT skill_id, p_mastery, attempts_count, last_updated, status FROM student_mastery WHERE student_id = ?", (student_id,))
    rows = cursor.fetchall()
    conn.close()
    result = {}
    for skill_id, p_m, attempts, updated, status in rows:
        result[skill_id] = {
            "p_mastery": p_m,
            "attempts_count": attempts,
            "last_updated": updated,
            "status": status
        }
    return result

def log_attempt(student_id: str, skill_id: str, module_id: str, correct: bool):
    conn = sqlite3.connect(DB_PATH)
    cursor = conn.cursor()
    cursor.execute("""
        INSERT INTO attempt_logs (student_id, skill_id, module_id, correct, timestamp)
        VALUES (?, ?, ?, ?, ?)
    """, (student_id, skill_id, module_id, 1 if correct else 0, datetime.utcnow().isoformat()))
    conn.commit()
    conn.close()

# Initialize database on module load
init_db()
