"use client";
import React, { useEffect, useState, useRef } from 'react';
import Slider from "react-slick";
import { Link } from "react-router-dom";
import loadBackgroudImages from "../Common/loadBackgroudImages";
import api from "../../plugins/axios";

const hexToRgb = (hex) => {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result 
        ? `${parseInt(result[1], 16)}, ${parseInt(result[2], 16)}, ${parseInt(result[3], 16)}`
        : '6, 45, 162';
};

const CaseStudy4 = () => {

    const [currentSlide, setCurrentSlide] = useState(0);
    
    const settings = {
        dots: false,
        infinite: true,
        speed: 2000,
        slidesToShow: 1,
        slidesToScroll: 1,
        arrows: false,
        swipeToSlide: true,
        autoplay: true,
        autoplaySpeed: 4000,
        afterChange: (index) => setCurrentSlide(index),
        responsive: [
            { breakpoint: 1399, settings: { slidesToShow: 1 } },
            { breakpoint: 1199, settings: { slidesToShow: 1 } },
            { breakpoint: 575, settings: { slidesToShow: 1 } }
        ]
    };

    const sliderRef = useRef(null);
    const next = () => sliderRef.current?.slickNext();
    const previous = () => sliderRef.current?.slickPrev();

    useEffect(() => {
        loadBackgroudImages();
    }, []);

    const [convocatorias, setConvocatorias] = useState([]);
    const [carreraNombre, setCarreraNombre] = useState('HISTORIA');
    const [colores, setColores] = useState({
        primario: '#062da2',
        secundario: '#9e5c00',
        terciario: '#23393e'
    });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const id = api.institucionId;
                
                const [principalRes, convocatoriasRes] = await Promise.allSettled([
                    api.get(`/institucionesPrincipal/${id}`),
                    api.get(`/institucion/${id}/gacetaEventos`)
                ]);

                if (principalRes.status === 'fulfilled') {
                    const data = principalRes.value.data?.Descripcion;
                    
                    if (data?.institucion_nombre) {
                        setCarreraNombre(data.institucion_nombre.toUpperCase());
                    }
                    
                    if (data?.colorinstitucion && Array.isArray(data.colorinstitucion) && data.colorinstitucion.length > 0) {
                        const c = data.colorinstitucion[0];
                        setColores({
                            primario: c.color_primario || '#062da2',
                            secundario: c.color_secundario || '#9e5c00',
                            terciario: c.color_terciario || '#23393e'
                        });
                    }
                }

                if (convocatoriasRes.status === 'fulfilled') {
                    const data = convocatoriasRes.value.data?.convocatorias;
                    
                    if (Array.isArray(data) && data.length > 0) {
                        const activas = data.filter(conv => conv.con_estado === 1 || conv.con_estado === "1");
                        setConvocatorias(activas.length > 0 ? activas : data);
                    } else {
                        setConvocatorias([]);
                        console.warn('No hay convocatorias disponibles en el servicio');
                    }
                }
            } catch (error) {
                console.warn('Usando fallback - Servicio no disponible:', error.message);
                setConvocatorias([]);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, []);
    const currentConvocatoria = convocatorias[currentSlide] || convocatorias[0];
    const currentImage = currentConvocatoria?.con_foto_portada?.startsWith('http') 
        ? currentConvocatoria.con_foto_portada 
        : api.getImageUrl(currentConvocatoria?.con_foto_portada);

    return (
        <section className="case-studies-section-4 fix section-padding">
            <div className="container">
                <div className="row g-4 align-items-center">
                    <div className="col-lg-6">
                        <div className="case-study-image">
                            <img 
                                className="case-study-dynamic-img wow img-custom-anim-left" 
                                data-wow-duration="1.5s" 
                                data-wow-delay="0.3s"
                                src={currentImage || "/assets/img/case-studies/default.jpg"} 
                                alt={currentConvocatoria?.con_titulo || "Convocatoria"}
                            />
                        </div>
                    </div>
                    <div className="col-lg-6">
                        <div className="case-study-content">
                            <div className="section-title">
                                <div className="sub-title bg-color-2 wow fadeInUp">
                                    <span>{carreraNombre}</span>
                                </div>
                                <h2 className="wow fadeInUp" data-wow-delay=".3s">
                                    CONVOCATORIAS
                                </h2>
                            </div>
                            
                            <div className="swiper case-study-slider">
                                <div className="swiper-wrapper">
                                    <Slider ref={sliderRef} {...settings}>
                                        {loading ? (
                                            <div className="swiper-slide">
                                                <div className="case-study-card-items">
                                                    <p className="loading-text">Cargando convocatorias...</p>
                                                </div>
                                            </div>
                                        ) : convocatorias.length > 0 ? (
                                            convocatorias.map((convocatoria, index) => {
                                                return (
                                                    <div key={convocatoria.idconvocatorias || index} className="swiper-slide">
                                                        <div className="case-study-card-items">
                                                            <div className="card-header">
                                                                {convocatoria.tipo_conv_comun?.tipo_conv_comun_titulo && (
                                                                    <span className="badge-type">
                                                                        {convocatoria.tipo_conv_comun.tipo_conv_comun_titulo}
                                                                    </span>
                                                                )}
                                                                {convocatoria.con_fecha_inicio && (
                                                                    <p className="card-date">
                                                                        <i className="bi bi-calendar"></i>
                                                                        {new Date(convocatoria.con_fecha_inicio).toLocaleDateString('es-BO', {
                                                                            year: 'numeric',
                                                                            month: 'long',
                                                                            day: 'numeric'
                                                                        })}
                                                                    </p>
                                                                )}
                                                            </div>
                                                            <h3 className="card-title">
                                                                <Link 
                                                                    to={convocatoria.con_url || '#'} 
                                                                    target="_blank" 
                                                                    rel="noopener noreferrer"
                                                                >
                                                                    <span dangerouslySetInnerHTML={{ __html: convocatoria.con_titulo || 'Sin título' }} />
                                                                </Link>
                                                            </h3>
                                                            <p className="card-description" dangerouslySetInnerHTML={{__html: convocatoria.con_descripcion || 'Sin descripción'}}/>
                                                            
                                                            <Link 
                                                                to={convocatoria.con_url || '#'} 
                                                                className="card-icon" 
                                                                target="_blank" 
                                                                rel="noopener noreferrer"
                                                            >
                                                                <i className="bi bi-arrow-up-right"></i>
                                                            </Link>
                                                        </div>
                                                    </div>
                                                );
                                            })
                                        ) : (
                                            <div className="swiper-slide">
                                                <div className="case-study-card-items">
                                                    <p className="fallback-text">Próximamente</p>
                                                </div>
                                            </div>
                                        )}
                                    </Slider>
                                </div>
                            </div>
                            <div className="array-button">
                                <button onClick={previous} className="array-prev">
                                    <i className="bi bi-arrow-up"></i>
                                </button>
                                <button onClick={next} className="array-next">
                                    <i className="bi bi-arrow-down"></i>
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default CaseStudy4;