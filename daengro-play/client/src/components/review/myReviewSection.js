import { useEffect, useState } from "react";
import axios from "axios";
import { TheaterListFooter } from "../../styles/theater/theaterSection.styles";
import { Pagination } from "@mui/material";
import MyReviewCard from "./myReviewCard";
import { SearchInput, SearchSection } from "../../styles/review/reviewSearchSection.styles";

const MyReviewSection = () => {
  const [reviewList, setReviewList] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPage, setTotalPage] = useState(0);
  const [keyword, setKeyword] = useState("");
  const cntPerPage = 10;

  const getMyReviews = async(currentPage = 1) => {

    try{
      const res = await axios.get("/api/review/my", {
        params: {currentPage, cntPerPage, keyword},
        headers: {
          Authorization: `Bearer ${localStorage.getItem("accessToken")}`,
        },
      });

      setReviewList(res.data.reviewList);
      setTotalPage(res.data.totalPage);

    }catch(err){
      console.error("마이 리뷰 조회 실패", err);
      alert('마이 리뷰 조회 중 오류 발생');
    }
  };

  useEffect(() => {
    getMyReviews(currentPage);
  }, [currentPage, keyword]);

  const onInputChange = (e)=>{
    setKeyword(e.target.value);
    setCurrentPage(1)
  }

  const handleChange = (e, v)=>{
    setCurrentPage(v);
  }

  return (
    <section>
      <SearchSection>
        <h2>내가 작성한 리뷰</h2>
        <SearchInput type="text" placeholder="극장 입력" value={keyword} onChange={onInputChange}/>
      </SearchSection>

      <div>
        {reviewList.length === 0 ? (
          <p style={{ textAlign: "center", margin: "50px" }}>
            등록된 시야 후기가 없습니다.
          </p>
        ) : (
          reviewList.map((review) => (
            <MyReviewCard
              key={review.reviewId}
              review={review}
              refresh={() => getMyReviews(currentPage)}
            />
          ))
        )}
      </div>

      <TheaterListFooter style={{marginTop:"30px"}}>
        {totalPage > 0
        && <Pagination page={currentPage} count={totalPage} onChange={handleChange}/>}
      </TheaterListFooter>
    </section>
  );
};

export default MyReviewSection;
