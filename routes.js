const fs = require('fs')

const requestHandler = (req, res) => {
  if (req.url === '/') {
    res.write('<html>')
    res.write('<head><title>Enter message</title></head>')
    res.write('<body><form action="/message" method="POST"><input type="text" name="message"><button type="submit">Send</button></form></body>')
    res.write('</html>')
    return res.end();
  } if (req.url === '/message' && req.method === 'POST') {
    const body = [];

    req.on('data', (chunk) => {
      body.push(chunk)
      console.log(chunk);
    })

    return req.on('end', () => {
      const parsedBody = Buffer.concat(body).toString();
      const message = parsedBody.split('=')[1]
      fs.writeFile('message.txt', message, (err) => {
        res.statusCode = 302;
        res.setHeader('Location', '/')
        return res.end();
      })
    })
  }
  res.setHeader('Content-Type', 'text/html')
  res.write('<html>')
  res.write('<head><title>sundaraganesan.com</title></head>')
  res.write('<body>Welcome to Sridhar Sundaraganesan Vlog</body>')
  res.write('</html>')
  res.end()
}




module.exports.handler = requestHandler
module.exports.application = "Node js application"


