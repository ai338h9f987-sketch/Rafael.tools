# Rafael.tools: PhoneCompare

A static smartphone comparison site that works like a car comparison site:

- **Browse** the catalog. Filter by brand, type (bar, foldable, flip) and max price, then sort.
- **Compare** up to 4 phones side by side across overview, display, performance, cameras, battery and build.
- **Highlight best** marks the winning value in each row with a ★.
- **Hide identical specs** shows only the rows where the phones differ.
- **Scorecard** counts how many rows each phone wins.
- **Shareable links**: the selection is stored in the URL (`#compare=id1,id2`).

## Run

Open `index.html` in a browser. There's no build step and no dependencies.

## Add or edit phones

Edit `data/phones.js`. Each phone is one object, and the field meanings are documented at the top of the file.
Use `null` for values the maker doesn't publish.
