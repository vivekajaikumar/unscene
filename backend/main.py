import sqlite3
from fastapi import FastAPI

app = FastAPI()


@app.get("/products")
def get_products():
    connection = sqlite3.connect("store.db")
    connection.row_factory = sqlite3.Row

    rows = connection.execute(
        "SELECT * FROM products ORDER BY id"
    ).fetchall()

    connection.close()

    products = []
    for row in rows:
        products.append(dict(row))

    return products