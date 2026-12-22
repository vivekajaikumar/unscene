import sqlite3

connection = sqlite3.connect("store.db")

connection.execute("""
                   CREATE TABLE IF NOT EXISTS products (
                                                           id INTEGER PRIMARY KEY,
                                                           name TEXT NOT NULL,
                                                           price INTEGER NOT NULL,
                                                           category TEXT NOT NULL,
                                                           image_url TEXT NOT NULL
                   )
                   """)

connection.commit()
connection.close()