import { readFileSync, writeFileSync } from 'node:fs';

const inputDir = process.env.MAKEFUN_INPUT_DIR || '/input';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
const id = process.env.MAKEFUN_CASE_ID || '';

function countFields(line: string): number {
  let fields = 1;
  let quoted = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line.charCodeAt(i);
    if (ch === 34) { // double quote U+0022
      if (quoted && i + 1 < line.length && line.charCodeAt(i + 1) === 34) {
        i++;
      } else {
        quoted = !quoted;
      }
    } else if (ch === 44 && !quoted) { // comma U+002C
      fields++;
    }
  }
  return fields;
}

function solve(text: string): string {
  const lines = text.split('\n');
  const n = lines.length;
  const last = lines[n - 1];
  if (last === '') lines.pop(); // single trailing LF, not an extra empty line
  const out = new Array<string>(lines.length);
  for (let i = 0; i < lines.length; i++) out[i] = String(countFields(lines[i]));
  return out.join('\n') + '\n';
}

import { readdirSync } from 'node:fs';

const caseId = id || readdirSync(inputDir)[0].replace(/\.in$/, '');
const inputPath = `${inputDir}/${caseId}.in`;
const outputPath = `${outputDir}/${caseId}.out`;
writeFileSync(outputPath, solve(readFileSync(inputPath, 'utf8')));
