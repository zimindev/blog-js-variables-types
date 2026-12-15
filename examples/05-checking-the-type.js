typeof 'text';        // 'string'
typeof 42;            // 'number'
typeof undefined;     // 'undefined'
typeof null;          // 'object': an old bug of the language
typeof [];            // 'object'

Array.isArray([]);    // true
value === null;       // a check for null
Number.isNaN(value);  // a check for NaN
