const express = require('express');
const router = express.Router();
const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');


// register
router.post('/register', async (req,res)=>{
const { name,email,password,role } = req.body;
try{
let user = await User.findOne({ email });
if(user) return res.status(400).json({ msg: 'User exists' });
const salt = await bcrypt.genSalt(10);
const hash = await bcrypt.hash(password, salt);
user = new User({ name,email,password:hash,role });
await user.save();
const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET);
res.json({ token });
}catch(err){
console.error(err);
res.status(500).send('Server error');
}
});


// login
router.post('/login', async (req,res)=>{
const { email,password } = req.body;
try{
const user = await User.findOne({ email });
if(!user) return res.status(400).json({ msg: 'Invalid credentials' });
const isMatch = await bcrypt.compare(password, user.password);
if(!isMatch) return res.status(400).json({ msg: 'Invalid credentials' });
const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET);
res.json({ token });
}catch(err){
console.error(err);
res.status(500).send('Server error');
}
});


module.exports = router;
