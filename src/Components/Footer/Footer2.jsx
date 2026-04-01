"use client";
import React, { useEffect, useState } from 'react';
import { Link } from "react-router-dom";
import loadBackgroudImages from "../Common/loadBackgroudImages";
import api from "../../plugins/axios";

const Footer2 = () => {

    useEffect(() => {
        loadBackgroudImages();
    }, []);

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
                    
                    if (data?.colorinstitucion && Array.isArray(data.colorinstitucion) && data.colorinstitucion.length > 0) {
                        const c = data.colorinstitucion[0];
                        setColores({
                            primario: c.color_primario || '#062da2',
                            secundario: c.color_secundario || '#9e5c00',
                            terciario: c.color_terciario || '#23393e'
                        });
                    }
                }
            } catch (error) {
                console.error("⚠️ Error cargando datos del servicio:", error.message);
            } finally {
                setLoading(false);
            }
        };

        fetchInstitucion();
    }, []);

    const footerBottomStyle = {
        background: colores.primario
    };

    const linkHoverStyle = {
        color: colores.secundario
    };

    const socialIconStyle = {
        borderColor: colores.secundario,
        color: '#fff'
    };

    const socialIconHoverStyle = {
        background: colores.secundario,
        borderColor: colores.secundario
    };

    const scrollUpStyle = {
        background: colores.primario,
        borderColor: '#fff'
    };

    return (
        <div>
            <section className="cta-section section-padding pb-0">
                <div className="rokect-shape float-bob-y">
                    <img style={{ width: "250px" }} src="/assets/img/pluma4.png" alt="img" />
                </div>
                <div className="container">
                    <div className="cta-wrapper bg-cover" data-background="/assets/img/fondo3.jpg">
                        <div className="cta-img wow img-custom-anim-left" data-wow-duration="1.5s" data-wow-delay="0.3s">
                            <img 
                                style={{ width: "200px" }} 
                                src={institucion?.institucion_logo ? api.getImageUrl(institucion.institucion_logo) : "/assets/img/logo-historia.png"} 
                                alt={institucion?.institucion_nombre || "Logo"} 
                            />
                        </div>
                        <h2 className="wow fadeInUp" data-wow-delay=".3s" style={{color: '#fff'}}>
                            {institucion?.institucion_lema || 'LEMA DE LA CARRERA'}
                        </h2>
                    </div>
                </div>
            </section>

            <section className="footer-section footer-bg fix">
                <div className="container">
                    <div className="footer-widgets-wrapper">
                        <div className="row">
                            <div className="col-xl-3 col-lg-4 col-md-6 wow fadeInUp" data-wow-delay=".2s">
                                <div className="single-footer-widget">
                                    <div className="widget-head">
                                        <a href="/">
                                            <img 
                                                style={{ width: "100px" }} 
                                                src={institucion?.institucion_logo ? api.getImageUrl(institucion.institucion_logo) : "/assets/img/logo-historia.png"} 
                                                alt={institucion?.institucion_nombre || "Logo"} 
                                            />
                                        </a>
                                    </div>
                                    <div className="widget-head">
                                        <a href="https://utic.upea.bo/" target="_blank" rel="noopener noreferrer">
                                            <img style={{ width: "100px" }} src="/assets/img/logo-utic.png" alt="UTIC" />
                                        </a>
                                    </div>
                                    <div className="footer-content">
                                        <div className="social-icon d-flex align-items-center">
                                            <a href={institucion?.institucion_facebook || '#'} target="_blank" rel="noopener noreferrer" style={socialIconStyle}
                                                onMouseEnter={(e) => Object.assign(e.currentTarget.style, socialIconHoverStyle)}
                                                onMouseLeave={(e) => Object.assign(e.currentTarget.style, socialIconStyle)}
                                            >
                                                <i className="bi bi-facebook"></i>
                                            </a>
                                            <a href={institucion?.institucion_twitter || '#'} target="_blank" rel="noopener noreferrer" style={socialIconStyle}
                                                onMouseEnter={(e) => Object.assign(e.currentTarget.style, socialIconHoverStyle)}
                                                onMouseLeave={(e) => Object.assign(e.currentTarget.style, socialIconStyle)}
                                            >
                                                <i className="bi bi-twitter"></i>
                                            </a>
                                            <a href={institucion?.institucion_youtube || '#'} target="_blank" rel="noopener noreferrer" style={socialIconStyle}
                                                onMouseEnter={(e) => Object.assign(e.currentTarget.style, socialIconHoverStyle)}
                                                onMouseLeave={(e) => Object.assign(e.currentTarget.style, socialIconStyle)}
                                            >
                                                <i className="bi bi-youtube"></i>
                                            </a>
                                            <a href={institucion?.institucion_linkedin || '#'} target="_blank" rel="noopener noreferrer" style={socialIconStyle}
                                                onMouseEnter={(e) => Object.assign(e.currentTarget.style, socialIconHoverStyle)}
                                                onMouseLeave={(e) => Object.assign(e.currentTarget.style, socialIconStyle)}
                                            >
                                                <i className="bi bi-linkedin"></i>
                                            </a>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="col-xl-3 col-lg-4 col-md-6 ps-lg-5 wow fadeInUp" data-wow-delay=".4s">
                                <div className="single-footer-widget">
                                    <div className="widget-head">
                                        <h3 style={{color: '#fff'}}>Enlaces</h3>
                                    </div>
                                    <ul className="list-area">
                                        <li>
                                            <Link to="https://matriculacion.upea.bo/" target="_blank" rel="noopener noreferrer" style={{color: 'rgba(255,255,255,0.8)'}}
                                                onMouseEnter={(e) => e.currentTarget.style.color = colores.secundario}
                                                onMouseLeave={(e) => e.currentTarget.style.color = 'rgba(255,255,255,0.8)'}
                                            >
                                                <i className="bi bi-arrow-right"></i>
                                                M@E
                                            </Link>
                                        </li>
                                        <li>
                                            <Link to="https://inscripcioneshistoria.upea.bo/" target="_blank" rel="noopener noreferrer" style={{color: 'rgba(255,255,255,0.8)'}}
                                                onMouseEnter={(e) => e.currentTarget.style.color = colores.secundario}
                                                onMouseLeave={(e) => e.currentTarget.style.color = 'rgba(255,255,255,0.8)'}
                                            >
                                                <i className="bi bi-arrow-right"></i>
                                                Inscripciones
                                            </Link>
                                        </li>
                                        <li>
                                            <Link to="https://historia.upea.edu.bo/" style={{color: 'rgba(255,255,255,0.8)'}}
                                                onMouseEnter={(e) => e.currentTarget.style.color = colores.secundario}
                                                onMouseLeave={(e) => e.currentTarget.style.color = 'rgba(255,255,255,0.8)'}
                                            >
                                                <i className="bi bi-arrow-right"></i>
                                                Campus Virtual
                                            </Link>
                                        </li>
                                        <li>
                                            <Link to="http://mibiblioteca.upea.bo/" style={{color: 'rgba(255,255,255,0.8)'}}
                                                onMouseEnter={(e) => e.currentTarget.style.color = colores.secundario}
                                                onMouseLeave={(e) => e.currentTarget.style.color = 'rgba(255,255,255,0.8)'}
                                            >
                                                <i className="bi bi-arrow-right"></i>
                                                Biblioteca
                                            </Link>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                            <div className="col-xl-3 col-lg-4 col-md-6 wow fadeInUp" data-wow-delay=".6s">
                                <div className="single-footer-widget">
                                    <div className="widget-head">
                                        <h3 style={{color: '#fff'}}>Histórico</h3>
                                    </div>
                                    <div className="recent-post-area">
                                        <div className="recent-post-items">
                                            <div className="thumb">
                                                <img src="/assets/img/historiaBol1.jpg" alt="post-img" />
                                            </div>
                                            <div className="content">
                                                <ul className="post-date">
                                                    <li style={{color: 'rgba(255,255,255,0.8)'}}>
                                                        <i className="fa-solid fa-calendar-days me-2"></i>
                                                        Aristóteles / Filósofo griego.
                                                    </li>
                                                </ul>
                                                <h6>
                                                    <Link to="/blog/blog-details" style={{color: '#fff'}}
                                                        onMouseEnter={(e) => e.currentTarget.style.color = colores.secundario}
                                                        onMouseLeave={(e) => e.currentTarget.style.color = '#fff'}
                                                    >
                                                        "La historia cuenta lo que sucedió; la poesía lo que debía suceder."
                                                    </Link>
                                                </h6>
                                            </div>
                                        </div>
                                        <div className="recent-post-items mb-0">
                                            <div className="thumb">
                                                <img src="/assets/img/historiaBol3.jpg" alt="post-img" />
                                            </div>
                                            <div className="content">
                                                <ul className="post-date">
                                                    <li style={{color: 'rgba(255,255,255,0.8)'}}>
                                                        <i className="fa-solid fa-calendar-days me-2"></i>
                                                        Oscar Wilde
                                                    </li>
                                                </ul>
                                                <h6>
                                                    <Link to="/blog/blog-details" style={{color: '#fff'}}
                                                        onMouseEnter={(e) => e.currentTarget.style.color = colores.secundario}
                                                        onMouseLeave={(e) => e.currentTarget.style.color = '#fff'}
                                                    >
                                                        Cualquiera puede hacer historia; pero sólo un gran hombre puede escribirla.
                                                    </Link>
                                                </h6>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="col-xl-3 col-lg-4 col-md-6 ps-xl-5 wow fadeInUp" data-wow-delay=".8s">
                                {loading ? (
                                    <p style={{color: 'rgba(255,255,255,0.8)'}}>Cargando información...</p>
                                ) : (
                                    institucion && (
                                        <div className="single-footer-widget">
                                            <div className="widget-head">
                                                <h3 style={{color: '#fff'}}>Contáctos</h3>
                                            </div>
                                            <div className="footer-content">
                                                <ul className="contact-info">
                                                    <li style={{color: 'rgba(255,255,255,0.8)'}}>
                                                        <i className="fa-regular fa-envelope" style={{color: colores.secundario}}></i>
                                                        <span dangerouslySetInnerHTML={{ __html: institucion.institucion_direccion || 'Sin dirección registrada' }} />
                                                    </li>
                                                    <li style={{color: 'rgba(255,255,255,0.8)'}}>
                                                        <i className="fa-regular fa-envelope" style={{color: colores.secundario}}></i>
                                                        <a href={`mailto:${institucion.institucion_correo1}`} style={{color: '#fff'}}
                                                            onMouseEnter={(e) => e.currentTarget.style.color = colores.secundario}
                                                            onMouseLeave={(e) => e.currentTarget.style.color = '#fff'}
                                                        >
                                                            {institucion.institucion_correo1 || 'Sin correo registrado'}
                                                        </a>
                                                    </li>
                                                    <li style={{color: 'rgba(255,255,255,0.8)'}}>
                                                        <i className="fa-solid fa-phone-volume" style={{color: colores.secundario}}></i>
                                                        <a href={`tel:${institucion.institucion_celular1}`} style={{color: '#fff'}}
                                                            onMouseEnter={(e) => e.currentTarget.style.color = colores.secundario}
                                                            onMouseLeave={(e) => e.currentTarget.style.color = '#fff'}
                                                        >
                                                            {institucion.institucion_celular1 || 'Sin teléfono registrado'}
                                                        </a>
                                                    </li>
                                                </ul>
                                            </div>
                                        </div>
                                    )
                                )}
                            </div>
                        </div>
                    </div>
                </div>
                <div className="footer-bottom" style={footerBottomStyle}>
                    <div className="container">
                        <div className="footer-wrapper d-flex align-items-center justify-content-between">
                            <p className="wow fadeInLeft color-2" data-wow-delay=".3s" style={{color: 'rgba(255,255,255,0.8)'}}>
                                © {new Date().getFullYear()} Todos los derechos reservados / {institucion?.institucion_nombre || 'Universidad Pública de El Alto'}
                            </p>
                            <ul className="footer-menu wow fadeInUp" data-wow-delay=".4s">
                                <li>
                                    <p>Terminos y Condiciones</p>
                                </li>
                                <li style={{color: 'rgba(255,255,255,0.4)'}}>|</li>
                                <li>
                                   <p>Política de Privacidad</p>
                                </li>
                                <li style={{color: 'rgba(255,255,255,0.4)'}}>|</li>
                                <li>
                                    <a 
                                        href="https://www.linkedin.com/in/ivan-ancasi-tumiri-a58764393?utm_source=share_via&utm_content=profile&utm_medium=member_android" 
                                        target="_blank" 
                                        rel="noopener noreferrer" 
                                        style={{color: 'rgba(255,255,255,0.8)', textDecoration: 'none', fontSize: '14px', display: 'flex', alignItems: 'center', gap: '5px'}}
                                        onMouseEnter={(e) => e.currentTarget.style.color = '#0077b5'}
                                        onMouseLeave={(e) => e.currentTarget.style.color = 'rgba(255,255,255,0.8)'}
                                    >
                                        <i className="bi bi-linkedin"></i>
                                        <span>Support by @IAT</span>
                                    </a>
                                </li>
                            </ul>
                            <div className="footer-logo-right wow fadeInRight" data-wow-delay=".5s">
                                <img 
                                    src="/assets/img/logoUtic.png"
                                    alt="Logo" 
                                    style={{
                                        height: '100px',
                                        width: 'auto',
                                        objectFit: 'contain',
                                        filter: 'brightness(0) invert(1)',
                                        opacity: 0.9
                                    }}
                                />
                            </div>
                        </div>
                    </div>
                    <a href="#" id="scrollUp" className="scroll-icon" style={scrollUpStyle}>
                        <i className="bi bi-arrow-up"></i>
                    </a>
                 </div>
            </section>
        </div>
    );
};

export default Footer2;