import sqlite3

connection = sqlite3.connect("store.db")

products = [
    (1, "Coastline Black Core", 7600, "sun",
     "https://unscenenow.com/cdn/shop/files/1Coastline_BlackCore_S.jpg?v=1775134234&width=900"),
    (2, "Strand Havana", 7600, "sun",
     "https://unscenenow.com/cdn/shop/files/1strand_havana_s.jpg?v=1775131832&width=900"),
    (3, "Split Matte Silver", 8200, "optical",
     "https://unscenenow.com/cdn/shop/files/1split_mattesilver_o.jpg?v=1775128183&width=900"),
    (4, "Vapour Glass", 7600, "sun",
     "https://unscenenow.com/cdn/shop/files/1Vapour_glass_s_756e63d4-ba69-443a-9d6e-329d4f875f6d.jpg?v=1775217344&width=900"),
    (5, "Coastline Champagne", 7600, "sun",
     "https://unscenenow.com/cdn/shop/files/1Coastline_Champagne_S.jpg?v=1775134804&width=900"),
]

connection.executemany("""
                       INSERT OR IGNORE INTO products
    (id, name, price, category, image_url)
    VALUES (?, ?, ?, ?, ?)
                       """, products)

connection.commit()
connection.close()