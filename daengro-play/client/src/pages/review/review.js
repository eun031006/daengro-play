import Layout from "../../components/common/layout";
import ReviewFormSection from "../../components/review/reviewFormSection";
import ReviewSearchSection from "../../components/review/reviewSearchSection";
import ReviewSection from "../../components/review/reviewSection";
import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";

const ReviewPage = ()=>{
  const {theaterId} = useParams();
  const [reviewList, setReviewList] = useState([]);
  const [keyword, setKeyword] = useState('');
  const [totalPage, setTotalPage] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  let cntPerPage = 10;

  const getReviews = async()=>{
    try{
      let res = await axios.get(
        `/api/review/${theaterId}`, {params: {currentPage, cntPerPage, keyword}}
      );
      setReviewList(res.data.reviewList);
      setTotalPage(res.data.totalPage);
    }catch(err){
      console.error("리뷰 조회 실패", err);
      alert('리뷰 조회 중 오류 발생');
    }
  };

  useEffect(()=>{
    getReviews();
  }, [theaterId, currentPage, keyword]);

  return(
    <Layout>
      {/* 리뷰 검색 */}
      <ReviewSearchSection
        keyword={keyword}
        setKeyword={setKeyword}
        setCurrentPage={setCurrentPage}
      />
      {/* 리뷰 조회 */}
      <ReviewSection
        reviewList={reviewList}
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        totalPage={totalPage}
      />
      {/* 리뷰 작성 */}
      <ReviewFormSection
        theaterId={theaterId}
        onSuccess={getReviews}
      />
    </Layout>
  );
}

export default ReviewPage;