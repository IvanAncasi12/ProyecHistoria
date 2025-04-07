"use client";
import React, { useEffect, useState } from 'react';
const Value1 = () => {

    /*  const chooseContent = [
         {iconclass:'bi bi-people', title:'Integrity', content:'Collaboratively formulate principle capital. Progressively evolve user revolutionary hosting services.'},
         {iconclass:'bi bi-pie-chart', title:'Simplicity', content:'Collaboratively formulate principle capital. Progressively evolve user revolutionary hosting services.'},
         {iconclass:'bi bi-cloudy', title:'Performance', content:'Collaboratively formulate principle capital. Progressively evolve user revolutionary hosting services.'},
         {iconclass:'bi bi-check-circle', title:'Integrity', content:'Collaboratively formulate principle capital. Progressively evolve user revolutionary hosting services.'},
       ];  */
    const [institucion, setInstitucion] = useState(null);
    const [loading, setLoading] = useState(true);
    useEffect(() => {
        const fetchInstitucion = async () => {
            try {
                const response = await fetch("https://serviciopagina.upea.bo/api/InstitucionUPEA/40");
                const data = await response.json();
                setInstitucion(data.Descripcion);
            } catch (error) {
                console.error("Error al obtener datos:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchInstitucion();
    }, []);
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
                    <h2>Principios Institucionales</h2>
                </div>
                {loading ? (
                    <p>Cargando información...</p>
                ) : (
                    institucion && (
                        <>
                            <div className="row">
                                <div className="col-xl-4 col-lg-4 col-md-6 wow fadeInUp" data-wow-delay=".2s">
                                    <div className="value-box-items">
                                        <div className="content">
                                            <h3>MISIÓN</h3>
                                            <p dangerouslySetInnerHTML={{ __html: institucion.institucion_mision }} />
                                        </div>
                                    </div>
                                </div>
                                <div className="col-xl-4 col-lg-4 col-md-6 wow fadeInUp" data-wow-delay=".2s">
                                    <div className="value-box-items">
                                        <div className="content">
                                            <h3>VISIÓN</h3>
                                            <p dangerouslySetInnerHTML={{ __html: institucion.institucion_vision }} />
                                        </div>
                                    </div>
                                </div>
                                <div className="col-xl-4 col-lg-4 col-md-6 wow fadeInUp" data-wow-delay=".2s">
                                    <div className="value-box-items">
                                        <div className="content">
                                            <h3>OBJETIVOS</h3>
                                            <p dangerouslySetInnerHTML={{ __html: institucion.institucion_objetivos }} />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </>
                    )
                )}
            </div>
        </section>
    );
};

export default Value1;