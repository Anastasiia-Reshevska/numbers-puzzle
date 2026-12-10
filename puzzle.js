const fs = require('fs');
const fileName = process.argv[2] || 'source.txt';
const text = fs.readFileSync(fileName, 'utf8');
const fragments = text.split(/[\s,;]+/).filter(Boolean);
const usedFragments = new Array(fragments.length).fill(false);
const groups = {};
let longestSequence = '';
let fragmentsCount = 0;

fragments.forEach((fragment, index) => {
  const firstDigits = fragment.slice(0, 2);

  if (!groups[firstDigits]) {
    groups[firstDigits] = [];
  }
  groups[firstDigits].push(index);
});

function findSequence(currentSequence, count) {
  if (currentSequence.length > longestSequence.length) {
    longestSequence = currentSequence;
    fragmentsCount = count;
  }

  const lastDigits = currentSequence.slice(-2);
  const nextFragments = groups[lastDigits] || [];

  nextFragments.forEach((index) => {
    if (!usedFragments[index]) {
      usedFragments[index] = true;
      const nextFragment = fragments[index].slice(2);
      const newSequence = currentSequence + nextFragment;

      findSequence(newSequence, count + 1);
      usedFragments[index] = false;
    }
  });
}

fragments.forEach((fragment, index) => {
  usedFragments[index] = true;
  findSequence(fragment, 1);
  usedFragments[index] = false;
});

console.log(`Fragments used: ${fragmentsCount} з ${fragments.length}`);
console.log(`Length of the sequence: ${longestSequence.length}`);
console.log(`Answer: ${longestSequence}`);
