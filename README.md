# BaseConversion-Numbers
# 🔢 Base Converter + Number Facts Website

A simple and interactive web application that allows users to:

*  Convert numbers from one base to another (Binary, Decimal, Octal, Hex, etc.)
*  Get a random interesting fact about the converted number

---

## Features

* Convert numbers between any bases (2 to 36)
* Instant conversion using JavaScript (no heavy API dependency)
* Fetch a random fact related to the converted number
* Clean and user-friendly UI
* Fast and responsive

---

## Tech Stack

* **Frontend:** HTML, CSS, JavaScript
* **API (optional):** math.tools (for base conversion or number facts)
* **Alternative:** Local JavaScript logic for conversion

---

## How It Works

1. User enters:

   * A number
   * Source base (e.g., 10)
   * Target base (e.g., 2)

2. The app:

   * Converts the number using JavaScript:

     ```js
     parseInt(number, fromBase).toString(toBase)
     ```
   * Displays the converted result

3. Then:

   * Fetches a random fact about the number
   * Displays it below the result

---

## API Usage 

### Base Conversion API

```
GET https://api.math.tools/numbers/base?number=345&from=10&to=2
```

### Example Fetch:

```js
fetch(`https://api.math.tools/numbers/base?number=${num}&from=${from}&to=${to}`)
  .then(res => res.json())
  .then(data => console.log(data.contents.answer));
```


## Installation

1. Clone the repository:

```
git clone https://github.com/your-username/base-converter.git
```

2. Open the project:

```
cd base-converter
```

3. Run:

* Open `index.html` in your browser

---

## 💡 Future Improvements

* Add history of conversions
* Add dark/light mode toggle
* Support large numbers (BigInt)
* Better UI animations
* Offline number facts dataset

---

## Preview

```
Input: 45 (Base 10 → Base 2)
Output: 101101
Fact: 45 is a triangular number.
```

---

## Contributing

Feel free to fork this project and submit pull requests.

---

## License

This project is open-source and available under the MIT License.

---

## Acknowledgements

* math.tools API
* Numbers API
* JavaScript built-in functions

---
