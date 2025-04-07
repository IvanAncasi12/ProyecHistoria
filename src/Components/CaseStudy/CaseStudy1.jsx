"use client";
import React, { useEffect, useState } from 'react';
import { Link } from "react-router-dom";

const CaseStudy1 = () => {

    useEffect(() => {
        document.querySelectorAll('.box').forEach(box => {
            box.addEventListener('mouseenter', function () {
                document.querySelectorAll('.box').forEach(b => b.classList.remove('active'));
                this.classList.add('active');
            });
        });
    }, []);
const [users, setUsers] = useState([]);
      useEffect(() => {
          const fetchUsers = async () => {
              try {
                  const response = await fetch("https://serviciopagina.upea.bo/api/OfertasAcademicasAll/40");
                  const data = await response.json();
                  setUsers(data);
              } catch (error) {
                  console.error("Error fetching users:", error);
              }
          };
  
          fetchUsers();
      }, []);
    return (
        <section className="case-study-section fix section-padding">
            <div className="overlay-shape">
                <img src="/assets/img/case-studies/overlay-shape.png" alt="img" />
            </div>
            <div className="left-shape float-bob-x">
                <img src="/assets/img/case-studies/left-shape.png" alt="img" />
            </div>
            <div className="right-shape float-bob-x">
                <img src="/assets/img/case-studies/right-shaape.png" alt="img" />
            </div>
            <div className="container">
                <div className="section-title-area">
                    <div className="section-title">
                        <div className="sub-title wow fadeInUp">
                            <span>CARRERA DE HISTORIA</span>
                        </div>
                        <h2 className="wow fadeInUp" data-wow-delay=".3s">
                            Ofertas Académicas
                        </h2>
                    </div>
                    <div className="main-button wow fadeInUp" data-wow-delay=".5s">
                        <Link to="/project"> <span className="theme-btn"> EXPLOAR MÁS </span><span className="arrow-btn"><i className="bi bi-arrow-right"></i></span></Link>

                    </div>
                </div>
                <div className="case-study-wrapper">
                    <div className="row">
                        <div className="col-xxl-6 wow fadeInUp">
                            <div className="case-study-box-items">
                                <div className="thumb">
                                    <img src="/assets/img/historiaBol2.jpg" alt="img" />
                                    <div className="post-box-items">
                                        <ul>
                                            <li>
                                                <Link to="/project/project-details">Cursos <i className="bi bi-arrow-up-right"></i></Link>
                                            </li>
                                            <li>
                                                <Link to="/project/project-details">Convocatorias <i className="bi bi-arrow-up-right"></i></Link>
                                            </li>
                                        </ul>
                                        <ul>
                                            <li>
                                                <Link to="/project/project-details">Eventos <i className="bi bi-arrow-up-right"></i></Link>
                                            </li>
                                            <li>
                                                <Link to="/project/project-details">Contáctos <i className="bi bi-arrow-up-right"></i></Link>
                                            </li>
                                        </ul>
                                    </div>
                                    <h3 className="project-title">
                                        <Link to="/project/project-details">
                                            <img style={{width:"50px"}} src="/assets/img/logo-historia.png" alt="img" />
                                            CARRERA DE HISTORIA
                                        </Link>
                                    </h3>
                                    <span className="number">01</span>
                                </div>
                            </div>
                        </div>
                        <div className="col-xxl-6">
                            <div className="main-box">
                            {users.map((user, index) => (
                                <div key={index} className="box bg-1 wow fadeInUp">
                                    
                                    <div className="title-items">
                                        <h3><Link to="/project/project-details"><p dangerouslySetInnerHTML={{ __html: user.ofertas_titulo }} /></Link></h3>
                                        <span className="number">02</span>
                                    </div>
                                    <span className="number-hover">01</span>
                                    <div className="project-content">
                                        <h3><Link to="/project/project-details"><p dangerouslySetInnerHTML={{ __html: user.ofertas_titulo }} /></Link></h3>
                                        <p dangerouslySetInnerHTML={{ __html: user.ofertas_descripcion }} />
                                        <Link href="#" className="link-btn"><p dangerouslySetInnerHTML={{ __html: user.ofertas_referencia }} /> </Link>
                                    </div>
                                </div>
                            ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default CaseStudy1;