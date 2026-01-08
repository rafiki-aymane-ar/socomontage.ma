import React from 'react';
import SectionTitle from '../ui/SectionTitle';
import CustomVideoPlayer from '../common/CustomVideoPlayer';

const About = ({ toggleModal }) => {
    return (
        <section className="history-section" id="about">
            <div className="container history-container">
                <div className="history-grid">
                    <div className="history-left">
                        <SectionTitle title="NOTRE HISTOIRE" showLine={true} />

                        <div className="history-content reveal reveal-up reveal-delay-1">
                            <p className="history-text">
                                <span className="text-highlight-bold">SOCOMONTAGE</span> est une entreprise Spécialisée dans la construction métallique & maintenance industrielle, et met au service de sa Clientèle sa qualité de fabrication et son Sérieux dans la réalisation des ouvrages. Grâce à son personnel, ferme de succès Et ayant un savoir-faire combiné par L'expérience profonde dans ce secteur, La société a toujours connu une importante Évolution et a investi d'une façon régulière En matériels afin que la production reste Innovante et répond aux exigences du Marché marocain et étranger.
                            </p>
                            <p className="history-text">
                                La société est spécialisée dans l'étude, La fabrication, le montage des charpentes, Des équipements chaudronnés, les équipements mécaniques, la tuyauterie et de La maintenance industrielle. Avec la richesse de son expérience, de son Savoir-faire,....
                            </p>
                            <button className="btn btn-outline history-btn" onClick={toggleModal}>Plus sur nous !</button>
                        </div>
                    </div>
                    <div className="history-right reveal reveal-right">
                        <div className="history-video-container">
                            <CustomVideoPlayer src="/assets/SOCOMONTAGE_ video.mp4" />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
