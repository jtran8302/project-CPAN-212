// centralized error handler middleware
// catches any error passed via next(err) from route handlers
// returns a consistent error response format

export const errorHandler = (err, req, res, next) => {
    console.error(err.stack);

    // mongoose validation error
    if (err.name === 'ValidationError') {
        const errors = Object.values(err.errors).map(e => e.message);
        return res.status(400).json({ error: errors.join(', ') });
    }

    // mongoose duplicate key error
    if (err.code === 11000) {
        const field = Object.keys(err.keyValue)[0];
        return res.status(409).json({ error: `${field} already exists` });
    }

    // mongoose cast error (invalid ObjectId)
    if (err.name === 'CastError') {
        return res.status(400).json({ error: 'Invalid ID format' });
    }

    // default 500
    res.status(err.status || 500).json({ error: err.message || 'Internal server error' });
};
