import { Header, Logo, LogoText, RightHeader } from "../../styles/common/header.styles";
import { useNavigate } from "react-router-dom";

const DaengroplayHeader = ()=>{
  const navigate = useNavigate();
  return(
    <Header>
      <Logo>
        <LogoText className="logo-text">Daengro-Play</LogoText>
      </Logo>
      <RightHeader>
        <div onClick={()=>navigate('/')}>홈</div>
        <div onClick={()=>navigate('/review/my')}>내 리뷰</div>
        <div onClick={()=>navigate('/login')}>로그인</div>
        <div onClick={()=>navigate('/join')}>회원가입</div>
      </RightHeader>
    </Header>
  );
}

export default DaengroplayHeader;