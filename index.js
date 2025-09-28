document.addEventListener("DOMContentLoaded", function () {
  let balance = 500; // Initial balance

  // Function to check balance
  function checkBalance(amount) {
    return new Promise((resolve, reject) => {
      if (amount > balance) {
        reject("Insufficient funds");
      } else {
        resolve("Balance check passed");
      }
    });
  }

  // Function to deduct amount
  function deductAmount(amount) {
    return new Promise((resolve, reject) => {
      if (amount > balance) {
        reject("Insufficient funds");
      } else {
        balance -= amount; // Deduct from actual balance
        resolve(`Amount deducted. New balance: ${balance}`);
      }
    });
  }

  // Function to confirm transaction
  function confirmTransaction() {
    return new Promise((resolve) => {
      resolve("Transaction confirmed");
    });
  }

  // Function to handle the transfer
  function transferMoney(amount) {
    const resultDisplay = document.getElementById("result");
    resultDisplay.textContent = "Processing transaction...";

    checkBalance(amount)
      .then((result) => {
        resultDisplay.textContent = result;
        return deductAmount(amount);
      })
      .then((result) => {
        resultDisplay.textContent = result;
        return confirmTransaction();
      })
      .then((result) => {
        resultDisplay.textContent = result + " ✅ Transaction complete!";
      })
      .catch((error) => {
        resultDisplay.textContent = "❌ Transaction failed: " + error;
      });
  }

  // Add event listener for button click
  document.getElementById("startTransaction").addEventListener("click", function () {
    const amount = parseFloat(document.getElementById("amount").value);
    if (isNaN(amount) || amount <= 0) {
      document.getElementById("result").textContent = "Please enter a valid amount.";
    } else {
      transferMoney(amount);
    }
  });
});
