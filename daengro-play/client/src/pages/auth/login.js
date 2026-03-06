import { object, string } from "yup";
import { useFormik } from "formik";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { useContext } from "react";
import { UserContext } from "../../provider/userProvider";
import { AuthBody, AuthBox, AuthButton, AuthForm, AuthInput, AuthWrap, ErrMsg, InputBoxWrap } from "../../styles/auth/auth.styles";

const loginSchema = object({
  email: string("문자를 입력해주세요.")
    .email("이메일 양식을 벗어났습니다.")
    .max(30, "30글자 이하로 입력해주세요.")
    .required("필수 입력값입니다."),
  pw: string("문자를 입력해주세요.")
    .min(6, "6글자 이상으로 입력해주세요.")
    .max(30, "30글자 이하로 입력해주세요.")
    .required("필수 입력값입니다.")
});

const LoginPage = ()=>{
  const navigate = useNavigate();
  let {setUser} = useContext(UserContext);

  const formik = useFormik({
    initialValues: {
      email: '',
      pw: ''
    },
    onSubmit: async()=>{
      try{
        let res = await axios.post('/api/auth/login', {
          email: formik.values.email,
          password: formik.values.pw
        });
        
        // express가 준 토큰 -> res.data.accessToken
        // localStorage에 토큰 저장
        console.log(res.data);
        
        localStorage.setItem('accessToken', res.data.accessToken);
        setUser(res.data.user);
        navigate('/', {replace:true});

      }catch(err){
        if(err.response.data.errno == 2){
          alert('아이디 혹은 비밀번호를 확인해주세요.');
        }else{
          alert('서버 오류가 발생하였습니다.');
        }
      }
    },
    validationSchema: loginSchema
  });

  const onJoinClick = ()=>{
    navigate('/join');
  }

  return(
    <AuthWrap>
      <AuthBox>
        <h1>로그인</h1>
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
            </InputBoxWrap>
            <AuthButton>로그인 하기</AuthButton>
          </AuthForm>
          <AuthButton onClick={onJoinClick} style={{backgroundColor:'black', border:'1px solid gray'}}>회원가입 하기</AuthButton>
        </AuthBody>
      </AuthBox>
    </AuthWrap>
  )
}

export default LoginPage;