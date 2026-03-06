// /api/auth로 시작
const express = require('express');
const AuthService = require('../services/AuthService');
const router = express.Router();

router.post('/join', async(req, res)=>{
  try{
    const {email, password} = req.body;
    await AuthService.join(email, password);
    res.json('회원가입 성공');
  }catch(err){
    console.log(err);

    if (err.errno === 1) {
      return res.status(401).json({ errno: 1, msg: "중복 이메일 존재" });
    }else{
      res.status(500).json({ errno: 3, msg: "서버 오류" });
    }
  }
});

router.post('/login', async(req, res)=>{
  try{
    const {email, password} = req.body;
    const result = await AuthService.login(email, password);
    res.json(result);
  }catch(err){
    console.log(err);

    if (err.errno === 2) {
      return res.status(401).json({ errno: 2, msg: "로그인 실패" });
    }else{
      res.status(500).json({ errno: 3, msg: "서버 오류" });
    }
  }
});

module.exports = router;