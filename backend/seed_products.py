import sqlite3

connection = sqlite3.connect("store.db")

product = (
    1,
    "Coastline Black Core",
    7600,
    "sun",
    "https://unscenenow.com/cdn/shop/files/1Coastline_BlackCore_S.jpg?v=1775134234&width=900"
)

connection.execute("""
                   INSERT OR IGNORE INTO products
    (id, name, price, category, image_url)
    VALUES (?, ?, ?, ?, ?)
                   """, product)

connection.commit()
connection.close()