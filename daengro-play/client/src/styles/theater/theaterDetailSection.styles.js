import styled from "@emotion/styled";

export const TheaterHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 100px;
  margin-top: 30px;
`;

export const TheaterInfoWrap = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
`;

export const TheaterName = styled.h1`
  font-size: 28px;
  font-weight: bold;
  margin-bottom: 15px;
`;

export const TheaterInfo = styled.p`
  font-size: 15px;
  color: gray;
`;

export const Button = styled.button`
  padding: 10px 20px;
  border-radius: 20px;
  border: none;
  cursor: pointer;

  background-color: #991414;
  color: white;
  font-weight: bold;

  &:hover {
    background-color: #7d1010;
  }
`;