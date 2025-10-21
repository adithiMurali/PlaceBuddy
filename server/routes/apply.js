const express = require('express');
const router = express.Router();
const Application = require('../models/Application');
const Company = require('../models/Company');
const auth = require('../middleware/auth');


router.post('/:companyId', auth, async (req,res)=>{
try{
const company = await Company.findById(req.params.companyId);
if(!company) return res.status(404).json({ msg: 'Company not found' });
const exists = await Application.findOne({ student: req.user.id, company: company._id });
if(exists) return res.status(400).json({ msg: 'Already applied' });
const app = new Application({ student: req.user.id, company: company._id });
await app.save();
res.json(app);
}catch(err){console.error(err); res.status(500).send('Server error')}
});


module.exports = router;