const express = require('express');
const router = express.router();

const{createuser, loginuser} = require('../Controller/UserService')

router.post('/create_user', createuser);
router.post('/login', loginuser);

moudle.exports = router