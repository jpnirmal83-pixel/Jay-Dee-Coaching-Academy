import mysql.connector
from dotenv import load_dotenv
import os

load_dotenv()

def init_db():
    try:
        # Connect to MySQL server (not specific DB yet) to ensure DB exists
        connection = mysql.connector.connect(
            host=os.getenv("DB_HOST", "localhost"),
            user=os.getenv("DB_USER", "root"),
            password=os.getenv("DB_PASSWORD", "")
        )
        cursor = connection.cursor()
        
        db_name = os.getenv("DB_NAME", "jay_dee_db")
        
        # Create database if not exists
        cursor.execute(f"CREATE DATABASE IF NOT EXISTS {db_name}")
        print(f"Database '{db_name}' checked/created.")
        
        # Close connection to server and connect to the specific database
        cursor.close()
        connection.close()
        
        connection = mysql.connector.connect(
            host=os.getenv("DB_HOST", "localhost"),
            user=os.getenv("DB_USER", "root"),
            password=os.getenv("DB_PASSWORD", "jpnirmal"),
            database=db_name
        )
        cursor = connection.cursor()

        # Create users table
        # We store the 5-char student_id as a unique field, 
        # but use an auto-increment id for internal referencing if needed.
        create_users_table = """
        CREATE TABLE IF NOT EXISTS users (
            id INT AUTO_INCREMENT PRIMARY KEY,
            student_id VARCHAR(10) UNIQUE,
            full_name VARCHAR(255) NOT NULL,
            father_name VARCHAR(255),
            mother_name VARCHAR(255),
            email VARCHAR(255) NOT NULL UNIQUE,
            phone VARCHAR(20) NOT NULL,
            alternate_mobile VARCHAR(20),
            password_hash VARCHAR(255) NOT NULL,
            exam_interest VARCHAR(100),
            date_of_birth DATE,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
        """
        cursor.execute(create_users_table)
        print("Table 'users' checked/created.")
        
        connection.commit()
        cursor.close()
        connection.close()
        print("Database initialization completed successfully.")
        
    except mysql.connector.Error as err:
        print(f"Error initializing database: {err}")

if __name__ == "__main__":
    init_db()
