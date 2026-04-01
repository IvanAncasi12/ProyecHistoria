"use client";
import React, { useEffect, useState } from 'react';
import { Link } from "react-router-dom";
import api from "../../plugins/axios";

// Eventos para home 
const hexToRgb = (hex) => {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result 
        ? `${parseInt(result[1], 16)}, ${parseInt(result[2], 16)}, ${parseInt(result[3], 16)}`
        : '6, 45, 162';
};

const Blog1 = () => {

    const [eventos, setEventos] = useState([]);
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
                
                const [principalRes, eventosRes] = await Promise.allSettled([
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

                if (eventosRes.status === 'fulfilled') {
                    const data = eventosRes.value.data?.upea_evento;
                    
                    if (Array.isArray(data) && data.length > 0) {
                        // Filtrar solo eventos activos
                        const activos = data.filter(evento => evento.evento_estado === 1 || evento.evento_estado === "1");
                        setEventos(activos.length > 0 ? activos : data);
                    } else {
                        setEventos([]);
                        console.warn('No hay eventos disponibles en el servicio');
                    }
                }
            } catch (error) {
                console.warn('Usando fallback - Servicio no disponible:', error.message);
                setEventos([]);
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

    const svgStyle = {
        fill: colores.primario
    };

    const linkStyle = {
        color: colores.primario
    };

    return (
        <section className="news-section section-padding section-bg">
            <div className="left-shape">
                <img src="/assets/img/news/left-shape.png" alt="img" />
            </div>
            <div className="container">
                <div className="section-title text-center">
                    <div className="sub-title bg-color-2 wow fadeInUp" style={subTitleStyle}>
                        <span>{carreraNombre}</span>
                    </div>
                    <h2 className="wow fadeInUp" data-wow-delay=".3s" style={titleStyle}>
                        Eventos
                    </h2>
                </div>
            </div>
            <div className="container-fluid">
                <div className="row">
                    {loading ? (
                        // Estado de carga
                        Array(4).fill(0).map((_, i) => (
                            <div key={i} className="col-xl-3 col-lg-6 col-md-6">
                                <div className="news-box-items" style={{padding: "20px", textAlign: "center", minHeight: "200px"}}>
                                    <p>Cargando eventos...</p>
                                </div>
                            </div>
                        ))
                    ) : eventos.length > 0 ? (
                        eventos.slice(0, 4).map((evento, index) => {
                            const imageUrl = evento.evento_imagen?.startsWith('http') 
                                ? evento.evento_imagen 
                                : api.getImageUrl(evento.evento_imagen);
                            
                            return (
                                <div key={evento.evento_id || index} className="col-xl-3 col-lg-6 col-md-6">
                                    <div className="news-box-items">
                                        <div className="news-image wow img-custom-anim-top" data-wow-duration="1.5s" data-wow-delay="0.2s">
                                            <img src={imageUrl} alt={evento.evento_titulo} />
                                        </div>
                                        <div className="news-content">
                                            <ul className="post-cat">
                                                <li>
                                                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="none" style={svgStyle}>
                                                        <path d="M5.33398 3.83301C5.06065 3.83301 4.83398 3.60634 4.83398 3.33301V1.33301C4.83398 1.05967 5.06065 0.833008 5.33398 0.833008C5.60732 0.833008 5.83398 1.05967 5.83398 1.33301V3.33301C5.83398 3.60634 5.60732 3.83301 5.33398 3.83301ZM10.6673 3.83301C10.394 3.83301 10.1673 3.60634 10.1673 3.33301V1.33301C10.1673 1.05967 10.394 0.833008 10.6673 0.833008C10.9407 0.833008 11.1673 1.05967 11.1673 1.33301V3.33301C11.1673 3.60634 10.9407 3.83301 10.6673 3.83301ZM5.66732 9.66634C5.58065 9.66634 5.49398 9.64634 5.41398 9.61301C5.32732 9.57967 5.26065 9.53301 5.19398 9.47301C5.07398 9.34634 5.00065 9.17968 5.00065 8.99967C5.00065 8.91301 5.02065 8.82634 5.05398 8.74634C5.08732 8.66634 5.13398 8.59301 5.19398 8.52634C5.26065 8.46634 5.32732 8.41967 5.41398 8.38634C5.65398 8.28634 5.95398 8.33967 6.14065 8.52634C6.26065 8.65301 6.33398 8.82634 6.33398 8.99967C6.33398 9.03967 6.32732 9.08634 6.32065 9.13301C6.31398 9.17301 6.30065 9.21301 6.28065 9.25301C6.26732 9.29301 6.24732 9.33301 6.22065 9.37301C6.20065 9.40634 6.16732 9.43967 6.14065 9.47301C6.01398 9.59301 5.84065 9.66634 5.66732 9.66634ZM8.00065 9.66634C7.91398 9.66634 7.82732 9.64634 7.74732 9.61301C7.66065 9.57967 7.59398 9.53301 7.52732 9.47301C7.40732 9.34634 7.33398 9.17968 7.33398 8.99967C7.33398 8.91301 7.35398 8.82634 7.38732 8.74634C7.42065 8.66634 7.46732 8.59301 7.52732 8.52634C7.59398 8.46634 7.66065 8.41967 7.74732 8.38634C7.98732 8.27967 8.28732 8.33967 8.47398 8.52634C8.59398 8.65301 8.66732 8.82634 8.66732 8.99967C8.66732 9.03967 8.66065 9.08634 8.65398 9.13301C8.64732 9.17301 8.63398 9.21301 8.61398 9.25301C8.60065 9.29301 8.58065 9.33301 8.55398 9.37301C8.53398 9.40634 8.50065 9.43967 8.47398 9.47301C8.34732 9.59301 8.17398 9.66634 8.00065 9.66634ZM10.334 9.66634C10.2473 9.66634 10.1607 9.64634 10.0807 9.61301C9.99398 9.57967 9.92732 9.53301 9.86065 9.47301L9.78065 9.37301C9.7554 9.33586 9.73522 9.2955 9.72065 9.25301C9.70139 9.21523 9.68791 9.17478 9.68065 9.13301C9.67398 9.08634 9.66732 9.03967 9.66732 8.99967C9.66732 8.82634 9.74065 8.65301 9.86065 8.52634C9.92732 8.46634 9.99398 8.41967 10.0807 8.38634C10.3273 8.27967 10.6207 8.33967 10.8073 8.52634C10.9273 8.65301 11.0007 8.82634 11.0007 8.99967C11.0007 9.03967 10.994 9.08634 10.9873 9.13301C10.9806 9.17301 10.9673 9.21301 10.9473 9.25301C10.934 9.29301 10.914 9.33301 10.8873 9.37301C10.8673 9.40634 10.834 9.43967 10.8073 9.47301C10.6806 9.59301 10.5073 9.66634 10.334 9.66634ZM5.66732 11.9997C5.58065 11.9997 5.49398 11.9797 5.41398 11.9463C5.33398 11.913 5.26065 11.8663 5.19398 11.8063C5.07398 11.6797 5.00065 11.5063 5.00065 11.333C5.00065 11.2463 5.02065 11.1597 5.05398 11.0797C5.08732 10.993 5.13398 10.9197 5.19398 10.8597C5.44065 10.613 5.89398 10.613 6.14065 10.8597C6.26065 10.9863 6.33398 11.1597 6.33398 11.333C6.33398 11.5063 6.26065 11.6797 6.14065 11.8063C6.01398 11.9263 5.84065 11.9997 5.66732 11.9997ZM8.00065 11.9997C7.82732 11.9997 7.65398 11.9263 7.52732 11.8063C7.40732 11.6797 7.33398 11.5063 7.33398 11.333C7.33398 11.2463 7.35398 11.1597 7.38732 11.0797C7.42065 10.993 7.46732 10.9197 7.52732 10.8597C7.77398 10.613 8.22732 10.613 8.47398 10.8597C8.53398 10.9197 8.58065 10.993 8.61398 11.0797C8.64732 11.1597 8.66732 11.2463 8.66732 11.333C8.66732 11.5063 8.59398 11.6797 8.47398 11.8063C8.34732 11.9263 8.17398 11.9997 8.00065 11.9997ZM10.334 11.9997C10.1607 11.9997 9.98732 11.9263 9.86065 11.8063C9.79896 11.7437 9.75125 11.6687 9.72065 11.5863C9.68732 11.5063 9.66732 11.4197 9.66732 11.333C9.66732 11.2463 9.68732 11.1597 9.72065 11.0797C9.75398 10.993 9.80065 10.9197 9.86065 10.8597C10.014 10.7063 10.2473 10.633 10.4607 10.6797C10.5073 10.6863 10.5473 10.6997 10.5873 10.7197C10.6273 10.733 10.6673 10.753 10.7073 10.7797C10.7407 10.7997 10.774 10.833 10.8073 10.8597C10.9273 10.9863 11.0007 11.1597 11.0007 11.333C11.0007 11.5063 10.9273 11.6797 10.8073 11.8063C10.6806 11.9263 10.5073 11.9997 10.334 11.9997ZM13.6673 6.55967H2.33398C2.06065 6.55967 1.83398 6.33301 1.83398 6.05967C1.83398 5.78634 2.06065 5.55967 2.33398 5.55967H13.6673C13.9406 5.55967 14.1673 5.78634 14.1673 6.05967C14.1673 6.33301 13.9406 6.55967 13.6673 6.55967Z" fill={colores.primario}/>
                                                        <path d="M10.6676 15.1663H5.33431C2.90098 15.1663 1.50098 13.7663 1.50098 11.333V5.66634C1.50098 3.23301 2.90098 1.83301 5.33431 1.83301H10.6676C13.101 1.83301 14.501 3.23301 14.501 5.66634V11.333C14.501 13.7663 13.101 15.1663 10.6676 15.1663ZM5.33431 2.83301C3.42764 2.83301 2.50098 3.75967 2.50098 5.66634V11.333C2.50098 13.2397 3.42764 14.1663 5.33431 14.1663H10.6676C12.5743 14.1663 13.501 13.2397 13.501 11.333V5.66634C13.501 3.75967 12.5743 2.83301 10.6676 2.83301H5.33431Z" fill={colores.primario}/>
                                                    </svg>
                                                    <span dangerouslySetInnerHTML={{ __html: evento.evento_fecha || 'Sin fecha' }} />
                                                </li>
                                            </ul>
                                            <h5>
                                                <a 
                                                    href={evento.evento_url || '#'} 
                                                    target="_blank" 
                                                    rel="noopener noreferrer"
                                                    style={linkStyle}
                                                >
                                                    <span dangerouslySetInnerHTML={{ __html: evento.evento_titulo || 'Sin título' }} />
                                                </a>
                                            </h5>
                                        </div>
                                    </div>
                                </div>
                            );
                        })
                    ) : (
                        Array(4).fill(0).map((_, i) => (
                            <div key={i} className="col-xl-3 col-lg-6 col-md-6">
                                <div className="news-box-items">
                                    <div className="news-content" style={{textAlign: "center", padding: "20px"}}>
                                        <p style={{color: colores.primario}}>Próximamente</p>
                                    </div>
                                </div>
                            </div>
                        ))
                    )}       
                </div>
            </div>
        </section>
    );
};

export default Blog1;