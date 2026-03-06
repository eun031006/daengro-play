const pool = require('../../db');
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const UserService = require("./UserService");

class AuthService{
  async join(email, password){
    const exist = await UserService.getUser(email);

    // 중복 이메일 오류
    if(exist) {
      const err = new Error("중복 이메일 존재");
      err.errno = 1;
      throw err;
    }

    const hashedPw = bcrypt.hashSync(password, 10);
    await pool.query(`
      INSERT INTO tbl_user(email, password)
      VALUES (?, ?)
    `, [email, hashedPw]);
  }

  async login(email, password){
    const exist = await UserService.getUser(email);

    // 존재하지 않는 이메일 오류
    if(!exist){
      const err = new Error("로그인 실패");
      err.errno = 2;
      throw err;
    }

    // 틀린 비밀번호 오류
    if(!bcrypt.compareSync(password, exist.password)){
      const err = new Error("로그인 실패");
      err.errno = 2;
      throw err;
    }

    // 로그인 성공 -> 인증 토큰 발급
    const token = jwt.sign(
      {
        userId: exist.userId,
        email: exist.email
      },
      process.env.JWT_SECRET || 'secret',
      {expiresIn: '3h'}
    );
    return {accessToken: token, user: exist}
  }
}

module.exports = new AuthService();