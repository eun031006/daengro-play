import { useNavigate } from "react-router-dom";
import { CardContent, CardDetail, CardImg, CardTitle, CardWrap } from "../../styles/theater/theaterCard.styles";

const TheaterCard = (props)=>{
  const navigate = useNavigate();
  
  const onCardClick = ()=>{
    navigate(`/theater/${props.theater.theaterId}`);
  }

  const posterUrl = props.theater.currentPlay?.posterUrl;

  return(
    <CardWrap onClick={onCardClick}>
      <CardImg imgUrl={
        posterUrl
        ? `/play-images/${posterUrl}`
        : '/play-images/theater-default.jpg'
      }>
      </CardImg>
      <CardContent>
        <CardTitle>{props.theater.theaterName}</CardTitle>
        <CardDetail>{props.theater.currentPlay?.title}</CardDetail>
      </CardContent>
    </CardWrap>
  );
}

export default TheaterCard;