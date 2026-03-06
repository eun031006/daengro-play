const express = require('express');
const router = express.Router();

router.get('/', (req, res)=>{
  res.json('testController 테스트');
});

module.exports = router;