const fs = require('fs/promises');
const path = require('path');
const crypto = require('crypto');
const FILE = path.join(__dirname, '..', '..', 'data', 'books.json');
const YEAR = new Date().getFullYear();
async function readAll() {
    try {
        return JSON.parse(await fs.readFile(FILE, 'utf8'));
    } catch (err) {
        if (err.code === 'ENOENT') {
            await writeAll([]);
            return [];
        }
        throw err;
    }
}
async function writeAll(records) {
    await fs.mkdir(path.dirname(FILE), {
        recursive: true
    });
    await fs.writeFile(FILE, JSON.stringify(records, null, 2), 'utf8');
}
function validate(body, partial) {
    const errors = [];
    if (!partial || body.title !== undefined) {
        if (typeof body.title !== 'string' || !body.title.trim())
            errors.push('title is required');
    }
    if (!partial || body.author !== undefined) {
        if (typeof body.author !== 'string' || !body.author.trim())
            errors.push('author is required');
    }
    if (!partial || body.year !== undefined) {
        if (!Number.isInteger(body.year) || body.year < 1450 || body.year > YEAR)
            errors.push(`year must be an integer between 1450 and ${YEAR}`);
    }
    if (!partial || body.isRead !== undefined) {
        if (typeof body.isRead !== 'boolean')
            errors.push('isRead must be a boolean');
    }
    return errors;
}
async function findAll(author) {
    const all = await readAll();
    if (!author)
        return all;
    const lower = author.toLowerCase();
    return all.filter((b) => b.author.toLowerCase() === lower);
}
async function findById(id) {
    return (await readAll()).find((b) => b.id === id) || null;
}
async function create(data) {
    const now = new Date().toISOString();
    const record = {
        id: crypto.randomUUID(),
        title: data.title,
        author: data.author,
        year: data.year,
        isRead: data.isRead,
        createdAt: now,
        updatedAt: now,
    };
    const all = await readAll();
    all.push(record);
    await writeAll(all);
    return record;
}
async function replace(id, data) {
    const all = await readAll();
    const i = all.findIndex((b) => b.id === id);
    if (i === -1)
        return null;
    all[i] = {
        id,
        title: data.title,
        author: data.author,
        year: data.year,
        isRead: data.isRead,
        createdAt: all[i].createdAt,
        updatedAt: new Date().toISOString(),
    };
    await writeAll(all);
    return all[i];
}
async function update(id, data) {
    const all = await readAll();
    const i = all.findIndex((b) => b.id === id);
    if (i === -1)
        return null;
    const merged = {
        ...all[i],
        ...data,
        updatedAt: new Date().toISOString()
    };
    delete merged.id;
    all[i] = {
        id,
        ...merged
    };
    await writeAll(all);
    return all[i];
}
async function remove(id) {
    const all = await readAll();
    const i = all.findIndex((b) => b.id === id);
    if (i === -1)
        return false;
    all.splice(i, 1);
    await writeAll(all);
    return true;
}
module.exports = {
    validate,
    findAll,
    findById,
    create,
    replace,
    update,
    remove
};