"use client";
import React, { useEffect, useState } from 'react';
const ContactInfo1 = () => {
    const [institucion, setInstitucion] = useState(null);
        const [loading, setLoading] = useState(true);
        useEffect(() => {
            const fetchInstitucion = async () => {
                try {
                    const response = await fetch("https://serviciopagina.upea.bo/api/InstitucionUPEA/18");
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
            <section className="contact-section fix section-padding">
            <div className="container">
                <div className="section-title-area">
                    <div className="section-title">
                        <div className="sub-title bg-color-3 wow fadeInUp">
                            <span className="wow fadeInUp">Contáctos</span>
                        </div>
                        <h2 className="text-white wow fadeInUp" data-wow-delay=".3s">
                            Más Información
                        </h2>
                    </div>
                    <p className="white-text wow fadeInUp" data-wow-delay=".5s">
                        Carrera de Historia de la Universidad Pública de El Alto
                    </p>
                </div>
                <div className="contact-wrapper">
                    <div className="row g-4">
                        <div className="col-xl-6">
                            {/* <div className="contact-form-area">
                                <h3>Get in Touch</h3>
                                <form action="#" id="contact-form" method="POST">
                                    <div className="row g-4">
                                        <div className="col-lg-6">
                                            <div className="form-clt">
                                                <input type="text" name="name" id="name" placeholder="Full Name" />
                                            </div>
                                        </div>
                                        <div className="col-lg-6">
                                            <div className="form-clt">
                                                <input type="text" name="email" id="email" placeholder="Email Address" />
                                            </div>
                                        </div>
                                        <div className="col-lg-6">
                                            <div className="form-clt">
                                                <input type="number" name="number" id="number" placeholder="Phone Number" />
                                            </div>
                                        </div>
                                        <div className="col-lg-6">
                                            <div className="form-clt">
                                                <select name="orderby" className="single-select" aria-label="Shop order">
                                                    <option value="subject">Subject</option>
                                                    <option value="complain">Complain</option>
                                                    <option value="greetings">Greetings</option>
                                                    <option value="date">Expire Date</option>
                                                    <option value="price">About Price</option>
                                                    <option value="order">About order</option>
                                                 </select>
                                            </div>
                                        </div>
                                        <div className="col-12">
                                            <div className="form-clt">
                                                <textarea name="message" id="message" placeholder="Messages"></textarea>
                                            </div>
                                        </div>
                                        <div className="col-12">
                                            <div className="form-check">
                                                <input className="form-check-input" type="checkbox" value="" id="flexCheckChecked"  />
                                                <label className="form-check-label" htmlFor="flexCheckChecked">
                                                    Collaboratively formulate principle capital. Progressively evolve user 
                                                </label>
                                            </div>
                                        </div>
                                        <div className="col-lg-12">
                                            <button type="submit" className="theme-btn">
                                                Submit Now
                                                <i className="bi bi-arrow-right ms-1"></i>
                                                
                                            </button>
                                        </div>
                                    </div>
                                </form>
                            </div> */}
                        </div>
                        <div className="col-xl-12">
                        {loading ? (
                                <p>Cargando información...</p>
                            ) : (
                                institucion && (
                            <div className="contact-map">
                                <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d808.0855673239765!2d-68.1941491438708!3d-16.49063054515116!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x915ede3372b35621%3A0xfa90fab01c7793f6!2sJose%20Arzabe%202%2C%20El%20Alto!5e0!3m2!1ses-419!2sbo!4v1743894290959!5m2!1ses-419!2sbo"  loading="lazy"></iframe>
                                <div className="contact-info-wrapper">
                                   <h2>Información de Contácto</h2>
                                   <div className="shape-left">
                                      <svg xmlns="http://www.w3.org/2000/svg" width="29" height="39" viewBox="0 0 29 39"
                                         fill="none">
                                         <path d="M0 0L29 39V0H0Z" fill="#6A47ED" />
                                      </svg>
                                   </div>
                                   <div className="shape-right">
                                      <svg xmlns="http://www.w3.org/2000/svg" width="29" height="39" viewBox="0 0 29 39"
                                         fill="none">
                                         <path d="M29 0L0 39V0H29Z" fill="#6A47ED" />
                                      </svg>
                                   </div>
                                   <div className="contact-info style2">
                                      <div className="icon">
                                      <i className="bi bi-geo-alt-fill"></i>
                                      </div>
                                      <div className="content">
                                         <h3>
                                         <p dangerouslySetInnerHTML={{ __html: institucion.institucion_direccion }} />
                                         </h3>
                                      </div>
                                   </div>
                                   <div className="contact-info style2">
                                      <div className="icon">
                                      <i className="bi bi-telephone-fill"></i>
                                      </div>
                                      <div className="content">
                                         <h3>
                                            <a href="tel:61086660112">{institucion.institucion_celular1}</a>
                                         </h3>
                                      </div>
                                   </div>
                                   <div className="contact-info style2 border-none">
                                      <div className="icon">
                                      <i className="bi bi-envelope-fill"></i>
                                      </div>
                                      <div className="content">
                                         <h3>
                                            <a href="mailto::info@example.com">{institucion.institucion_correo1}</a>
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