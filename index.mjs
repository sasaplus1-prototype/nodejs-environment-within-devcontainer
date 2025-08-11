import * as http from 'node:http';

const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/plain' });
  res.end('Hello, World!\n');
});
server.listen(4000, () => {
  console.log('Server is running on http://localhost:4000');
});
