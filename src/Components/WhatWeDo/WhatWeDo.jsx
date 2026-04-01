import { Link } from "react-router-dom";
import parse from 'html-react-parser';
import { useEffect, useState } from "react";
import api from "../../plugins/axios";
// parte del home MisioN, Vision, Objetivos
const WhatWeDo = () => {

    const [loading, setLoading] = useState(true);
    const [institucionData, setInstitucionData] = useState({
        nombre: '',
        mision: '',
        vision: '',
        objetivos: ''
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
                const res = await api.get(`/institucionesPrincipal/${id}`);
                const data = res.data?.Descripcion;

                if (data) {
                    setInstitucionData({
                        nombre: data?.institucion_nombre?.toUpperCase() || 'HISTORIA',
                        mision: data?.institucion_mision || '',
                        vision: data?.institucion_vision || '',
                        objetivos: data?.institucion_objetivos || ''
                    });
            
                    if (data.colorinstitucion && Array.isArray(data.colorinstitucion) && data.colorinstitucion.length > 0) {
                        const c = data.colorinstitucion[0];
                        setColores({
                            primario: c.color_primario || '#062da2',
                            secundario: c.color_secundario || '#9e5c00',
                            terciario: c.color_terciario || '#23393e'
                        });
                    }
                }
            } catch (error) {
                console.warn('Error cargando datos del servicio:', error.message);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, []);

    const heading = { 
        subtitle: "CARRERA",
        title: institucionData.nombre,
        content: 'Universidad Pública de El Alto',  
    };

    const whyContent = [
        {
            title: 'Misión',
            content: institucionData.mision
        },
        {
            title: 'Visión',
            content: institucionData.vision
        },
        {
            title: 'Objetivos',
            content: institucionData.objetivos
        }
    ];

    const subTitleStyle = {
        color: colores.secundario,
        borderColor: colores.secundario,
        background: `rgba(${hexToRgb(colores.secundario)}, 0.1)`
    };

    const titleStyle = {
        color: colores.primario
    };

    const contentTextStyle = {
        color: colores.terciario
    };

    const cardStyle = (index) => ({
        borderTop: `4px solid ${index === 0 ? colores.primario : index === 1 ? colores.secundario : colores.terciario}`
    });

    const iconStyle = (index) => ({
        background: `linear-gradient(135deg, ${index === 0 ? colores.primario : index === 1 ? colores.secundario : colores.terciario}, ${colores.secundario})`,
        color: '#fff'
    });

    const linkBtnStyle = {
        color: colores.primario,
        borderColor: colores.primario
    };

    if (loading) {
        return (
            <section className="service-section fix section-padding">
                <div className="container text-center">
                    <p style={{color: colores.primario}}>Cargando información...</p>
                </div>
            </section>
        );
    }

    return (
        <section className="service-section fix section-padding">
            <div className="left-shape float-bob-y">
                <img src="/assets/img/service/left-shape.png" alt="img" />
            </div>
            <div className="right-shape">
                <img src="/assets/img/service/right-shape.png" alt="img" />
            </div>
            <div className="bg-shape">
                <img src="/assets/img/service/bg-shape.png" alt="img" />
            </div>
            <div className="container">
                <div className="section-title-area">
                    <div className="section-title">
                        <div className="sub-title wow fadeInUp" style={subTitleStyle}>
                            <span>{heading.subtitle}</span>
                        </div>
                        <h2 className="wow fadeInUp" data-wow-delay=".3s" style={titleStyle}>
                            {parse(heading.title)}
                        </h2>
                    </div>
                    <p className="wow fadeInUp" data-wow-delay=".5s" style={contentTextStyle}>
                        {parse(heading.content)}
                    </p>
                </div>
                <div className="row">
                    {whyContent.map((item, i) => (
                        <div 
                            key={i} 
                            className="col-xl-4 col-lg-6 col-md-6 wow fadeInUp" 
                            data-wow-delay=".3s"
                        >
                            <div className="service-box-items" style={cardStyle(i)}>
                                <div className="content"> 
                                    <div className="icon-placeholder" style={{...iconStyle(i), ...iconPlaceholderStyle}}>
                                        {i === 0 ? '🎯' : i === 1 ? '👁️' : '📋'}
                                    </div>
                                    
                                    <h4>
                                        <Link to="/about" style={{color: colores.primario}}>
                                            {item.title}
                                        </Link>
                                    </h4>
                                    <div 
                                        className="service-content-html"
                                        style={{
                                            borderLeft: `3px solid ${colores.secundario}`,
                                            background: `rgba(${hexToRgb(colores.primario)}, 0.03)`
                                        }}
                                    >
                                        {parse(item.content)}
                                    </div>
                                    <Link 
                                        to="/about" 
                                        className="link-btn"
                                        style={linkBtnStyle}
                                        onMouseEnter={(e) => {
                                            e.currentTarget.style.background = colores.primario;
                                            e.currentTarget.style.color = '#fff';
                                        }}
                                        onMouseLeave={(e) => {
                                            e.currentTarget.style.background = 'transparent';
                                            e.currentTarget.style.color = colores.primario;
                                        }}
                                    >
                                        Explorar <i className="bi bi-arrow-right"></i>
                                    </Link>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

const hexToRgb = (hex) => {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result 
        ? `${parseInt(result[1], 16)}, ${parseInt(result[2], 16)}, ${parseInt(result[3], 16)}`
        : '6, 45, 162';
};

const iconPlaceholderStyle = {
    width: '70px',
    height: '70px',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    margin: '0 auto 20px',
    fontSize: '28px',
    transition: 'transform 0.3s ease'
};

export default WhatWeDo;