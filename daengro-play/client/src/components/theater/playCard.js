import { BookingLinks, PlayCardContent, PlayInfo, PlayInfoWrap, PlayTitle, Poster } from "../../styles/theater/playCard.styles";
import { formatDate } from "../../utils/date";

const PlayCard = ({play}) => {
  if (!play) return null;
  return (
    <PlayCardContent>
      <Poster imgUrl={`/play-images/${play.posterUrl}`}/>
      <PlayInfoWrap>
        <PlayTitle>{play.title}</PlayTitle>
        <PlayInfo>{formatDate(play.startDate)} ~ {formatDate(play.endDate)}</PlayInfo>
        <BookingLinks>
          {play.bookingSites.map(site=>(
            <a
              key={site.siteId}
              href={site.bookingUrl}
            >
              {site.siteName}
            </a>
          ))}
        </BookingLinks>
      </PlayInfoWrap>
    </PlayCardContent>
  );
};

export default PlayCard;