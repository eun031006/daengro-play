import { useNavigate } from "react-router-dom";
import { Button, TheaterHeader, TheaterInfo, TheaterInfoWrap, TheaterName } from "../../styles/theater/theaterDetailSection.styles";

const TheaterDetailSection = ({theater})=>{
  const navigate = useNavigate();

  if(!theater) return null;

  const onReviwClick = ()=>{
    navigate(`/review/${theater.theaterId}`);
  };

  return(
    <TheaterHeader>
      <TheaterInfoWrap>
        <TheaterName>{theater.name}</TheaterName>
        <TheaterInfo>{theater.address}</TheaterInfo>
      </TheaterInfoWrap>
      <Button onClick={onReviwClick}>시야 확인하기</Button>
    </TheaterHeader>
  );
};

export default TheaterDetailSection;