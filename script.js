const API_BASE ="http://127.0.0.1:5000";

function show_message(msg){
    document.getElementById("output").innerText = msg;
}

function checkBalance() {
  const pin = prompt("Enter your PIN:");
  fetch("http://127.0.0.1:5000/balance", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ pin: pin })
  })
  .then(res => res.json())
  .then(data => {
      if (data.error) {
          alert(data.error);
      } else {
          alert("Your balance is: " + data.balance);
      }
  });
}


function deposit() {
  const pin = prompt("Enter your PIN:");
  const amount = parseFloat(prompt("Enter amount to deposit:"));

  fetch("http://127.0.0.1:5000/deposit", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ pin: pin, amount: amount })
  })
  .then(res => res.json())
  .then(data => {
      if (data.error) {
          alert(data.error);
      } else {
          alert("Deposit successful! New balance: " + data.balance);
      }
  })
  .catch(err => console.error("Error:", err));
}
  
function withdraw() {
  const pin = prompt("Enter your PIN:");
  const amount = parseFloat(prompt("Enter amount to withdraw:"));

  fetch("http://127.0.0.1:5000/withdraw", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ pin: pin, amount: amount })
  })
  .then(res => res.json())
  .then(data => {
      if (data.error) {
          alert(data.error);
      } else if (data.message) {
          alert(data.message + "\nNew balance: " + data.balance);
      }
  })
  .catch(err => console.error("Error:", err));
}
  
    async function exitBank() {
      try {
        const res = await fetch(`${API_BASE}/exit`, { method: "POST" });
        const data = await res.json();
        if (res.ok) {
          show_message(data.message);
        }
      } catch (err) {
        show_message("Error exiting.");
      }
    }
    