import styled from "@emotion/styled";

export const Header = styled.header`
  height: 100px;
  position: sticky;
  top: 0;

  display: flex;
  align-items: center;

  padding: 0 20px;
  background-color: white;
  z-index: 2;

  position: relative;
`;

export const Logo = styled.div`
  position: absolute;
  left: 50%;
  transform: translateX(-50%);

  display: flex;
  align-items: center;
  justify-content: center;
`;

export const LogoText = styled.p`
  font-size: 1.7rem;
  font-weight: bold;
  color: #991414;
`;

export const RightHeader = styled.div`
  margin-left: auto;
  display: flex;
  gap: 12px;
  &>div{
    cursor: pointer;
  }
`;