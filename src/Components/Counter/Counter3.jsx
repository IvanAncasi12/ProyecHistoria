import { useEffect, useState } from "react";
import loadBackgroudImages from "../Common/loadBackgroudImages";
import VideoModal from "../VideoModal/VideoModal";

const Counter3 = () => {

        useEffect(() => {
            loadBackgroudImages();
        }, []);
    
           const [iframeSrc, setIframeSrc] = useState('about:blank');
          const [toggle, setToggle] = useState(false);
        
          const handelClick = () => {
            setIframeSrc("https://www.youtube.com/watch?v=AFiUwUwxUUQ&list=RDAFiUwUwxUUQ&start_radio=1&rv=B6-WfUYDnUg");
            setToggle(!toggle);
          };
          const handelClose = () => {
            setIframeSrc('about:blank');
            setToggle(!toggle);
          }; 

    return (
        <section className="cta-counter-section-3 fix section-bg section-padding bg-cover" data-background="/assets/img/cta-counter-bg.jpg">
        <div className="container">
            {/* <div className="cta-counter-wrapper-2">
                <div className="section-title-area">
                    <div className="section-title">
                        <div className="sub-title bg-color-3 wow fadeInUp">
                            <span>CARRERA DE HISTORIA</span>
                        </div>
                        <h2 className="text-white wow fadeInUp" data-wow-delay=".3s">
                           la carrera de Historia al servicio de la Comunidad Universitaria
                        </h2>
                    </div>
                    <div className="counter-box-area">
                        <div className="counter-text wow fadeInUp" data-wow-delay=".3s">
                            <h2>
                                <span className="count">+3000</span>
                            </h2>
                            <p>Estudiantes</p>
                        </div>
                        <div className="counter-text wow fadeInUp" data-wow-delay=".5s">
                            <h2>
                                <span className="count">+20</span>
                            </h2>
                            <p>Docentes</p>
                        </div>
                        <div className="counter-text wow fadeInUp" data-wow-delay=".7s">
                            <h2>
                                <span className="count">5</span>
                            </h2>
                            <p>Años</p>
                        </div>
                    </div>
                </div>
                <div className="cta-video-image wow img-custom-anim-left" data-wow-duration="1.5s" data-wow-delay="0.3s">
                    <img src="/assets/img/cta-video.jpg" alt="img" />
                    <a onClick={handelClick}  className="video-icon video-popup">
                        <i className="bi bi-play-fill"></i>
                    </a>
                </div>
            </div> */}
        </div>
        <VideoModal
            isTrue={toggle}
            iframeSrc={iframeSrc}
            handelClose={handelClose}        
        ></VideoModal>         
    </section>
    );
};

export default Counter3;