from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

balance = 0
pin = "1234"

def verify_pin(user_pin):
    return user_pin == pin

@app.route("/balance", methods=["POST"])
def check_balance():
    data = request.get_json()
    if not data or 'pin' not in data:
        return jsonify({'error': 'PIN required'}), 400
    
    if not verify_pin(data['pin']):
        return jsonify({'error': 'Invalid PIN'}), 403
    
    return jsonify({'balance': balance})

@app.route("/deposit", methods=["POST"])
def deposit():
    global balance
    data = request.get_json()
    if not data or 'pin' not in data or 'amount' not in data:
        return jsonify({'error': 'PIN and amount required'}), 400
    
    if not verify_pin(data['pin']):
        return jsonify({'error': 'Invalid PIN'}), 403
    
    if data['amount'] < 100:
        return jsonify({'error': 'Deposit must be at least 100'}), 400
    
    balance += data['amount']
    return jsonify({'balance': balance})

@app.route("/withdraw", methods=["POST"])
def withdraw():
    global balance
    data = request.get_json()
    if not data or 'pin' not in data or 'amount' not in data:
        return jsonify({'error': 'PIN and amount required'}), 400
    
    if not verify_pin(data['pin']):
        return jsonify({'error': 'Invalid PIN'}), 403
    
    if data['amount'] > balance:
        return jsonify({'error': 'Insufficient funds'}), 400
    
    balance -= data['amount']
    return jsonify({'balance': balance})

@app.route("/exit", methods=["POST"])
def exit_session():
    return jsonify({"message": "Session ended"})

if __name__ == "__main__":
    app.run(debug=True)
