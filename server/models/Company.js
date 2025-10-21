const mongoose = require('mongoose');
const CompanySchema = new mongoose.Schema({
name: String,
role: String,
ctc: Number,
deadline: Date,
minCgpa: { type: Number, default: 0 },
branches: [String],
description: String
}, { timestamps: true });
module.exports = mongoose.model('Company', CompanySchema);