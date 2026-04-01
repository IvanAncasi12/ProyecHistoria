import { useEffect, useState } from "react";
import loadBackgroudImages from "../Common/loadBackgroudImages";
import VideoModal from "../VideoModal/VideoModal";
import api from "../../plugins/axios";

const HeroBanner1 = () => {

    useEffect(() => {
        loadBackgroudImages();
    }, []);

    const [serviceData, setServiceData] = useState({
        bg: null,
        title: null,
        content: null,
        content2: null,
        logo: null
    });
    const [colores, setColores] = useState({
        primario: '#062da2',
        secundario: '#9e5c00',
        terciario: '#23393e'
    });
    useEffect(() => {
        const fetchData = async () => {
            try {
                const id = api.institucionId;
                const principalRes = await api.get(`/institucionesPrincipal/${id}`);
                const principal = principalRes.data?.Descripcion;
                const contenidoRes = await api.get(`/institucion/${id}/contenido`);
                const portada = contenidoRes.data?.portada?.[0];
                setServiceData({
                    bg: portada?.portada_imagen ? api.getImageUrl(portada.portada_imagen) : null,
                    title: principal?.institucion_nombre?.toUpperCase() || null,
                    logo: principal?.institucion_logo ? api.getImageUrl(principal.institucion_logo) : null
                });
                if (principal?.colorinstitucion && Array.isArray(principal.colorinstitucion) && principal.colorinstitucion.length > 0) {
                    const c = principal.colorinstitucion[0];
                    setColores({
                        primario: c.color_primario || '#062da2',
                        secundario: c.color_secundario || '#9e5c00',
                        terciario: c.color_terciario || '#23393e'
                    });
                }
            } catch (error) {
                console.warn('Usando valores locales - Servicio no disponible:', error.message);
            }
        };
        
        fetchData();
    }, []);

    const [iframeSrc, setIframeSrc] = useState('about:blank');
    const [toggle, setToggle] = useState(false);

    const handelClick = () => {
        setIframeSrc("https://www.youtube.com/embed/rRid6GCJtgc");
        setToggle(!toggle);
    };
    const handelClose = () => {
        setIframeSrc('about:blank');
        setToggle(!toggle);
    };
    const heroContent = {
        bg: serviceData.bg || ' ',  
        subtitle: "CARRERA",
        title: serviceData.title || 'HISTORIA',
        content: serviceData.content || '" De todos los infortunios que afligen a la humanidad el más amargo es que hemos de tener conciencia de mucho y control de nada"   --Heródoto--',
        content2: serviceData.content2 || '"Juro por el Dios de mis padres, juro por mi patria, juro por mi honor, que no daré tranquilidad a mi alma, ni descanso a mi brazo, hasta no ver rotas las cadenas que oprimen a mi pueblo por voluntad de los poderosos"  --Simón Bolivar--',
        img: '/assets/img/pluma3.png',   
        reviewlogo: '/assets/img/hero/logo.png',   
        reviewimg: '/assets/img/hero/client.png',   
        review: '3000+ estudiantes',
        logo: serviceData.logo || '/assets/img/logo-historia.png'
    };
    const subtitleStyle = {
        color: colores.secundario,
        fontWeight: '700',
        textTransform: 'uppercase',
        letterSpacing: '2px'
    };
    const sectionStyle = {
    backgroundImage: serviceData.bg ? `url(${serviceData.bg})` : 'none',
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    backgroundRepeat: 'no-repeat'
    };
    const titleStyle = {
        color: colores.primario,
        textShadow: `0 2px 10px ${colores.primario}30`
    };

    const contentStyle = {
        color: colores.terciario,
        fontStyle: 'italic',
        borderLeft: `3px solid ${colores.secundario}`,
        paddingLeft: '15px',
        background: `linear-gradient(90deg, rgba(${hexToRgb(colores.secundario)}, 0.05), transparent)`
    };

    const starStyle = {
        color: colores.secundario,
        textShadow: `0 0 5px ${colores.secundario}50`
    };
    return (
       <section className="hero-section fix hero-1" style={sectionStyle}>
        <div className="mike-shape">
            <img style={{width:"150px"}} src="/assets/img/pluma1.png" alt="img" />
        </div>
        <div className="arrow-shape">
            <img src="/assets/img/hero/arrow-shape.png" alt="img" />
        </div>
        <div className="arrow-shape-2">
            <img src="/assets/img/hero/arrow-shape.png" alt="img" />
        </div>
        
        <div className="rocket-shape" >
            <img style={{width:"130px"}} src="/assets/img/libro2.webp" alt="img" className="float-bob-y" />
        </div>
        <div className="container-fluid">
            
            <div className="row g-4 align-items-center">
                <div className="col-xl-5 col-lg-6">
                    <div className="hero-content">
                        <span className="wow img-custom-anim-left" data-wow-duration="1.5s" data-wow-delay="0.2s" style={subtitleStyle}>
                            {heroContent.subtitle}
                        </span>
                        <h1 className="wow img-custom-anim-right" data-wow-duration="1.5s" data-wow-delay="0.2s" style={titleStyle}>
                            {heroContent.title}
                        </h1>
                        <p className="wow fadeInUp" data-wow-delay=".3s" style={contentStyle}>
                            {heroContent.content}
                        </p>
                    </div>
                </div>
                <div className="col-xl-4 col-lg-6">
                    <div className="hero-image">
                        <img style={{width:"450px"}} src={heroContent.logo} alt="img" className="wow img-custom-anim-left" data-wow-duration="1.5s" data-wow-delay="0.3s" />
                        <div className="bg-shape">
                        </div>
                    </div>
                </div>
                <div className="col-xl-3 col-lg-6">
                    <div className="video-right">
                        <p className="wow fadeInUp" data-wow-delay=".5s" style={{...contentStyle, borderLeftColor: colores.primario}}>
                            {heroContent.content2}
                        </p>
                        <div className="client-items wow fadeInUp" data-wow-delay=".7s">

                            <div className="client-img">
                                
                                <div className="star-icon">
                                    <div className="star">
                                        <i className="fa-solid fa-star" style={starStyle}></i>
                                        <i className="fa-solid fa-star" style={starStyle}></i>
                                        <i className="fa-solid fa-star" style={starStyle}></i>
                                        <i className="fa-solid fa-star" style={starStyle}></i>
                                        <i className="fa-regular fa-star" style={starStyle}></i>
                                    </div>
                                    <span style={{color: colores.primario, fontWeight: '600'}}>{heroContent.review}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        <VideoModal
            isTrue={toggle}
            iframeSrc={iframeSrc}
            handelClose={handelClose}        
        ></VideoModal>        
    </section>
    );
};
const hexToRgb = (hex) => {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result 
        ? `${parseInt(result[1], 16)}, ${parseInt(result[2], 16)}, ${parseInt(result[3], 16)}`
        : '6, 45, 162'; 
};

export default HeroBanner1;