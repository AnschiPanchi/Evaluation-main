const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const env = require('./config/env');
const connectDB = require('./config/db');
const routes = require('./routes');
const { UPLOAD_DIR } = require('./middleware/upload');
const { notFound, errorHandler } = require('./middleware/errorHandler');

const createApp = () => {
	const app = express();
	if (process.env.VERCEL) app.set('trust proxy', 1);
	app.use(helmet({ crossOriginResourcePolicy: { policy: 'cross-origin' } }));
	app.use(cors({ origin: env.clientOrigins, credentials: true }));
	app.use(express.json({ limit: '100kb' }));
	if (process.env.VERCEL) {
		app.use(async (_req, _res, next) => {
			try {
				await connectDB();
				next();
			} catch (err) {
				next(err);
			}
		});
	}
	// Uploaded files: never let a browser guess a type and run it
	app.use('/uploads', express.static(UPLOAD_DIR, { setHeaders: (res) => res.setHeader('X-Content-Type-Options', 'nosniff') }));
	app.use('/api', routes);
	app.use(notFound);
	app.use(errorHandler);
	return app;
};

module.exports = createApp;
