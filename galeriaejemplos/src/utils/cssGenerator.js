export function generateCSS(customCSS) {
    return `
html,
body {
    margin: 0;
    height: 100%;
    overflow: hidden;
}
${customCSS || ""}`
}