"use client";
import React, { useEffect, useState } from 'react';
import { Link } from "react-router-dom";
import loadBackgroudImages from "../Common/loadBackgroudImages";

const Footer2 = () => {

    useEffect(() => {
        loadBackgroudImages();
    }, []);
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
        <div>
            <section className="cta-section section-padding pb-0">
                <div className="rokect-shape float-bob-y">
                    <img style={{ width: "250px" }} src="/assets/img/pluma4.png" alt="img" />
                </div>
                <div className="container">
                    <div className="cta-wrapper bg-cover" data-background="/assets/img/fondo3.jpg">
                        <div className="cta-img wow img-custom-anim-left" data-wow-duration="1.5s" data-wow-delay="0.3s">
                            <img style={{ width: "200px" }} src="/assets/img/logo-historia.png" alt="img" />
                        </div>
                        <h2 className="wow fadeInUp" data-wow-delay=".3s">
                            LEMA DE LA CARRERA
                        </h2>
                        {/* <div className="main-button wow fadeInUp" data-wow-delay=".5s">
                        <Link to="/contact"> <span className="theme-btn"> talk TO  A SPECIALIST </span><span className="arrow-btn"> <i className="bi bi-arrow-right"></i></span></Link>
                    </div> */}
                    </div>
                </div>
            </section>

            <section className="footer-section footer-bg fix">
                <div className="container">
                    <div className="footer-widgets-wrapper">
                        <div className="row">
                            <div className="col-xl-3 col-lg-4 col-md-6 wow fadeInUp" data-wow-delay=".2s">
                                <div className="single-footer-widget">
                                    <div className="widget-head">
                                        <a href="/">
                                            <img style={{ width: "100px" }} src="/assets/img/logo-historia.png" alt="img" />
                                        </a>
                                    </div>
                                    <div className="widget-head">
                                        <a href="/">
                                            <img style={{ width: "100px" }} src="/assets/img/logo-utic.png" alt="img" />
                                        </a>
                                    </div>
                                    <div className="footer-content">

                                        <div className="social-icon d-flex align-items-center">
                                            <a href="#"><i className="bi bi-facebook"></i></a>
                                            <a href="#"><i className="bi bi-twitter"></i></a>
                                            <a href="#"><i className="bi bi-youtube"></i></a>
                                            <a href="#"><i className="bi bi-linkedin"></i></a>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="col-xl-3 col-lg-4 col-md-6 ps-lg-5 wow fadeInUp" data-wow-delay=".4s">
                                <div className="single-footer-widget">
                                    <div className="widget-head">
                                        <h3>Enlaces</h3>
                                    </div>
                                    <ul className="list-area">
                                        <li>
                                            <Link to="/about">
                                                <i className="bi bi-arrow-right"></i>
                                                M@E
                                            </Link>
                                        </li>
                                        <li>
                                            <Link to="/service">
                                                <i className="bi bi-arrow-right"></i>
                                                Inscripciones
                                            </Link>
                                        </li>
                                        <li>
                                            <Link to="/blog">
                                                <i className="bi bi-arrow-right"></i>
                                                Campus Virtual
                                            </Link>
                                        </li>
                                        <li>
                                            <Link to="/faq">
                                                <i className="bi bi-arrow-right"></i>
                                                Biblioteca
                                            </Link>
                                        </li>

                                    </ul>
                                </div>
                            </div>
                            <div className="col-xl-3 col-lg-4 col-md-6 wow fadeInUp" data-wow-delay=".6s">
                                <div className="single-footer-widget">
                                    <div className="widget-head">
                                        <h3>Histórico</h3>
                                    </div>
                                    <div className="recent-post-area">
                                        <div className="recent-post-items">
                                            <div className="thumb">
                                                <img src="/assets/img/historiaBol1.jpg" alt="post-img" />
                                            </div>
                                            <div className="content">
                                                <ul className="post-date">
                                                    <li>
                                                        <i className="fa-solid fa-calendar-days me-2"></i>
                                                        Aristóteles / Filósofo griego.
                                                    </li>
                                                </ul>
                                                <h6>
                                                    <Link to="/blog/blog-details">
                                                        "La historia cuenta lo que sucedió; la poesía lo que debía suceder."
                                                    </Link>
                                                </h6>
                                            </div>
                                        </div>
                                        <div className="recent-post-items mb-0">
                                            <div className="thumb">
                                                <img src="/assets/img/historiaBol3.jpg" alt="post-img" />
                                            </div>
                                            <div className="content">
                                                <ul className="post-date">
                                                    <li>
                                                        <i className="fa-solid fa-calendar-days me-2"></i>
                                                        Oscar Wilde
                                                    </li>
                                                </ul>
                                                <h6>
                                                    <Link to="/blog/blog-details">
                                                        Cualquiera puede hacer historia; pero sólo un gran hombre puede escribirla.
                                                    </Link>
                                                </h6>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="col-xl-3 col-lg-4 col-md-6 ps-xl-5 wow fadeInUp" data-wow-delay=".8s">
                                {loading ? (
                                    <p>Cargando información...</p>
                                ) : (
                                    institucion && (
                                        <div className="single-footer-widget">
                                            <div className="widget-head">
                                                <h3>Contáctos</h3>
                                            </div>
                                            <div className="footer-content">
                                                <ul className="contact-info">
                                                    <li>
                                                        <i className="fa-regular fa-envelope"></i>
                                                        <a href="#"><p dangerouslySetInnerHTML={{ __html: institucion.institucion_direccion }} /></a>
                                                    </li>
                                                    <li>
                                                        <i className="fa-regular fa-envelope"></i>
                                                        <a href="#"><p dangerouslySetInnerHTML={{ __html: institucion.institucion_correo1 }} /></a>
                                                    </li>
                                                    <li>
                                                        <i className="fa-solid fa-phone-volume"></i>
                                                        <a href="#">{institucion.institucion_celular1}</a>
                                                    </li>
                                                </ul>
                                                {/* <div className="footer-input">
                                        <input type="email" id="email2" placeholder="Your email address" /> 
                                        <button className="newsletter-btn" type="submit">
                                        <i className="bi bi-arrow-right"></i>
                                        </button>
                                    </div>
                                    <div className="form-check">
                                        <input className="form-check-input" type="checkbox"  id="flexCheckChecked"  />
                                        <label className="form-check-label" htmlFor="flexCheckChecked">
                                            I agree to the <a href="#">Privacy Policy.</a>
                                        </label>
                                    </div> */}
                                            </div>
                                        </div>
                                    )
                                )}
                            </div>
                        </div>
                    </div>
                </div>
                <div className="footer-bottom">
                    <div className="container">
                        <div className="footer-wrapper d-flex align-items-center justify-content-between">
                            <p className="wow fadeInLeft color-2" data-wow-delay=".3s">
                                © Todos los derechos reservados / Universidad Pública de El Alto
                            </p>
                            <ul className="footer-menu wow fadeInRight" data-wow-delay=".5s">
                                <li>
                                    <a href="https://utic.upea.bo/" target='_blank'>
                                        U-TIC
                                    </a>
                                </li>
                                <li>
                                    <a href="#" target='_blank'>
                                        ETC
                                    </a>
                                </li>
                            </ul>
                        </div>
                    </div>
                    <a href="#" id="scrollUp" className="scroll-icon">
                        <i className="bi bi-arrow-up"></i>
                    </a>
                </div>
            </section>

        </div>
    );
};

export default Footer2;