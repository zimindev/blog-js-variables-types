// The code runs in a separate worker, so an endless loop cannot hang the page
function workerCode() {
  function show(value, inside = false, depth = 0) {
    if (typeof value === 'string') return inside ? JSON.stringify(value) : value;
    if (typeof value === 'bigint') return value + 'n';
    if (typeof value === 'function') return '[Function ' + (value.name || 'anonymous') + ']';
    if (value === null || typeof value !== 'object') return String(value);
    if (value instanceof Error) return value.name + ': ' + value.message;
    if (value instanceof Date) return String(value);
    if (depth > 4) return '…';

    const next = (item) => show(item, true, depth + 1);
    if (Array.isArray(value)) return '[' + value.map(next).join(', ') + ']';
    if (value instanceof Set) return 'Set {' + [...value].map(next).join(', ') + '}';
    if (value instanceof Map) return 'Map {' + [...value].map(([k, v]) => next(k) + ' => ' + next(v)).join(', ') + '}';

    const name = value.constructor && value.constructor !== Object ? value.constructor.name + ' ' : '';
    const fields = Object.entries(value).map(([k, v]) => k + ': ' + next(v));
    return name + (fields.length ? '{ ' + fields.join(', ') + ' }' : '{}');
  }

  let lines = 0;
  const print = (...values) => {
    if (++lines > 200) throw new Error('Too many lines');
    postMessage({ line: values.map((value) => show(value)).join(' ') });
  };
  for (const method of ['log', 'info', 'warn', 'error', 'table', 'dir']) console[method] = print;

  onmessage = async ({ data }) => {
    try {
      const AsyncFunction = (async () => {}).constructor;
      await new AsyncFunction('"use strict";\n' + data)();
    } catch (error) {
      postMessage({ line: '⛔ ' + show(error) });
    }
    postMessage({ done: true });
  };
}

const codeField = document.querySelector('#code');
const output = document.querySelector('#output');
const workerUrl = URL.createObjectURL(new Blob(['(' + workerCode + ')()'], { type: 'text/javascript' }));
let worker, limit;

function run() {
  worker?.terminate();
  clearTimeout(limit);
  output.textContent = '';
  let done = false;

  worker = new Worker(workerUrl);
  worker.onmessage = ({ data }) => {
    if (data.done) done = true;
    else output.append(data.line + '\n');
  };
  worker.postMessage(codeField.value);

  limit = setTimeout(() => {
    worker.terminate();
    if (!done) output.append('⛔ Stopped: it took longer than 3 seconds');
  }, 3000);
}

document.querySelector('#run').addEventListener('click', run);
codeField.addEventListener('keydown', (event) => {
  if (event.key === 'Enter' && (event.ctrlKey || event.metaKey)) {
    event.preventDefault();
    run();
  }
});
run();

