const trigger = document.getElementById('trigger');
const select = document.getElementById('currency-select');

trigger.addEventListener('click', () => {
  select.classList.toggle('open');
  // Setting size > 1 prevents the "overlay" behavior
  select.size = select.options.length; 
});

select.addEventListener('change', () => {
  trigger.firstChild.textContent = select.options[select.selectedIndex].text;
  select.classList.remove('open');
  select.size = 1;
});