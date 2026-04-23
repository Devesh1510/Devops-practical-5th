const http = require('http');
const client = require('prom-client');
client.collectDefaultMetrics(); 

const port = 3000;
const server = http.createServer(async (req, res) => {
  if (req.url === '/metrics') {
    res.setHeader('Content-Type', client.register.contentType);
    res.end(await client.register.metrics());
  } else {
    res.statusCode = 200;
    res.setHeader('Content-Type', 'text/plain');
    res.end('CI/CD Practical Successful!\n');
  }
});
server.listen(port, () => console.log(`Server running on port ${port}`));
