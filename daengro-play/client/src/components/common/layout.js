import { Main, MainWrapper, Wrapper } from "../../styles/common/layout.styles";
import DaengroplayFooter from "./footer";
import DaengroplayHeader from "./header";

const Layout = (props)=>{
  return(
    <Wrapper>
      <MainWrapper>
        <DaengroplayHeader/>
        <Main>
          {props.children}
        </Main>
        <DaengroplayFooter/>
      </MainWrapper>
    </Wrapper>
  );
}

export default Layout;