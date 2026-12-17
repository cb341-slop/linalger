# Linalger

Linalger is a browser-based practice tool for matrix multiplication and complex arithmetic.

## Exercises

| Exercise | What to enter |
| --- | --- |
| Real matrix multiplication | The row-by-column product of two compatible matrices, up to 4 × 4 |
| Complex matrix multiplication | The row-by-column product of two compatible complex matrices, up to 3 × 3 |
| Conjugate transpose | The transpose with the sign of each imaginary part reversed |
| Complex addition, subtraction, and multiplication | A single result in `a+bi` form |
| Complex square roots | Both roots in `a+bi` form, in either order. Problems use integer real and imaginary parts. |

The first answer field receives focus when you open the page. Enter complex values like `2-3i`, `i`, or `-4`.

| Key | Action |
| --- | --- |
| **Tab** | Move to the next answer field. Use **Shift+Tab** to move back. |
| **Enter** | Check the answer. Once it’s correct, press **Enter** again for the next problem. |
| **Space** | Skip to a new problem from an answer field. |

You can also use **Check answer** and **New problem**. On narrow screens, scroll the equation horizontally to reach the answer matrix.

## Setup

Clone the repository, then open [index.html](index.html) in a browser. The app uses plain HTML, CSS, and JavaScript. MathJax renders TeX when its CDN is reachable, and native MathML renders equations offline.

```sh
git clone https://github.com/cb341-slop/linalger.git
cd linalger
```

To serve the checkout over HTTP locally, run the following with Python 3 and open [localhost:8000](http://localhost:8000).

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

## Development

- [index.html](index.html) contains the exercise selector and practice form.
- [matrix.js](matrix.js) generates exercises, parses and grades answers, renders notation, and handles keyboard controls.
- [styles.css](styles.css) controls layout and answer feedback.

Run `node --check matrix.js` to check JavaScript syntax. For a browser smoke test, submit a rectangular matrix product, enter square roots in reverse order, and confirm that a second **Enter** advances after a correct answer. Reload with the MathJax request blocked to check native MathML rendering.

## Deployment

[The GitHub Pages site](https://cb341-slop.github.io/linalger/) serves the published version. The [deployment workflow](.github/workflows/deploy.yml) publishes the repository’s static files on pushes to `main` when Pages uses GitHub Actions. For a fork, select **GitHub Actions** under **Settings → Pages → Build and deployment → Source**. [GitHub Pages setup](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## License

[MIT](LICENSE)
