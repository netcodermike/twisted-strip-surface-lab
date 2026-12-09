# Twisted Strip Surface Lab

For an even number of half twists, select either separate edge and trace it individually. At 100%, the trace returns to its exact starting position.

Rotate a three-dimensional ribbon with adjustable twists and follow a marker around its edge.

[Open the browser app](https://surfingcoder.com/apps/twisted-strip-surface-lab/)

![Browser capture of the working app](docs/demo.webp)

Change the half-twist count and drag the trace slider from start to finish. Rotate or tilt the view to inspect the faces and edge connections.

## Run locally

From the repository root, run `python -m http.server 8000` and open [localhost:8000](http://localhost:8000/). All inputs are processed in the browser.

## Verify

Run `node --test` with Node.js 22 or newer.
