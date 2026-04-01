"use client";
import React, { useEffect, useState } from 'react';
import { Link } from "react-router-dom";
import api from "../../plugins/axios";

const CaseStudy1 = () => {

    useEffect(() => {
        document.querySelectorAll('.box').forEach(box => {
            box.addEventListener('mouseenter', function () {
                document.querySelectorAll('.box').forEach(b => b.classList.remove('active'));
                this.classList.add('active');
            });
        });
    }, []);

    const [ofertas, setOfertas] = useState([]);
    const [carreraNombre, setCarreraNombre] = useState('HISTORIA');
    const [carreraLogo, setCarreraLogo] = useState('/assets/img/logo-historia.png');
    const [colores, setColores] = useState({
        primario: '#062da2',
        secundario: '#9e5c00',
        terciario: '#23393e'
    });
    
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchData = async () => {
            try {
                setLoading(true);
                setError(null);
                
                const id = api.institucionId;
    
                const [principalRes, recursosRes] = await Promise.allSettled([
                    api.get(`/institucionesPrincipal/${id}`),
                    api.get(`/institucion/${id}/recursos`)
                ]);

                if (principalRes.status === 'fulfilled') {
                    const data = principalRes.value.data?.Descripcion;

                    if (data?.institucion_nombre) {
                        setCarreraNombre(data.institucion_nombre.toUpperCase());
                    }
                    
                    // Logo
                    if (data?.institucion_logo) {
                        setCarreraLogo(api.getImageUrl(data.institucion_logo));
                    }
                    if (data?.colorinstitucion && Array.isArray(data.colorinstitucion) && data.colorinstitucion.length > 0) {
                        const c = data.colorinstitucion[0];
                        setColores({
                            primario: c.color_primario || '#062da2',
                            secundario: c.color_secundario || '#9e5c00',
                            terciario: c.color_terciario || '#23393e'
                        });
                    }
                } else {
                    console.warn('No se pudo cargar datos principales - Usando fallback');
                }

                if (recursosRes.status === 'fulfilled') {
                    const data = recursosRes.value.data?.ofertasAcademicas;
                    
                    if (Array.isArray(data) && data.length > 0) {
                        const activas = data.filter(item => item.ofertas_estado === 1 || item.ofertas_estado === "1");
                        setOfertas(activas.length > 0 ? activas : data);
                    } else {
                        setOfertas([]);
                        console.warn('No hay ofertas académicas disponibles en el servicio');
                    }
                } else {
                    console.warn('No se pudieron cargar las ofertas - Usando fallback');
                    setOfertas([]);
                }
            } catch (err) {
                if (err.response?.status === 404) {
                    console.warn('Endpoint no encontrado - Usando fallback');
                } else if (err.response?.status === 401 || err.response?.status === 403) {
                    console.error('Error de autenticación - Verificar token en .env');
                } else if (err.code === 'ERR_NETWORK') {
                    console.error('Error de red - Verificar conexión o CORS');
                } else {
                    console.error('Error inesperado:', err.message);
                }
                
                setOfertas([]);
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, []);

    const subTitleStyle = {
        background: `linear-gradient(135deg, ${colores.primario}, ${colores.secundario})`,
        color: '#fff'
    };

    const numberStyle = {
        color: colores.secundario,
        textShadow: `0 0 10px ${colores.secundario}40`
    };

    const linkBtnStyle = {
        borderColor: colores.primario,
        color: colores.primario
    };

    const linkBtnHoverStyle = {
        background: colores.primario,
        color: '#fff'
    };

    return (
        <section className="case-study-section fix section-padding">
            <div className="overlay-shape">
                <img src="/assets/img/case-studies/overlay-shape.png" alt="img" />
            </div>
            <div className="left-shape float-bob-x">
                <img src="/assets/img/case-studies/left-shape.png" alt="img" />
            </div>
            <div className="right-shape float-bob-x">
                <img src="/assets/img/case-studies/right-shaape.png" alt="img" />
            </div>
            <div className="container">
                <div className="section-title-area">
                    <div className="section-title">
                        <div className="sub-title wow fadeInUp" style={subTitleStyle}>
                            <span>{carreraNombre}</span>
                        </div>
                        <h2 className="wow fadeInUp" data-wow-delay=".3s" style={{color: colores.primario}}>
                            Ofertas Académicas
                        </h2>
                    </div>
                    <div className="main-button wow fadeInUp" data-wow-delay=".5s">
                        <Link to="/project">
                            <span className="theme-btn" style={{background: colores.terciario, color: '#fff'}}>
                                EXPLORAR MÁS
                            </span>
                            <span className="arrow-btn"><i className="bi bi-arrow-right" style={{color: colores.secundario}}></i></span>
                        </Link>
                    </div>
                </div>
                <div className="case-study-wrapper">
                    <div className="row">
                        <div className="col-xxl-6 wow fadeInUp">
                            <div className="case-study-box-items">
                                <div className="thumb">
                                    <img src="/assets/img/historiaBol2.jpg" alt="img" />
                                    <div className="post-box-items">
                                        <ul>
                                            <li>
                                                <Link to="/project/project-details" style={{color: colores.primario}}>
                                                    Cursos <i className="bi bi-arrow-up-right"></i>
                                                </Link>
                                            </li>
                                            <li>
                                                <Link to="/project/project-details" style={{color: colores.primario}}>
                                                    Convocatorias <i className="bi bi-arrow-up-right"></i>
                                                </Link>
                                            </li>
                                        </ul>
                                        <ul>
                                            <li>
                                                <Link to="/project/project-details" style={{color: colores.primario}}>
                                                    Eventos <i className="bi bi-arrow-up-right"></i>
                                                </Link>
                                            </li>
                                            <li>
                                                <Link to="/project/project-details" style={{color: colores.primario}}>
                                                    Contáctos <i className="bi bi-arrow-up-right"></i>
                                                </Link>
                                            </li>
                                        </ul>
                                    </div>
                                    <h3 className="project-title">
                                        <Link to="/project/project-details">
                                            <img style={{width:"50px"}} src={carreraLogo} alt={carreraNombre} />
                                            CARRERA DE {carreraNombre}
                                        </Link>
                                    </h3>
                                    <span className="number" style={numberStyle}>01</span>
                                </div>
                            </div>
                        </div>
                        <div className="col-xxl-6">
                            <div className="main-box">
                                {loading ? (
                                    <div className="box bg-1 wow fadeInUp" style={{padding: "20px", minHeight: "150px", borderLeft: `4px solid ${colores.secundario}`}}>
                                        <p style={{color: colores.primario}}>Cargando ofertas...</p>
                                    </div>
                                ) : ofertas.length > 0 ? (
                                    ofertas.map((user, index) => (
                                        <div 
                                            key={user.ofertas_id || index} 
                                            className="box bg-1 wow fadeInUp"
                                            style={{
                                                borderLeft: `4px solid ${colores.secundario}`,
                                                borderTop: `2px solid ${colores.primario}`
                                            }}
                                        >
                                            <div className="title-items">
                                                <h3>
                                                    <Link to="/project/project-details" style={{color: colores.primario}}>
                                                        <span dangerouslySetInnerHTML={{ __html: user.ofertas_titulo || 'Sin título' }} />
                                                    </Link>
                                                </h3>
                                                <span className="number" style={numberStyle}>0{index + 2}</span>
                                            </div>
                                            <span className="number-hover" style={{color: colores.terciario}}>01</span>
                                            <div className="project-content">
                                                <h3>
                                                    <Link to="/project/project-details" style={{color: colores.primario}}>
                                                        <span dangerouslySetInnerHTML={{ __html: user.ofertas_titulo || 'Sin título' }} />
                                                    </Link>
                                                </h3>
                                                <div 
                                                    dangerouslySetInnerHTML={{ __html: user.ofertas_descripcion || '<p>Sin descripción disponible</p>' }} 
                                                    style={{color: '#555'}}
                                                />
                                                <Link 
                                                    to="/contact" 
                                                    className="link-btn"
                                                    style={linkBtnStyle}
                                                    onMouseEnter={(e) => {
                                                        Object.assign(e.currentTarget.style, linkBtnHoverStyle);
                                                    }}
                                                    onMouseLeave={(e) => {
                                                        Object.assign(e.currentTarget.style, linkBtnStyle);
                                                    }}
                                                >
                                                    <span dangerouslySetInnerHTML={{ __html: user.ofertas_referencia || 'Más información' }} />
                                                </Link>
                                            </div>
                                        </div>
                                    ))
                                ) : (
                                    <div 
                                        className="box bg-1 wow fadeInUp" 
                                        style={{
                                            padding: "20px",
                                            borderLeft: `4px solid ${colores.secundario}`,
                                            background: `linear-gradient(135deg, rgba(${hexToRgb(colores.primario)}, 0.05), transparent)`
                                        }}
                                    >
                                        <h3>
                                            <Link to="/contact" style={{color: colores.primario}}>Próximamente</Link>
                                        </h3>
                                        <span className="number" style={numberStyle}>02</span>
                                        <span className="number-hover" style={{color: colores.terciario}}>01</span>
                                        <div className="project-content">
                                            <p style={{color: '#555'}}>Las ofertas académicas se actualizarán próximamente.</p>
                                            <Link to="/contact" className="link-btn" style={linkBtnStyle}>
                                                Contáctanos <i className="bi bi-arrow-right"></i>
                                            </Link>
                                        </div>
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

const hexToRgb = (hex) => {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result 
        ? `${parseInt(result[1], 16)}, ${parseInt(result[2], 16)}, ${parseInt(result[3], 16)}`
        : '6, 45, 162';
};

export default CaseStudy1;