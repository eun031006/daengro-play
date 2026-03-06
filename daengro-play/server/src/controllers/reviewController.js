// /api/review로 시작
const express = require('express');
const ReviewService = require('../services/ReviewService');
const utils = require('../lib/utils');
const router = express.Router();

// 사용자별 리뷰 조회(마이페이지)
router.get('/my', utils.loginRequired, async(req, res)=>{
  try{
    const userId = req.user.userId;
    const {
      currentPage = 1,
      cntPerPage = 10,
      keyword = ""
    } = req.query;

    const result = await ReviewService.getReviewsByUser({
      userId,
      currentPage: Number(currentPage),
      cnt: Number(cntPerPage),
      keyword
    });
    res.json(result);
  }catch(err){
    console.error(err);
    res.status(500).json({error: err.message});
  }
});

// 극장별 리뷰 조회
router.get('/:theaterId', async(req, res)=>{
  try{
    const {theaterId} = req.params;
    const {
      currentPage = 1,
      cnt = 10,
      keyword = ''
    } = req.query;

    const result = await ReviewService.getReviewsByTheater({
      theaterId,
      currentPage: Number(currentPage),
      cnt: Number(cnt),
      keyword
    });
    res.json(result);
  }catch(err){
    res.status(500).json({error: err.message});
  }
});

// 리뷰 작성
router.post('/', utils.loginRequired, async(req, res)=>{
  try{
    const userId = req.user.userId;
    const {theaterId, seatNumber, rating, content} = req.body;

    const result = await ReviewService.create({userId, theaterId, seatNumber, rating, content});
    res.json(result);
  }catch(err){
    res.status(500).json({error: err.message});
  }
});

// 리뷰 수정
router.put('/:reviewId', utils.loginRequired, async(req, res)=>{
  try{
    const userId = req.user.userId;
    const {reviewId} = req.params;
    const {rating, seatNumber, content} = req.body;

    await ReviewService.update({userId, reviewId, rating, seatNumber, content});
    res.json('리뷰 수정 성공');
  }catch(err){
    console.error(err);
    res.status(500).json({error: err.message});
  }
});

// 리뷰 삭제
router.delete('/:reviewId', utils.loginRequired, async(req, res)=>{
  try {
    const userId = req.user.userId;
    const {reviewId} = req.params;

    await ReviewService.delete({reviewId, userId});
    res.json('리뷰 삭제 성공');
  } catch (err) {
    console.error(err);
    res.status(500).json({error: err.message});
  }
});

module.exports = router;