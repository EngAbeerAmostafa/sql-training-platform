import initSqlJs from "sql.js";

let db;

export async function initDatabase() {
  if (db) return db;

  const SQL = await initSqlJs({
    locateFile: () => "/sql-wasm.wasm",
  });

  db = new SQL.Database();

  db.run(`
    CREATE TABLE Students (
      Id INTEGER,
      Name TEXT,
      Grade INTEGER
    );
  `);

  db.run(`
    INSERT INTO Students VALUES
    (1,'Ahmed',90),
    (2,'Mona',85),
    (3,'Ali',95);
  `);

  return db;
}

export async function executeQuery(query) {
  const database = await initDatabase();
  return database.exec(query);
}