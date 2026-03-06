const pool = require('../../db');

class ReviewService{
  async getReviewsByTheater({theaterId, currentPage, cnt, keyword}){
    const offset = (currentPage - 1) * cnt;

    // 1. 전체 리뷰 개수
    const [count] = await pool.query(`
      SELECT COUNT(*) AS total
      FROM tbl_review r
      WHERE r.theaterId = ?
        AND r.seatNumber LIKE ?
    `, [theaterId, `%${keyword}%`]);

    const totalCount = count[0].total;
    const totalPage = Math.ceil(totalCount/cnt);

    // 2. 리뷰 목록
    const [reviewList] = await pool.query(`
      SELECT 
        r.reviewId,
        r.seatNumber,
        r.rating,
        r.content,
        r.updatedDate,
        u.email AS writerEmail
      FROM tbl_review r
      JOIN tbl_user u ON r.userId = u.userId
      WHERE r.theaterId = ?
        AND r.seatNumber LIKE ?
      ORDER BY r.updatedDate DESC
      LIMIT ? OFFSET ?
    `, [theaterId, `%${keyword}%`, cnt, offset]);

    return {
      reviewList,
      totalPage
    };
  }

  async getReviewsByUser({userId, currentPage, cnt, keyword}){
    const offset = (currentPage - 1) * cnt;

    // 1. 전체 리뷰 개수
    const [count] = await pool.query(`
      SELECT COUNT(*) AS total
      FROM tbl_review r
      JOIN tbl_theater t ON r.theaterId = t.theaterId
      WHERE r.userId = ?
        AND t.name LIKE ?
    `, [userId, `%${keyword}%`]);

    const totalCount = count[0].total;
    const totalPage = Math.ceil(totalCount/cnt);

    // 2. 리뷰 목록
    const [reviewList] = await pool.query(`
      SELECT 
        r.reviewId,
        r.seatNumber,
        r.rating,
        r.content,
        r.updatedDate,
        t.name AS theaterName
      FROM tbl_review r
      JOIN tbl_theater t ON r.theaterId = t.theaterId
      WHERE r.userId = ?
        AND t.name LIKE ?
      ORDER BY r.updatedDate DESC
      LIMIT ? OFFSET ?
    `, [userId, `%${keyword}%`, cnt, offset]);

    return {
      reviewList,
      totalPage
    };
  }

  async create({userId, theaterId, seatNumber, rating, content}){
    const [result] = await pool.query(`
      INSERT INTO tbl_review(userId, theaterId, seatNumber, rating, content)
      VALUES (?, ?, ?, ?, ?)
    `, [userId, theaterId, seatNumber, rating, content]);

    return result.insertId;
  }

  async update({userId, reviewId, rating, seatNumber, content}){
    await pool.query(`
      UPDATE tbl_review
      SET rating = ?, seatNumber = ?, content = ?
      WHERE reviewId = ? AND userId = ?  
    `, [rating, seatNumber, content, reviewId, userId]);
  }

  async delete({reviewId, userId}){
    await pool.query(`
      DELETE FROM tbl_review WHERE reviewId = ? AND userId = ?  
    `, [reviewId, userId]);
  }
}

module.exports = new ReviewService();