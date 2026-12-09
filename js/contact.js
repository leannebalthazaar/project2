// PART E: CONTACT FORM VALIDATION (contact.html)
// - On submit: preventDefault, check every required field.
// - Show a specific message in the feedback div and add is-invalid.
// - Move focus to the first invalid field.
// - Clear errors as the visitor corrects a field (input event).
// - When valid: show "Thanks, <first name>! ..." in #confirmBox using
//   textContent, remove d-none, and reset the form. No alert().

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

const form = document.querySelector("#contactForm");
const message = document.querySelector("#message");
const messageCharacterCount = document.querySelector("#messageCharacterCount");

function updateMessageCharacterCount() {
const count = message.value.length;
messageCharacterCount.textContent = `${count} ${count === 1 ? "character" : "characters"}`;
}

updateMessageCharacterCount();

function showError(input, message) {
input.classList.add("is-invalid");
document.querySelector(`#${input.id}Feedback`).textContent = message;
}
function clearError(input) {
input.classList.remove("is-invalid");
document.querySelector(`#${input.id}Feedback`).textContent = "";
}
function checkField(input) {
clearError(input);
if (input.validity.valueMissing) {
showError(input, input.type === "checkbox" ? "Please tick this box." : "This field is required.");
return false;
}
if (input.validity.typeMismatch) {
showError(input, "Enter a valid email address.");
return false;
}
if (input.validity.tooShort) {
showError(input, `Please write at least ${input.minLength} characters.`);
return false;
}
return true;
}
form.addEventListener("submit", event => {
event.preventDefault();
let allGood = true;
form.querySelectorAll("[required]").forEach(field => {
if (!checkField(field)) allGood = false;
});
if (!allGood) {
form.querySelector(".is-invalid").focus();
return;
}
const firstName = document.querySelector("#firstName");
const confirmBox = document.querySelector("#confirmBox");
confirmBox.textContent = `Thanks, ${firstName.value}! We will reply soon.`;
confirmBox.classList.remove("d-none");
form.reset();
updateMessageCharacterCount();
});
form.addEventListener("input", event => {
if (event.target === message) updateMessageCharacterCount();
if (event.target.classList.contains("is-invalid")) {
checkField(event.target);
}
});