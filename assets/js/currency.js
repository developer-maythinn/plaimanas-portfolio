function swap(item) {
  const summary = document.getElementById("selected");

  const oldVal = summary.innerText;
  summary.innerText = item.innerText;
  item.innerText = oldVal;

  document.getElementById("currency").removeAttribute("open");
}

window.addEventListener("click", (e) => {
  const currency = document.getElementById("currency");
  if (!currency.contains(e.target)) currency.removeAttribute("open");
});
