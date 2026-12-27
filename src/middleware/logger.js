module.exports = (req, res, next) => {
    const start = Date.now();
    res.on('finish', () => {
        const id8 = req.id.slice(0, 8);
        console.log(`[${new Date().toISOString()}] ${id8} ${req.method} ${req.originalUrl} ${res.statusCode} - ${Date.now() - start}ms`);
    });
    next();
};