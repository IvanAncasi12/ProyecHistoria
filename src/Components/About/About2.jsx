"use client";
import React, { useEffect, useState } from 'react';
import { Link } from "react-router-dom";

const About2 = ({ addclass }) => {

    const aboutContent = {
        img: '/assets/img/historiaBol5.jpg',
        subtitle: "Historia",
        title: 'CARRERA DE HISTORIA',
        content: ' We are not just another agency - we are your digital growth partners. With years of industry experience and a passion for innovation, our team is dedicated to delivering measurable results propel your business forward.',
        icon1: 'bi bi-people',
        title2: 'Analytics Reporting',
        content2: 'Collaboratively formulate principle capital. Progressively evolve user',
        icon2: 'bi bi-pie-chart',
        title3: 'Data Guard Sentinel',
        content3: 'Collaboratively formulate principle capital. Progressively evolve user',
    }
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
                                <img style={{ height: "300px" }} src={aboutContent.img} alt="img" className="wow img-custom-anim-left" data-wow-duration="1.5s" data-wow-delay="0.3s" />
                                {/* <div className="box-shape float-bob-y">
                                        <img src="/assets/img/about/box-shape-2.png" alt="img" />
                                    </div> */}
                                {/*  <div className="gap-shape float-bob-x">
                                    <img src="/assets/img/about/grap-2.png" alt="img" />
                                </div> */}
                                {/* <Link to="/about" className="circle-button">
                                <i className="bi bi-arrow-up-right"></i>
                                    <span className="text-circle">
                                        <img src="/assets/img/about/white-text.png" alt="img" />
                                    </span>
                                </Link> */}
                            </div>
                        </div>
                        <div className="col-lg-6">
                            {loading ? (
                                <p>Cargando información...</p>
                            ) : (
                                institucion && (
                                    <div className="about-content">
                                        <div className="section-title">
                                            <div className="sub-title bg-color-2 wow fadeInUp">
                                                <span>{aboutContent.subtitle}</span>
                                            </div>
                                            <h2 className="wow fadeInUp" data-wow-delay=".3s">
                                                {aboutContent.title}
                                            </h2>
                                        </div>
                                        <p className="mt-3 mt-md-0 wow fadeInUp" data-wow-delay=".5s">
                                            <p dangerouslySetInnerHTML={{ __html: institucion.institucion_historia }} />
                                        </p>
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