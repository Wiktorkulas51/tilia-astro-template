import fs from 'node:fs';
import path from 'node:path';

const CSS_FILE = path.join(process.cwd(), 'src/styles/fonts.css');
const EXPECTED_CSS = "/* Tilia pairs Spectral (headings) with Source Sans 3 (body), both installed locally. */\n@import \"@fontsource/spectral/300.css\";\n@import \"@fontsource/spectral/400.css\";\n@import \"@fontsource/spectral/300-italic.css\";\n@import \"@fontsource/spectral/400-italic.css\";\n@import \"@fontsource-variable/source-sans-3\";\n";

// Fonts are installed with the project so production builds stay deterministic
// and do not depend on a network request or a mutable external stylesheet.
if (!fs.existsSync(CSS_FILE) || fs.readFileSync(CSS_FILE, 'utf8') !== EXPECTED_CSS) {
  fs.writeFileSync(CSS_FILE, EXPECTED_CSS);
}

console.log('Font setup verified: Spectral and Source Sans 3.');
