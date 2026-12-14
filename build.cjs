const fs = require("fs");
fs.mkdirSync("dist", { recursive: true });
let code = require("esbuild").buildSync({
  stdin: {
    contents:
      'import React from "react";import {createRoot} from "react-dom/client";import P from "./Portfolio.jsx";createRoot(document.querySelector("main")).render(<P/>);',
    resolveDir: process.cwd(),
    loader: "jsx",
  },
  bundle: true,
  write: false,
  minify: true,
}).outputFiles[0].text;
let css = ["lilita-one", "fredoka"]
  .map(
    (f, i) =>
      '@font-face{font-family:"' +
      (i ? "Fredoka" : "Lilita One") +
      '";src:url(data:font/woff2;base64,' +
      fs.readFileSync(
        "node_modules/@fontsource/" +
          f +
          "/files/" +
          f +
          "-latin-400-normal.woff2",
        "base64",
      ) +
      ")}",
  )
  .join("");
fs.writeFileSync(
  "dist/index.html",
  '<!doctype html><html lang="pt-BR"><meta charset=utf-8><meta name="viewport" content="width=device-width, initial-scale=1"><title>Portfólio pessoal</title><style>' +
    css +
    "</style><main></main><script>" +
    code.replace(/@import url[^)]*[)];/, "") +
    "</script></html>",
);
