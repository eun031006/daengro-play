import Rating from '@mui/material/Rating';
import { Content, ReviewCardHeader, ReviewCardWrap, SeatInfo } from '../../styles/review/reviewCard.styles';
import { ButtonRow } from '../../styles/review/reviewFormSection.styles';
import axios from "axios";
import { useState } from 'react';

const MyReviewCard = ({review, refresh}) => {
  const [isEdit, setIsEdit] = useState(false);
  const [seatNumber, setSeatNumber] = useState(review.seatNumber);
  const [content, setContent] = useState(review.content);
  const [rating, setRating] = useState(review.rating);

  const onDeleteClick = async()=>{
    if(!window.confirm('정말 삭제하시겠습니까?')) return;
    try{
      await axios.delete(`/api/review/${review.reviewId}`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("accessToken")}`,
        },
      });
      refresh();
    }catch(err){
      console.log(err);
      alert('리뷰 삭제 중 오류 발생');
    }
  }

  const onUpdateClick = ()=>{
    setIsEdit(true);
  }

  const onSaveClick = async () => {
    try {
      await axios.put(
        `/api/review/${review.reviewId}`,
        {rating, seatNumber, content},
        {headers: {Authorization: `Bearer ${localStorage.getItem("accessToken")}`,},}
      );
      setIsEdit(false);
      refresh();
    } catch (err) {
      console.error(err);
      alert('리뷰 수정 중 오류 발생');
    }
  };

  const onCancelClick = () => {
    setSeatNumber(review.seatNumber);
    setContent(review.content);
    setIsEdit(false);
  };

  return (
    <ReviewCardWrap>
      <ReviewCardHeader>
        {isEdit ? (
          <Rating
            value={rating}
            onChange={(e, newValue) => setRating(newValue)}
          />
        ) : (
          <Rating value={review.rating} readOnly />
        )}
        <ButtonRow>
          {isEdit ? (
            <>
              <button onClick={onSaveClick}>저장</button>
              <button onClick={onCancelClick}>취소</button>
            </>
          ) : (
            <>
              <button onClick={onUpdateClick}>수정</button>
              <button onClick={onDeleteClick}>삭제</button>
            </>
          )}           
        </ButtonRow>
      </ReviewCardHeader>
      <SeatInfo>{review.theaterName}</SeatInfo>
      {isEdit ? (
        <>
          <input
            value={seatNumber}
            onChange={(e) => setSeatNumber(e.target.value)}
            style={{width: '100%', marginBottom: '8px'}}
          />
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            rows={4}
            style={{width: '100%'}}
          />
        </>
      ) : (
        <>
          <SeatInfo>{review.seatNumber}</SeatInfo>
          <Content>{review.content}</Content>
        </>
      )}
    </ReviewCardWrap>
  );
};

export default MyReviewCard;