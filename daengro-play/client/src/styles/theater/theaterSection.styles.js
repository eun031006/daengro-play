import styled from "@emotion/styled";

export const TheaterListHeader = styled.div`
    display: flex;
    justify-content: center;
    border-bottom: 1px solid silver;
    padding: 20px 0;
`;

export const TheaterListInput = styled.input`
    width: 60%;
    height: 40px;
    padding: 5px 10px;
    border-radius: 8px;
    border: 1px solid gray;
`;

export const TheaterListBody = styled.div`
    padding: 50px 0;
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 20px;
`;

export const TheaterListFooter = styled.div`
    display: flex;
    justify-content: center;
    ${(props)=>props.location === 'left' && 'justify-content:flex-start'}
    ${(props)=>props.location === 'right' && 'justify-content:flex-end'}
`;