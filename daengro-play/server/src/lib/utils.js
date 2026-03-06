const jwt = require("jsonwebtoken");

module.exports = {
  loginRequired : (req, res, next)=>{
    // console.log('AUTH HEADER:', req.headers.authorization);
    // console.log('JWT_SECRET:', process.env.JWT_SECRET);

    if (!req.headers.authorization) {
      return res.status(401).json({errno: 0, msg: '로그인 필요'});
    }

    const token = req.headers.authorization.replace('Bearer ', '');
    try{
      let loginUser = jwt.verify(token, process.env.JWT_SECRET || 'secret');

      req.user = loginUser;
      next();
    }catch(err){
      console.log('jwt verify 오류:', err);
      if(err.name === 'JsonWebTokenError'){
        res.status(401).json({errno:1, msg:'토큰 이상'});
        return;
      }
      if(err.name === 'TokenExpiredError'){
        res.status(401).json({errno:2, msg:'토큰 만료'});
        return;
      }
      res.status(500).json({errno:3, msg:'기타 토큰 오류'})
    }
  }
}