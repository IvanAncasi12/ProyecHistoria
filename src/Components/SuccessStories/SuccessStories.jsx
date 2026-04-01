import { useEffect, useState } from "react";
import loadBackgroudImages from "../Common/loadBackgroudImages";
import api from "../../plugins/axios";

const SuccessStories = () => {

    useEffect(() => {
        loadBackgroudImages();
    }, []);

    const [carreraNombre, setCarreraNombre] = useState('HISTORIA');
    const [carreraLogo, setCarreraLogo] = useState('/assets/img/logo-historia.png');
    const [colores, setColores] = useState({
        primario: '#062da2',    
        secundario: '#9e5c00',  
        terciario: '#23393e'    
    });
    const [mallaCurricular, setMallaCurricular] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchData = async () => {
            try {
                setLoading(true);
                setError(null);
                
                const id = api.institucionId;
   
                const principalRes = await api.get(`/institucionesPrincipal/${id}`);
                const data = principalRes.data?.Descripcion;
  
                if (data?.institucion_nombre) {
                    setCarreraNombre(data.institucion_nombre.toUpperCase());
                }
                
                if (data?.institucion_logo) {
                    setCarreraLogo(api.getImageUrl(data.institucion_logo));
                }

                if (data?.colorinstitucion && Array.isArray(data.colorinstitucion) && data.colorinstitucion.length > 0) {
                    setColores({
                        primario: data.colorinstitucion[0].color_primario || '#062da2',
                        secundario: data.colorinstitucion[0].color_secundario || '#9e5c00',
                        terciario: data.colorinstitucion[0].color_terciario || '#23393e'
                    });
                }
            } catch (err) {
                if (err.response?.status === 404) {
                    console.warn('Endpoint no encontrado - Usando fallback');
                } else if (err.response?.status === 401 || err.response?.status === 403) {
                    console.error('Error de autenticación - Verificar token en .env');
                } else if (err.code === 'ERR_NETWORK') {
                    console.error('Error de red - Verificar conexión o CORS');
                } else {
                    console.error('Error inesperado:', err.message);
                }
                
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, []);

    const sectionStyle = {
        background: `linear-gradient(135deg, ${colores.terciario} 0%, ${colores.primario} 100%)`
    };

    const avisoStyle = {
        marginTop: "20px",
        padding: "15px 20px",
        background: `rgba(255, 255, 255, 0.1)`,
        borderRadius: "8px",
        border: `1px dashed ${colores.secundario}`,
        color: "#fff",
        fontSize: "14px"
    };

    return (
        <section 
            className="audience-section fix section-padding bg-cover" 
            style={sectionStyle}
        >
        <div className="container">
            <div className="audience-wrapper">
                <div className="row g-4">
                    <div className="col-lg-6">
                        <div className="audience-content">
                            <div className="section-title">
                                <div className="sub-title bg-color-3 wow fadeInUp" style={{
                                    background: colores.secundario,
                                    borderColor: colores.secundario
                                }}>
                                    <span className="wow fadeInUp">CARRERA DE {carreraNombre}</span>
                                </div>
                                <h2 className="text-white wow fadeInUp" data-wow-delay=".3s">
                                    Malla Curricular
                                </h2>
                            </div>
                            <div className="client-items wow fadeInUp" data-wow-delay=".5s">
                                <div className="client-logo">
                                    <img style={{width:"50px"}} src={carreraLogo} alt={carreraNombre} />
                                </div>
                                <div className="client-img">
                                    <div className="star-icon">
                                        <div className="star">
                                            <i className="fa-solid fa-star" style={{color: colores.secundario}}></i>
                                            <i className="fa-solid fa-star" style={{color: colores.secundario}}></i>
                                            <i className="fa-solid fa-star" style={{color: colores.secundario}}></i>
                                            <i className="fa-solid fa-star" style={{color: colores.secundario}}></i>
                                            <i className="fa-regular fa-star" style={{color: colores.secundario}}></i>
                                        </div>
                                        <span>3000+ estudiantes</span>
                                    </div>
                                </div>
                            </div>
                            {!mallaCurricular && (
                                <div className="malla-aviso wow fadeInUp" data-wow-delay=".7s" style={avisoStyle}>
                                    <i className="bi bi-info-circle"></i> La malla curricular se actualizará próximamente desde el servicio.
                                </div>
                            )}
                        </div>
                    </div>
                    <div className="col-lg-6">
                        <div className="audience-right">
                            <div className="audience-img wow fadeInUp" data-wow-delay=".3s">
                                <img src="/assets/img/historia1.jpg" alt="img" />
                            </div>
                            <div className="counter-box-area">
                                <div className="counter-box wow fadeInUp" data-wow-delay=".9s" style={{
                                    background: `rgba(255, 255, 255, 0.1)`,
                                    borderLeft: `4px solid ${colores.secundario}`
                                }}>
                                    <h2>
                                        <span className="count" style={{color: colores.secundario}}>5</span>años
                                    </h2>
                                    <div className="content">
                                        <h4>Materias</h4>
                                        <p>Carrera de {carreraNombre} con modalidad anual.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
    );
};

export default SuccessStories;