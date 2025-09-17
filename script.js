const editor = document.getElementById("editor");
const preview = document.getElementById("preview");

// Default content
editor.value = `# Welcome to Markdown Editor

- Type some *markdown* on the left
- See the **preview** on the right

## Example
\`\`\`js
console.log("Hello, Markdown!");
\`\`\`
`;

preview.innerHTML = marked.parse(editor.value);

// Update preview when typing
editor.addEventListener("input", () => {
  preview.innerHTML = marked.parse(editor.value);
});
