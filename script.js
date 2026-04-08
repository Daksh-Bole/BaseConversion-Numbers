const button = document.getElementById("convertBtn");
const result = document.getElementById("result");
const fromSelect = document.getElementById("fromBase");
const toSelect = document.getElementById("toBase");
const historyDiv = document.getElementById("history");

const searchInput = document.getElementById("search");
const sortBtn = document.getElementById("sortBtn");
const filterBtn = document.getElementById("filterBtn");
const themeBtn = document.getElementById("themeBtn");

let history = [];

// 🔁 Fill bases (2–36)
[...Array(35)].map((_, i) => {
  const base = i + 2;
  fromSelect.add(new Option(`Base ${base}`, base));
  toSelect.add(new Option(`Base ${base}`, base));
});

fromSelect.value = 10;
toSelect.value = 16;

// 🔁 Render history
function render(data) {
  historyDiv.innerHTML = "";

  data.map(item => {
    const div = document.createElement("div");

    div.innerHTML = `
      ${item.number} (${item.from}→${item.to}) = ${item.answer}
      <button>${item.fav ? "⭐" : "☆"}</button>
    `;

    const favBtn = div.querySelector("button");

    favBtn.addEventListener("click", () => {
      history = history.map(h =>
        h.id === item.id ? { ...h, fav: !h.fav } : h
      );
      render(history);
    });

    historyDiv.appendChild(div);
  });
}

// 🚀 Convert logic (NO API)
button.addEventListener("click", () => {
  const number = document.getElementById("number").value;
  const from = parseInt(fromSelect.value);
  const to = parseInt(toSelect.value);

  if (!number) {
    result.textContent = "Enter a number!";
    return;
  }

  try {
    const decimal = parseInt(number, from);

    if (isNaN(decimal)) {
      result.textContent = "Invalid number for this base!";
      return;
    }

    const converted = decimal.toString(to);

    result.textContent = "Result: " + converted;

    const newItem = {
      id: Date.now(),
      number,
      from: from.toString(),
      to: to.toString(),
      answer: converted,
      fav: false
    };

    history = [...history, newItem];
    render(history);

  } catch {
    result.textContent = "Error!";
  }
});

// 🔍 Search
searchInput.addEventListener("input", () => {
  const val = searchInput.value.toLowerCase();

  const filtered = history.filter(item =>
    item.number.includes(val) ||
    item.answer.includes(val)
  );

  render(filtered);
});

// 🔽 Sort
sortBtn.addEventListener("click", () => {
  const sorted = [...history].sort(
    (a, b) => parseInt(a.answer, 36) - parseInt(b.answer, 36)
  );
  render(sorted);
});

// 🎯 Filter
filterBtn.addEventListener("click", () => {
  const filtered = history.filter(item => item.from === "10");
  render(filtered);
});

// 🌙 Theme toggle
themeBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark");
});