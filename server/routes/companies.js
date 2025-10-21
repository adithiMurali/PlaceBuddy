const express = require('express');
const router = express.Router();
const Company = require('../models/Company');
const auth = require('../middleware/auth');


// create company (admin only) — for brevity there is no admin-check in code; add if needed
router.post('/', auth, async (req,res)=>{
try{
const comp = new Company(req.body);
await comp.save();
res.json(comp);
}catch(err){res.status(500).send('Server error')}
});


// list companies
router.get('/', auth, async (req,res)=>{
try{
const companies = await Company.find().sort({ createdAt: -1 });
res.json(companies);
}catch(err){res.status(500).send('Server error')}
});


module.exports = router;