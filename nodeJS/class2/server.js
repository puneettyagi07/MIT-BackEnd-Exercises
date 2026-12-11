// server.mjs
import { createServer } from 'node:http';

// variable import
import {a,b} from './class2.js';

// Default Import
import x from './class2.js';

const server = createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/plain' });
  res.end(`${a} ${b}`); //Will place variable's here in (resolve) res.end with templet literals.
  console.log(x);
});

// starts a simple http server locally on port 3000
server.listen(3000, '127.0.0.1', () => {
  console.log('Listening on 127.0.0.1:3000');
});

// run with `node server.mjs`