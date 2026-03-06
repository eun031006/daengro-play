import { AuthBody, AuthBox, AuthButton, AuthForm, AuthInput, AuthWrap, CancelIconDiv, ErrMsg, InputBoxWrap } from "../../styles/auth/auth.styles";
import { useState } from "react";
import { object, ref, string } from "yup";
import { replace, useFormik } from "formik";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import Modal from '@mui/material/Modal';
import Box from '@mui/material/Box';

const joinSchema = object({
  email: string("문자를 입력해주세요.")
    .email("이메일 양식을 벗어났습니다.")
    .max(30, "30글자 이하로 입력해주세요.")
    .required("필수 입력값입니다."),
  pw: string("문자를 입력해주세요.")
    .min(6, "6글자 이상으로 입력해주세요.")
    .max(30, "30글자 이하로 입력해주세요.")
    .required("필수 입력값입니다."),
  pwCheck: string("문자를 입력해주세요.")
    .oneOf([ref("pw"), null], "비밀번호가 일치하지 않습니다.")
    .min(6, "6글자 이상으로 입력해주세요.")
    .max(30, "30글자 이하로 입력해주세요.")
    .required("필수 입력값입니다.")
});

const JoinPage = ()=>{
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);  // 모달창

  const handleClose = () => {
    setOpen(false);
    navigate('/login', {replace:true});
  }

  const style = {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    width: 400,
    bgcolor: 'background.paper',
    boxShadow: 24,
    p: 4,
  };

  const formik = useFormik({
    initialValues: {
      email: '',
      pw: '',
      pwCheck: ''
    },
    onSubmit: async()=>{
      try{
        await axios.post('/api/auth/join', {
          email: formik.values.email,
          password: formik.values.pw
        });
        setOpen(true);

      }catch(err){
        if(err.response.data.errno === 1){
          alert('중복 아이디입니다.');
        }else{
          alert('서버 오류가 발생하였습니다.');
        }
      }
    },
    validationSchema: joinSchema
  });

  return(
      <AuthWrap>
        <AuthBox>
          <h1>회원가입</h1>
          <AuthBody>
            <AuthForm onSubmit={formik.handleSubmit}>
              <InputBoxWrap>
                {/* 이메일 입력 */}
                <div>
                  <AuthInput
                    onBlur={formik.handleBlur}
                    onChange={formik.handleChange}
                    name="email"
                    value={formik.values.email}
                    id="email"
                    type="text"
                    placeholder="이메일"
                  />
                  {formik.touched.email && formik.errors.email &&
                  <ErrMsg>{formik.errors.email}</ErrMsg>}
                </div>
                {/* 비밀번호 입력 */}
                <div>
                  <AuthInput
                    onBlur={formik.handleBlur}
                    onChange={formik.handleChange}
                    name="pw"
                    value={formik.values.pw}
                    id="pw"
                    type="password"
                    placeholder="비밀번호"
                  />
                  {formik.touched.pw && formik.errors.pw &&
                  <ErrMsg>{formik.errors.pw}</ErrMsg>}
                </div>
                {/* 비밀번호 확인 입력 */}
                <div>
                  <AuthInput
                    onBlur={formik.handleBlur}
                    onChange={formik.handleChange}
                    name="pwCheck"
                    value={formik.values.pwCheck}
                    id="pw-check"
                    type="password"
                    placeholder="비밀번호 확인"
                  />
                  {formik.touched.pwCheck && formik.errors.pwCheck &&
                  <ErrMsg>{formik.errors.pwCheck}</ErrMsg>}
                </div>
              </InputBoxWrap>
              <AuthButton>회원가입 하기</AuthButton>
            </AuthForm>
          </AuthBody>
        </AuthBox>
        <Modal
          open={open}
          onClose={handleClose}
          aria-labelledby="modal-modal-title"
          aria-describedby="modal-modal-description"
        >
          <Box sx={style}>
            <Typography id="modal-modal-title" variant="h6" component="h2">
              회원가입 성공
            </Typography>
            <Typography id="modal-modal-description" sx={{ mt: 2 }}>
              로그인 페이지로 이동합니다.
            </Typography>
            <Button style={{paddingTop: "20px"}} onClick={handleClose}>확인</Button>
          </Box>
        </Modal>
      </AuthWrap>
  )
}

export default JoinPage;