// /api/theater로 시작
const express = require('express');
const TheaterService = require('../services/TheaterService');
const PlayService = require('../services/PlayService');
const router = express.Router();

// 전체 극장 조회
router.get('/', async(req, res)=>{
  try{
    const {
      currentPage = 1,
      cnt = 6,
      keyword = ''
    } = req.query;

    const result = await TheaterService.getAllTheaters({
      currentPage: Number(currentPage),
      cnt: Number(cnt),
      keyword
    });
    
    res.json(result);
    
  }catch(err){
    console.log(err);
    res.status(500).json({error: err.message});
  }
});

// 상세 극장 조회
router.get('/:theaterId', async(req, res)=>{
  try{
    const {theaterId} = req.params;

    // 극장 정보
    const theaterDetail = await TheaterService.getTheaterDetail(theaterId);
    // 공연 정보
    const plays = await PlayService.getPlaysByTheater(theaterId);

    res.json({
      theater: theaterDetail,
      currentPlays: plays.current,
      upcomingPlays: plays.upcoming
    })
  }catch(err){
    console.log(err);
    res.status(500).json({error: err.message});
  }
});

module.exports = router;