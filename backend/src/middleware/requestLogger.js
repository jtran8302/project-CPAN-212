// middleware that logs each incoming request
// will print method, path, and response time to the console
// helpful for debugging during development
// e.g. "GET /api/work-orders 200 5ms"
//
// sits between the incoming request and the route handler
// express runs this first, then passes the request to the actual route

export const requestLogger = (req, res, next) => {
    const start = Date.now();

    res.on('finish', () => {
        const ms = Date.now() - start;
        console.log(`${req.method} ${req.originalUrl} ${res.statusCode} ${ms}ms`);
    });

    next();
};
