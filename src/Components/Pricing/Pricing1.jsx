import { useState, useEffect } from "react";
import PricingCard from "../Card/PricingCard";
import api from "../../plugins/axios";

const Pricing1 = ({ CoulmnClass }) => {

    const [isActive, setIsActive] = useState('monthly');
    const [links, setLinks] = useState([]);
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
                const [principalRes, recursosRes] = await Promise.allSettled([
                    api.get(`/institucionesPrincipal/${id}`),
                    api.get(`/institucion/${id}/recursos`)
                ]);
                if (principalRes.status === 'fulfilled') {
                    const data = principalRes.value.data?.Descripcion;
                    
                    if (data?.institucion_nombre) {
                        setCarreraNombre(data.institucion_nombre.toUpperCase());
                    }
    
                    if (data?.colorinstitucion && Array.isArray(data.colorinstitucion) && data.colorinstitucion.length > 0) {
                        const c = data.colorinstitucion[0];
                        setColores({
                            primario: c.color_primario || '#062da2',
                            secundario: c.color_secundario || '#9e5c00',
                            terciario: c.color_terciario || '#23393e'
                        });
                    }
                }

                if (recursosRes.status === 'fulfilled') {
                    const data = recursosRes.value.data?.linksExternoInterno;
                    
                    if (Array.isArray(data) && data.length > 0) {
                        // Filtrar solo enlaces activos
                        const activos = data.filter(link => link.estado === 1 || link.estado === "1");
                        setLinks(activos.length > 0 ? activos : data);
                    } else {
                        setLinks([
                            { nombre: "M@E", url_link: "https://matriculacion.upea.bo/", imagen: "/assets/img/logo-maeupea.png", tipo: "MATRICULACION" },
                            { nombre: "INSCRIPCIONES", url_link: "https://inscripcioneshistoria.upea.bo/", imagen: "/assets/img/logo-suyayupea.png", tipo: "INSCRIPCIONES" },
                            { nombre: "Campus Virtual", url_link: "#", imagen: "/assets/img/logo-moodle2.png", tipo: "CAMPUS" }
                        ]);
                    }
                }
            } catch (error) {
                console.warn('Usando enlaces fallback - Servicio no disponible:', error.message);
                setLinks([
                    { nombre: "M@E", url_link: "https://matriculacion.upea.bo/", imagen: "/assets/img/logo-maeupea.png", tipo: "MATRICULACION" },
                    { nombre: "INSCRIPCIONES", url_link: "https://inscripcioneshistoria.upea.bo/", imagen: "/assets/img/logo-suyayupea.png", tipo: "INSCRIPCIONES" },
                    { nombre: "Campus Virtual", url_link: "#", imagen: "/assets/img/logo-moodle2.png", tipo: "CAMPUS" }
                ]);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, []);
    const subTitleStyle = {
        background: `linear-gradient(135deg, ${colores.primario}, ${colores.secundario})`,
        color: '#fff'
    };

    const titleStyle = {
        color: colores.primario
    };

    const cardBorderStyle = (index) => ({
        borderColor: index === 1 ? colores.secundario : colores.primario
    });

    const btnStyle = (isSecondary) => ({
        background: isSecondary ? colores.secundario : colores.primario,
        color: '#fff',
        borderColor: isSecondary ? colores.secundario : colores.primario
    });

    return (
        <section className={CoulmnClass}>
            <div className="left-shape float-bob-y">
                <img src="/assets/img/pricing-left.png" alt="img" />
            </div>
            <div className="right-shape float-bob-y">
                <img src="/assets/img/pricing-right.png" alt="img" />
            </div>
            <div className="container">
                <div className="row">
                    <div className="col-xl-4">
                        <div className="pricing-content">
                            <div className="section-title">
                                <div className="sub-title bg-color-2 wow fadeInUp" style={subTitleStyle}>
                                    <span>{carreraNombre}</span>
                                </div>
                                <h2 className="wow fadeInUp" data-wow-delay=".3s" style={titleStyle}>
                                    ENLACES
                                </h2>
                            </div>
                            <div className="pricing-tab-header mt-4 mt-md-0">
                                <div className="arrow-shape">
                                    <img src="/assets/img/arrow.png" alt="img" />
                                </div>

                            </div>
                        </div>
                    </div>
                    <div className="col-xl-8">
                        <div className="tab-content">
                            <div className={`tab-pane ${isActive === 'monthly' ? 'active' : ''}`} id="monthly" role="tabpanel">
                                <div className="row g-4">
                                    {loading ? (
                                        // Estado de carga
                                        Array(3).fill(0).map((_, i) => (
                                            <div key={i} className="col-xl-4 col-lg-6 col-md-6 wow fadeInUp" data-wow-delay={`${0.3 + i * 0.2}s`}>
                                                <div className="pricing-box-items" style={{padding: "30px", textAlign: "center", minHeight: "300px"}}>
                                                    <p>Cargando...</p>
                                                </div>
                                            </div>
                                        ))
                                    ) : (
                                        links.slice(0, 3).map((link, index) => (
                                            <div key={link.id_link || index} className="col-xl-4 col-lg-6 col-md-6 wow fadeInUp" data-wow-delay={`${0.3 + index * 0.2}s`}>
                                                <div className="icon">
                                                    <img 
                                                        style={{ 
                                                            width: link.tipo === "INSCRIPCIONES" ? "280px" : link.tipo === "CAMPUS" ? "250px" : "280px",
                                                            height: link.tipo === "INSCRIPCIONES" ? "110px" : "auto"
                                                        }} 
                                                        className="text-center" 
                                                        src={link.imagen?.startsWith('http') ? link.imagen : api.getImageUrl(link.imagen)} 
                                                        alt={link.nombre} 
                                                    />
                                                </div>
                                                <PricingCard
                                                    addclass={`pricing-box-items${index === 1 ? ' style-2' : ''}`}
                                                    title={link.nombre?.toUpperCase()}
                                                    FeatureList={[
                                                        link.tipo ? `Sistema de ${link.tipo} de la Universidad Pública de El Alto` : "Enlace externo"
                                                    ]}
                                                    btnurl={link.url_link}
                                                    btnname={link.nombre?.toUpperCase()}
                                                    openInNewTab={true}
                                                    customStyles={{
                                                        border: `2px solid ${index === 1 ? colores.secundario : colores.primario}`,
                                                        btnStyle: btnStyle(index === 1)
                                                    }}
                                                ></PricingCard>
                                            </div>
                                        ))
                                    )}
                                </div>
                            </div>
                            
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Pricing1;