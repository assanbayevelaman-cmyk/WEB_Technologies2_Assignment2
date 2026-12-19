const { sendJson } = require('./utils');
const h = require('./handlers');
function route(req, res, url) {
    const { method } = req;
    const { pathname } = url;
    if (method === 'GET' && pathname === '/') {
        return sendJson(res, 200, {
            fullName: 'Assanbayev Yelaman',
            group: 'SE-2538',
            variant: 1,
            resource: 'Books',
            endpoints: [
                'GET /api/books',
                'GET /api/books?author=<value>',
                'GET /api/books/:id',
                'POST /api/books',
                'PUT /api/books/:id',
                'PATCH /api/books/:id',
                'DELETE /api/books/:id',
            ],
        });
    }
    if (pathname === '/api/books') {
        if (method === 'GET')
            return h.getAll(req, res, url);
        if (method === 'POST')
            return h.create(req, res);
        return sendJson(res, 405, { error: { status: 405, message: 'Method Not Allowed' } }, { Allow: 'GET, POST' });
    }
    const m = pathname.match(/^\/api\/books\/([^/]+)$/);
    if (m) {
        const id = m[1];
        if (method === 'GET')
            return h.getOne(req, res, id);
        if (method === 'PUT')
            return h.put(req, res, id);
        if (method === 'PATCH')
            return h.patch(req, res, id);
        if (method === 'DELETE')
            return h.remove(req, res, id);
        return sendJson(res, 405, { error: { status: 405, message: 'Method Not Allowed' } }, { Allow: 'GET, PUT, PATCH, DELETE' });
    }
    sendJson(res, 404, { error: { status: 404, message: 'Route not found' } });
}
module.exports = {
    route
};