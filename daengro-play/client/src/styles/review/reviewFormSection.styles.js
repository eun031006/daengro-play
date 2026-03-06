import styled from "@emotion/styled";

export const FormSection = styled.section`
  margin: 20px 80px;
`;

export const OpenButton = styled.button`
  width: 100%;
  padding: 14px;
  border-radius: 10px;
  border: none;
  background-color: var(--ui-color-primary);
  color: white;
  font-size: 14px;
  cursor: pointer;
`;

export const ReviewForm = styled.form`
  padding: 25px;
  border-radius: 12px;
  border: 1px solid #eee;
`;

export const ReviewInput = styled.input`
  width: 100%;
  padding: 10px;
  margin-bottom: 10px;
  border: 1px solid #beb8b8ff;
`;

export const ReviewText = styled.textarea`
  width: 100%;
  height: 100px;
  padding: 10px;
  border: 1px solid #beb8b8ff;
  resize: none;
  margin-bottom: 10px;
`;

export const ButtonRow = styled.div`
  display: flex;
  gap: 15px;
  &>button{
    cursor: pointer;
  }
`;