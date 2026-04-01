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

const Seminarios = () => {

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

    const [seminarios, setSeminarios] = useState([]);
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
                
                const [principalRes, seminariosRes] = await Promise.allSettled([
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

                if (seminariosRes.status === 'fulfilled') {
                    const data = seminariosRes.value.data?.cursos;
                    
                    if (Array.isArray(data) && data.length > 0) {
                        const seminariosFiltrados = data.filter(curso => 
                            (curso.det_estado === 1 || curso.det_estado === "1") &&
                            curso.tipo_curso_otro?.tipo_conv_curso_nombre === "SEMINARIOS"
                        );
                        setSeminarios(seminariosFiltrados);
                    } else {
                        setSeminarios([]);
                        console.warn('No hay seminarios disponibles en el servicio');
                    }
                }
            } catch (error) {
                console.warn('Usando fallback - Servicio no disponible:', error.message);
                setSeminarios([]);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, []);

    const currentSeminario = seminarios[currentSlide] || seminarios[0];
    const currentImage = currentSeminario?.det_img_portada?.startsWith('http') 
        ? currentSeminario.det_img_portada 
        : api.getImageUrl(currentSeminario?.det_img_portada);

    return (
        <section className="testimonial-section fix section-padding pt-0 bg-cover" data-background="/assets/img/testimonial/testimonial-bg.jpg">
            <div className="container">
                <div className="testimonial-wrapper-2">
                    <div className="row g-4 align-items-center">
                        <div className="col-lg-6">
                            <div className="testimonial-image">
                                <img 
                                    className="seminario-dynamic-img"
                                    src={currentImage || "/assets/img/historiaBol2.jpg"} 
                                    alt={currentSeminario?.det_titulo || "Seminario"}
                                    onError={(e) => {
                                        e.target.src = "/assets/img/historiaBol2.jpg";
                                    }}
                                />
                            </div>
                        </div>
                        <div className="col-lg-6">
                            <div className="testimonial-content">
                                <div className="section-title">
                                    <div className="sub-title bg-color-2">
                                        <span>{carreraNombre}</span>
                                    </div>
                                    <h2>
                                        SEMINARIOS
                                    </h2>
                                </div>
                                
                                <div className="swiper testimonial-slider-3">
                                    <div className="swiper-wrapper">
                                        <Slider ref={sliderRef} {...settings}>
                                            {loading ? (
                                                <div className="swiper-slide">
                                                    <div className="seminario-card-items">
                                                        <p>Cargando seminarios...</p>
                                                    </div>
                                                </div>
                                            ) : seminarios.length > 0 ? (
                                                seminarios.map((seminario, index) => {
                                                    return (
                                                        <div key={seminario.iddetalle_cursos_academicos || index} className="swiper-slide">
                                                            <div className="seminario-card-items">
                                                                <div className="client-content">
                                                                    <h3>
                                                                        <span dangerouslySetInnerHTML={{ __html: seminario.det_titulo || 'Sin título' }} />
                                                                    </h3>
                                                                    <p dangerouslySetInnerHTML={{ __html: seminario.det_descripcion || 'Sin descripción' }} />
                                                                    {seminario.facilitadores && seminario.facilitadores.length > 0 && (
                                                                        <div className="facilitadores-section">
                                                                            <h4 className="facilitadores-title">
                                                                                <i className="bi bi-people"></i>
                                                                                <span>Facilitadores</span>
                                                                            </h4>
                                                                            <ul className="facilitadores-list">
                                                                                {seminario.facilitadores.map((facilitador, fIndex) => (
                                                                                    <li key={facilitador.facilitador_id || fIndex} className="facilitador-item">
                                                                                        {facilitador.facilitador_nombre && (
                                                                                            <span className="facilitador-nombre">
                                                                                                <i className="bi bi-person-circle"></i>
                                                                                                {facilitador.facilitador_nombre}
                                                                                            </span>
                                                                                        )}
                                                                                        {facilitador.facilitador_profesion && (
                                                                                            <span className="facilitador-profesion">
                                                                                                {facilitador.facilitador_profesion}
                                                                                            </span>
                                                                                        )}
                                                                                    </li>
                                                                                ))}
                                                                            </ul>
                                                                        </div>
                                                                    )}
                                                                    <div className="seminario-info">
                                                                        {seminario.det_modalidad && (
                                                                            <p className="info-item">
                                                                                <i className="bi bi-laptop"></i>
                                                                                <strong>Modalidad:</strong> {seminario.det_modalidad}
                                                                            </p>
                                                                        )}
                                                                        {seminario.det_carga_horaria && (
                                                                            <p className="info-item">
                                                                                <i className="bi bi-clock"></i>
                                                                                <strong>Carga Horaria:</strong> {seminario.det_carga_horaria} horas
                                                                            </p>
                                                                        )}
                                                                        {seminario.det_lugar_curso && (
                                                                            <p className="info-item">
                                                                                <i className="bi bi-geo-alt"></i>
                                                                                <strong>Lugar:</strong> {seminario.det_lugar_curso}
                                                                            </p>
                                                                        )}
                                                                        {seminario.det_costo && (
                                                                            <p className="info-item">
                                                                                <i className="bi bi-currency-dollar"></i>
                                                                                <strong>Costo:</strong> Bs. {seminario.det_costo}
                                                                            </p>
                                                                        )}
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    );
                                                })
                                            ) : (
                                                <div className="swiper-slide">
                                                    <div className="seminario-card-items">
                                                        <p>Próximamente</p>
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

export default Seminarios;