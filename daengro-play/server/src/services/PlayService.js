const pool = require('../../db');

class PlayService{
  async getPlaysByTheater(theaterId){
    let sql = `
      SELECT 
        p.playId,
        p.title,
        p.startDate,
        p.endDate,
        p.posterUrl,
        b.siteId,
        b.name AS siteName,
        pb.bookingUrl
      FROM tbl_play p
      LEFT JOIN tbl_play_bookingsite pb ON p.playId = pb.playId
      LEFT JOIN tbl_bookingsite b ON pb.siteId = b.siteId
      WHERE p.theaterId = ?
      ORDER BY p.startDate ASC;
    `;
    const [rows] = await pool.query(sql, [theaterId]);
    
    const plays = {};

    rows.forEach(row => {
      const playId = row.playId;

      if(!plays[playId]){
        plays[playId] = {
          playId,
          title: row.title,
          startDate: row.startDate,
          endDate: row.endDate,
          posterUrl: row.posterUrl,
          bookingSites: []
        };
      }

      if(row.siteId){
        plays[playId].bookingSites.push({
          siteId: row.siteId,
          siteName: row.siteName,
          bookingUrl: row.bookingUrl
        })
      }
    })

    const playList = Object.values(plays);

    const now = new Date();
    const current = [];
    const upcoming = [];

    playList.forEach(play => {
      const start = new Date(play.startDate);
      const end = new Date(play.endDate);

      if(start <= now && now <= end){
        current.push(play);
      }else if(now < start){
        upcoming.push(play);
      }
    });

    return {
      theaterId,
      current,
      upcoming
    };
  }
}

module.exports = new PlayService();