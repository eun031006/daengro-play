import styled from "@emotion/styled";

export const AuthWrap = styled.div`
  min-height: 100vh;
  /* 내용물이 브라우저 전체보다 작으면, 최소 100vh(브라우저 꽉 채우게) /*
  /* 내용물이 브라우저 전체보다 커지면(스크롤 발생), 내용물의 높이만큼 높이 설정됨 */
  display: flex;
  justify-content: center;
  align-items: center;
  position: relative;
`;
export const AuthBox = styled.div`
  width: 500px;
  border: 1px solid #d3d0d0ff;
  border-radius: 12px;
  padding: 70px 50px;
  display: flex;
  flex-direction: column;
  row-gap: 30px;
  & > h1{
    text-align: center;
  }
`;
export const AuthForm = styled.form`
  display: flex;
  flex-direction: column;
  row-gap: 60px;
`;
export const AuthInput = styled.input`
  background: none;
  padding: 10px;
  border-radius: 10px;
  border: 1px solid #bebbbbff;
  outline: none;
  width: 100%;
`;
export const AuthButton = styled.button`
  padding: 10px 5px;
  border-radius: 10px;
  cursor: pointer;
  border: none;
  color: white;
  background-color: var(--ui-color-primary);
`;
export const ErrMsg = styled.p`
  color: red;
  font-size: 0.75rem;
  padding-left: 10px;
`;
export const InputBoxWrap = styled.div`
  display: flex;
  flex-direction: column;
  row-gap: 20px;
`;
export const AuthBody = styled.div`
  display: flex;
  flex-direction: column;
  row-gap: 20px;
`;