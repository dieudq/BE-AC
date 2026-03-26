const https = require('https');

const apiKey = process.env.OPENAI_API_KEY;

const payload = JSON.stringify({
    model: 'dall-e-3',
    prompt: 'a lucky cat (mèo thần tài), vibrant colors, sitting upright, waving paw, traditional Asian style, cheerful expression, surrounded by gold coins and fortune symbols, detailed illustration',
    n: 1,
    size: '1024x1024'
});

const options = {
    hostname: 'api.openai.com',
    path: '/v1/images/generations',
    method: 'POST',
    headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
        'Content-Length': Buffer.byteLength(payload)
    }
};

const req = https.request(options, (res) => {
    let data = '';
    res.on('data', chunk => data += chunk);
    res.on('end', () => {
        try {
            const result = JSON.parse(data);
            if (result.data && result.data[0]) {
                console.log('🐱 Ảnh mèo của Sếp: ' + result.data[0].url);
            } else {
                console.log('Lỗi:', JSON.stringify(result, null, 2));
            }
        } catch (e) {
            console.log('Parse error:', e.message);
            console.log('Response:', data.substring(0, 500));
        }
    });
});

req.on('error', (e) => {
    console.error('Request error:', e.message);
});

req.write(payload);
req.end();
