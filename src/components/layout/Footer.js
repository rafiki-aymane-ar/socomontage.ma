import React from 'react';

const Footer = ({ scrollToSection }) => {
    return (
        <footer className="footer" id="contact">
            <div className="container">
                <div className="footer-content">
                    <div className="footer-brand">
                        <div className="footer-logo" onClick={() => scrollToSection('home')}>
                            <div className="logo-soco">SOCO</div>
                            <div className="logo-montage">MONTAGE</div>
                        </div>
                        <p className="footer-description">
                            Expert en construction métallique, chaudronnerie et maintenance industrielle au Maroc depuis plus de 20 ans.
                        </p>
                    </div>

                    <div className="footer-nav">
                        <h3 className="footer-title">Navigation</h3>
                        <ul className="footer-links">
                            <li onClick={() => scrollToSection('home')}>Accueil</li>
                            <li onClick={() => scrollToSection('about')}>Qui Sommes Nous</li>
                            <li onClick={() => scrollToSection('services')}>Nos Services</li>
                            <li onClick={() => scrollToSection('projects')}>Nos Projets</li>
                        </ul>
                    </div>

                    <div className="footer-contact">
                        <h3 className="footer-title">CONTACT</h3>
                        <ul className="footer-links">
                            <li>
                                <span style={{ fontWeight: '700', textDecoration: 'underline' }}>Email :</span>
                                <br />
                                <a href="mailto:Socomontage@Gmail.Com">Socomontage@Gmail.Com</a>
                            </li>
                            <li>
                                <span style={{ fontWeight: '700', textDecoration: 'underline' }}>Mobile :</span>
                                <br />
                                (+212) 523 37 07 21
                            </li>
                            <li>
                                <span style={{ fontWeight: '700', textDecoration: 'underline' }}>Siege :</span>
                                <br />
                                <span style={{ fontSize: '15px' }}>km16-Route 301 jorf lasfar <br /> BP 278 My Abdellah El-Jadida Maroc</span>
                            </li>
                        </ul>
                    </div>

                    <div className="footer-map">
                        <iframe
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d26718.02082157284!2d-8.618280611248814!3d33.16812122758297!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xda9191de86c21d9%3A0xb123f55c048a3c05!2sSOCOMONTAGE!5e0!3m2!1sen!2sma!4v1767897321347!5m2!1sen!2sma"
                            width="600"
                            height="300"
                            style={{ border: 0, borderRadius: '12px' }}
                            allowFullScreen=""
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                            title="Google Maps Location"
                        ></iframe>
                    </div>
                </div>

                <div className="footer-bottom-divider"></div>

                <div className="footer-bottom">
                    <p>
                        <span className="credit-label">Designé & Développé par:</span>
                        <span className="credit-name">Rafiki Aymane</span>
                        <a href="https://rafiki-aymane-portfolio.vercel.app/" target="_blank" rel="noopener noreferrer" className="footer-credit-link">
                            rafiki-aymane-portfolio.app
                        </a>
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
