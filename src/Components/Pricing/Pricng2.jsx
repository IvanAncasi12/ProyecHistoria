"use client";
import React, { useEffect, useState } from 'react';
import loadBackgroudImages from "../Common/loadBackgroudImages";
import api from "../../plugins/axios";
import PricingCard from "../Card/PricingCard";

const hexToRgb = (hex) => {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result 
        ? `${parseInt(result[1], 16)}, ${parseInt(result[2], 16)}, ${parseInt(result[3], 16)}`
        : '6, 45, 162';
};

const Pricng2 = () => {

    useEffect(() => {
        loadBackgroudImages();
    }, []);

    const [enlaces, setEnlaces] = useState([]);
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
                
                const [principalRes, enlacesRes] = await Promise.allSettled([
                    api.get(`/institucionesPrincipal/${id}`),
                    api.get(`/institucion/${id}/recursos`)
                ]);

                if (principalRes.status === 'fulfilled') {
                    const data = principalRes.value.data?.Descripcion;
                    if (data?.institucion_nombre) {
                        setCarreraNombre(data.institucion_nombre.toUpperCase());
                    }
                    if (data?.colorinstitucion?.[0]) {
                        const c = data.colorinstitucion[0];
                        setColores({
                            primario: c.color_primario || '#062da2',
                            secundario: c.color_secundario || '#9e5c00',
                            terciario: c.color_terciario || '#23393e'
                        });
                    }
                }

                if (enlacesRes.status === 'fulfilled') {
                    const data = enlacesRes.value.data;
                    const linksDelServicio = data?.linksExternoInterno || [];
                    
                    if (Array.isArray(linksDelServicio) && linksDelServicio.length > 0) {
                        const activos = linksDelServicio.filter(link => 
                            link.estado === 1 || link.estado === "1"
                        );
                        
                        const enlacesCombinados = [
                            {
                                id: 'mae-hardcoded',
                                nombre: 'M@E',
                                descripcion: 'Sistema de Matriculación Universitaria',
                                url: 'https://matriculacion.upea.bo/6e56c5c3766bda500b0c353c32bfa6d36fc48c6e',
                                imagen: '/assets/img/logo-maeupea.png',
                                esHardcoded: true
                            },
                            ...activos.map(link => ({
                                id: link.id_link,
                                nombre: link.nombre,
                                descripcion: link.tipo || 'Enlace externo',
                                url: link.url_link,
                                imagen: link.imagen?.startsWith('http') 
                                    ? link.imagen 
                                    : api.getImageUrl(link.imagen),
                                esHardcoded: false
                            }))
                        ];
                        
                        setEnlaces(enlacesCombinados);
                    } else {
                        setEnlaces([{
                            id: 'mae-hardcoded',
                            nombre: 'M@E',
                            descripcion: 'Sistema de Matriculación Universitaria',
                            url: 'https://matriculacion.upea.bo/6e56c5c3766bda500b0c353c32bfa6d36fc48c6e',
                            imagen: '/assets/img/logo-maeupea.png',
                            esHardcoded: true
                        }]);
                    }
                }
            } catch (error) {
                console.warn('Error:', error.message);
                setEnlaces([{
                    id: 'mae-hardcoded',
                    nombre: 'M@E',
                    descripcion: 'Sistema de Matriculación Universitaria',
                    url: 'https://matriculacion.upea.bo/6e56c5c3766bda500b0c353c32bfa6d36fc48c6e',
                    imagen: '/assets/img/logo-maeupea.png',
                    esHardcoded: true
                }]);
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

    const titleStyle = { color: colores.primario };

    const imageStyle = {
        width: '100%',
        maxWidth: '400px',
        height: 'auto',
        objectFit: 'contain',
        display: 'block',
        margin: '0 auto'
    };

    return (
        <section className="pricing-section fix section-padding">
            <div className="container">
                <div className="section-title-area">
                    <div className="section-title">
                        <div className="sub-title bg-color-2 wow fadeInUp" style={subTitleStyle}>
                            <span>{carreraNombre}</span>
                        </div>
                        <h2 className="wow fadeInUp" data-wow-delay=".3s" style={titleStyle}>
                            Enlaces a los Sistemas
                        </h2>
                        
                    </div>
                </div>
                
                <div className="tab-content">
                    <div className="tab-pane active" role="tabpanel">
                        <div className="row g-4">
                            {loading ? (
                                Array(3).fill(0).map((_, i) => (
                                    <div key={i} className="col-xl-4 col-lg-6 col-md-6 wow fadeInUp" data-wow-delay={`${0.3 + i * 0.2}s`}>
                                        <div className="pricing-box-items" style={{padding: "30px", textAlign: "center", minHeight: "350px", border: `2px solid ${colores.primario}`}}>
                                            <p style={{color: colores.primario}}>Cargando enlaces...</p>
                                        </div>
                                    </div>
                                ))
                            ) : enlaces.length > 0 ? (
                                enlaces.map((enlace, index) => (
                                    <div key={enlace.id || index} className="col-xl-4 col-lg-6 col-md-6 wow fadeInUp" data-wow-delay={`${0.3 + index * 0.2}s`}>
                                        <div className="icon">
                                            <img 
                                                style={imageStyle}
                                                className="text-center" 
                                                src={enlace.imagen} 
                                                alt={enlace.nombre}
                                                loading="lazy"
                                            />
                                        </div>
                                        <PricingCard
                                            addclass={`pricing-box-items ${index === 1 ? 'style-2' : ''}`}
                                            title={enlace.nombre}
                                            FeatureList={[enlace.descripcion]}
                                            btnurl={enlace.url}
                                            btnname={enlace.nombre.toUpperCase()}
                                            btnTarget="_blank"
                                            btnRel="noopener noreferrer"
                                        />
                                    </div>
                                ))
                            ) : (
                                <div className="col-12 text-center">
                                    <p style={{color: colores.primario, fontSize: '18px'}}>Próximamente</p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Pricng2;