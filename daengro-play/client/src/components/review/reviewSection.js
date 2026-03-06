import { TheaterListFooter } from "../../styles/theater/theaterSection.styles";
import ReviewCard from "./reviewCard";
import { Pagination } from "@mui/material";

const ReviewSection = ({reviewList, currentPage, setCurrentPage, totalPage}) => {
  
  const handleChange = (e, v)=>{
    setCurrentPage(v);
  }

  if(reviewList.length == 0){
    return <p style={{textAlign: "center", margin: "50px"}}>등록된 시야 후기가 없습니다.</p>
  }

  return (
    <section>
      {reviewList.map(review=>(
        <ReviewCard key={review.reviewId} review={review}/>
      ))}
      <TheaterListFooter style={{marginTop:"30px"}}>
        {totalPage > 0
        && <Pagination page={currentPage} count={totalPage} onChange={handleChange}/>}
      </TheaterListFooter>
    </section>
  );
};

export default ReviewSection;