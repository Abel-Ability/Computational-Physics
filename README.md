# Computational Physics Practice

Browser-based Python practice for the PHY412 course. Runs Python with Pyodide. No install, no login.

## Use in Canvas

1. Enable GitHub Pages for this repo (Settings -> Pages -> Deploy from branch -> main / root).
2. In Canvas, open a Page, switch to HTML editor, paste:

```html
<iframe src="https://abel-ability.github.io/Computational-Physics/" width="100%" height="700" style="border:1px solid #e2e8f0;border-radius:8px;" allow="fullscreen" loading="lazy"></iframe>
<p><a href="https://abel-ability.github.io/Computational-Physics/" target="_blank" rel="noopener">Open full screen</a></p>
```

3. Save the page.

## Local test

Open `index.html` in a browser (serve via a local server for the service worker).

## Notes

- First run downloads Python (~8 MB). Plotting loads only when needed.
- Progress, points and badges are stored in the browser (localStorage).
- Practice only: no grades.
