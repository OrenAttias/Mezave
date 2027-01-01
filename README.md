# Mezave

A shared home inventory for food and household supplies, in Hebrew (right to left).

- `index.html` - the whole app: one page with its CSS and JavaScript.
- `tests/` - Playwright scripts that run the page against fake data and print the results.

## Running

The page runs as a Claude artifact and gets its storage and AI from it. The artifact must declare these capabilities:

```json
{"db": {}, "user": {}, "sample": {"images": true}, "dictation": {}}
```

Opened directly as a file, it loads but has no data. The inventory itself lives in the artifact's database (collections `items` and `log`), not in this repository.

## Tests

With Playwright and its Chromium installed:

```sh
node tests/usage.js
node tests/meal.js
node tests/stats.js
```

They print values to compare by eye; a line starting with `ERR` is an error in the page. `usage.js` prints one known `ERR` about `dic.onPartial`, caused by its fake data.
