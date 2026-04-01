import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Nav from './Nav';
import api from '../../plugins/axios';

export default function Header2({ variant }) {
  const [mobileToggle, setMobileToggle] = useState(false);
  const [isSticky, setIsSticky] = useState();
  const [prevScrollPos, setPrevScrollPos] = useState(0);
  const [searchToggle, setSearchToggle] = useState(false);
  const [logoUrl, setLogoUrl] = useState('/assets/img/logo-historia.png');
  const [colores, setColores] = useState({
    primario: '#062da2',
    secundario: '#9e5c00',
    terciario: '#23393e'
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        const id = api.institucionId;
        const res = await api.get(`/institucionesPrincipal/${id}`);
        const data = res.data?.Descripcion;
        
        if (data?.institucion_logo) {
          setLogoUrl(api.getImageUrl(data.institucion_logo));
        }
        
        if (data?.colorinstitucion && Array.isArray(data.colorinstitucion) && data.colorinstitucion.length > 0) {
          const c = data.colorinstitucion[0];
          setColores({
            primario: c.color_primario || '#062da2',
            secundario: c.color_secundario || '#9e5c00',
            terciario: c.color_terciario || '#23393e'
          });
        }
      } catch (error) {
        console.warn('Usando valores locales - Servicio no disponible:', error.message);
      }
    };
    
    fetchData();
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollPos = window.scrollY;
      if (currentScrollPos > prevScrollPos) {
        setIsSticky('cs-gescout_sticky');
      } else if (currentScrollPos !== 0) {
        setIsSticky('cs-gescout_show cs-gescout_sticky');
      } else {
        setIsSticky();
      }
      setPrevScrollPos(currentScrollPos);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [prevScrollPos]);

  const btnStyle = {
    background: `linear-gradient(135deg, ${colores.primario}, ${colores.terciario})`,
    color: '#fff',
    borderColor: colores.primario
  };

  const arrowStyle = {
    color: colores.secundario
  };

  const searchIconStyle = {
    color: colores.primario
  };

  return (
    <div>
    <header
      className={`cs_site_header header_style_2 cs_style_1 cs_style_2 header_sticky_style2 ${
        variant ? variant : ''
      } cs_sticky_header cs_site_header_full_width ${
        mobileToggle ? 'cs_mobile_toggle_active' : ''
      } ${isSticky ? isSticky : ''}`}
      style={{borderBottom: `2px solid ${colores.primario}`}}
    >
      <div className="cs_main_header">
        <div className="container">
          <div className="cs_main_header_in">
            <div className="cs_main_header_left">
              <Link className="cs_site_branding" to="/">

                <img 
                  style={{width:"70px"}} 
                  src={logoUrl} 
                  alt="Logo" 
                />
              </Link>
            </div>
            <div className="cs_main_header_center">
              <div className="cs_nav cs_primary_font fw-medium">
                <span
                  className={
                    mobileToggle
                      ? 'cs-munu_toggle cs_teggle_active'
                      : 'cs-munu_toggle'
                  }
                  onClick={() => setMobileToggle(!mobileToggle)}
                  style={{color: colores.primario}}
                >
                  <span style={{background: colores.secundario}}></span>
                </span>
                <Nav setMobileToggle={setMobileToggle} />
              </div>
            </div>
            <div className="cs_main_header_right">
              <div className="header-btn d-flex align-items-center">
                <a 
                  onClick={() => setSearchToggle(!searchToggle)} 
                  className="search-trigger search-icon"
                  style={searchIconStyle}
                >
                  <i className="bi bi-search"></i>
                </a>
                <div className="main-button">
                  <a 
                    href="https://servicioadministrador.upea.bo/sign-in"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span className="theme-btn" style={btnStyle}> INICIAR SESIÓN </span>
                    <span className="arrow-btn">
                      <i className="bi bi-arrow-right" style={arrowStyle}></i>
                    </span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>

    <div className={`search-wrap ${searchToggle ? 'active' : ''}`} >
            <div className="search-inner">
                <i 
                  onClick={() => setSearchToggle(!searchToggle)} 
                  className="bi bi-x-lg search-close" 
                  id="search-close"
                  style={{color: colores.primario}}
                ></i>
                <div className="search-cell">
                    <form method="get">
                        <div className="search-field-holder">
                            <input 
                              type="search" 
                              className="main-search-input" 
                              placeholder="Search..." 
                              style={{borderColor: colores.secundario}}
                            />
                        </div>
                    </form>
                </div>
            </div>
        </div>

        <div className="cs_site_header_spacing_130"></div>

    </div>

  );
}
