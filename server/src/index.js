const http = require('http');
const env = require('./config/env');
const connectDB = require('./config/db');
const createApp = require('./app');
const setupSocket = require('./socket');

const app = createApp();
const server = http.createServer(app);
setupSocket(server);

if (!process.env.VERCEL) {
	connectDB()
		.then(() => {
			server.listen(env.port, () => console.log(`[server] listening on http://localhost:${env.port}`));
		})
		.catch((err) => {
			console.error('[server] failed to start:', err.message);
			process.exit(1);
		});
}

module.exports = server;
