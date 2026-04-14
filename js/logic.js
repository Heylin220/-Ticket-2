function checkWithdraw() {
  let balance = parseFloat(document.getElementById("balance").value);
  let withdraw = parseFloat(document.getElementById("withdraw").value);

  let status = "";

  if (balance < 0) {
    status = "blocked";
  } else if (withdraw > balance) {
    status = "denied";
  } else {
    status = "approved";
  }

  document.getElementById("res2").textContent = status;

  function calcShipping() {
  try {
    let total = parseFloat(document.getElementById("total").value);
    let premium = document.getElementById("premium").value === "true";

    if (isNaN(total)) throw "Total inválido";

    let cost = 0;

    if (premium) {
      cost = 0;
    } else if (total > 20) {
      cost = 0;
    } else {
      cost = 2;
    }

    document.getElementById("res1").textContent = "Envío: $" + cost;

  } catch (error) {
    document.getElementById("res1").textContent = "Error: " + error;
  }
}
}