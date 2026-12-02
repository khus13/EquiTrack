"""
tests/build_sqlite.py
Converts database/schema.sql (MySQL) into a SQLite file so the PHP API can be tested
automatically WITHOUT a MySQL server.  Used only for testing - production uses MySQL.

usage: python3 tests/build_sqlite.py /path/to/output.db
"""
import re, sqlite3, sys, os

root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sql = open(os.path.join(root, "database", "equitrack_v2.sql"), encoding="utf-8").read()

sql = re.sub(r"CREATE DATABASE[^;]*;", "", sql)
sql = re.sub(r"^USE [^;]*;", "", sql, flags=re.M)
sql = re.sub(r"SET FOREIGN_KEY_CHECKS\s*=\s*\d;", "", sql)
sql = re.sub(r"^SET SQL_MODE\s*=[^;]*;", "", sql, flags=re.M)
sql = re.sub(r"^SET time_zone\s*=[^;]*;", "", sql, flags=re.M)
sql = re.sub(r"^START TRANSACTION;", "", sql, flags=re.M)
sql = re.sub(r"^COMMIT;", "", sql, flags=re.M)
sql = re.sub(r"/\*![^*]*\*/|/\*![\s\S]*?\*/", "", sql)
sql = sql.replace("INT UNSIGNED AUTO_INCREMENT PRIMARY KEY", "INTEGER PRIMARY KEY AUTOINCREMENT")
sql = sql.replace("INT UNSIGNED", "INTEGER")
sql = re.sub(r"int\(\d+\)\s+UNSIGNED", "INTEGER", sql)
sql = re.sub(r"int\(\d+\)", "INTEGER", sql)
sql = re.sub(r"\bAUTO_INCREMENT\b", "AUTOINCREMENT", sql)
sql = re.sub(r"enum\([^)]*\)", "VARCHAR(30)", sql, flags=re.I)
sql = re.sub(r"\s+ON UPDATE\s+CURRENT_TIMESTAMP(?:\(\))?", "", sql, flags=re.I)
sql = re.sub(r"current_timestamp\(\)", "CURRENT_TIMESTAMP", sql, flags=re.I)
sql = re.sub(r"\)\s*ENGINE=InnoDB[^;]*;", ");", sql)
sql = re.sub(r"^--\s*\n-- Indexes for table[\s\S]*$", "", sql, flags=re.M)
sql = sql.replace("timestamp NOT NULL DEFAULT current_timestamp()", "timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP")

out = sys.argv[1]
if os.path.exists(out):
    os.remove(out)
con = sqlite3.connect(out)
con.executescript(sql)
con.commit()
n = con.execute("select count(*) from sqlite_master where type='table'").fetchone()[0]
print(f"built {out}: {n} tables, users={con.execute('select count(*) from users').fetchone()[0]}")
