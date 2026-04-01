"use client";
import React, { useEffect, useState } from 'react';
import Slider from "react-slick";
import loadBackgroudImages from "../Common/loadBackgroudImages";
import parse from 'html-react-parser';
import { Link } from "react-router-dom";
import api from "../../plugins/axios";

const About1 = () => {

    const settings = {
        dots: false,
        infinite: true,
        speed: 2000,
        slidesToShow: 4,
        slidesToScroll: 1,
        arrows: false,
        swipeToSlide: true,
        autoplay: true,
        autoplaySpeed: 4000,
        responsive: [
            {
                breakpoint: 1399,
                settings: {
                    slidesToShow: 4,
                }
            },
            {
                breakpoint: 1199,
                settings: {
                    slidesToShow: 3,
                }
            }, {
                breakpoint: 575,
                settings: {
                    slidesToShow: 2,
                }
            }
        ]
    };

    useEffect(() => {
        loadBackgroudImages();
    }, []);

    const brandContent = [
        { img: '/assets/img/brand/01.png' },
        { img: '/assets/img/brand/02.png' },
        { img: '/assets/img/brand/03.png' },
        { img: '/assets/img/brand/04.png' },
    ];

    const aboutContent = {
        bg: '/assets/img/about/about-bg.png',
        img: '/assets/img/historiaBol1.jpg',
        subtitle: "ABOUT COMPANY",
        title: 'Skills to improve Your Company Brand',
        content: 'It is a long established fact that a reader will be distracted the readable content of a page when looking at layout the point established fact that',
        number1: '65%',
        content2: 'Paid search <br> marketing',
        number2: '95%',
        content3: 'Search engine <br> optimization',
    };
    const [institucion, setInstitucion] = useState(null);
    const [colores, setColores] = useState({
        primario: '#062da2',
        secundario: '#9e5c00',
        terciario: '#23393e'
    });
    
    const [loading, setLoading] = useState(true);
    useEffect(() => {
        const fetchInstitucion = async () => {
            try {
                const id = api.institucionId;
                const res = await api.get(`/institucionesPrincipal/${id}`);
                
                const data = res.data?.Descripcion;
                
                if (data) {
                    setInstitucion(data);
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
                console.error("Error cargando datos del servicio:", error.message);
            } finally {
                setLoading(false);
            }
        };

        fetchInstitucion();
    }, []);
    const subTitleStyle = {
        background: `linear-gradient(135deg, ${colores.primario}, ${colores.secundario})`,
        color: '#fff',
        borderColor: colores.primario
    };

    const titleStyle = {
        color: colores.primario
    };

    const btnStyle = {
        background: colores.terciario,
        color: '#fff',
        borderColor: colores.primario
    };

    const arrowStyle = {
        color: colores.secundario
    };

    return (
        <section className="about-section fix section-padding" data-background={aboutContent.bg} >
            <div className="left-shape float-bob-y">
                <img src="/assets/img/pluma2.png" alt="img" />
            </div>
            <div className="container">
                <div className="about-wrapper">
                    <div className="row g-4">
                        <div className="col-lg-6">
                            <div className="about-image">
                                <img style={{ width: "500px" }} src={aboutContent.img} alt="img" className="wow img-custom-anim-left" data-wow-duration="1.5s" data-wow-delay="0.3s" />
                                <div className="bg-shape">
                                    <img src="/assets/img/about/bg-shape.png" alt="img" />
                                </div>
                                <div className="box-shape float-bob-y">
                                    <img style={{ width: "100px" }} src="/assets/img/libro3.webp" alt="img" />
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-6">
                            {loading ? (
                                <p style={{color: colores.primario}}>Cargando información...</p>
                            ) : (
                                institucion && (
                                    <div className="about-content">
                                        <div className="section-title">
                                            <div className="sub-title bg-color-2 wow fadeInUp" style={subTitleStyle}>
                                                <span>Sobre la Carrera</span>
                                            </div>
                                            <h2 className="wow fadeInUp" data-wow-delay=".3s" style={titleStyle}>
                                                {institucion.institucion_nombre?.toUpperCase() || 'HISTORIA'}
                                            </h2>
                                        </div>
                                        
                                        <div className="mt-3 mt-md-0 wow fadeInUp" data-wow-delay=".5s">
                                            <div 
                                                dangerouslySetInnerHTML={{ __html: institucion.institucion_sobre_ins || '' }}
                                                style={{color: '#444'}}
                                            />
                                        </div>
                                        
                                        <div className="main-button wow fadeInUp" data-wow-delay=".3s">
                                            <Link to="/about">
                                                <span className="theme-btn" style={btnStyle}> EXPLORAR </span>
                                                <span className="arrow-btn">
                                                    <i className="bi bi-arrow-right" style={arrowStyle}></i>
                                                </span>
                                            </Link>
                                        </div>
                                    </div>
                                )
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About1;