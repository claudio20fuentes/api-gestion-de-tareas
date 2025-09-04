import sqlite3 from 'sqlite3';
import { open } from 'sqlite';

// Conexión a la base de datos SQLite
export async function openDb() {
  return open({
    filename: './database.sqlite',
    driver: sqlite3.Database
  });
}