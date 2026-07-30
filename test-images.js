const https = require('https');

const testUrl = (url) => {
  https.get(url, (res) => {
    console.log(`${res.statusCode}: ${url}`);
  }).on('error', (e) => {
    console.error(`Error: ${e.message}`);
  });
};

const urls = [
  "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1595476108010-b4d1f10d5e43?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1600948836101-f9ffda59d250?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1522337660859-02fbefca4702?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1516975080661-46bdcb5e1d51?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&w=800&q=80"
];

urls.forEach(testUrl);
