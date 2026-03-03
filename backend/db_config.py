import mysql.connector
import os
from dotenv import load_dotenv

load_dotenv()

def get_db_connection():
    try:
        connection = mysql.connector.connect(
            host=os.getenv('DB_HOST', 'localhost'),
            user=os.getenv('DB_USER', 'root'),
            password=os.getenv('DB_PASSWORD', 'root123'),
            database=os.getenv('DB_NAME', 'gym_management')
        )
        return connection
    except mysql.connector.Error as err:
        print(f"Error: {err}")
        return None
