# JavaScript Variables: let, const and Data Types 📦

![JavaScript Variables: let, const and Data Types](cover.png)

> How let, const and var differ, the eight data types, why a copied object changes, and how to convert and check types.

📖 Read on the blog: [blog.zimin.dev/javascript-variables-let-const-data-types](https://blog.zimin.dev/javascript-variables-let-const-data-types/)

▶️ Live demo: [zimindev.github.io/blog-js-variables-types](https://zimindev.github.io/blog-js-variables-types/)

Hi, friends! A variable is a box with a label. Let's see what boxes there are, what can be put into them and why two labels sometimes lead to the same box.

```javascript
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
```

## let, const, var

```javascript
const site = 'blog.zimin.dev'; // cannot be reassigned
let views = 0;                 // can be
views = views + 1;

var old = 'do not use';        // the outdated way
```

A simple rule: write `const`. If you see that the value must change, replace it with `let`. `var` ignores blocks and leaks out of an `if` or a loop:

```javascript
if (true) {
  var a = 1;
  let b = 2;
}
console.log(a); // 1
console.log(b); // ReferenceError
```

## const does not freeze an object

```javascript
const user = { name: 'Olena' };
user.name = 'Max';   // fine: the box is the same
user = {};           // TypeError: another box

const fixed = Object.freeze({ theme: 'dark' }); // the top level cannot be changed
```

## Eight types

- `string`: text, `'Hi'`.
- `number`: whole and fractional numbers, `42`, `0.5`, as well as `NaN` and `Infinity`.
- `bigint`: very large whole numbers, `9007199254740993n`.
- `boolean`: `true` or `false`.
- `undefined`: no value has been given yet.
- `null`: deliberately empty.
- `symbol`: a unique identifier, rarely needed.
- `object`: everything else, including arrays, dates and functions.

## Checking the type

```javascript
typeof 'text';        // 'string'
typeof 42;            // 'number'
typeof undefined;     // 'undefined'
typeof null;          // 'object': an old bug of the language
typeof [];            // 'object'

Array.isArray([]);    // true
value === null;       // a check for null
Number.isNaN(value);  // a check for NaN
```

## Conversion

```javascript
Number('42');       // 42
Number('42px');     // NaN
parseInt('42px');   // 42
String(42);         // '42'
Boolean('');        // false

'5' + 1;            // '51': plus glues strings
'5' - 1;            // 4: minus converts to a number
```

Values from form fields are always strings. That is why `input.value + 1` gives `51`. Convert first: `Number(input.value) + 1`.

## A copy or a link?

Strings and numbers are copied. Objects and arrays are passed **by reference**: the variable keeps only the address. In the demo `link` changed completely, `shallow` only partly, because the nested array is shared, and `deep` did not change at all.

```javascript
const copy = { ...user };             // one level
const list2 = [...list];              // one level
const full = structuredClone(user);   // all levels, but without functions
```

## Good names

- `price`, not `p`; `isOpen` for yes and no; `users` for a list.
- camelCase for variables, `UPPER_CASE` for constants known in advance.

Read more: [Data types on MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Data_structures).

## Code examples

The demo is in `index.html`, `style.css` and `script.js`. All snippets from the article as separate files:

- [01-intro.js](examples/01-intro.js)
- [02-let-const-var.js](examples/02-let-const-var.js)
- [03-let-const-var.js](examples/03-let-const-var.js)
- [04-const-does-not-freeze-an-object.js](examples/04-const-does-not-freeze-an-object.js)
- [05-checking-the-type.js](examples/05-checking-the-type.js)
- [06-conversion.js](examples/06-conversion.js)
- [07-a-copy-or-a-link.js](examples/07-a-copy-or-a-link.js)

---

Author: [Sasha Zimin](https://zimin.dev) · Blog: [blog.zimin.dev](https://blog.zimin.dev)
