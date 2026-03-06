import styled from "@emotion/styled";

export const CardWrap = styled.div`
    box-shadow: 3px 4px 12px rgba(0, 0, 0, 0.1);
    border-radius: 6px;
    overflow: hidden;
    width: 60%;
    display: flex;
    cursor: pointer;
`;

export const CardImg = styled.div`
    background-image: url(${(props)=>props.imgUrl});
    width: 100px;
    height: 100px;
    background-repeat: no-repeat;
    background-position: center;
    background-size: cover;
    flex-shrink: 0;
`;

export const CardContent = styled.div`
    padding: 15px 35px;
`;

export const CardTitle = styled.h2`
    font-size: 18px;
    color: black;
    margin: 5px 0;
`;

export const CardDetail = styled.p`
    font-size: 16px;
    color: gray;
    margin: 5px 0;
`;