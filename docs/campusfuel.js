"use strict";

const catalog = [
  { id: "latte", name: "Iced latte", description: "Espresso over ice with your choice of milk.", cents: 400 },
  { id: "cold-brew", name: "Cold brew", description: "Slow-steeped coffee served over ice.", cents: 350 },
  { id: "chai", name: "Iced chai", description: "Spiced tea over ice with your choice of milk.", cents: 425 },
];
const milkOptions = [
  { id: "regular", name: "Regular milk", cents: 0 },
  { id: "oat", name: "Oat milk", cents: 100 },
];
const slots = ["12:10 p.m.", "12:20 p.m.", "12:30 p.m."];
const receiptKey = "campusfuel.demo.receipt.v1";
const money = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });
const price = (cents) => money.format(cents / 100);
const version = document.body.dataset.version;
const order = document.querySelector("#order");
const review = document.querySelector("#review");
const byId = (id) => document.getElementById(id);
let reviewedOrder = null;

function addSelect(id, labelText, options, placeholder) {
  const label = document.createElement("label");
  label.textContent = labelText;
  const select = document.createElement("select");
  select.id = id;
  select.required = true;
  if (placeholder) select.add(new Option(placeholder, ""));
  for (const [value, text] of options) select.add(new Option(text, value));
  label.append(select);
  byId("fields").append(label);
  return select;
}

const item = addSelect("item", "Drink", catalog.map((drink) => [drink.id, `${drink.name} · ${price(drink.cents)}`]));
const milk = addSelect("milk", "Milk", milkOptions.map((option) => [option.id, `${option.name} · +${price(option.cents)}`]));
const quantity = addSelect("quantity", "Quantity", [1, 2, 3, 4].map((count) => [String(count), String(count)]));
const pickup = addSelect("pickup", "Demo pickup time", slots.map((slot) => [slot, slot]), "Choose a demo time");

function currentOrder() {
  const drink = catalog.find((entry) => entry.id === item.value);
  const option = milkOptions.find((entry) => entry.id === milk.value);
  const count = Number(quantity.value);
  return {
    item: drink.name,
    option: option.name,
    quantity: count,
    totalCents: (drink.cents + option.cents) * count,
    pickup: pickup.value,
  };
}

function updateTotal() {
  byId("total").textContent = `Demo total ${price(currentOrder().totalCents)} · No tax or fees`;
}

function showDetails(list, record) {
  list.replaceChildren();
  for (const [label, value] of [
    ["Drink", record.item], ["Milk", record.option], ["Quantity", record.quantity],
    ["Demo total", price(record.totalCents)], ["Demo pickup", record.pickup],
  ]) {
    const term = document.createElement("dt");
    const description = document.createElement("dd");
    term.textContent = label;
    description.textContent = value;
    list.append(term, description);
  }
}

function showReceipt(record, message) {
  const details = byId("receipt-details");
  details.hidden = !record;
  byId("clear").hidden = !record;
  if (record) showDetails(details, record);
  else details.replaceChildren();
  byId("receipt-status").textContent = message;
}

function restoreReceipt() {
  try {
    const record = JSON.parse(localStorage.getItem(receiptKey));
    if (!record) return;
    const drink = catalog.find((entry) => entry.name === record.item);
    const option = milkOptions.find((entry) => entry.name === record.option);
    if (!drink || !option || !slots.includes(record.pickup)
      || !Number.isInteger(record.quantity) || record.quantity < 1 || record.quantity > 4
      || record.totalCents !== (drink.cents + option.cents) * record.quantity) {
      showReceipt(null, "The saved demo receipt could not be read.");
      return;
    }
    showReceipt(record, `Saved in this browser · Receipt restored for ${record.pickup} demo pickup. No order was placed.`);
  } catch {
    showReceipt(null, "The saved demo receipt could not be read.");
  }
}

if (version === "a") {
  for (const drink of catalog) {
    const card = document.createElement("article");
    card.className = "panel";
    const name = document.createElement("h3");
    name.textContent = drink.name;
    const description = document.createElement("p");
    description.textContent = drink.description;
    const cost = document.createElement("p");
    cost.className = "card-price";
    cost.textContent = price(drink.cents);
    const choose = document.createElement("button");
    choose.type = "button";
    choose.textContent = `Choose ${drink.name.toLowerCase()}`;
    choose.addEventListener("click", () => {
      item.value = drink.id;
      updateTotal();
      review.hidden = true;
      reviewedOrder = null;
      order.hidden = false;
      byId("order-title").focus();
    });
    card.append(name, description, cost, choose);
    byId("cards").append(card);
  }
}

order.addEventListener("change", updateTotal);
order.addEventListener("submit", (event) => {
  event.preventDefault();
  reviewedOrder = currentOrder();
  showDetails(byId("review-details"), reviewedOrder);
  order.hidden = true;
  review.hidden = false;
  byId("review-title").focus();
});
byId("edit").addEventListener("click", () => {
  review.hidden = true;
  reviewedOrder = null;
  order.hidden = false;
  byId("order-title").focus();
});
byId("confirm").addEventListener("click", () => {
  if (!reviewedOrder) return;
  const record = reviewedOrder;
  let message = `Demo receipt saved for ${record.pickup} pickup. Find it under Receipt after reloading in this browser. No order was placed.`;
  try {
    localStorage.setItem(receiptKey, JSON.stringify(record));
  } catch {
    message = "Browser storage is unavailable. This demo receipt will disappear on reload.";
  }
  showReceipt(record, message);
  review.hidden = true;
  reviewedOrder = null;
  order.hidden = version === "a";
  order.reset();
  updateTotal();
  byId("receipt-title").focus();
});
byId("clear").addEventListener("click", () => {
  try {
    localStorage.removeItem(receiptKey);
    showReceipt(null, "Demo receipt cleared.");
  } catch {
    byId("receipt-status").textContent = "The browser could not clear the saved receipt.";
  }
  byId("receipt-title").focus();
});

updateTotal();
restoreReceipt();
