const original = { name: 'Olena', tags: ['css'] };

const link = original;              // the same object
const shallow = { ...original };    // a copy of the top level
const deep = structuredClone(original);

original.name = 'Max';
original.tags.push('js');

console.log('link:   ', link);
console.log('shallow:', shallow);
console.log('deep:   ', deep);
console.log(typeof original, typeof 'text', typeof null);
