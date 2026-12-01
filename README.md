# Pixel Gallery

A clean, minimal, beginner-friendly image gallery built with **HTML, CSS, and Vanilla JavaScript**.

## Features

- **Responsive Image Grid**: Displays 12 curated photos across `Nature`, `Architecture`, and `Technology` using CSS Grid (`object-fit: cover` and rounded corners).
- **Category Filtering**: Filter images by `All`, `Nature`, `Architecture`, or `Technology`.
- **Image Preview Modal**: Click any image card (or press `Enter` / `Space` when focused) to open a larger preview with title, category, and position counter.
- **Boundary-Safe Navigation**: Navigate with **Previous** / **Next** buttons or `ArrowLeft` / `ArrowRight` keys, with buttons automatically disabled at the first and last image.
- **Easy Dismissal**: Close the modal via the close (`×`) button, clicking the backdrop, or pressing `Escape`.
- **Image Fallback**: Includes a gradient placeholder background and an inline SVG fallback if an external image fails to load.

## Project Structure

- `index.html` — Semantic page layout (`header`, `main`, `nav`, `section`, `footer`) and preview modal markup
- `styles.css` — Light theme styling, responsive grid, subtle hover transitions, and modal layout
- `script.js` — Image data, rendering, category filtering, and modal navigation logic

## JavaScript Concepts Demonstrated

1. **Arrays**: Storing image objects (`title`, `category`, `url`) in `galleryImages` and tracking `filteredImages`.
2. **Loops**: Iterating over image lists and filter buttons using `for` loops.
3. **Functions**: Reusable functions (`renderGallery`, `filterImages`, `openModal`, `closeModal`, `updateModalContent`, `showPreviousImage`, `showNextImage`).
4. **Conditionals**: Filtering by category and enforcing navigation boundaries (`0` to `filteredImages.length - 1`).
5. **Events**: Handling `click` and `keydown` events for filtering, previews, modal controls, and `Escape` dismissal.

## Running Locally

Open `index.html` directly in a browser, or serve the folder with a local HTTP server:

```bash
python -m http.server 8765
```

Then visit `http://localhost:8765`.
