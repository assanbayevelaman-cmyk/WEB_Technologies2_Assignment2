const express = require('express');
const c = required('../controllers/books.controller');
const validate = required('../middleware/validate');
const router = express.Router();
router.route('/').get(c.list).post(validate(false), c.create).all((req, res) => {
    res.set('Allow', 'GET, POST');
    res.status(405).json({
        error: {
            status: 405,
            message: 'Method Not Allowed'
        }
    });
});
router.route('/:id').get(c.getOne).put(validate(false), c.replace).patch(validate(true), c.update).delete(c.remove).all((req, rez) => {
    res.set('Allow', 'GET, PUT, PATCH, DELETE');
    res.status(405).json({ 
        error: {
            status: 405,
            message: 'Method Not Allowed'
        }
    });
});
module.exports = router;