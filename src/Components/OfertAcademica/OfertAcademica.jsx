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

const OfertAcademica = () => {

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

    const [ofertas, setOfertas] = useState([]);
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
                
                const [principalRes, ofertasRes] = await Promise.allSettled([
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

                if (ofertasRes.status === 'fulfilled') {
                    const data = ofertasRes.value.data?.ofertasAcademicas;
                    
                    if (Array.isArray(data) && data.length > 0) {
                        const activas = data.filter(oferta => oferta.oferta_estado === 1 || oferta.oferta_estado === "1");
                        setOfertas(activas.length > 0 ? activas : data);
                    } else {
                        setOfertas([]);
                        console.warn('No hay ofertas académicas disponibles en el servicio');
                    }
                }
            } catch (error) {
                console.warn('Usando fallback - Servicio no disponible:', error.message);
                setOfertas([]);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, []);

    const currentOferta = ofertas[currentSlide] || ofertas[0];
    const currentImage = currentOferta?.oferta_imagen?.startsWith('http') 
        ? currentOferta.ofertas_imagen 
        : api.getImageUrl(currentOferta?.ofertas_imagen);

    return (
        <section className="testimonial-section fix section-padding pt-0 bg-cover" data-background="/assets/img/testimonial/testimonial-bg.jpg">
            <div className="container">
                <div className="testimonial-wrapper-2">
                    <div className="row g-4 align-items-center">
                        <div className="col-lg-6">
                            <div className="testimonial-image">
                                <img 
                                    className="oferta-dynamic-img wow img-custom-anim-left" 
                                    data-wow-duration="1.5s" 
                                    data-wow-delay="0.3s"
                                    src={currentImage || "/assets/img/historiaBol2.jpg"} 
                                    alt={currentOferta?.ofertas_titulo || "Oferta académica"}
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
                                        OFERTAS ACADÉMICAS
                                    </h2>
                                </div>
                                
                                <div className="swiper testimonial-slider-3">
                                    <div className="swiper-wrapper">
                                        <Slider ref={sliderRef} {...settings}>
                                            {loading ? (
                                                <div className="swiper-slide">
                                                    <div className="oferta-card-items">
                                                        <p className="loading-text">Cargando ofertas...</p>
                                                    </div>
                                                </div>
                                            ) : ofertas.length > 0 ? (
                                                ofertas.map((oferta, index) => {
                                                    return (
                                                        <div key={oferta.ofertas_id || index} className="swiper-slide">
                                                            <div className="oferta-card-items">
                                                                <h3 className="oferta-title">
                                                                    <span dangerouslySetInnerHTML={{ __html: oferta.ofertas_titulo || 'Sin título' }} />
                                                                </h3>
                                                                {(oferta.ofertas_inscripciones_ini || oferta.ofertas_inscripciones_fin) && (
                                                                    <div className="oferta-dates">
                                                                        <p>
                                                                            <i className="bi bi-calendar-check"></i>
                                                                            <strong>Inscripciones:</strong><br/>
                                                                            {oferta.ofertas_inscripciones_ini && new Date(oferta.ofertas_inscripciones_ini).toLocaleDateString('es-BO')}
                                                                            {oferta.ofertas_inscripciones_fin && ` - ${new Date(oferta.ofertas_inscripciones_fin).toLocaleDateString('es-BO')}`}
                                                                        </p>
                                                                    </div>
                                                                )}
                                                                {oferta.ofertas_fecha_examen && (
                                                                    <p className="oferta-exam-date">
                                                                        <i className="bi bi-calendar-event"></i>
                                                                        <strong>Examen:</strong> {new Date(oferta.ofertas_fecha_examen).toLocaleDateString('es-BO')}
                                                                    </p>
                                                                )}
                                                                <p className="oferta-description" dangerouslySetInnerHTML={{ __html: oferta.ofertas_descripcion || 'Sin descripción' }} />
                                                                {oferta.ofertas_referencia && (
                                                                    <p className="oferta-contact">
                                                                        <i className="bi bi-telephone"></i>
                                                                        <strong>Informes:</strong> {oferta.ofertas_referencia}
                                                                    </p>
                                                                )}
                                                            </div>
                                                        </div>
                                                    );
                                                })
                                            ) : (
                                                <div className="swiper-slide">
                                                    <div className="oferta-card-items">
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

export default OfertAcademica;