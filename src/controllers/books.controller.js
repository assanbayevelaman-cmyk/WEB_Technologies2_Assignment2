const books = require('../models/books.model');
const notFound = (res) =>
    res.status(404).json({
        error: {
            status: 404,
            message: 'Book not found'
        }
    });
exports.list = async (req, res, next) => {
    try {
        const data = await books.findAll(req.query.author);
        res.status(200).json({
            count: data.length,
            data
        });
    } catch (e) {
        next(e);
    }
};
exports.getOne = async (req, res, next) => {
    try {
        const book = await books.findById(req.params.id);
        if (!book)
            return notFound(res);
        res.status(200).json({
            data: book
        });
    } catch (e) {
        next(e);
    }
};
exports.create = async (req, res, next) => {
    try {
        const book = await books.create(req.body);
        res.set('Location', `/api/books/${book.id}`);
        res.status(201).json({
            data: book
        });
    } catch (e) {
        next(e);
    }
};
exports.replace = async (req, res, next) => {
    try {
        const book = await books.replace(req.params.id, req.body);
        if (!book)
            return notFound(res);
        res.status(200).json({
            data: book
        });
    } catch (e) {
        next(e);
    }
};
exports.update = async (req, res, next) => {
    try {
        const book = await books.update(req.params.id, req.body);
        if (!book)
            return notFound(res);
        res.status(200).json({
            data: book
        });
    } catch (e) {
        next(e);
    }
};
exports.remove = async (req, res, next) => {
    try {
        const ok = await books.remove(req.params.id);
        if (!ok)
            return notFound(res);
        res.status(204).end();
    } catch (e) {
        next(e);
    }
};
