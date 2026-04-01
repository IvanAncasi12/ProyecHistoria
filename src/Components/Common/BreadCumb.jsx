import { useEffect, useState } from "react";
import loadBackgroudImages from "./loadBackgroudImages";
import { Link } from "react-router-dom";
import api from "../../plugins/axios";

const BreadCumb = ({Title, bgimg}) => {
    
    const [colores, setColores] = useState({
        primario: '#062da2',
        secundario: '#9e5c00',
        terciario: '#23393e'
    });

    useEffect(() => {
        loadBackgroudImages();
    
        const fetchColores = async () => {
            try {
                const id = api.institucionId;
                const principalRes = await api.get(`/institucionesPrincipal/${id}`);
                const principal = principalRes.data?.Descripcion;
                
                if (principal?.colorinstitucion && Array.isArray(principal.colorinstitucion) && principal.colorinstitucion.length > 0) {
                    const c = principal.colorinstitucion[0];
                    setColores({
                        primario: c.color_primario || '#062da2',
                        secundario: c.color_secundario || '#9e5c00',
                        terciario: c.color_terciario || '#23393e'
                    });
                }
            } catch (error) {
                console.warn('Usando colores por defecto:', error.message);
            }
        };
        
        fetchColores();
    }, []);

    return (
        <div className="breadcrumb-wrapper bg-cover" data-background={bgimg}>
            <div className="breadcrumb-overlay"></div>
            
            <div className="container">
                <div className="page-heading">
                    <div className="breadcrumb-sub-title">
                        <h1 className="wow fadeInUp" data-wow-delay=".3s" style={{color: colores.primario}}>
                            {Title}
                        </h1>
                    </div>
                    <ul className="breadcrumb-items wow fadeInUp" data-wow-delay=".5s">
                        <li>
                            <Link to="/" style={{color: colores.secundario}}>
                                Inicio
                            </Link>
                        </li>
                        <li>
                            <i className="bi bi-chevron-right" style={{color: colores.terciario}}></i>
                        </li>
                        <li style={{color: colores.primario}}>
                            {Title}
                        </li>
                    </ul>
                </div>
            </div>
        </div>
    );
};

export default BreadCumb;