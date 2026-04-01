import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import loadBackgroudImages from "../Common/loadBackgroudImages";
import api from "../../plugins/axios";

const Footer1 = () => {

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
                console.error("Error cargando datos del servicio:", error.message);
            } finally {
                setLoading(false);
            }
        };

        fetchInstitucion();
    }, []);

    const footerBottomStyle = {
        background: colores.primario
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

    const linkHoverColor = colores.secundario;

    return (
        <div>
            <section className="cta-section section-bg section-padding pb-0">
                <div className="rokect-shape float-bob-y">
                    <img style={{width:"250px"}} src="/assets/img/pluma4.png" alt="img" />
                </div>
                <div className="container">
                    <div className="cta-wrapper bg-cover" data-background="/assets/img/fondo4.jpg">
                        <div className="cta-img wow img-custom-anim-left" data-wow-duration="1.5s" data-wow-delay="0.3s">
                            <img 
                                style={{width:"200px"}} 
                                src={institucion?.institucion_logo ? api.getImageUrl(institucion.institucion_logo) : "/assets/img/logo-historia.png"} 
                                alt={institucion?.institucion_nombre || "Logo"} 
                            />
                        </div>
                        <h2 className="wow fadeInUp" data-wow-delay=".3s" style={{color: '#fff'}}>
                            {institucion?.institucion_lema || 'Lema de la carrera'}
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
                                                src={institucion?.institucion_logo ? api.getImageUrl(institucion.institucion_logo) : "/assets/img/logo-historia.png"} 
                                                alt={institucion?.institucion_nombre || "Logo"} 
                                                style={{width:"100px"}}
                                            />
                                        </a>
                                    </div>
                                    <div className="footer-content">
                                        <p style={{color: 'rgba(255,255,255,0.8)'}}>
                                            {institucion?.institucion_descripcion_corta || 'Universidad Pública de El Alto - Comprometidos con la excelencia académica y el desarrollo integral de nuestros estudiantes.'}
                                        </p>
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
                                                onMouseEnter={(e) => e.currentTarget.style.color = linkHoverColor}
                                                onMouseLeave={(e) => e.currentTarget.style.color = 'rgba(255,255,255,0.8)'}
                                            >
                                                <i className="bi bi-arrow-right"></i>
                                                M@E
                                            </Link>
                                        </li>
                                        <li>
                                            <Link to="https://inscripcioneshistoria.upea.bo/" target="_blank" rel="noopener noreferrer" style={{color: 'rgba(255,255,255,0.8)'}}
                                                onMouseEnter={(e) => e.currentTarget.style.color = linkHoverColor}
                                                onMouseLeave={(e) => e.currentTarget.style.color = 'rgba(255,255,255,0.8)'}
                                            >
                                                <i className="bi bi-arrow-right"></i>
                                                Inscripciones
                                            </Link>
                                        </li>
                                        <li>
                                            <Link to="https://historia.upea.edu.bo/" style={{color: 'rgba(255,255,255,0.8)'}}
                                                onMouseEnter={(e) => e.currentTarget.style.color = linkHoverColor}
                                                onMouseLeave={(e) => e.currentTarget.style.color = 'rgba(255,255,255,0.8)'}
                                            >
                                                <i className="bi bi-arrow-right"></i>
                                                Campus Virtual
                                            </Link>
                                        </li>
                                        <li>
                                            <Link to="https://biblioteca.upea.bo/" style={{color: 'rgba(255,255,255,0.8)'}}
                                                onMouseEnter={(e) => e.currentTarget.style.color = linkHoverColor}
                                                onMouseLeave={(e) => e.currentTarget.style.color = 'rgba(255,255,255,0.8)'}
                                            >
                                                <i className="bi bi-arrow-right"></i>
                                                Biblioteca
                                            </Link>
                                        </li>
                                        <li>
                                            <Link to="/contact" style={{color: 'rgba(255,255,255,0.8)'}}
                                                onMouseEnter={(e) => e.currentTarget.style.color = linkHoverColor}
                                                onMouseLeave={(e) => e.currentTarget.style.color = 'rgba(255,255,255,0.8)'}
                                            >
                                                <i className="bi bi-arrow-right"></i>
                                                Contáctanos
                                            </Link>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                            <div className="col-xl-3 col-lg-4 col-md-6 wow fadeInUp" data-wow-delay=".6s">
                                <div className="single-footer-widget">
                                    <div className="widget-head">
                                        <h3 style={{color: '#fff'}}>Noticias</h3>
                                    </div>
                                    <div className="recent-post-area">
                                        <div className="recent-post-items">
                                            <div className="thumb">
                                                <img src="/assets/img/news/pp1.jpg" alt="post-img" />
                                            </div>
                                            <div className="content">
                                                <ul className="post-date">
                                                    <li style={{color: 'rgba(255,255,255,0.8)'}}>
                                                        <i className="fa-solid fa-calendar-days me-2"></i>
                                                        20 Feb, 2024
                                                    </li>
                                                </ul>
                                                <h6>
                                                    <Link to="/blog/blog-details" style={{color: '#fff'}}
                                                        onMouseEnter={(e) => e.currentTarget.style.color = linkHoverColor}
                                                        onMouseLeave={(e) => e.currentTarget.style.color = '#fff'}
                                                    >
                                                        Top 5 Most Famous <br/>
                                                        Technology Trend In 2024
                                                    </Link>
                                                </h6>
                                            </div>
                                        </div>
                                        <div className="recent-post-items mb-0">
                                            <div className="thumb">
                                                <img src="/assets/img/news/pp2.jpg" alt="post-img" />
                                            </div>
                                            <div className="content">
                                                <ul className="post-date">
                                                    <li style={{color: 'rgba(255,255,255,0.8)'}}>
                                                        <i className="fa-solid fa-calendar-days me-2"></i>
                                                        15 Dec, 2024
                                                    </li>
                                                </ul>
                                                <h6>
                                                    <Link to="/blog/blog-details" style={{color: '#fff'}}
                                                        onMouseEnter={(e) => e.currentTarget.style.color = linkHoverColor}
                                                        onMouseLeave={(e) => e.currentTarget.style.color = '#fff'}
                                                    >
                                                        The Surfing Man Will Blow <br/>
                                                        Your Mind   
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
                                                <h3 style={{color: '#fff'}}>Contáctanos</h3>
                                            </div>
                                            <div className="footer-content">
                                                <ul className="contact-info">
                                                    <li style={{color: 'rgba(255,255,255,0.8)'}}>
                                                        <i className="fa-regular fa-envelope" style={{color: colores.secundario}}></i>
                                                        <a href={`mailto:${institucion.institucion_correo1}`} style={{color: '#fff'}}
                                                            onMouseEnter={(e) => e.currentTarget.style.color = linkHoverColor}
                                                            onMouseLeave={(e) => e.currentTarget.style.color = '#fff'}
                                                        >
                                                            {institucion.institucion_correo1 || 'info@upea.bo'}
                                                        </a>
                                                    </li>
                                                    <li style={{color: 'rgba(255,255,255,0.8)'}}>
                                                        <i className="fa-solid fa-phone-volume" style={{color: colores.secundario}}></i>
                                                        <a href={`tel:${institucion.institucion_celular1}`} style={{color: '#fff'}}
                                                            onMouseEnter={(e) => e.currentTarget.style.color = linkHoverColor}
                                                            onMouseLeave={(e) => e.currentTarget.style.color = '#fff'}
                                                        >
                                                            {institucion.institucion_celular1 || '+591-2-2222222'}
                                                        </a>
                                                    </li>
                                                    <li style={{color: 'rgba(255,255,255,0.8)'}}>
                                                        <i className="fa-solid fa-location-dot" style={{color: colores.secundario}}></i>
                                                        <span dangerouslySetInnerHTML={{ __html: institucion.institucion_direccion || 'El Alto, Bolivia' }} />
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

export default Footer1;