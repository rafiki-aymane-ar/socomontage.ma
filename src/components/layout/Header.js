import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { toggleMobileMenu, closeMobileMenu, toggleAboutExpanded } from '../../store/slices/uiSlice';

const Header = ({ scrollToSection }) => {
    const dispatch = useDispatch();
    const { isMobileMenuOpen, scrolled, activeSection, isAboutExpanded } = useSelector((state) => state.ui);

    const handleNavClick = (sectionId) => {
        scrollToSection(sectionId);
        dispatch(closeMobileMenu());
    };

    const handleAboutClick = (e) => {
        e.preventDefault();
        if (window.innerWidth <= 992) {
            dispatch(toggleAboutExpanded());
        } else {
            handleNavClick('about');
        }
    };

    return (
        <header className={`header ${scrolled ? 'scrolled' : ''}`}>
            <div className="container header-container">
                <div className="branding-section">
                    <div className="logo-section" onClick={() => handleNavClick('home')} style={{ cursor: 'pointer' }}>
                        <div className="logo-soco">SOCO</div>
                        <div className="logo-montage">MONTAGE</div>
                    </div>
                    <div className="header-divider mobile-hidden"></div>
                    <div className="contact-info mobile-hidden">
                        <div className="phone-number">(+212) 523 37 07 21</div>
                        <div className="online-status">Nous sommes en ligne 24/7</div>
                    </div>
                </div>

                <button
                    className={`hamburger-btn ${isMobileMenuOpen ? 'active' : ''}`}
                    onClick={() => dispatch(toggleMobileMenu())}
                    aria-label="Menu"
                >
                    <span className="hamburger-line"></span>
                    <span className="hamburger-line"></span>
                    <span className="hamburger-line"></span>
                </button>

                <nav className={`nav-menu ${isMobileMenuOpen ? 'open' : ''}`}>
                    <a
                        href="#home"
                        className={`nav-link ${activeSection === 'home' ? 'active' : ''}`}
                        onClick={(e) => { e.preventDefault(); handleNavClick('home'); }}
                    >
                        <span className="nav-number">01.</span> ACCUEIL
                    </a>

                    <div className={`nav-item-dropdown ${isAboutExpanded ? 'expanded' : ''}`}>
                        <a
                            href="#about"
                            className={`nav-link ${(activeSection === 'about' || activeSection === 'partners') ? 'active' : ''}`}
                            onClick={handleAboutClick}
                        >
                            <span className="nav-number">02.</span> QUI SOMMES NOUS
                        </a>
                        <div className={`dropdown-menu ${isAboutExpanded ? 'mobile-visible' : ''}`}>
                            <div className="dropdown-item" onClick={() => handleNavClick('about')}>NOTRE HISTOIRE</div>
                            <div className="dropdown-item" onClick={() => handleNavClick('partners')}>NOS PARTENAIRES</div>
                        </div>
                    </div>

                    <a
                        href="#services"
                        className={`nav-link ${activeSection === 'services' ? 'active' : ''}`}
                        onClick={(e) => { e.preventDefault(); handleNavClick('services'); }}
                    >
                        <span className="nav-number">03.</span> NOS SERVICES
                    </a>

                    <div className="nav-item-dropdown">
                        <a
                            href="#projects"
                            className={`nav-link ${activeSection === 'projects' ? 'active' : ''}`}
                            onClick={(e) => { e.preventDefault(); handleNavClick('projects'); }}
                        >
                            <span className="nav-number">04.</span> NOS PROJECTS
                        </a>
                    </div>

                    <a
                        href="#jobs"
                        className={`nav-link ${activeSection === 'jobs' ? 'active' : ''}`}
                        onClick={(e) => { e.preventDefault(); handleNavClick('jobs'); }}
                    >
                        <span className="nav-number">05.</span> NOUS REJOINDRE
                    </a>
                </nav>
            </div>
        </header>
    );
};

export default Header;
