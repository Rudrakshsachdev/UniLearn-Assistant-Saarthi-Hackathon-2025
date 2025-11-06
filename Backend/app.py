from flask import Flask, jsonify, render_template, request, redirect, url_for, session, flash
from flask_cors import CORS
import sqlite3
import os

BASE_DIR = os.path.dirname(os.path.dirname(__file__))  # points to UNILEARN-ASSISTANT
app = Flask(__name__, static_folder=os.path.join(BASE_DIR, 'static'))
CORS(app)
app.secret_key = "Your-secret-key" # needed for session management

DB_PATH = os.path.join(os.path.dirname(__file__), 'database', 'users.db') # Path to the SQLite database


# database setup
def init_db():
    os.makedirs(os.path.dirname(DB_PATH), exist_ok=True) # Ensuring the database directory exists

    conn = sqlite3.connect(DB_PATH) # Connect to the SQLite database
    cursor = conn.cursor() # Creating a cursor object to execute SQL commands

    cursor.execute('''CREATE TABLE IF NOT EXISTS users (
                    id INTEGER PRIMARY KEY AUTOINCREMENT,
                    username TEXT UNIQUE,
                    email TEXT UNIQUE,
                    password TEXT
                )''')
    
    conn.commit() # Committing the changes
    conn.close() # Closing the connection

    

@app.route('/')
def home():
    return render_template('login.html')

@app.route('/signup', methods=['GET', 'POST'])
def signup():
    if request.method == 'POST':
        data = request.get_json()  # ✅ Parse JSON from the fetch() body
        username = data.get('username')
        email = data.get('email')
        password = data.get('password')

        conn = sqlite3.connect(DB_PATH)
        cursor = conn.cursor()

        try:
            cursor.execute(
                "INSERT INTO users (username, email, password) VALUES (?, ?, ?)",
                (username, email, password)
            )
            conn.commit()

            # ✅ Respond with JSON (not redirect)
            return jsonify({"status": "success", "message": "Signup successful!"})

        except sqlite3.IntegrityError:
            return jsonify({"status": "error", "message": "Username or email already exists!"})

        finally:
            conn.close()

    # For GET request → render template (if someone visits manually)
    return render_template('signup.html')

@app.route('/login', methods=['GET', 'POST'])
def login():
    if request.method == 'POST':
        email = request.form['email']
        password = request.form['password']

        conn = sqlite3.connect(DB_PATH) # Connect to the SQLite database
        cursor = conn.cursor() # Creating a cursor object to execute SQL commands
        cursor.execute("SELECT * FROM users WHERE email=? AND password=?", (email, password))
        user = cursor.fetchone() # Fetching the user record
        conn.close()

        if user:
            session['user'] = user[1]  # store username
            flash("Login successful!", "success")
            return redirect(url_for('dashboard'))
        else:
            flash("Invalid credentials!", "danger")

    return render_template('login.html')


@app.route('/dashboard')
def dashboard():
    if 'user' in session:
        return render_template('dashboard.html', username=session['user'])
    else:
        flash("Please login first!", "warning")
        return redirect(url_for('login'))


@app.route('/logout')
def logout():
    session.pop('user', None)
    flash("Logged out successfully!", "info")
    return redirect(url_for('login'))



if __name__ == '__main__':
    init_db()
    app.run(debug=True)