"use client";
import React, { useEffect, useState } from 'react';
import api from "../../plugins/axios";

const hexToRgb = (hex) => {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result 
        ? `${parseInt(result[1], 16)}, ${parseInt(result[2], 16)}, ${parseInt(result[3], 16)}`
        : '6, 45, 162';
};

const ContactInfo2 = () => {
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

    const iconStyle = {
        color: colores.primario,
        fontSize: '40px'
    };

    const titleStyle = {
        color: colores.primario
    };

    const linkStyle = {
        color: '#333'
    };

    const headingStyle = {
        color: colores.primario
    };

    return (
        <div>
            <section className="contact-info-section fix section-padding">
                <div className="container">
                    {loading ? (
                        <p style={{textAlign: 'center', color: colores.primario}}>Cargando información...</p>
                    ) : (
                        institucion && (
                            <div className="row g-4">
                                <div className="col-lg-4 col-md-6 wow fadeInUp" data-wow-delay=".3s">
                                    <div className="contact-info-items text-center active" style={{borderTop: `4px solid ${colores.primario}`}}>
                                        <div className="icon" style={iconStyle}>
                                            <i className="bi bi-geo-alt-fill"></i>
                                        </div>
                                        <div className="content">
                                            <h3 style={titleStyle}>Dirección</h3>
                                            <p dangerouslySetInnerHTML={{ __html: institucion.institucion_direccion || 'Sin dirección registrada' }} />
                                        </div>
                                    </div>
                                </div>
                                <div className="col-lg-4 col-md-6 wow fadeInUp" data-wow-delay=".5s">
                                    <div className="contact-info-items text-center" style={{borderTop: `4px solid ${colores.secundario}`}}>
                                        <div className="icon" style={{...iconStyle, color: colores.secundario}}>
                                            <i className="bi bi-envelope-fill"></i>
                                        </div>
                                        <div className="content">
                                            <h3 style={titleStyle}>
                                                <a href={`mailto:${institucion.institucion_correo1}`} style={linkStyle}>Correo Electrónico</a>
                                            </h3>
                                            <p>
                                                <a href={`mailto:${institucion.institucion_correo1}`} style={linkStyle}>
                                                    {institucion.institucion_correo1 || 'Sin correo registrado'}
                                                </a>
                                            </p>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-lg-4 col-md-6 wow fadeInUp" data-wow-delay=".7s">
                                    <div className="contact-info-items text-center" style={{borderTop: `4px solid ${colores.terciario}`}}>
                                        <div className="icon" style={{...iconStyle, color: colores.terciario}}>
                                            <i className="bi bi-telephone-fill"></i>
                                        </div>
                                        <div className="content">
                                            <h3 style={titleStyle}>
                                                <a href={`tel:${institucion.institucion_celular1}`} style={linkStyle}>Contáctos</a>
                                            </h3>
                                            <p>
                                                <a href={`tel:${institucion.institucion_celular1}`} style={linkStyle}>
                                                    {institucion.institucion_celular1 || ''}
                                                </a>
                                            </p>
                                            {institucion.institucion_celular2 && (
                                                <p>
                                                    <a href={`tel:${institucion.institucion_celular2}`} style={linkStyle}>
                                                        {institucion.institucion_celular2}
                                                    </a>
                                                </p>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )
                    )}
                </div>
            </section>

            <section className="contact-section-33 fix section-padding pt-0">
                <div className="container">
                    <div className="contact-wrapper-2">
                        <div className="row g-4 align-items-center">
                            <div className="col-lg-6">
                                <div className="map-items">
                                    <div className="googpemap">
                                        <iframe 
                                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d808.0855673239765!2d-68.1941491438708!3d-16.49063054515116!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x915ede3372b35621%3A0xfa90fab01c7793f6!2sJose%20Arzabe%202%2C%20El%20Alto!5e0!3m2!1ses-419!2sbo!4v1743894290959!5m2!1ses-419!2sbo" 
                                            loading="lazy"
                                            style={{border: `3px solid ${colores.primario}`, borderRadius: '20px'}}
                                        ></iframe>
                                    </div>
                                </div>
                            </div>
                            <div className="col-lg-6">
                                <div className="contact-content">
                                    <h2 style={headingStyle}>
                                        {institucion?.institucion_nombre?.toUpperCase() || 'Carrera de Historia'}
                                    </h2>
                                    <p style={{color: '#555'}}>
                                        {institucion?.institucion_descripcion_corta || 'La carrera de Historia al servicio de la Comunidad Universitaria.'}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default ContactInfo2;