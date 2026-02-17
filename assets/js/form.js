const dropdown = document.getElementById("subjectDropdown");
const dropdownTrigger = dropdown.querySelector(".dropdown-trigger");
const selectedText = dropdown.querySelector(".selected-text");
const hiddenInput = document.getElementById("realSubjectInput");
const menuItems = dropdown.querySelectorAll(".dropdown-item");

dropdownTrigger.addEventListener("click", (e) => {
  e.stopPropagation(); 
  dropdown.classList.toggle("open");
});

menuItems.forEach((item) => {
  item.addEventListener("click", () => {
    const value = item.getAttribute("data-value");
    const text = item.textContent;
    selectedText.textContent = text;
    dropdownTrigger.classList.add("has-value"); 

    hiddenInput.value = value;

    dropdown.classList.remove("open");
  });
});

document.addEventListener("click", (e) => {
  if (!dropdown.contains(e.target)) {
    dropdown.classList.remove("open");
  }
});
