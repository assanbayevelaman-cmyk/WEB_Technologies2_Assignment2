const http = require('http');
const { route } = require('./router');
const { sendJson } = require('./utils');
const PORT = process.env.PORT || 3000;
http.createServer(async (req, res) => {
    const start = Date.now();
    res.on('finish', () => {
        console.log(`[${new Date().toISOString()}] ${req.method} ${req.url} ${res.statusCode} - ${Date.now() - start}ms`);
    });
    try {
        const url = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
        await route(req, res, url);
    } catch (err) {
        if (!res.headersSent) {
            sendJson(res, 500, { error: { status: 500, message: 'Internal Server Error' } });
        }
    }
}).listen(PORT, () => console.log(`Server on http://localhost:${PORT}`));