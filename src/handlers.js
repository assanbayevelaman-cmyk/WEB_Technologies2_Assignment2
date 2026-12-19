const crypto = require('crypto');
const { sendJson, parseBody } = require('./utils');
const storage = require('./storage');
const { validateCreate, validateUpdate } = require('./validate');
function fail(res, status, message, details) {
    const error = { status, message };
    if (details) error.details = details;
    sendJson(res, status, { error });
}
async function readJson(req, res) {
    try {
        return await parseBody(req);
    } catch {
        fail(res, 400, 'Invalid JSON');
        return null;
    }
}
async function getAll(req, res, url) {
    const records = await storage.readAll();
    const author = url.searchParams.get('author');
    const data = author ? records.filter((r) => r.author.toLowerCase() === author.toLowerCase()) : records;
    sendJson(res, 200, { count: data.length, data });
}
async function getOne(req, res, id) {
    const records = await storage.readAll();
    const record = records.find((r) => r.id === id);
    if (!record)
        return fail(res, 404, 'Book not found');
    sendJson(res, 200, { data: record });
}
async function create(req, res) {
    const body = await readJson(req, res);
    if (body === null)
        return;
    const errors = validateCreate(body);
    if (errors.length)
        return fail(res, 400, 'Validation failed', errors);
    const now = new Date().toISOString();
    const record = {
        id: crypto.randomUUID(),
        title: body.title,
        author: body.author,
        year: body.year,
        isRead: body.isRead,
        createdAt: now,
        updatedAt: now,
    };
    const records = await storage.readAll();
    records.push(record);
    await storage.writeAll(records);
    sendJson(res, 201, { data: record }, { Location: `/api/books/${record.id}` });
}
async function put(req, res, id) {
    const records = await storage.readAll();
    const i = records.findIndex((r) => r.id === id);
    if (i === -1)
        return fail(res, 404, 'Book not found');
    const body = await readJson(req, res);
    if (body === null)
        return;
    const errors = validateCreate(body);
    if (errors.length)
        return fail(res, 400, 'Validation failed', errors);
    records[i] = {
        id,
        title: body.title,
        author: body.author,
        year: body.year,
        isRead: body.isRead,
        createdAt: records[i].createdAt,
        updatedAt: new Date().toISOString(),
    };
    await storage.writeAll(records);
    sendJson(res, 200, { data: records[i] });
}
async function patch(req, res, id) {
    const records = await storage.readAll();
    const i = records.findIndex((r) => r.id === id);
    if (i === -1)
        return fail(res, 404, 'Book not found');
    const body = await readJson(req, res);
    if (body === null)
        return;
    const errors = validateUpdate(body);
    if (errors.length)
        return fail(res, 400, 'Validation failed', errors);
    records[i] = { ...records[i], ...body, updatedAt: new Date().toISOString() };
    delete records[i].id;
    records[i] = { id, ...records[i] };
    await storage.writeAll(records);
    sendJson(res, 200, { data: records[i] });
}
async function remove(req, res, id) {
    const records = await storage.readAll();
    const i = records.findIndex((r) => r.id === id);
    if (i === -1)
        return fail(res, 404, 'Book not found');
    records.splice(i, 1);
    await storage.writeAll(records);
    res.writeHead(204);
    res.end();
}

module.exports = { 
    getAll,
    getOne,
    create,
    put,
    patch,
    remove
};