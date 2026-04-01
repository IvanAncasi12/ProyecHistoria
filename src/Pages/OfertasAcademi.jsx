import BreadCumb from "../Components/Common/BreadCumb";
import Cta2 from "../Components/Cta/Cta2";
import Services3 from "../Components/Services/Services3";
import Testimonial2 from "../Components/Testimonial/Testimonial2";
import WhyChoose4 from "../Components/WhyChoose/WhyChoose4";
import OfertAcademica from "../Components/OfertAcademica/OfertAcademica";

const OfertasAcademi = () => {
    return (
        <div>
              <BreadCumb
                bgimg="/assets/img/historiaBol3.jpg"
                Title="Ofertas Académicas"
            ></BreadCumb>  
            <Services3></Services3> 
            <WhyChoose4></WhyChoose4>     
            <Cta2></Cta2>
            <OfertAcademica></OfertAcademica>
        </div>
    );
};

export default OfertasAcademi;