"use client";
import React, { useEffect, useState } from 'react';
const ContactInfo2 = () => {
    const [institucion, setInstitucion] = useState(null);
    const [loading, setLoading] = useState(true);
    useEffect(() => {
        const fetchInstitucion = async () => {
            try {
                const response = await fetch("https://serviciopagina.upea.bo/api/InstitucionUPEA/38");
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
        <div>
            <section className="contact-info-section fix section-padding">
                <div className="container">
                    {loading ? (
                        <p>Cargando información...</p>
                    ) : (
                        institucion && (
                            <div className="row g-4">
                                <div className="col-lg-4 col-md-6 wow fadeInUp" data-wow-delay=".3s">
                                    <div className="contact-info-items text-center active">
                                        <div className="icon">
                                            <i className="bi bi-geo-alt-fill"></i>
                                        </div>
                                        <div className="content">
                                            <h3>Dirrección</h3>
                                            <p dangerouslySetInnerHTML={{ __html: institucion.institucion_direccion }} />
                                        </div>
                                    </div>
                                </div>
                                <div className="col-lg-4 col-md-6 wow fadeInUp" data-wow-delay=".5s">
                                    <div className="contact-info-items text-center">
                                        <div className="icon">
                                            <i className="bi bi-envelope-fill"></i>
                                        </div>
                                        <div className="content">
                                            <h3><a href="mailto:info@example.com">Correo Electrónico</a></h3>
                                            <p dangerouslySetInnerHTML={{ __html: institucion.institucion_correo1 }} />
                                        </div>
                                    </div>
                                </div>
                                <div className="col-lg-4 col-md-6 wow fadeInUp" data-wow-delay=".7s">
                                    <div className="contact-info-items text-center">
                                        <div className="icon">
                                            <i className="bi bi-telephone-fill"></i>
                                        </div>
                                        <div className="content">
                                            <h3><a href="tel:+2086660112">Contáctos</a></h3>
                                            <p dangerouslySetInnerHTML={{ __html: institucion.institucion_celular1 }} />
                                            <p dangerouslySetInnerHTML={{ __html: institucion.institucion_celular2 }} />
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
                                        <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d808.0855673239765!2d-68.1941491438708!3d-16.49063054515116!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x915ede3372b35621%3A0xfa90fab01c7793f6!2sJose%20Arzabe%202%2C%20El%20Alto!5e0!3m2!1ses-419!2sbo!4v1743894290959!5m2!1ses-419!2sbo" loading="lazy"></iframe>
                                    </div>
                                </div>
                            </div>
                            <div className="col-lg-6">
                                <div className="contact-content">
                                    <h2>Carrera de Historia</h2>
                                    <p>
                                        La carrera de Historia al servicio de la Comunidad Universitaria.
                                    </p>
                                    {/*  <form id="contact-form" className="contact-form-items">
                                    <div className="row g-4">
                                        <div className="col-lg-6 wow fadeInUp" data-wow-delay=".3s">
                                            <div className="form-clt">
                                                <span>Your name*</span>
                                                <input type="text" name="name" id="name" placeholder="Your Name" />
                                            </div>
                                        </div>
                                        <div className="col-lg-6 wow fadeInUp" data-wow-delay=".5s">
                                            <div className="form-clt">
                                                <span>Your Email*</span>
                                                <input type="text" name="email" id="email" placeholder="Your Email" />
                                            </div>
                                        </div>
                                        <div className="col-lg-12 wow fadeInUp" data-wow-delay=".7s">
                                            <div className="form-clt">
                                                <span>Write Message*</span>
                                                <textarea name="message" id="message" placeholder="Write Message"></textarea>
                                            </div>
                                        </div>
                                        <div className="col-lg-7 wow fadeInUp" data-wow-delay=".9s">
                                            <button type="submit" className="theme-btn">
                                                Send Message <i className="bi bi-arrow-right"></i>
                                            </button>
                                        </div>
                                    </div>
                                </form> */}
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