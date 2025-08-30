// ----- Load from localStorage -----
let items = JSON.parse(localStorage.getItem('items')) || [
  { name: 'Apple',  type: 'fruit', done: false },
  { name: 'Banana', type: 'fruit', done: false },
  { name: 'Carrot', type: 'veg',   done: false }
];

// ----- DOM references -----
const list  = document.getElementById('list');
const stats = document.getElementById('stats');
const form  = document.forms.addItem;
const searchInput = document.getElementById('search');

let currentFilter = 'all';
let searchText = '';

// ----- Save to localStorage -----
function saveItems() {
  localStorage.setItem('items', JSON.stringify(items));
}

// ----- Render functions -----
function render() {
  list.innerHTML = '';

  items.forEach((item, index) => {
    if (currentFilter !== 'all' && item.type !== currentFilter) return;
    if (searchText && !item.name.toLowerCase().includes(searchText.toLowerCase())) return;

    const li = document.createElement('li');
    li.dataset.index = index;

    // name + type
    const span = document.createElement('span');
    span.textContent = `${item.name} (${item.type})`;
    if (item.done) span.classList.add('complete');

    // remove button
    const btn = document.createElement('button');
    btn.textContent = 'Remove';
    btn.className = 'remove-btn';
    btn.dataset.action = 'remove';

    li.appendChild(span);
    li.appendChild(btn);
    list.appendChild(li);
  });

  updateStats();
}

function updateStats() {
  const counts = items.reduce((acc, it) => {
    acc[it.type] = (acc[it.type] || 0) + 1;
    return acc;
  }, {});

  stats.textContent =
    'Total: ' + items.length +
    ' | Fruit: ' + (counts.fruit || 0) +
    ' | Veg: ' + (counts.veg || 0);
}

// ----- Events -----

// Add item
form.addEventListener('submit', e => {
  e.preventDefault();
  const name = form.itemName.value.trim();
  const type = form.itemType.value;

  if (!name) return;

  items.push({ name, type, done: false });
  saveItems();
  form.reset();
  form.itemName.focus();
  render();
});

// Toggle done OR remove item
list.addEventListener('click', e => {
  const i = Number(e.target.closest('li')?.dataset.index);
  if (isNaN(i)) return;

  if (e.target.dataset.action === 'remove') {
    items.splice(i, 1); // delete item
  } else {
    items[i].done = !items[i].done;
  }
  saveItems();
  render();
});

// Filter buttons
document.querySelectorAll('.filters button').forEach(btn => {
  btn.addEventListener('click', () => {
    currentFilter = btn.dataset.filter;
    render();
  });
});

// Search input
searchInput.addEventListener('input', e => {
  searchText = e.target.value;
  render();
});

// Initial paint
render();
