const mongoose = require('mongoose');
const env = require('./env');

let connecting = null;

const connectDB = async (uri = env.mongoUri) => {
	if (mongoose.connection.readyState === 1) return;
	if (!connecting) {
		mongoose.set('strictQuery', true);
		connecting = mongoose
			.connect(uri, { serverSelectionTimeoutMS: 8000 })
			.then(() => {
				console.log(`[db] connected to ${mongoose.connection.host}/${mongoose.connection.name}`);
			})
			.catch((err) => {
				connecting = null;
				throw err;
			});
	}
	await connecting;
};

module.exports = connectDB;
