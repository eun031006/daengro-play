const pool = require('../../db');

class TheaterService{
  async getAllTheaters({currentPage, cnt, keyword}){
    const offset = (currentPage - 1) * cnt;

    // 1. 전체 극장 개수
    const [count] = await pool.query(`
      SELECT COUNT(*) AS total
      FROM tbl_theater
      WHERE name LIKE ?
    `, [`%${keyword}%`]);

    const totalCount = count[0].total;
    const totalPage = Math.ceil(totalCount/cnt);

    // 2. 현재 상연작 포함된 극장 목록
    const [rows] = await pool.query(`
      SELECT
        t.theaterId,
        t.name AS theaterName,
        p.playId,
        p.title AS playTitle,
        p.posterUrl
      FROM tbl_theater t
      LEFT JOIN tbl_play p
        ON p.theaterId = t.theaterId
        AND p.startDate <= NOW()
        AND p.endDate >= NOW()
      WHERE t.name LIKE ?
      ORDER BY t.name ASC
      LIMIT ? OFFSET ?;
    `, [`%${keyword}%`, cnt, offset]);

    const theaters = {};
    rows.forEach(row => {
      if (!theaters[row.theaterId]) {
        theaters[row.theaterId] = {
          theaterId: row.theaterId,
          theaterName: row.theaterName,
          currentPlay: row.playId
            ? { title: row.playTitle, posterUrl: row.posterUrl }
            : null
        };
      }
    });

    // 객체 -> 배열
    return {
      theaterList: Object.values(theaters),
      totalPage: totalPage
    };
  }

  async getTheaterDetail(theaterId){
    const [rows] = await pool.query(`
      SELECT * FROM tbl_theater WHERE theaterId = ?;
    `, [theaterId]);
    return rows[0];
  }
}

module.exports = new TheaterService();