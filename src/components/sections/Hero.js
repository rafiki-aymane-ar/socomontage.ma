import React from 'react';
import heroImage from '../../hero.png';

const Hero = ({ scrollToSection }) => {
    return (
        <section className="hero-section" id="home">
            <div className="container hero-container">
                <div className="hero-content reveal reveal-left">
                    <h1 className="hero-title">
                        Votre <span className="text-highlight">partenaire</span> en construction métallique et montage industriel
                    </h1>
                    <p className="hero-subtitle">
                        <span className="subtitle-highlight">SOCOMONTAGE</span> accompagne les projets industriels de la conception à l'installation, avec des solutions fiables, durables <br />et sur mesure.
                    </p>
                    <div className="hero-buttons">
                        <button className="btn btn-outline" onClick={() => scrollToSection('projects')}>Voir nos projets !</button>
                        <button className="btn btn-filled" onClick={() => scrollToSection('quote')}>Demande devis</button>
                    </div>
                </div>

                <div className="hero-image-container reveal reveal-right">
                    <img src={heroImage} alt="Industrial Construction" className="hero-img" />
                </div>
            </div>
        </section>
    );
};

export default Hero;
