import BreadCumb from "../Components/Common/BreadCumb";
import Cta2 from "../Components/Cta/Cta2";
import Services3 from "../Components/Services/Services3";
import WhyChoose4 from "../Components/WhyChoose/WhyChoose4";
import Comunicados from "../Components/Comunicados/Comunicados";

const ComunicadosPage = () => {
    
    return (
        <div>
              <BreadCumb
                bgimg="/assets/img/historiaBol3.jpg"
                Title="Comunicados"
            ></BreadCumb>  
            <Services3></Services3> 
            <WhyChoose4></WhyChoose4>     
            <Cta2></Cta2>
            <Comunicados></Comunicados>
        </div>
    );
};

export default ComunicadosPage;