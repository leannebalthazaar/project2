// Lab 7: Campus Cafe page (index.html). Test after each step.

// PART B: CHANGE THE PAGE
const buttons = document.querySelectorAll(".filter-btn");
console.log(`Filter buttons: ${buttons.length}`);

const note = document.querySelector("#note");
const noteBtn = document.querySelector("#noteBtn");
function setupNoteToggle(content, button, collapsedLabel, expandedLabel) {
  if (!content || !button) return;
  button.addEventListener("click", () => {
    const isHidden = content.classList.toggle("d-none");
    button.textContent = isHidden ? collapsedLabel : expandedLabel;
    button.setAttribute("aria-expanded", !isHidden);
  });
}
setupNoteToggle(note, noteBtn, "Show note", "Hide note");
setupNoteToggle(
  document.querySelector("#communityNote"),
  document.querySelector("#communityBtn"),
  "Interested? Read More!",
  "Hide note",
);

const themeButtons = document.querySelectorAll(".theme-toggle");
themeButtons.forEach(themeBtn => {
  themeBtn.addEventListener("click", () => {
    const root = document.documentElement;
    const goDark = root.getAttribute("data-bs-theme") !== "dark";
    root.setAttribute("data-bs-theme", goDark ? "dark" : "light");
    themeButtons.forEach(button => {
      button.textContent = goDark ? "Light mode" : "Dark mode";
      button.setAttribute("aria-pressed", goDark);
    });
  });
});

// PART C: CARDS FROM THE ARRAY
function priceLabel(price) {
if (price === 0) {
return "Free";
} else if (price < 20) {
return "Under $20";
}
return "$" + price;
}
function cardHTML(t) {
return `
<div class="col-12 md:col-6 lg:col-4">
<article class="card h-100">
${t.image
  ? `<img src="${t.image}" class="card-img-top" alt="${t.title}">`
  : `<div class="card-image-placeholder bg-body-secondary text-body-secondary">Add image</div>`}
<div class="card-body d-flex flex-column">
<h3 class="card-title">${t.title}</h3>
<p class="mb-2">${t.category} · ${priceLabel(t.price)}</p>
<p class="mb-2">${t.date}</p>
<div class="d-flex gap-2 mt-auto">
<button type="button" class="btn-solid theme-primary"
data-bs-toggle="dialog" data-bs-target="#eventDetails${t.id}">Details</button>
<button type="button" class="btn-solid theme-primary save-btn"
data-id="${t.id}" aria-pressed="false">Save</button>
</div>
</div>
</article>
<dialog class="dialog dialog-slide-up" id="eventDetails${t.id}" aria-labelledby="eventDetailsTitle${t.id}">
<div class="dialog-header">
<h2 class="dialog-title" id="eventDetailsTitle${t.id}">${t.title}</h2>
<button type="button" class="btn-close" data-bs-dismiss="dialog" aria-label="Close"></button>
</div>
<div class="dialog-body">
<p><strong>Category:</strong> ${t.category}</p>
<p><strong>Price:</strong> ${t.price === 0 ? "Free" : "$" + t.price.toFixed(2)}</p>
<p><strong>Date:</strong> ${t.date}</p>
<p>${t.description}</p>
</div>
<div class="dialog-footer">
<button type="button" class="btn-solid theme-secondary" data-bs-dismiss="dialog">Close</button>
</div>
</dialog>
</div>`;
}
const tourList = document.querySelector("#tourList");
if (tourList) {
  tourList.innerHTML = tours.map(cardHTML).join("");

  const savedIds = [];
  const savedCount = document.querySelector("#savedCount");
  tourList.addEventListener("click", event => {
    const btn = event.target.closest(".save-btn");
    if (!btn) return;
    const id = Number(btn.dataset.id);
    const isSaved = btn.classList.toggle("is-saved");
    btn.textContent = isSaved ? "Saved" : "Save";
    btn.setAttribute("aria-pressed", isSaved);
    if (isSaved) {
      savedIds.push(id);
    } else {
      savedIds.splice(savedIds.indexOf(id), 1);
    }
    savedCount.textContent = savedIds.length;
  });
}
