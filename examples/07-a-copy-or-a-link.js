const copy = { ...user };             // one level
const list2 = [...list];              // one level
const full = structuredClone(user);   // all levels, but without functions
