---
title: "MDtoPDF: Markdown to PDF in the browser"
summary: "A zero-install, in-browser Markdown-to-PDF tool with local images, tables and Mermaid diagrams. Documents never leave the machine."
role: "Sole developer · productivity tool"
stack: ["HTML", "CSS", "JavaScript (no framework)", "Mermaid"]
links: {}   # add a demo link once the code is confirmed publishable
---

> Built to solve a work annoyance. The tool contains no employer code or data, and runs entirely in your browser.

## The problem

I write design notes, runbooks and study material in Markdown. Reviewers want PDFs.

| Pain point | Why it mattered |
|---|---|
| No admin rights for Pandoc or LaTeX | The usual converters could not be installed on a locked-down laptop |
| Confidential content | Online converters would upload private documents to a third party |
| Images in subfolders | Exports lost diagrams referenced as `images/diagram.png` |
| Mermaid diagrams | Diagrams written as code printed as raw text |
| Wide code and log blocks | Print engines clipped long lines at the page edge |
| Wrong file names | Every PDF was saved under the page title |

## What it does

- Open a file, a whole folder, or drag and drop; pick between several `.md` files in a folder.
- Live preview: editor on the left, rendered page on the right.
- Resolves relative image paths (`./images/hld.png`, `../assets/x.png`) against the file's own folder.
- Renders Mermaid diagrams; a broken diagram falls back to its source so the page never goes blank.
- Fits wide code blocks on the page, then restores them after printing.
- Clean print stylesheet, and the PDF is named after the source file (`orders.md` → `orders.pdf`).

## How it works

```mermaid
flowchart LR
  A["Markdown + images<br/>(files, folder or drop)"] --> B["Path resolver<br/>relative paths → blob URLs"]
  B --> C["Renderer<br/>Markdown → escaped HTML"]
  C --> D["Live preview"]
  D --> E["Mermaid<br/>source → SVG"]
  D --> F["Pre-print pass<br/>wide code + diagrams → PNG"]
  E --> F
  F --> G["Browser print → Save as PDF"]
  G --> H["Restore live preview"]
```

**What to notice:** the print step is a temporary transformation. Wide blocks are swapped for images just for
printing and swapped back afterwards, so the editor never changes.

## Engineering decisions

| Decision | Alternative | Why |
|---|---|---|
| Runs fully in the browser | Desktop app or Pandoc wrapper | No install, no admin rights, data stays local |
| Own small Markdown parser (~450 lines total JS) | marked / markdown-it | Zero dependencies to approve; full control of escaping |
| Browser's own "Save as PDF" | A JS PDF library | Selectable, searchable text and real fonts |
| Draw wide code with the Canvas 2D text API | Snapshot DOM via SVG `foreignObject` | Chromium blocks exporting that canvas ("tainted canvas") |

## Security

All text is HTML-escaped before formatting. Only `http(s)`, `mailto:` and `#` links become anchors; only
user-loaded local images or `http(s)` images are embedded. A Markdown file cannot inject a script.

## Testing

The renderer is a pure function, so it runs in Node with no test framework (`node app.test.js`): headings,
lists, escaping (`x < y` stays text), local/remote images, paths with spaces, `<img width>`, tables.

## Results

- Replaced installed converters and online upload sites for my own documents.
- *(Add real figures before publishing, or remove this line: documents converted, minutes saved, colleagues using it.)*

## What I'd do next

Nested lists, footnotes and task lists; bundle Mermaid locally for full offline use; table of contents and
page numbers.
