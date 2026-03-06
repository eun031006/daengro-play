import { PlayCardWrap, PlayWrap } from "../../styles/theater/theaterPlaySection.styles";
import PlayCard from "./playCard";

const TheaterPlaySection = ({currentPlays, upcomingPlays})=>{
  return(
    <PlayWrap>
      <PlayCardWrap>
        <h2>현재 상연작</h2>
        {currentPlays.length > 0
        ? currentPlays.map(play=>(
          <PlayCard key={play.playId} play={play}/>
        ))
        : <p style={{color: "gray", padding: "20px 0"}}>현재 상연 중인 공연이 없습니다.</p>}
      </PlayCardWrap>
      <PlayCardWrap>
        <h2>예정 상연작</h2>
        {upcomingPlays.length > 0
        ? upcomingPlays.map(play=>(
          <PlayCard key={play.playId} play={play}/>
        ))
        : <p style={{color: "gray", padding: "20px 0"}}>예정된 공연이 없습니다.</p>}
      </PlayCardWrap>
    </PlayWrap>
  );
};

export default TheaterPlaySection;