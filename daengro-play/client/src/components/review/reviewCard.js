import { Content, ReviewCardWrap, ReviewCardHeader, SeatInfo, Writer } from "../../styles/review/reviewCard.styles";
import Rating from '@mui/material/Rating';

const ReviewCard = ({review}) => {

  const maskEmail = (email) => {
    const [id, domain] = email.split("@");
    return `${id.slice(0, 2)}***@${domain}`;
  }

  return (
    <ReviewCardWrap>
      <ReviewCardHeader>
        <Rating name="read-only" value={review.rating} readOnly/>
        <Writer>{maskEmail(review.writerEmail)}</Writer>
      </ReviewCardHeader>
      <SeatInfo>{review.seatNumber}</SeatInfo>
      <Content>{review.content}</Content>
    </ReviewCardWrap>
  );
};

export default ReviewCard;