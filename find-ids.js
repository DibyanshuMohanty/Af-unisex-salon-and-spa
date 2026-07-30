const https = require('https');

https.get('https://loremflickr.com/800/600/salon,hair', (res) => {
  console.log(res.statusCode);
  console.log(res.headers.location);
});
