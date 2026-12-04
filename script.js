const form = document.getElementById("form");
const list = document.getElementById("list");
const filter = document.getElementById("filter");
const KEY = "expenses";

let expenses = load();

function load() {
  try {
    return JSON.parse(localStorage.getItem(KEY)) || [];
  } catch {
    return [];
  }
}

function save() {
  localStorage.setItem(KEY, JSON.stringify(expenses));
}

function render() {
  const shown = expenses.filter(
    (e) => filter.value === "All" || e.category === filter.value
  );
  list.innerHTML = "";

  shown.forEach((e) => {
    const li = document.createElement("li");
    const text = document.createElement("span");
    // textContent keeps user input from being run as HTML
    text.textContent = `${e.date} | ${e.title} (${e.category}) - ₹${e.amount.toFixed(2)}`;

    const del = document.createElement("button");
    del.textContent = "Delete";
    del.onclick = () => {
      expenses = expenses.filter((x) => x.id !== e.id);
      save();
      render();
    };

    li.append(text, del);
    list.appendChild(li);
  });

  const total = shown.reduce((sum, e) => sum + e.amount, 0);
  document.getElementById("total").textContent = `₹${total.toFixed(2)}`;
  document.getElementById("empty").hidden = shown.length > 0;
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const title = document.getElementById("title").value.trim();
  const amount = Number(document.getElementById("amount").value);
  if (!title || !(amount > 0)) return;

  expenses.push({
    id: Date.now(),
    title,
    amount,
    category: document.getElementById("category").value,
    date: document.getElementById("date").value,
  });
  save();
  form.reset();
  render();
});

filter.addEventListener("change", render);
render();
