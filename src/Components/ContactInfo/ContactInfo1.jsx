"use client";
import React, { useEffect, useState } from 'react';
import api from "../../plugins/axios";

const hexToRgb = (hex) => {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result 
        ? `${parseInt(result[1], 16)}, ${parseInt(result[2], 16)}, ${parseInt(result[3], 16)}`
        : '6, 45, 162';
};

const ContactInfo1 = () => {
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

    const subTitleStyle = {
        background: `rgba(${hexToRgb(colores.secundario)}, 0.1)`,
        color: colores.secundario
    };

    const titleStyle = {
        color: '#fff',
        textShadow: `0 2px 10px ${colores.primario}40`
    };

    const textStyle = {
        color: '#fff',
        opacity: 0.9
    };

    const shapeStyle = {
        fill: colores.primario
    };

    const iconStyle = {
        color: colores.secundario
    };

    const linkStyle = {
        color: '#fff'
    };

    return (
        <section className="contact-section fix section-padding">
            <div className="container">
                <div className="section-title-area">
                    <div className="section-title">
                        <div className="sub-title bg-color-3 wow fadeInUp" style={subTitleStyle}>
                            <span className="wow fadeInUp">Contáctos</span>
                        </div>                       {/* ✅ Título con estilo dinámico */}
                        <h2 className="text-white wow fadeInUp" data-wow-delay=".3s" style={titleStyle}>
                            Más Información
                        </h2>
                    </div>                 {/* ✅ Texto con color dinámico */}
                    <p className="white-text wow fadeInUp" data-wow-delay=".5s" style={textStyle}>
                        {loading ? 'Cargando...' : `Carrera de ${institucion?.institucion_nombre?.toUpperCase() || 'HISTORIA'} de la Universidad Pública de El Alto`}
                    </p>
                </div>
                <div className="contact-wrapper">
                    <div className="row g-4">
                        <div className="col-xl-6">                           {/* Formulario comentado (sin cambios) */}
                        </div>
                        <div className="col-xl-12">
                            {loading ? (
                                <p style={{color: '#fff'}}>Cargando información...</p>
                            ) : (
                                institucion && (
                                    <div className="contact-map">
                                        <iframe 
                                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d808.0855673239765!2d-68.1941491438708!3d-16.49063054515116!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x915ede3372b35621%3A0xfa90fab01c7793f6!2sJose%20Arzabe%202%2C%20El%20Alto!5e0!3m2!1ses-419!2sbo!4v1743894290959!5m2!1ses-419!2sbo" 
                                            loading="lazy"
                                            style={{border: `3px solid ${colores.primario}`, borderRadius: '20px'}}
                                        ></iframe>
                                        <div className="contact-info-wrapper" style={{background: colores.primario}}>
                                            <h2 style={{color: '#fff', borderBottom: `1px solid rgba(255,255,255,0.2)`}}>Información de Contácto</h2>
                                           
                                            <div className="shape-left">
                                                <svg xmlns="http://www.w3.org/2000/svg" width="29" height="39" viewBox="0 0 29 39" fill="none">
                                                    <path d="M0 0L29 39V0H0Z" style={shapeStyle} />
                                                </svg>
                                            </div>
                                            <div className="shape-right">
                                                <svg xmlns="http://www.w3.org/2000/svg" width="29" height="39" viewBox="0 0 29 39" fill="none">
                                                    <path d="M29 0L0 39V0H29Z" style={shapeStyle} />
                                                </svg>
                                            </div>
                                            
                                            <div className="contact-info style2">
                                                <div className="icon" style={iconStyle}>
                                                    <i className="bi bi-geo-alt-fill"></i>
                                                </div>
                                                <div className="content">
                                                    <h3 style={linkStyle}>
                                                        <span dangerouslySetInnerHTML={{ __html: institucion.institucion_direccion || 'Sin dirección registrada' }} />
                                                    </h3>
                                                </div>
                                            </div>
                                            
                                            <div className="contact-info style2">
                                                <div className="icon" style={iconStyle}>
                                                    <i className="bi bi-telephone-fill"></i>
                                                </div>
                                                <div className="content">
                                                    <h3>
                                                        <a href={`tel:${institucion.institucion_celular1}`} style={linkStyle}>
                                                            {institucion.institucion_celular1 || 'Sin teléfono registrado'}
                                                        </a>
                                                    </h3>
                                                </div>
                                            </div>

                                            <div className="contact-info style2 border-none">
                                                <div className="icon" style={iconStyle}>
                                                    <i className="bi bi-envelope-fill"></i>
                                                </div>
                                                <div className="content">
                                                    <h3>
                                                        <a href={`mailto:${institucion.institucion_correo1}`} style={linkStyle}>
                                                            {institucion.institucion_correo1 || 'Sin correo registrado'}
                                                        </a>
                                                    </h3>
                                                </div>
                                            </div>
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

export default ContactInfo1;