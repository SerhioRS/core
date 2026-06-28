import os

{
    "database" : {
        "host": "postgres",
        "user": os.getenv("DB_USER"),
        'password': os.getenv("DB_PASSWORD"),
        'database': os.getenv("DB_NAME")
    }
}