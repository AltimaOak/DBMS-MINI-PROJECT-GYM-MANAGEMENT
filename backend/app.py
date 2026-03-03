from flask import Flask, request, jsonify
from flask_cors import CORS
from db_config import get_db_connection

app = Flask(__name__)
CORS(app)

# Member Routes
@app.route('/api/members', methods=['GET'])
def get_members():
    conn = get_db_connection()
    if not conn: return jsonify({"error": "DB connection failed"}), 500
    cursor = conn.cursor(dictionary=True)
    cursor.execute("SELECT * FROM member")
    members = cursor.fetchall()
    conn.close()
    return jsonify(members)

@app.route('/api/members', methods=['POST'])
def add_member():
    data = request.json
    conn = get_db_connection()
    if not conn: return jsonify({"error": "DB connection failed"}), 500
    cursor = conn.cursor()
    cursor.execute("INSERT INTO member (name, age, DOB, phone) VALUES (%s, %s, %s, %s)", 
                   (data['name'], data['age'], data['DOB'], data['phone']))
    conn.commit()
    new_id = cursor.lastrowid
    conn.close()
    return jsonify({"message": "Member added", "member_id": new_id}), 201

@app.route('/api/members/<int:member_id>', methods=['PUT'])
def update_member(member_id):
    data = request.json
    conn = get_db_connection()
    if not conn: return jsonify({"error": "DB connection failed"}), 500
    cursor = conn.cursor()
    cursor.execute("UPDATE member SET name=%s, age=%s, DOB=%s, phone=%s WHERE member_id=%s", 
                   (data['name'], data['age'], data['DOB'], data['phone'], member_id))
    conn.commit()
    conn.close()
    return jsonify({"message": "Member updated"})

@app.route('/api/members/<int:member_id>', methods=['DELETE'])
def delete_member(member_id):
    conn = get_db_connection()
    if not conn: return jsonify({"error": "DB connection failed"}), 500
    cursor = conn.cursor()
    cursor.execute("DELETE FROM member WHERE member_id=%s", (member_id,))
    conn.commit()
    conn.close()
    return jsonify({"message": "Member deleted"})

# Trainer Routes
@app.route('/api/trainers', methods=['GET'])
def get_trainers():
    conn = get_db_connection()
    if not conn: return jsonify({"error": "DB connection failed"}), 500
    cursor = conn.cursor(dictionary=True)
    cursor.execute("SELECT * FROM trainer")
    trainers = cursor.fetchall()
    conn.close()
    return jsonify(trainers)

@app.route('/api/trainers', methods=['POST'])
def add_trainer():
    data = request.json
    conn = get_db_connection()
    if not conn: return jsonify({"error": "DB connection failed"}), 500
    cursor = conn.cursor()
    cursor.execute("INSERT INTO trainer (name, specialization, experience) VALUES (%s, %s, %s)", 
                   (data['name'], data['specialization'], data['experience']))
    conn.commit()
    new_id = cursor.lastrowid
    conn.close()
    return jsonify({"message": "Trainer added", "trainer_id": new_id}), 201

@app.route('/api/trainers/<int:trainer_id>', methods=['DELETE'])
def delete_trainer(trainer_id):
    conn = get_db_connection()
    if not conn: return jsonify({"error": "DB connection failed"}), 500
    cursor = conn.cursor()
    cursor.execute("DELETE FROM trainer WHERE trainer_id=%s", (trainer_id,))
    conn.commit()
    conn.close()
    return jsonify({"message": "Trainer deleted"})

# Payment Routes
@app.route('/api/payments', methods=['GET'])
def get_payments():
    conn = get_db_connection()
    if not conn: return jsonify({"error": "DB connection failed"}), 500
    cursor = conn.cursor(dictionary=True)
    cursor.execute("""
        SELECT p.*, m.name as member_name, 
               o.upi_id, off.receipt_no
        FROM membership_payment p
        JOIN member m ON p.member_id = m.member_id
        LEFT JOIN online o ON p.payment_id = o.payment_id
        LEFT JOIN offline off ON p.payment_id = off.payment_id
    """)
    payments = cursor.fetchall()
    conn.close()
    return jsonify(payments)

@app.route('/api/payments', methods=['POST'])
def add_payment():
    data = request.json
    conn = get_db_connection()
    if not conn: return jsonify({"error": "DB connection failed"}), 500
    cursor = conn.cursor()
    try:
        cursor.execute("INSERT INTO membership_payment (member_id, amount, payment_date, payment_mode) VALUES (%s, %s, %s, %s)",
                       (data['member_id'], data['amount'], data['payment_date'], data['payment_mode']))
        payment_id = cursor.lastrowid
        
        if data['payment_mode'] == 'Online':
            cursor.execute("INSERT INTO online (payment_id, upi_id) VALUES (%s, %s)", (payment_id, data['upi_id']))
        elif data['payment_mode'] == 'Offline':
            cursor.execute("INSERT INTO offline (payment_id, receipt_no) VALUES (%s, %s)", (payment_id, data['receipt_no']))
        
        conn.commit()
        return jsonify({"message": "Payment recorded", "payment_id": payment_id}), 201
    except Exception as e:
        conn.rollback()
        return jsonify({"error": str(e)}), 400
    finally:
        conn.close()

# Workout Plan Routes
@app.route('/api/workout_plans', methods=['GET'])
def get_workout_plans():
    conn = get_db_connection()
    if not conn: return jsonify({"error": "DB connection failed"}), 500
    cursor = conn.cursor(dictionary=True)
    cursor.execute("SELECT * FROM workout_plan")
    plans = cursor.fetchall()
    conn.close()
    return jsonify(plans)

@app.route('/api/workout_plans', methods=['POST'])
def add_workout_plan():
    data = request.json
    conn = get_db_connection()
    if not conn: return jsonify({"error": "DB connection failed"}), 500
    cursor = conn.cursor()
    cursor.execute("INSERT INTO workout_plan (plan_name, difficulty_level) VALUES (%s, %s)", 
                   (data['plan_name'], data['difficulty_level']))
    conn.commit()
    new_id = cursor.lastrowid
    conn.close()
    return jsonify({"message": "Workout plan added", "plan_id": new_id}), 201

@app.route('/api/workout_plans/<int:plan_id>', methods=['DELETE'])
def delete_workout_plan(plan_id):
    conn = get_db_connection()
    if not conn: return jsonify({"error": "DB connection failed"}), 500
    cursor = conn.cursor()
    cursor.execute("DELETE FROM workout_plan WHERE plan_id=%s", (plan_id,))
    conn.commit()
    conn.close()
    return jsonify({"message": "Workout plan deleted"})

@app.route('/api/payments/<int:payment_id>', methods=['DELETE'])
def delete_payment(payment_id):
    conn = get_db_connection()
    if not conn: return jsonify({"error": "DB connection failed"}), 500
    cursor = conn.cursor()
    
    try:
        # First delete related records in the online table
        cursor.execute("DELETE FROM online WHERE payment_id=%s", (payment_id,))
        # Then delete the payment
        cursor.execute("DELETE FROM membership_payment WHERE payment_id=%s", (payment_id,))
        conn.commit()
        conn.close()
        return jsonify({"message": "Payment deleted"})
    except Exception as e:
        conn.rollback()
        conn.close()
        return jsonify({"error": str(e)}), 500

if __name__ == '__main__':
    app.run(debug=True, port=5000)
