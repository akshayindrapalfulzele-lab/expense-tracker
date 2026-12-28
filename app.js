const list = document.getElementById("list");
const form = document.getElementById("form");

let expenses = [];
try {
  expenses = JSON.parse(localStorage.getItem("expenses")) || [];
} catch (e) { /* storage unavailable or damaged: start empty */ }

function render() {
  list.textContent = "";
  expenses.forEach((item, index) => {
    const li = document.createElement("li");
    li.textContent = `${item.name}: ₹${item.amount.toFixed(2)}`;
    const button = document.createElement("button");
    button.textContent = "Delete";
    button.onclick = () => { expenses.splice(index, 1); save(); };
    li.appendChild(button);
    list.appendChild(li);
  });
  const total = expenses.reduce((sum, item) => sum + item.amount, 0);
  document.getElementById("total").textContent = total.toFixed(2);
}

function save() {
  try { localStorage.setItem("expenses", JSON.stringify(expenses)); } catch (e) {}
  render();
}

form.onsubmit = (event) => {
  event.preventDefault();
  const name = document.getElementById("name").value.trim();
  const amount = Number(document.getElementById("amount").value);
  if (!name || !(amount > 0)) return;
  expenses.push({ name, amount });
  form.reset();
  save();
};

render();
