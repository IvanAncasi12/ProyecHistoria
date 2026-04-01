import DropDown from './DropDown';
import { Link } from 'react-router-dom';

export default function Nav({ setMobileToggle }) {
  return (
    <ul className="cs_nav_list fw-medium">
      <li>
        <Link to="/">Inicio</Link>
        <DropDown>
          {/* <ul>
            <li>
              <Link to="/" onClick={() => setMobileToggle(false)}>
              Home Version 1
              </Link>
            </li>
            <li>
              <Link to="/home2" onClick={() => setMobileToggle(false)}>
              Home Version 2
              </Link>
            </li>
            <li>
              <Link to="/home3" onClick={() => setMobileToggle(false)}>
                Home Version 3
              </Link>
            </li>            
          </ul> */}
        </DropDown>
      </li>
      <li className="menu-item-has-children">
        <Link to="#">Carrera</Link>
        <DropDown>
          <ul>
            <li>
              <Link to="/about" onClick={() => setMobileToggle(false)}>
                Nosotros
              </Link>
            </li>
            <li>
              <Link to="/team" onClick={() => setMobileToggle(false)}>
                Autoridades
              </Link>
            </li>
            {/*<li>
              <Link to="/team/team-details" onClick={() => setMobileToggle(false)}>
                Team Details
              </Link>
            </li>
             <li>
              <Link to="/pricing" onClick={() => setMobileToggle(false)}>
                Pricing
              </Link>
            </li>
            <li>
              <Link to="/faq" onClick={() => setMobileToggle(false)}>
                Faq
              </Link>
            </li>
            <li>
              <Link to="/contact" onClick={() => setMobileToggle(false)}>
                Contact
              </Link>
            </li> */}
          </ul>
        </DropDown>
      </li>
      <li className="menu-item-has-children">
        <Link to="/service" onClick={() => setMobileToggle(false)}>
          Académico
        </Link>
        <DropDown>
          <ul>
            <li>
              <Link to="/service" onClick={() => setMobileToggle(false)}>
                Cursos
              </Link>
            </li>
            <li>
              <Link to="/seminarios" onClick={() => setMobileToggle(false)}>
                Seminarios
              </Link>
            </li>
            <li>
              <Link to="/project" onClick={() => setMobileToggle(false)}>
                Convocatorias
              </Link>
            </li>
            <li>
              <Link to="/ofertAcademica" onClick={() => setMobileToggle(false)}>
                Ofertas Académicas
              </Link>
            </li>
            <li>
              <Link to="/gacetas" onClick={() => setMobileToggle(false)}>
                Gacetas
              </Link>
            </li>
            {/* <li>
              <Link to="/service/service-details" onClick={() => setMobileToggle(false)}>
                Service Details
              </Link>
            </li> */}
          </ul>
        </DropDown>
      </li>

      {/* <li className="menu-item-has-children">
        <Link to="/project" onClick={() => setMobileToggle(false)}>
          Project
        </Link>
        <DropDown>
          <ul>
            <li>
              <Link to="/project" onClick={() => setMobileToggle(false)}>
                Project
              </Link>
            </li>
            <li>
              <Link to="/project/project-details" onClick={() => setMobileToggle(false)}>
                Project Details
              </Link>
            </li>
          </ul>
        </DropDown>
      </li> */}
        <li className="menu-item-has-children">
        <Link to="#">Comunicados</Link>
        <DropDown>
          <ul>
            <li>
              <Link to="/avisos" onClick={() => setMobileToggle(false)}>
                Avisos
              </Link>
            </li>
            <li>
              <Link to="/comunicados" onClick={() => setMobileToggle(false)}>
                Comunicados
              </Link>
            </li>
            <li>
              <Link to="/servicios" onClick={() => setMobileToggle(false)}>
                Servicios
              </Link>
            </li>
          </ul>
        </DropDown>
      </li>
      <li>
        <Link to="/blog" onClick={() => setMobileToggle(false)}>
          Eventos
        </Link>
        <DropDown>
         {/*  <ul>
            <li>
              <Link to="/blog" onClick={() => setMobileToggle(false)}>
                Eventos 
              </Link>
            </li>
            <li>
              <Link to="/blog-sidebar" onClick={() => setMobileToggle(false)}>
                Blog With Sidebar
              </Link>
            </li>
            <li>
              <Link
                to="/blog/blog-details"
                onClick={() => setMobileToggle(false)}
              >
                Blog Details
              </Link>
            </li>
          </ul> */}
        </DropDown>
      </li>
      <li>
        <Link to="/pricing" onClick={() => setMobileToggle(false)}>
          Enlaces
        </Link>
      </li>
      <li>
        <Link to="/contact" onClick={() => setMobileToggle(false)}>
          Contáctos
        </Link>
      </li>
    </ul>
   
  );
}
