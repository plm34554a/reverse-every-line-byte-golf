import{readdirSync as r,readFileSync as f,writeFileSync as w}from'node:fs';
const[n]=r('/input'),l=(f('/input/'+n)+'').split('\n');
l.at(-1)||l.pop();
w('/output/'+n.slice(0,-3)+'.out',l.map(x=>[...x].reverse().join('')+'\n').join(''));
