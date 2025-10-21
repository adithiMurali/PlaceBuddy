const mongoose = require('mongoose');
const AppSchema = new mongoose.Schema({
student: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
company: { type: mongoose.Schema.Types.ObjectId, ref: 'Company' },
status: { type: String, enum: ['applied','shortlisted','rejected','placed'], default: 'applied' }
}, { timestamps: true });
module.exports = mongoose.model('Application', AppSchema);