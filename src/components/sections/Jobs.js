import React from 'react';
import SectionTitle from '../ui/SectionTitle';

const Jobs = () => {
    return (
        <section className="jobs-section" id="jobs">
            <div className="container">
                <SectionTitle title="NOUS REJOINDRE" showLine={true} />

                <div className="quote-container reveal reveal-up reveal-delay-1">
                    <form className="quote-form" onSubmit={(e) => e.preventDefault()}>
                        <div className="form-group">
                            <input type="text" placeholder="Nom & Prénom" className="form-input" required />
                        </div>
                        <div className="form-row">
                            <div className="form-group">
                                <input type="email" placeholder="Email" className="form-input" required />
                            </div>
                            <div className="form-group">
                                <input type="tel" placeholder="Téléphone" className="form-input" required />
                            </div>
                        </div>
                        <div className="form-group">
                            <input type="text" placeholder="Poste Souhaité" className="form-input" required />
                        </div>
                        <div className="form-group">
                            <label style={{ display: 'block', marginBottom: '10px', fontWeight: '600', color: '#555' }}>Joindre vortre CV (PDF/Word)</label>
                            <input type="file" className="form-input" accept=".pdf,.doc,.docx" required style={{ padding: '10px' }} />
                        </div>
                        <button type="submit" className="btn btn-filled btn-quote-submit">Postuler</button>
                    </form>

                    <div className="quote-content">
                        <h3 className="quote-subtitle">Construisez votre avenir avec nous</h3>
                        <p className="quote-text">
                            La SOCOMONTAGE est toujours à la recherche de jeunes talents passionnés pour rejoindre notre équipe. Si vous êtes motivé, dynamique et souhaitez évoluer dans le secteur de la construction métallique et de la maintenance industrielle, postulez dès maintenant !
                        </p>
                        <div className="quote-info-items">
                            <div className="quote-info-item">
                                <span className="quote-info-label">Opportunité :</span>
                                <span className="quote-info-value">Ingénierie, Technique.</span>
                            </div>
                            <div className="quote-info-item">
                                <span className="quote-info-label">Culture :</span>
                                <span className="quote-info-value">Excellence & Innovation</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Jobs;
