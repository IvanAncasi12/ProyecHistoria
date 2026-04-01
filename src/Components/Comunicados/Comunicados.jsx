"use client";
import React, { useEffect, useState, useRef } from 'react';
import Slider from "react-slick";
import loadBackgroudImages from "../Common/loadBackgroudImages";
import api from "../../plugins/axios";

const hexToRgb = (hex) => {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result 
        ? `${parseInt(result[1], 16)}, ${parseInt(result[2], 16)}, ${parseInt(result[3], 16)}`
        : '6, 45, 162';
};

const Comunicados = () => {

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

    const [comunicados, setComunicados] = useState([]);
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
                
                const [principalRes, comunicadosRes] = await Promise.allSettled([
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

                if (comunicadosRes.status === 'fulfilled') {
                    const data = comunicadosRes.value.data?.convocatorias;
                    
                    if (Array.isArray(data) && data.length > 0) {
                        const comunicadosFiltrados = data.filter(conv => 
                            (conv.con_estado === 1 || conv.con_estado === "1") &&
                            conv.tipo_conv_comun?.tipo_conv_comun_titulo === "COMUNICADOS"
                        );
                        setComunicados(comunicadosFiltrados);
                    } else {
                        setComunicados([]);
                        console.warn('No hay comunicados disponibles en el servicio');
                    }
                }
            } catch (error) {
                console.warn('Usando fallback - Servicio no disponible:', error.message);
                setComunicados([]);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, []);

    const currentComunicado = comunicados[currentSlide] || comunicados[0];
    const currentImage = currentComunicado?.con_foto_portada?.startsWith('http') 
        ? currentComunicado.con_foto_portada 
        : api.getImageUrl(currentComunicado?.con_foto_portada);

    return (
        <section className="testimonial-section fix section-padding pt-0 bg-cover" data-background="/assets/img/testimonial/testimonial-bg.jpg">
            <div className="container">
                <div className="testimonial-wrapper-2">
                    <div className="row g-4 align-items-center">
                        <div className="col-lg-6">
                            <div className="testimonial-image">
                                <img 
                                    className="comunicado-dynamic-img wow img-custom-anim-left" 
                                    data-wow-duration="1.5s" 
                                    data-wow-delay="0.3s"
                                    src={currentImage || "/assets/img/historiaBol2.jpg"} 
                                    alt={currentComunicado?.con_titulo || "Comunicado"}
                                    onError={(e) => {
                                        e.target.src = "/assets/img/historiaBol2.jpg";
                                    }}
                                />
                            </div>
                        </div>
                        <div className="col-lg-6">
                            <div className="testimonial-content">
                                <div className="section-title">
                                    <div className="sub-title bg-color-2 wow fadeInUp">
                                        <span>{carreraNombre}</span>
                                    </div>
                                    <h2 className="wow fadeInUp" data-wow-delay=".3s">
                                        COMUNICADOS
                                    </h2>
                                </div>
                                
                                <div className="swiper testimonial-slider-3">
                                    <div className="swiper-wrapper">
                                        <Slider ref={sliderRef} {...settings}>
                                            {loading ? (
                                                <div className="swiper-slide">
                                                    <div className="comunicado-card-items">
                                                        <p className="loading-text">Cargando comunicados...</p>
                                                    </div>
                                                </div>
                                            ) : comunicados.length > 0 ? (
                                                comunicados.map((comunicado, index) => {
                                                    return (
                                                        <div key={comunicado.idconvocatorias || index} className="swiper-slide">
                                                            <div className="comunicado-card-items">
                                                                {comunicado.tipo_conv_comun?.tipo_conv_comun_titulo && (
                                                                    <span className="badge-type">
                                                                        {comunicado.tipo_conv_comun.tipo_conv_comun_titulo}
                                                                    </span>
                                                                )}
                                                                                                                         {/* ✅ Fecha */}
                                                                {comunicado.con_fecha_inicio && (
                                                                    <p className="comunicado-date">
                                                                        <i className="bi bi-calendar"></i>
                                                                        {new Date(comunicado.con_fecha_inicio).toLocaleDateString('es-BO', {
                                                                            year: 'numeric',
                                                                            month: 'long',
                                                                            day: 'numeric'
                                                                        })}
                                                                    </p>
                                                                )}
                                                                
                                                                <h3 className="comunicado-title">
                                                                    <span dangerouslySetInnerHTML={{ __html: comunicado.con_titulo || 'Sin título' }} />
                                                                </h3>
                                                                
                                                                <p className="comunicado-description" dangerouslySetInnerHTML={{ __html: comunicado.con_descripcion || 'Sin descripción' }} />
                                                            </div>
                                                        </div>
                                                    );
                                                })
                                            ) : (
                                                <div className="swiper-slide">
                                                    <div className="comunicado-card-items">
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
            </div>
        </section>
    );
};

export default Comunicados;