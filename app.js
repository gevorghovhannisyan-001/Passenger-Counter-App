const countDisplay = document.querySelector("#count");
const incrementButton = document.querySelector("#increment-button");
const decrementButton = document.querySelector("#decrement-button");
const saveButton = document.querySelector("#save-button");
const savedList = document.querySelector("#saved-list");
const emptyState = document.querySelector("#empty-state");
const entryCount = document.querySelector("#entry-count");
const feedback = document.querySelector("#save-feedback");
const dateDisplay = document.querySelector("#today-date");

let count = 0;
let savedEntries = 0;

const today = new Date();
dateDisplay.textContent = new Intl.DateTimeFormat(undefined, {
  weekday: "short",
  month: "short",
  day: "numeric",
}).format(today);

if(count === 0) decrementButton.disabled = true;


decrementButton.addEventListener("click", () => {
  if (count > 0) {
    count -= 1;
    countDisplay.textContent = count.toLocaleString();
    feedback.textContent = "";
  }
    if(count === 0)  decrementButton.disabled = true;
});

incrementButton.addEventListener("click", () => {
  count += 1;
  countDisplay.textContent = count.toLocaleString();
  feedback.textContent = "";
  decrementButton.disabled = false;
});

saveButton.addEventListener("click", () => {
  if (emptyState.isConnected) emptyState.remove();

  const row = document.createElement("div");
  row.className = "saved-entry";

  const label = document.createElement("span");
  label.className = "saved-entry-label";
  label.textContent = new Intl.DateTimeFormat(undefined, {
    hour: "numeric",
    minute: "2-digit",
  }).format(new Date());

  const value = document.createElement("span");
  value.className = "saved-entry-value";
  value.append(document.createTextNode(count.toLocaleString()));

  const unit = document.createElement("small");
  unit.textContent = count === 1 ? "passenger" : "passengers";
  value.append(unit);

  row.append(label, value);
  savedList.prepend(row);
  savedEntries += 1;
  entryCount.textContent = `${savedEntries} ${savedEntries === 1 ? "entry" : "entries"}`;
  feedback.textContent = `Saved ${count.toLocaleString()} ${count === 1 ? "passenger" : "passengers"}.`;
});