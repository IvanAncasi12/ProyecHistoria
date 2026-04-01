"use client";
import React, { useEffect, useState, useRef } from 'react';
import { Link } from "react-router-dom";
import Slider from "react-slick";
import api from "../../plugins/axios";

const hexToRgb = (hex) => {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result 
        ? `${parseInt(result[1], 16)}, ${parseInt(result[2], 16)}, ${parseInt(result[3], 16)}`
        : '6, 45, 162';
};

const Team2 = () => {

    const sliderRef = useRef(null);

    const settings = {
        dots: false,
        infinite: true,
        speed: 2000,
        slidesToShow: 2,
        slidesToScroll: 1,
        arrows: false,
        swipeToSlide: true,
        autoplay: true,
        autoplaySpeed: 4000,        
        responsive: [
            {
                breakpoint: 1399,
                settings: { slidesToShow: 2 }
            },
            {
                breakpoint: 1199,
                settings: { slidesToShow: 1 }
            },
            {
                breakpoint: 575,
                settings: { slidesToShow: 1 }
            }
        ]
    };  

    const next = () => sliderRef.current?.slickNext();
    const previous = () => sliderRef.current?.slickPrev();
    const [autoridades, setAutoridades] = useState([]);
    const [colores, setColores] = useState({
        primario: '#062da2',
        secundario: '#9e5c00',
        terciario: '#23393e'
    });
    
    const [loading, setLoading] = useState(true);
    const [carreraNombre, setCarreraNombre] = useState('HISTORIA');

    useEffect(() => {
        const fetchData = async () => {
            try {
                const id = api.institucionId;
                
                const [principalRes, institucionRes] = await Promise.allSettled([
                    api.get(`/institucionesPrincipal/${id}`),
                    api.get(`/institucion/${id}/contenido`)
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

                if (institucionRes.status === 'fulfilled') {
                    const data = institucionRes.value.data;
                    
                    if (data?.autoridad && Array.isArray(data.autoridad) && data.autoridad.length > 0) {
                        setAutoridades(data.autoridad);
                    } else {
                        setAutoridades([]);
                        console.warn('No hay autoridades disponibles en el servicio');
                    }
                }
            } catch (error) {
                console.warn('Usando fallback - Servicio no disponible:', error.message);
                setAutoridades([]);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, []);

    const subTitleStyle = {
        background: `rgba(${hexToRgb(colores.secundario)}, 0.1)`,
        color: colores.secundario
    };

    const titleStyle = {
        color: colores.primario
    };

    const btnPrevStyle = {
        background: colores.primario,
        color: '#fff',
        borderColor: colores.primario
    };

    const btnNextStyle = {
        background: colores.secundario,
        color: '#fff',
        borderColor: colores.secundario
    };

    const cardStyle = {
        border: `2px solid ${colores.primario}`
    };

    const nameStyle = {
        color: colores.primario
    };

    return (
        <section className="team-section-33 section-padding">
            <div className="container">
                <div className="row g-4">
                    <div className="col-lg-6">
                        <div className="team-left-content sticky-style">
                            <div className="section-title">
                                <div className="sub-title bg-color-2 wow fadeInUp" style={subTitleStyle}>
                                    <span>{carreraNombre}</span>
                                </div>
                                <h2 className="wow fadeInUp" data-wow-delay=".3s" style={titleStyle}>
                                    Autoridades
                                </h2>
                            </div>
                            <div className="array-button wow fadeInUp" data-wow-delay=".5s">
                                <button onClick={previous} className="array-prev" style={btnPrevStyle}>
                                    <i className="bi bi-arrow-up"></i>
                                </button>
                                <button onClick={next} className="array-next" style={btnNextStyle}>
                                    <i className="bi bi-arrow-down"></i>
                                </button>
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-6">
                        <div className="swiper team-slider">
                            <div className="swiper-wrapper cs_slider_gap_30">
                                <Slider ref={sliderRef} {...settings}>
                                    {loading ? (
                                        Array(2).fill(0).map((_, i) => (
                                            <div key={i} className="swiper-slide">
                                                <div className="team-card-items mt-0" style={{padding: "20px", textAlign: "center", minHeight: "250px"}}>
                                                    <p>Cargando autoridades...</p>
                                                </div>
                                            </div>
                                        ))
                                    ) : autoridades.length > 0 ? (
                                        autoridades.map((autoridad, index) => {
                                            const imageUrl = autoridad.foto_autoridad?.startsWith('http') 
                                                ? autoridad.foto_autoridad 
                                                : api.getImageUrl(autoridad.foto_autoridad);
                                            
                                            return (
                                                <div key={autoridad.id_autoridad || index} className="swiper-slide">
                                                    <div className="team-card-items mt-0" style={cardStyle}>
                                                        <div className="team-image">
                                                            <img src={imageUrl} alt={autoridad.nombre_autoridad || "Autoridad"} />
                                                        </div>
                                                        <div style={{height: '200px'}} className="team-content">
                                                            <h3>
                                                                <a href="#" style={nameStyle}
                                                                    onMouseEnter={(e) => e.currentTarget.style.color = colores.secundario}
                                                                    onMouseLeave={(e) => e.currentTarget.style.color = colores.primario}
                                                                >
                                                                    {autoridad.nombre_autoridad || 'Sin nombre'}
                                                                </a>
                                                            </h3>
                                                            <p style={{color: '#666'}}>{autoridad.cargo_autoridad || 'Sin cargo registrado'}</p>
                                                        </div>
                                                    </div>
                                                </div>
                                            );
                                        })
                                    ) : (
                                        Array(2).fill(0).map((_, i) => (
                                            <div key={i} className="swiper-slide">
                                                <div className="team-card-items mt-0" style={{padding: "20px", textAlign: "center", minHeight: "250px", border: `2px solid ${colores.primario}`}}>
                                                    <p style={{color: colores.primario}}>Próximamente</p>
                                                </div>
                                            </div>
                                        ))
                                    )}
                                </Slider>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Team2;