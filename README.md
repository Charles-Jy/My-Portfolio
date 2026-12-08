# Charl's Portfolio — Next.js + TypeScript

A responsive, monochrome personal portfolio built with Next.js 15, React 19, and TypeScript.

## Requirements

- Node.js 20.9 or newer
- npm

## Run locally

1. Extract the ZIP.
2. Open the extracted `charls-portfolio-typescript` folder in VS Code.
3. Open the VS Code terminal (**Terminal → New Terminal**).
4. Run:

   ```bash
   npm install
   npm run dev
   ```

5. Open http://localhost:3000 in your browser.

To stop the development server, click the terminal and press **Ctrl + C**.

## Customize

- Main page content and image paths: `app/page.tsx`
- Design and responsive styling: `app/globals.css`
- Page title and metadata: `app/layout.tsx`
- Images: `public/images/`

Replace the placeholder images in `public/images/` with your own images. Keep the same filenames, or update the matching paths in `app/page.tsx`.

Update the sample education and educational-tour text in `app/page.tsx`. Replace the social media URLs near the bottom of that file with your own profile links.

## Project structure

```text
charls-portfolio-typescript/
├── app/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── public/
│   └── images/
├── next.config.ts
├── package.json
├── tsconfig.json
└── README.md
```
