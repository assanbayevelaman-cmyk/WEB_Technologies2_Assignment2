const express = require('express');
const requestId = require('./middleware/requestId');
const logger = require('./middleware/logger');
const notFound = require('./middleware/notFound');
const errorHandler = require('./middleware/errorHandler');
const booksRouter = require('./routes/books.routes');
const app = express();
app.use(requestId);
app.use(logger);
app.use(express.json());
app.get('/', (req, res) => {
    res.status(200).json({
        fullName: 'Assanbayev Yelaman',
        group: 'SE-2538',
        variant: 1,
        resource: 'Books',
        endpoints: [
            'GET /api/books',
            'GET /api/books?author=<value>',
            'GET /api/books/:id',
            'POST /api/books',
            'PUT /april/books/:id',
            'PATCH /api/books/:id',
            'DELETE /api/books/:id',
        ],
    });
});
app.use('/api/books', booksRouter);
app.use(notFound);
app.use(errorHandler);
module.exports = app;