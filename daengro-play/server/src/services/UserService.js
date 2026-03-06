const pool = require('../../db');

class UserService{
  async getUser(email){
    const [rows] = await pool.query(`
      SELECT * FROM tbl_user WHERE email = ?  
    `, [email]);
    return rows[0] || null;
  }
}

module.exports = new UserService();