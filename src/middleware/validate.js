const books = require('../models/books.model');
module.exports = (partial) => (req, res, next) => {
    const errors = books.validate(req.body, partial);
    if (errors.length) {
        return res.status(400).json({
            error: {
                status: 400,
                message: 'Validation failed',
                details: errors
            },
        });
    }
    next();
};