// Informações de uma versão para a publicação automática
// (.github/workflows/publish.yml).
//
//   node tools/release-info.js changelog <versão>
//     Imprime a seção dessa versão do CHANGELOG.md (texto da Release no GitHub).
//
//   node tools/release-info.js amo <versão> <saída.json>
//     Gera os metadados da nova versão para a loja da Mozilla a partir de
//     store/release-notes/<versão>.json: notas da versão (por idioma) e notas
//     ao revisor. Sai com código 3, sem gerar nada, se o arquivo não existe.
const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const [command, version, output] = process.argv.slice(2);

function fail(message, code = 1) {
  console.error(message);
  process.exit(code);
}

function changelogSection(v) {
  const text = fs.readFileSync(path.join(root, 'CHANGELOG.md'), 'utf8');
  const escaped = v.replace(/\./g, '\\.');
  const match = text.match(new RegExp(`^## \\[${escaped}\\][^\\n]*\\n([\\s\\S]*?)(?=^## \\[|(?![\\s\\S]))`, 'm'));
  return match ? match[1].trim() : null;
}

// Lê e confere store/release-notes/<versão>.json. Também usado por tools/check.js.
function readReleaseNotes(file) {
  const data = JSON.parse(fs.readFileSync(file, 'utf8'));
  const notes = data.release_notes;
  if (!notes || typeof notes !== 'object' || typeof notes['en-US'] !== 'string' || !notes['en-US'].trim()) {
    throw new Error(`${path.relative(root, file)}: "release_notes" precisa ter o texto em "en-US" (idioma padrão da loja)`);
  }
  for (const [locale, text] of Object.entries(notes)) {
    if (typeof text !== 'string') throw new Error(`${path.relative(root, file)}: release_notes.${locale} precisa ser texto`);
  }
  if (data.reviewer_notes !== undefined && typeof data.reviewer_notes !== 'string') {
    throw new Error(`${path.relative(root, file)}: "reviewer_notes" precisa ser texto`);
  }
  return data;
}

if (require.main === module) {
  if (!/^\d+\.\d+\.\d+$/.test(version || '')) {
    fail('uso: node tools/release-info.js changelog <versão> | amo <versão> <saída.json>');
  }
  if (command === 'changelog') {
    const section = changelogSection(version);
    if (!section) fail(`CHANGELOG.md não tem a seção [${version}]`);
    process.stdout.write(section + '\n');
  } else if (command === 'amo') {
    if (!output) fail('informe o arquivo de saída');
    const file = path.join(root, 'store', 'release-notes', `${version}.json`);
    if (!fs.existsSync(file)) fail(`sem ${path.relative(root, file)}: a versão vai sem notas`, 3);
    const data = readReleaseNotes(file);
    const metadata = { version: { release_notes: data.release_notes } };
    if (data.reviewer_notes) metadata.version.approval_notes = data.reviewer_notes;
    fs.writeFileSync(output, JSON.stringify(metadata, null, 2));
    console.log(`metadados da versão ${version} gravados em ${output}`);
  } else {
    fail(`comando desconhecido: ${command}`);
  }
}

module.exports = { changelogSection, readReleaseNotes };
