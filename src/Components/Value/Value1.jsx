"use client";
import React, { useEffect, useState } from 'react';
import api from "../../plugins/axios";

const hexToRgb = (hex) => {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result 
        ? `${parseInt(result[1], 16)}, ${parseInt(result[2], 16)}, ${parseInt(result[3], 16)}`
        : '6, 45, 162';
};

const Value1 = () => {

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

    const titleStyle = {
        color: colores.primario
    };

    const cardStyle = {
        borderLeft: `4px solid ${colores.secundario}`,
        background: `linear-gradient(135deg, rgba(${hexToRgb(colores.primario)}, 0.03), transparent)`
    };

    const headingStyle = {
        color: colores.primario,
        borderBottom: `2px solid ${colores.secundario}`,
        paddingBottom: '10px',
        marginBottom: '15px'
    };

    const contentStyle = {
        color: '#555',
        lineHeight: '1.8'
    };

    return (
        <section className="value-section fix section-padding section-bg pt-0">
            <div className="value-shape">
                <img src="/assets/img/value-shape.png" alt="img" />
            </div>
            <div className="value-shape-2">
                <img src="/assets/img/value-shape-2.png" alt="img" />
            </div>
            <div className="container">
                <div className="section-title text-center wow fadeInUp" data-wow-delay=".3s">
                    <h2 style={titleStyle}>Principios Institucionales</h2>
                </div>
                
                {loading ? (
                    <p style={{textAlign: 'center', color: colores.primario}}>Cargando información...</p>
                ) : (
                    institucion && (
                        <div className="row">
                            <div className="col-xl-4 col-lg-4 col-md-6 wow fadeInUp" data-wow-delay=".2s">
                                <div className="value-box-items" style={cardStyle}>
                                    <div className="content">
                                        <h3 style={headingStyle}>MISIÓN</h3>
                                        <div style={contentStyle} dangerouslySetInnerHTML={{ __html: institucion.institucion_mision || 'Sin misión registrada' }} />
                                    </div>
                                </div>
                            </div>
                            <div className="col-xl-4 col-lg-4 col-md-6 wow fadeInUp" data-wow-delay=".4s">
                                <div className="value-box-items" style={cardStyle}>
                                    <div className="content">
                                        <h3 style={headingStyle}>VISIÓN</h3>
                                        <div style={contentStyle} dangerouslySetInnerHTML={{ __html: institucion.institucion_vision || 'Sin visión registrada' }} />
                                    </div>
                                </div>
                            </div>
                            <div className="col-xl-4 col-lg-4 col-md-6 wow fadeInUp" data-wow-delay=".6s">
                                <div className="value-box-items" style={cardStyle}>
                                    <div className="content">
                                        <h3 style={headingStyle}>OBJETIVOS</h3>
                                        <div style={contentStyle} dangerouslySetInnerHTML={{ __html: institucion.institucion_objetivos || 'Sin objetivos registrados' }} />
                                    </div>
                                </div>
                            </div>
                        </div>
                    )
                )}
            </div>
        </section>
    );
};

export default Value1;