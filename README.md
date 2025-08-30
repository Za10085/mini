# Mini Grocery List — DOM + Events + Arrays

A tiny one-page project that demonstrates:

- **DOM** (create/append elements, set classes, read form values)
- **Events** (submit, click, event delegation, preventDefault)
- **Arrays** (`forEach`, `filter`-like logic via `currentFilter`, `reduce`)

## How to run
1. Unzip the folder.
2. Open `index.html` in your browser (no server required).

## File Structure
```
mini-grocery-list/
├── index.html   # HTML structure and links to CSS/JS
├── styles.css   # minimal styles
└── app.js       # all the logic
```

---

## Line-by-line explanation (high-level)

### `index.html`
- `<!doctype html>` — HTML5 doctype.
- `<html lang="en">` — document language.
- `<meta charset="utf-8">` — UTF‑8 text encoding.
- `<meta name="viewport" ...>` — responsive on mobile.
- `<title>Mini Grocery List</title>` — tab title.
- `<link rel="stylesheet" href="styles.css">` — include CSS file.
- `<h1>Mini Grocery List</h1>` — page heading.
- `<form name="addItem">` — **named** form for easy JS access via `document.forms.addItem`.
  - `<input name="itemName">` — item text.
  - `<select name="itemType">` — category (fruit/veg).
  - `<button type="submit">Add</button>` — submits the form.
- `<div class="filters">` — three buttons with `data-filter="..."` attributes.
- `<div id="stats"></div>` — shows counts we compute in JS.
- `<ul id="list"></ul>` — empty; JS fills with `<li>` items.
- `<script src="app.js"></script>` — load the behavior.

### `styles.css`
- Basic layout (font, width, spacing).
- Simple list look; pointer cursor on `<li>`.
- `.complete { text-decoration: line-through; }` — crossed-out done items.

### `app.js`
**Data**
- `const items = [...]` — starting array of objects `{name, type, done}`.

**DOM references**
- `getElementById('list')` and `'stats'` — grab UI targets.
- `document.forms.addItem` — access form by its `name`.

**Render**
- `render()` empties `<ul>` with `innerHTML = ''`.
- Loops `items.forEach(...)` to create `<li>` for visible items only.
- Stores the original index in `li.dataset.index` (so clicks map back to the right array element).
- Applies `.complete` class if `item.done` is true.
- Calls `updateStats()`.

**updateStats()**
- Uses `reduce` to count items by type (`fruit`, `veg`).
- Writes totals into `#stats` via `textContent`.

**Events**
- **Form submit**: `preventDefault()`, read `name`/`type`, `push` to array, `reset()` and `focus()`, then `render()`.
- **Click on list**: one listener on `<ul>` (**event delegation**). If a `<li>` was clicked, read `data-index`, flip `done`, toggle the `.complete` class, and update stats.
- **Filter buttons**: set `currentFilter` to `all|fruit|veg` then `render()`.

---

## Practice ideas
- Add a **Remove** button next to each item (use event delegation).
- Add a **search box** to filter by text.
- Save/load the list with `localStorage`.
