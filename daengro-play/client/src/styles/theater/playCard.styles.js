import styled from "@emotion/styled";

export const PlayCardContent = styled.div`
    box-shadow: 3px 4px 12px rgba(0, 0, 0, 0.08);
    border-radius: 6px;
    overflow: hidden;
    width: 250px;
`;

export const Poster = styled.div`
    background-image: url(${(props)=>props.imgUrl});
    height: 320px;
    background-repeat: no-repeat;
    background-position: center;
    background-size: cover;
    position: relative;
`;

export const PlayInfoWrap = styled.div`
    padding: 15px 20px;
`;

export const PlayTitle = styled.h2`
    font-size: 18px;
    color: black;
    margin: 5px 0;
`;

export const PlayInfo = styled.p`
    font-size: 15px;
    color: gray;
    margin: 5px 0;
`;

export const BookingLinks = styled.div`
  display: flex;
  gap: 8px;
  flex-wrap: wrap;

  a {
    font-size: 15px;
    color: #991414;
    text-decoration: underline;
  }
`;