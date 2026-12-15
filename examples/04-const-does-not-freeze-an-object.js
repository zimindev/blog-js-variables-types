const user = { name: 'Olena' };
user.name = 'Max';   // fine: the box is the same
user = {};           // TypeError: another box

const fixed = Object.freeze({ theme: 'dark' }); // the top level cannot be changed
