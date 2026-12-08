// PART A: warm-up page (practice.html). Write your five tasks below the helper.

const results = document.querySelector("#results");

// Helper (provided): writes one line into the page.
function show(text) {
  const li = document.createElement("li");
  li.textContent = text;
  results.appendChild(li);
}

// Example of using it (you can delete this line):
show("Warm-up page is working");

// Task 1: Variables
const name = "Sam";
const city = "Toronto";
let visits = 0;
visits += 1;
show(`Hello, ${name} from ${city}. Visits: ${visits}.`);

// Task 2: Function and if (ticketLabel)
function ticketLabel(age) {
  if (age < 12) {
    return "Child";
  }
  if (age < 65) {
    return "Adult";
  }
  return "Senior";
}

show(`Age 8: ${ticketLabel(8)}`);
show(`Age 30: ${ticketLabel(30)}`);
show(`Age 70: ${ticketLabel(70)}`);

// Task 3: Array of places
const places = ["Toronto", "Montreal", "Vancouver", "New York", "Tokyo"];
show(`There are ${places.length} places.`);
show(`The last place is ${places[places.length - 1]}.`);

for (const place of places) {
  show(place);
}

// Task 4: Array of objects
const menuItems = [
  { title: "Latte", category: "Coffee", price: 4 },
  { title: "Tea", category: "Tea", price: 3 },
  { title: "Muffin", category: "Bakery", price: 3.5 },
  { title: "Sandwich", category: "Food", price: 8 },
];

for (const item of menuItems) {
  show(`${item.title}: $${item.price}`);
}

// Task 5: Function with a loop (totalPrice)
function totalPrice(items) {
  let total = 0;
  for (const item of items) {
    total += item.price;
  }
  return total;
}

show(`Total price: $${totalPrice(menuItems)}`);
