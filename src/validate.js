const CURRENT_YEAR = new Date().getFullYear();
function check(body, partial) {
    const errors = [];
    if (!partial || body.title !== undefined) {
        if (typeof body.title !== 'string' || !body.title.trim()) {
            errors.push('title is required');
        }
    }
    if (!partial || body.author !== undefined) {
        if (typeof body.author !== 'string' || !body.author.trim()) {
            errors.push('author is required');
        }
    }
    if (!partial || body.year !== undefined) {
        if (!Number.isInteger(body.year) || body.year < 1450 || body.year > CURRENT_YEAR) {
            errors.push(`year must be an integer between 1450 and ${CURRENT_YEAR}`);
        }
    }
    if (!partial || body.isRead !== undefined) {
        if (typeof body.isRead !== 'boolean') {
            errors.push('isRead must be a boolean');
        }
    }
    return errors;
}
module.exports = {
    validateCreate: (body) => check(body, false),
    validateUpdate: (body) => check(body, true),
};