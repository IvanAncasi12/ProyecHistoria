import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../../plugins/axios";

const hexToRgb = (hex) => {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result 
        ? `${parseInt(result[1], 16)}, ${parseInt(result[2], 16)}, ${parseInt(result[3], 16)}`
        : '6, 45, 162';
};

const Team3 = () => {

    const [autoridades, setAutoridades] = useState([]);
    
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
                
                // Fetch paralelo: datos principales + autoridades
                const [principalRes, institucionRes] = await Promise.allSettled([
                    api.get(`/institucionesPrincipal/${id}`),
                    api.get(`/institucion/${id}/contenido`)
                ]);

                if (principalRes.status === 'fulfilled') {
                    const data = principalRes.value.data?.Descripcion;
                    
                    if (data?.colorinstitucion && Array.isArray(data.colorinstitucion) && data.colorinstitucion.length > 0) {
                        const c = data.colorinstitucion[0];
                        setColores({
                            primario: c.color_primario || '#062da2',
                            secundario: c.color_secundario || '#9e5c00',
                            terciario: c.color_terciario || '#23393e'
                        });
                    }
                }

                if (institucionRes.status === 'fulfilled') {
                    const data = institucionRes.value.data;
                    
                    if (data?.autoridad && Array.isArray(data.autoridad) && data.autoridad.length > 0) {
                        setAutoridades(data.autoridad);
                    } else {
                        setAutoridades([]);
                        console.warn('No hay autoridades disponibles en el servicio');
                    }
                }
            } catch (error) {
                console.warn('Usando fallback - Servicio no disponible:', error.message);
                setAutoridades([]);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, []);

    const cardStyle = {
        boxShadow: `0px 4px 50px 0px rgba(${hexToRgb(colores.primario)}, 0.08)`
    };

    const socialIconStyle = {
        background: colores.primario,
        color: '#fff'
    };

    const socialIconHoverStyle = {
        background: colores.secundario,
        color: '#fff'
    };

    const plusBtnStyle = {
        color: colores.primario
    };

    const linkStyle = {
        color: colores.primario
    };

    return (
        <section className="team-section-3 fix section-padding">
            <div className="container-fluid">
                <div className="row g-4">
                    {loading ? (
                        <div className="col-12 text-center">
                            <p style={{color: colores.primario, fontSize: '18px'}}>Cargando autoridades...</p>
                        </div>
                    ) : autoridades.length > 0 ? (

                        autoridades.map((autoridad, index) => {
                            const imageUrl = autoridad.foto_autoridad?.startsWith('http') 
                                ? autoridad.foto_autoridad 
                                : api.getImageUrl(autoridad.foto_autoridad);
                            
                            return (
                                <div 
                                    key={autoridad.id_autoridad || index} 
                                    className="col-xl-4 col-lg-4 col-md-6 wow fadeInUp" 
                                    data-wow-delay={`${0.2 + index * 0.1}s`}
                                >
                                    <div className="team-card-items mt-0" style={cardStyle}>
                                        <div className="team-image">
                                            <img src={imageUrl} alt={autoridad.nombre_autoridad || "Autoridad"} />
                                        </div>
                                        <div className="team-content">
                                            <h3>
                                                <Link to="/team/team-details" style={linkStyle}
                                                    onMouseEnter={(e) => e.currentTarget.style.color = colores.secundario}
                                                    onMouseLeave={(e) => e.currentTarget.style.color = colores.primario}
                                                >
                                                    {autoridad.nombre_autoridad || 'Sin nombre'}
                                                </Link>
                                            </h3>
                                            <p style={{color: '#666'}}>{autoridad.cargo_autoridad || 'Sin cargo registrado'}</p>
                                        </div>
                                        <div className="icon-shape">
                                            <img src="/assets/img/team/icon-shape.png" alt="img" />
                                            <div className="social-profile">
                                                <ul>
                                                    <li>
                                                        <a href={autoridad.facebook_autoridad && autoridad.facebook_autoridad !== '_' && autoridad.facebook_autoridad !== '' ? autoridad.facebook_autoridad : '#'} target="_blank" rel="noopener noreferrer" 
                                                            style={socialIconStyle}
                                                            onMouseEnter={(e) => Object.assign(e.currentTarget.style, socialIconHoverStyle)}
                                                            onMouseLeave={(e) => Object.assign(e.currentTarget.style, socialIconStyle)}
                                                        >
                                                            <i className="bi bi-facebook"></i>
                                                        </a>
                                                    </li>
                                                    <li>
                                                        <a href={autoridad.twiter_autoridad && autoridad.twiter_autoridad !== '_' && autoridad.twiter_autoridad !== '' ? autoridad.twiter_autoridad : '#'} target="_blank" rel="noopener noreferrer" 
                                                            style={socialIconStyle}
                                                            onMouseEnter={(e) => Object.assign(e.currentTarget.style, socialIconHoverStyle)}
                                                            onMouseLeave={(e) => Object.assign(e.currentTarget.style, socialIconStyle)}
                                                        >
                                                            <i className="bi bi-twitter-x"></i>
                                                        </a>
                                                    </li>
                                                    <li>
                                                        <a href={autoridad.celular_autoridad ? `tel:${autoridad.celular_autoridad}` : '#'} 
                                                            style={socialIconStyle}
                                                            onMouseEnter={(e) => Object.assign(e.currentTarget.style, socialIconHoverStyle)}
                                                            onMouseLeave={(e) => Object.assign(e.currentTarget.style, socialIconStyle)}
                                                        >
                                                            <i className="bi bi-telephone"></i>
                                                        </a>
                                                    </li>
                                                </ul>
                                                <span className="plus-btn" style={plusBtnStyle}>
                                                    <i className="bi bi-share"></i>
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            );
                        })
                    ) : (
                        <div className="col-12 text-center">
                            <p style={{color: colores.primario, fontSize: '18px'}}>No hay autoridades registradas</p>
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
};

export default Team3;