import { useState, useContext } from "react";
import { ButtonRow, FormSection, OpenButton, ReviewForm, ReviewInput, ReviewText } from "../../styles/review/reviewFormSection.styles";
import Rating from '@mui/material/Rating';
import { UserContext } from "../../provider/userProvider";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const ReviewFormSection = ({theaterId, onSuccess}) => {
  // const isLogin = true;
  const [isOpen, setIsOpen] = useState(false);
  const [seatNumber, setSeatNumber] = useState("");
  const [rating, setRating] = useState(0);
  const [content, setContent] = useState("");
  const {user} = useContext(UserContext);

  const navigate = useNavigate();

  if (!user) {
    return (
      <section>
        <p>리뷰를 작성하려면 로그인해주세요.</p>
        <button onClick={() => navigate("/login")}>
          로그인하러 가기
        </button>
      </section>
    );
  }

  const handleSubmit = async (e) => {
    e.preventDefault();  // 새로고침 막음

    if (!seatNumber.trim()) {
      alert("좌석 번호를 입력해주세요.");
      return;
    }
    if (rating === 0) {
      alert("별점을 선택해주세요.");
      return;
    }
    if (!content.trim()) {
      alert("시야 후기를 입력해주세요.");
      return;
    }

    try {
      await axios.post(
        "/api/review",
        {
          theaterId,
          seatNumber,
          rating,
          content,
        },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("accessToken")}`,
          },
        }
      );

      onSuccess();

      setSeatNumber("");
      setRating(0);
      setContent("");
      setIsOpen(false);

    } catch (err) {
      console.log(err);
      alert("리뷰 작성 중 오류 발생");
    }
  };

  return (
    <FormSection>
      {!isOpen
        ?
        (<OpenButton onClick={()=>{setIsOpen(true)}}>
          시야 후기 작성하기
        </OpenButton>)
        :
        (<ReviewForm onSubmit={handleSubmit}>
          <ReviewInput
            placeholder="좌석 번호 (예: 1층 1열 1번)"
            value={seatNumber}
            onChange={(e) => setSeatNumber(e.target.value)}
          />
          <Rating
            name="simple-controlled"
            value={rating}
            onChange={(e, newValue) => setRating(newValue)}
          />
          <ReviewText
            placeholder="시야 후기"
            value={content}
            onChange={(e) => setContent(e.target.value)}
          />
          <ButtonRow>
            <button type="submit">등록</button>
            <button type="button" onClick={() => setIsOpen(false)}>
              취소
            </button>            
          </ButtonRow>
        </ReviewForm>)
      }
    </FormSection>
  );
};

export default ReviewFormSection;
