import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
const [name] = readdirSync('/input');
const lines = readFileSync('/input/' + name, 'utf8').split('\n');
lines.at(-1) || lines.pop();
writeFileSync('/output/' + name.slice(0, -3) + '.out', lines.map((line) => [...line].reverse().join('') + '\n').join(''));
