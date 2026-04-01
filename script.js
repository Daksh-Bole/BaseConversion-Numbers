const button = document.getElementById("convertBtn");
const result = document.getElementById("result");

button.addEventListener("click", async function () {
  const number = document.getElementById("number").value;
  const from = document.getElementById("fromBase").value;
  const to = document.getElementById("toBase").value;

  if (number === "") {
    result.textContent = "Please enter a number!";
    return;
  }

  result.textContent = "Loading...";

  try {
    const response = await fetch(
      `https://api.math.tools/numbers/base?number=${number}&from=${from}&to=${to}`
    );

    const data = await response.json();

    result.textContent = "Result: " + data.contents.answer;

  } catch (error) {
    result.textContent = "Error fetching data!";
  }
});