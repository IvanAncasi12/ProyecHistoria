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

const Gaceta = () => {
    const [gacetas, setGacetas] = useState([]);
    const [carreraNombre, setCarreraNombre] = useState('HISTORIA');
    const [colores, setColores] = useState({
        primario: '#062da2',
        secundario: '#9e5c00',
        terciario: '#23393e'
    });
    const [loading, setLoading] = useState(true);

    const sliderRef = useRef(null);
    const next = () => sliderRef.current?.slickNext();
    const previous = () => sliderRef.current?.slickPrev();

    useEffect(() => {
        loadBackgroudImages();
    }, []);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const id = api.institucionId;
                
                const [principalRes, gacetasRes] = await Promise.allSettled([
                    api.get(`/institucionesPrincipal/${id}`),
                    api.get(`/institucion/${id}/gacetaEventos`)
                ]);

                if (principalRes.status === 'fulfilled') {
                    const data = principalRes.value.data?.Descripcion;
                    if (data?.institucion_nombre) {
                        setCarreraNombre(data.institucion_nombre.toUpperCase());
                    }
                    if (data?.colorinstitucion?.[0]) {
                        const c = data.colorinstitucion[0];
                        setColores({
                            primario: c.color_primario || '#062da2',
                            secundario: c.color_secundario || '#9e5c00',
                            terciario: c.color_terciario || '#23393e'
                        });
                    }
                }

                if (gacetasRes.status === 'fulfilled') {
                    const data = gacetasRes.value.data?.upea_gaceta_universitaria;
                    
                    if (Array.isArray(data) && data.length > 0) {
                        setGacetas(data);
                    } else {
                        setGacetas([]);
                    }
                }
            } catch (error) {
                console.warn('Error cargando gacetas:', error.message);
                setGacetas([]);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    const settings = {
        dots: false,
        infinite: gacetas.length > 1,
        speed: 2000,
        slidesToShow: 1,
        slidesToScroll: 1,
        arrows: false,
        swipeToSlide: true,
        autoplay: gacetas.length > 1,
        autoplaySpeed: 4000,
        responsive: [
            { breakpoint: 1399, settings: { slidesToShow: 1 } },
            { breakpoint: 1199, settings: { slidesToShow: 1 } },
            { breakpoint: 575, settings: { slidesToShow: 1 } }
        ]
    };

    const subTitleStyle = {
        background: `rgba(${hexToRgb(colores.secundario)}, 0.1)`,
        color: colores.secundario
    };
    const titleStyle = { color: colores.primario };
    const btnPrevStyle = { background: colores.primario, color: '#fff', borderColor: colores.primario };
    const btnNextStyle = { background: colores.secundario, color: '#fff', borderColor: colores.secundario };
    const cardStyle = { borderLeft: `4px solid ${colores.primario}` };
    const titleCardStyle = { color: colores.primario };
    const downloadBtnStyle = {
        background: colores.primario,
        color: '#fff',
        display: 'inline-flex',
        alignItems: 'center',
        gap: '8px',
        padding: '10px 20px',
        borderRadius: '8px',
        textDecoration: 'none',
        fontWeight: '600',
        marginTop: '15px'
    };

    return (
        <section className="testimonial-section fix section-padding pt-0 bg-cover" data-background="/assets/img/testimonial/testimonial-bg.jpg">
            <div className="container">
                <div className="testimonial-wrapper-2">
                    <div className="row g-4 align-items-center">
                        <div className="col-lg-6">
                            <div className="testimonial-image">
                                <img style={{ width: '600px' }} src="/assets/img/historiaBol2.jpg" alt="img" className="wow img-custom-anim-left" data-wow-duration="1.5s" data-wow-delay="0.3s" />
                            </div>
                        </div>
                        <div className="col-lg-6">
                            <div className="testimonial-content">
                                <div className="section-title">
                                    <div className="sub-title bg-color-2 wow fadeInUp" style={subTitleStyle}>
                                        <span>{carreraNombre}</span>
                                    </div>
                                    <h2 className="wow fadeInUp" data-wow-delay=".3s" style={titleStyle}>GACETAS</h2>
                                </div>
                                
                                <div className="swiper testimonial-slider-3">
                                    <div className="swiper-wrapper">
                                        <Slider ref={sliderRef} {...settings}>
                                            {loading ? (
                                                <div className="swiper-slide">
                                                    <div className="testimonial-card-items" style={{padding: "30px", textAlign: "center", minHeight: "200px"}}>
                                                        <p style={{color: colores.primario}}>Cargando gacetas...</p>
                                                    </div>
                                                </div>
                                            ) : gacetas.length > 0 ? (
                                                gacetas.map((gaceta, index) => {
                                                    const pdfUrl = gaceta.gaceta_documento?.startsWith('http') 
                                                        ? gaceta.gaceta_documento 
                                                        : api.getImageUrl(gaceta.gaceta_documento);
                                                    
                                                    return (
                                                        <div key={gaceta.gaceta_id || index} className="swiper-slide">
                                                            <div className="testimonial-card-items" style={cardStyle}>
                                                                <div className="client-info">
                                                                    <div className="client-img">
                                                                        <div style={{width: '80px', height: '80px', borderRadius: '50%', background: colores.primario, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                                                                            <i className="bi bi-file-earmark-pdf" style={{fontSize: '40px', color: '#fff'}}></i>
                                                                        </div>
                                                                    </div>
                                                                    <div className="client-content">
                                                                        <h5 style={titleCardStyle}>
                                                                            <span>{gaceta.gaceta_titulo || 'Sin título'}</span>
                                                                        </h5>
                                                                        {gaceta.gaceta_fecha && (
                                                                            <p style={{fontSize: '14px', color: '#666', marginTop: '5px'}}>
                                                                                <i className="bi bi-calendar" style={{marginRight: '5px'}}></i>
                                                                                {new Date(gaceta.gaceta_fecha).toLocaleDateString('es-BO')}
                                                                            </p>
                                                                        )}
                                                                    </div>
                                                                </div>
                                                                <p style={{color: '#555', marginTop: '15px'}}>{gaceta.gaceta_descripcion || ''}</p>
                                                                <a href={pdfUrl} target="_blank" rel="noopener noreferrer" style={downloadBtnStyle}>
                                                                    <i className="bi bi-download"></i>
                                                                    <span>Descargar Gaceta</span>
                                                                </a>
                                                            </div>
                                                        </div>
                                                    );
                                                })
                                            ) : (
                                                <div className="swiper-slide">
                                                    <div className="testimonial-card-items" style={{padding: "30px", textAlign: "center", minHeight: "200px", border: `2px solid ${colores.primario}`}}>
                                                        <p style={{color: colores.primario}}>Próximamente</p>
                                                    </div>
                                                </div>
                                            )}
                                        </Slider>
                                    </div>
                                </div>
                    
                                {gacetas.length > 1 && (
                                    <div className="array-button">
                                        <button onClick={previous} className="array-prev" style={btnPrevStyle}><i className="bi bi-arrow-up"></i></button>
                                        <button onClick={next} className="array-next" style={btnNextStyle}><i className="bi bi-arrow-down"></i></button>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Gaceta;