<h1 align="center">
  <img src="public/icons/icon.svg" alt="" width="40" align="absmiddle"> AnatomyLens
</h1>

<p align="center"><b>Upload a medical report and see where in the body its findings belong, on a 3D model.</b></p>

<p align="center">
  <a href="https://gaurav-vv.github.io/medatomyLens/">Live demo</a>
  ·
  Runs entirely in your browser
  ·
  Educational, not a diagnostic tool
</p>

<p align="center">
  <img src="docs/screenshots/home.png" width="32%" alt="3D body viewer">
  <img src="docs/screenshots/dashboard.png" width="32%" alt="Report findings on the body">
  <img src="docs/screenshots/liver-highlight.png" width="32%" alt="Liver highlighted from an ALT result">
</p>
<p align="center">
  <img src="docs/screenshots/organ-view.png" width="32%" alt="Detailed kidney view with reported area">
  <img src="docs/screenshots/brain-view.png" width="32%" alt="Detailed brain view">
  <img src="docs/screenshots/mobile.png" width="12%" alt="Phone layout">
</p>
<p align="center"><sub>All screenshots use a synthetic sample report. No real patient data.</sub></p>

## Why I built it

When you get a lab report, you get a table of abbreviations and numbers. ALT, eGFR, HbA1c. Most people have no idea which part of the body each one is about, and the explanations online are either too vague or too scary.

I wanted a calmer way in: show the report on a body, let people tap an organ, and explain in plain words what a test measures. I also wanted to learn how far a browser alone can go. That meant real 3D, reading PDFs and doing OCR, all without a server and without anyone's medical report leaving their device.

## What it does

**Explore the body.** A full 3D human model you can rotate, zoom, search and peel apart layer by layer: skin, muscles, skeleton, organs, blood vessels. Tap an organ and open a detailed view of its internal parts.

**Read a report.** Upload a PDF and the app reads it on your device. Scanned reports go through OCR. Before anything is shown, a review screen lists what was read, so you can untick anything that was read wrongly.

**See it on the body.** Each result is linked to the organs it is associated with. Results outside the report's own range are marked, and each one points back to the exact line and page it came from.

**Organ view.** Open an organ to compare the reported view with a generic normal reference, side by side if you like. If a report says something like "right kidney, lower pole", a simple marker shows where the report places it. It never draws a lesion or guesses a size.

**Plain-language explanations.** Each test has a short written explanation of what it measures and what can ordinarily affect it. The text is written ahead of time from public health sources. An optional AI chat can answer follow-up questions, but it only ever sees the test name and whether the result is in or out of range.

## How it's built

| Area | What I used |
|---|---|
| App | Next.js, React, TypeScript, Tailwind CSS |
| 3D | Three.js with React Three Fiber and drei |
| Report reading | pdf.js for text, Tesseract.js for OCR (both run in the browser) |
| Anatomy data | BodyParts3D body model and HuBMAP Human Reference Atlas organs |
| Optional AI chat | A small Cloudflare Worker with Workers AI |
| Testing | Vitest for unit tests, Playwright for end-to-end tests, GitHub Actions CI |
| Hosting | GitHub Pages (static site, installable as a phone app) |

## Problems I enjoyed solving

**Reports are messy.** Every lab formats its tables differently. Some PDFs have no readable text at all, because the table is a picture. I built a reader that rebuilds rows from page text, falls back to OCR only when it has to, and shows its work on the review screen so the user stays in control.

**Not claiming too much.** A tool like this can easily sound like a diagnosis. I separated "the app links this lab test to an organ" from "the report itself says this", and I show the second only as a quote with its source. Sentences like "no calculus in the left kidney" are recognized as negative findings and are not marked on the body. The app only marks a side or region when the report names it.

**Keeping 3D fast on a phone.** The full model has over two thousand separate structures. Layers load only when switched on, there is a lighter model for phones and weaker hardware, and detailed organs load only when opened. The app also keeps working when WebGL is unavailable instead of crashing.

**Privacy by design.** The report is parsed in the browser and is never uploaded or stored. The tests fail if the app makes a request that leaves the local machine. The optional chat has an allow-list and rate limit on the server side, and receives no values or personal details.

## Safety

AnatomyLens is an educational visualization of what a report already says. It does not diagnose, never draws damage or abnormalities, and always labels the 3D organs as a generic model, not the user's own anatomy. Please talk to a doctor about your results.

## Run it locally

```bash
npm install
npm run dev     # http://localhost:3000
```

More setup and deployment notes are in [docs/SETUP.md](docs/SETUP.md). Other docs: [PROGRESS.md](PROGRESS.md), [architecture](docs/ARCHITECTURE.md), [medical sources](docs/MEDICAL_SOURCES.md).

## Credits

The body model is derived from **BodyParts3D, © The Database Center for Life Science, licensed under CC Attribution-Share Alike 2.1 Japan**. The detailed organs come from the HuBMAP Human Reference Atlas (CC BY 4.0). The derived model files in `public/anatomy/` keep the same licenses (see `public/anatomy/LICENSE.txt` and [docs/THIRD_PARTY_ASSETS.md](docs/THIRD_PARTY_ASSETS.md)). The application code is not covered by those licenses.

---

Built by Gaurav · [@gaurav-vv](https://github.com/gaurav-vv)
