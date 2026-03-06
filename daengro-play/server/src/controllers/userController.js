const express = require('express');
const UserService = require('../services/UserService');
const utils = require('../lib/utils');
const router = express.Router();

// 로그인한 유저의 정보 조회
router.get('/loggedin', utils.loginRequired, async(req, res)=>{
  try{
    const email = req.user.email;
    const result = await UserService.getUser(email);
    res.json(result);
  }catch(err){
    console.log(err);
    res.status(500).json({error: err.message});
  }
});

module.exports = router;