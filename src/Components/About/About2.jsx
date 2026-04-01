"use client";
import React, { useEffect, useState } from 'react';
import { Link } from "react-router-dom";
import api from "../../plugins/axios";

const hexToRgb = (hex) => {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result 
        ? `${parseInt(result[1], 16)}, ${parseInt(result[2], 16)}, ${parseInt(result[3], 16)}`
        : '6, 45, 162';
};

const About2 = ({ addclass }) => {

    const aboutContent = {
        img: '/assets/img/historiaBol5.jpg',
        subtitle: "Historia",
        title: 'CARRERA DE HISTORIA',
        content: 'We are not just another agency...',
        icon1: 'bi bi-people',
        title2: 'Analytics Reporting',
        content2: 'Collaboratively formulate principle capital...',
        icon2: 'bi bi-pie-chart',
        title3: 'Data Guard Sentinel',
        content3: 'Collaboratively formulate principle capital...',
    }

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
        color: colores.primario
    };

    return (
        <section className={addclass}>
            <div className="bg-shape">
                <img src="/assets/img/about/bg-shape-2.png" alt="img" />
            </div>
            <div className="right-shape float-bob-x">
                <img src="/assets/img/case-studies/right-shaape.png" alt="img" />
            </div>
            <div className="container">
                <div className="about-wrapper-2">
                    <div className="row g-4">
                        <div className="col-lg-6">
                            <div className="about-image">
                                <img 
                                    style={{ height: "300px" }} 
                                    src={institucion?.institucion_logo_portada || aboutContent.img} 
                                    alt="img" 
                                    className="wow img-custom-anim-left" 
                                    data-wow-duration="1.5s" 
                                    data-wow-delay="0.3s" 
                                />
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
                                                <span>{institucion.institucion_nombre?.toUpperCase() || aboutContent.subtitle}</span>
                                            </div>
                                            <h2 className="wow fadeInUp" data-wow-delay=".3s" style={titleStyle}>
                                                {institucion.institucion_nombre?.toUpperCase() || aboutContent.title}
                                            </h2>
                                        </div>
                                        <div className="mt-3 mt-md-0 wow fadeInUp" data-wow-delay=".5s">
                                            <div dangerouslySetInnerHTML={{ __html: institucion.institucion_historia || aboutContent.content }} />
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

export default About2;